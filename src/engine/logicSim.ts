import {
  Junction,
  LogicLevel,
  PlacedComponent,
  Point,
  SimulationSnapshot,
  Wire,
  WireLabel,
} from '../types/proteus';
import { getDeviceDef } from '../data/deviceLibrary';
import { getComponentWorldPins, isPointOnSegment } from '../utils/geometry';

export function pinKey(componentId: string, pinId: string): string {
  return `${componentId}:${pinId}`;
}

function pointKey(x: number, y: number): string {
  return `${Math.round(x)},${Math.round(y)}`;
}

interface NetGraph {
  /** Maps `${componentId}:${pinId}` -> netId */
  pinToNet: Map<string, number>;
  /** Maps wireId -> netId */
  wireToNet: Map<string, number>;
  /** Maps netId -> list of pin keys */
  netPins: Map<number, string[]>;
}

/**
 * Builds electrical connectivity nets across pins, wires, junctions, wire labels, and named terminals.
 * In Proteus ISIS:
 * - Wire endpoints connect to pins or other wire endpoints at identical coordinates.
 * - A wire connecting mid-segment ONLY connects if there is a Junction dot at that point, OR a wire endpoint meets a pin.
 * - WireLabels placed on wires/pins and TERMINAL_* ports with the same name share a net!
 * - All POWER terminals (+5V) share a global VCC net; all GROUND terminals share a global GND net.
 * - Closed SWITCH, pressed BUTTON, and DC_AMMETER bridge their two terminals.
 */
export function buildNetlist(
  components: PlacedComponent[],
  wires: Wire[],
  junctions: Junction[],
  wireLabels: WireLabel[]
): NetGraph {
  const parent: number[] = [];
  const makeNode = (): number => {
    const id = parent.length;
    parent.push(id);
    return id;
  };
  const find = (a: number): number => {
    let root = a;
    while (parent[root] !== root) root = parent[root];
    let cur = a;
    while (cur !== root) {
      const nxt = parent[cur];
      parent[cur] = root;
      cur = nxt;
    }
    return root;
  };
  const unite = (a: number, b: number) => {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent[rb] = ra;
  };

  const wireNodeMap = new Map<string, number>();
  wires.forEach((w) => {
    wireNodeMap.set(w.id, makeNode());
  });

  const pinNodeMap = new Map<string, number>();
  const coordToNodes = new Map<string, number[]>();

  const registerCoord = (x: number, y: number, node: number) => {
    const k = pointKey(x, y);
    const arr = coordToNodes.get(k);
    if (arr) arr.push(node);
    else coordToNodes.set(k, [node]);
  };

  wires.forEach((w) => {
    const wn = wireNodeMap.get(w.id)!;
    if (w.points.length > 0) {
      registerCoord(w.points[0].x, w.points[0].y, wn);
      registerCoord(w.points[w.points.length - 1].x, w.points[w.points.length - 1].y, wn);
    }
  });

  const namedNetGroups = new Map<string, number[]>();
  const addNamedNode = (name: string, node: number) => {
    const clean = name.trim().toUpperCase();
    if (!clean) return;
    const arr = namedNetGroups.get(clean);
    if (arr) arr.push(node);
    else namedNetGroups.set(clean, [node]);
  };

  const allPinEntries: { key: string; node: number; x: number; y: number }[] = [];

  for (const comp of components) {
    const wPins = getComponentWorldPins(comp);
    for (const wp of wPins) {
      const pk = pinKey(comp.id, wp.pin.id);
      const pn = makeNode();
      pinNodeMap.set(pk, pn);
      registerCoord(wp.x, wp.y, pn);
      allPinEntries.push({ key: pk, node: pn, x: wp.x, y: wp.y });

      if (comp.deviceType === 'POWER') {
        addNamedNode('__GLOBAL_VCC__', pn);
      } else if (comp.deviceType === 'GROUND') {
        addNamedNode('__GLOBAL_GND__', pn);
      } else if (
        comp.deviceType === 'TERMINAL_DEFAULT' ||
        comp.deviceType === 'TERMINAL_INPUT' ||
        comp.deviceType === 'TERMINAL_OUTPUT' ||
        comp.deviceType === 'TERMINAL_BIDIR'
      ) {
        addNamedNode(comp.value || comp.reference, pn);
      }
    }
  }

  for (const nodes of coordToNodes.values()) {
    for (let i = 1; i < nodes.length; i++) {
      unite(nodes[0], nodes[i]);
    }
  }

  for (const pe of allPinEntries) {
    const p: Point = { x: pe.x, y: pe.y };
    for (const w of wires) {
      const wn = wireNodeMap.get(w.id)!;
      for (let i = 0; i < w.points.length - 1; i++) {
        if (isPointOnSegment(p, w.points[i], w.points[i + 1], 15)) {
          unite(pe.node, wn);
          break;
        }
      }
    }
  }

  for (const j of junctions) {
    const jp: Point = { x: j.x, y: j.y };
    const touchingWires: number[] = [];
    for (const w of wires) {
      const wn = wireNodeMap.get(w.id)!;
      for (let i = 0; i < w.points.length - 1; i++) {
        if (isPointOnSegment(jp, w.points[i], w.points[i + 1], 25)) {
          touchingWires.push(wn);
          break;
        }
      }
    }
    for (let i = 1; i < touchingWires.length; i++) {
      unite(touchingWires[0], touchingWires[i]);
    }
  }

  for (const lbl of wireLabels) {
    const lp: Point = { x: lbl.x, y: lbl.y };
    for (const w of wires) {
      const wn = wireNodeMap.get(w.id)!;
      for (let i = 0; i < w.points.length - 1; i++) {
        if (isPointOnSegment(lp, w.points[i], w.points[i + 1], 45)) {
          addNamedNode(lbl.text, wn);
          break;
        }
      }
    }
    for (const pe of allPinEntries) {
      if (Math.hypot(pe.x - lp.x, pe.y - lp.y) <= 45) {
        addNamedNode(lbl.text, pe.node);
      }
    }
  }

  for (const nodes of namedNetGroups.values()) {
    for (let i = 1; i < nodes.length; i++) {
      unite(nodes[0], nodes[i]);
    }
  }

  for (const comp of components) {
    if (comp.deviceType === 'SWITCH' && comp.state?.closed) {
      const p1 = pinNodeMap.get(pinKey(comp.id, '1'));
      const p2 = pinNodeMap.get(pinKey(comp.id, '2'));
      if (p1 !== undefined && p2 !== undefined) unite(p1, p2);
    }
    if (comp.deviceType === 'BUTTON' && comp.state?.pressed) {
      const p1 = pinNodeMap.get(pinKey(comp.id, '1'));
      const p2 = pinNodeMap.get(pinKey(comp.id, '2'));
      if (p1 !== undefined && p2 !== undefined) unite(p1, p2);
    }
    if (comp.deviceType === 'DC_AMMETER') {
      const p1 = pinNodeMap.get(pinKey(comp.id, 'POS'));
      const p2 = pinNodeMap.get(pinKey(comp.id, 'NEG'));
      if (p1 !== undefined && p2 !== undefined) unite(p1, p2);
    }
  }

  const pinToNet = new Map<string, number>();
  const wireToNet = new Map<string, number>();
  const netPins = new Map<number, string[]>();

  for (const [pk, node] of pinNodeMap.entries()) {
    const netId = find(node);
    pinToNet.set(pk, netId);
    const list = netPins.get(netId);
    if (list) list.push(pk);
    else netPins.set(netId, [pk]);
  }

  for (const [wid, node] of wireNodeMap.entries()) {
    wireToNet.set(wid, find(node));
  }

  return { pinToNet, wireToNet, netPins };
}

function toBool(level: LogicLevel | undefined): boolean | null {
  if (level === 1) return true;
  if (level === 0) return false;
  return null;
}

function invertLevel(level: LogicLevel): LogicLevel {
  if (level === 1) return 0;
  if (level === 0) return 1;
  return level;
}

const SEG_ACTIVE_HIGH_TABLE: Record<number, number[]> = {
  0: [1, 1, 1, 1, 1, 1, 0],
  1: [0, 1, 1, 0, 0, 0, 0],
  2: [1, 1, 0, 1, 1, 0, 1],
  3: [1, 1, 1, 1, 0, 0, 1],
  4: [0, 1, 1, 0, 0, 1, 1],
  5: [1, 0, 1, 1, 0, 1, 1],
  6: [1, 0, 1, 1, 1, 1, 1],
  7: [1, 1, 1, 0, 0, 0, 0],
  8: [1, 1, 1, 1, 1, 1, 1],
  9: [1, 1, 1, 1, 0, 1, 1],
  10: [0, 0, 0, 1, 1, 0, 1],
  11: [0, 0, 1, 1, 0, 0, 1],
  12: [0, 1, 0, 0, 0, 1, 1],
  13: [1, 0, 0, 1, 0, 1, 1],
  14: [0, 0, 0, 1, 1, 1, 1],
  15: [0, 0, 0, 0, 0, 0, 0],
};

function evalAnd(vals: (boolean | null)[]): LogicLevel {
  if (vals.some((v) => v === false)) return 0;
  if (vals.every((v) => v === true)) return 1;
  return 'Z';
}

function evalNand(vals: (boolean | null)[]): LogicLevel {
  if (vals.some((v) => v === false)) return 1;
  if (vals.every((v) => v === true)) return 0;
  return 'Z';
}

function evalOr(vals: (boolean | null)[]): LogicLevel {
  if (vals.some((v) => v === true)) return 1;
  if (vals.every((v) => v === false)) return 0;
  return 'Z';
}

function evalNor(vals: (boolean | null)[]): LogicLevel {
  if (vals.some((v) => v === true)) return 0;
  if (vals.every((v) => v === false)) return 1;
  return 'Z';
}

function evalXor2(a: boolean | null, b: boolean | null): LogicLevel {
  if (a === null || b === null) return 'Z';
  return a !== b ? 1 : 0;
}

/**
 * Evaluates one complete simulation tick (handles strong/weak resistor pull-ups, combinational settling,
 * and edge-triggered sequential updates).
 */
export function stepSimulation(
  components: PlacedComponent[],
  wires: Wire[],
  junctions: Junction[],
  wireLabels: WireLabel[],
  prevSnapshot: SimulationSnapshot | null,
  dtMs: number
): SimulationSnapshot {
  const simTimeMs = (prevSnapshot?.simTimeMs ?? 0) + dtMs;
  const prevPinLevels = prevSnapshot?.pinLevels ?? {};

  const componentMemory: Record<string, Record<string, number>> = {};
  for (const comp of components) {
    componentMemory[comp.id] = {
      ...(prevSnapshot?.componentMemory[comp.id] ?? comp.state?.memory ?? {}),
    };
  }

  const terminalLogs: Record<string, string[]> = {};
  if (prevSnapshot?.terminalLogs) {
    for (const [k, lines] of Object.entries(prevSnapshot.terminalLogs)) {
      terminalLogs[k] = [...lines];
    }
  }

  const graph = buildNetlist(components, wires, junctions, wireLabels);
  const resistors = components.filter((c) => c.deviceType === 'RES');

  const drivenOutputs = new Map<string, LogicLevel>();
  const currentPinLevels: Record<string, LogicLevel> = { ...prevPinLevels };

  const resolveNets = () => {
    const strongValue = new Map<number, LogicLevel>();
    for (const [netId, pkeys] of graph.netPins.entries()) {
      let has0 = false;
      let has1 = false;
      let hasX = false;
      for (const pk of pkeys) {
        const drv = drivenOutputs.get(pk);
        if (drv === 1) has1 = true;
        else if (drv === 0) has0 = true;
        else if (drv === 'X') hasX = true;
      }
      let resolved: LogicLevel = 'Z';
      if (hasX || (has0 && has1)) resolved = 'X';
      else if (has1) resolved = 1;
      else if (has0) resolved = 0;
      strongValue.set(netId, resolved);
    }

    // Propagate weak pull-ups / pull-downs across passive RES components (up to 3 hops)
    const netValue = new Map<number, LogicLevel>(strongValue);
    if (resistors.length > 0) {
      for (let hop = 0; hop < 3; hop++) {
        const weakFlags = new Map<number, { has0: boolean; has1: boolean }>();
        const addWeak = (nid: number, bit: 0 | 1) => {
          const entry = weakFlags.get(nid) ?? { has0: false, has1: false };
          if (bit === 0) entry.has0 = true;
          else entry.has1 = true;
          weakFlags.set(nid, entry);
        };

        for (const r of resistors) {
          const n1 = graph.pinToNet.get(pinKey(r.id, '1'));
          const n2 = graph.pinToNet.get(pinKey(r.id, '2'));
          if (n1 === undefined || n2 === undefined || n1 === n2) continue;
          const v1 = netValue.get(n1) ?? 'Z';
          const v2 = netValue.get(n2) ?? 'Z';
          if (v1 === 0 || v1 === 1) addWeak(n2, v1);
          if (v2 === 0 || v2 === 1) addWeak(n1, v2);
        }

        let updatedWeak = false;
        for (const [nid, flags] of weakFlags.entries()) {
          // Strong driver ALWAYS overrides weak resistor pull
          if ((strongValue.get(nid) ?? 'Z') !== 'Z') continue;
          const nextWeak: LogicLevel =
            flags.has0 && flags.has1 ? 'X' : flags.has1 ? 1 : flags.has0 ? 0 : 'Z';
          if (netValue.get(nid) !== nextWeak) {
            netValue.set(nid, nextWeak);
            updatedWeak = true;
          }
        }
        if (!updatedWeak) break;
      }
    }

    for (const [pk, netId] of graph.pinToNet.entries()) {
      currentPinLevels[pk] = netValue.get(netId) ?? 'Z';
    }
    return netValue;
  };

  // Seed constant, generator, and interactive sources
  for (const comp of components) {
    if (comp.deviceType === 'POWER') {
      drivenOutputs.set(pinKey(comp.id, 'OUT'), 1);
    } else if (comp.deviceType === 'GROUND') {
      drivenOutputs.set(pinKey(comp.id, 'OUT'), 0);
    } else if (comp.deviceType === 'LOGICSTATE') {
      drivenOutputs.set(pinKey(comp.id, 'OUT'), comp.state?.logicValue === 1 ? 1 : 0);
    } else if (comp.deviceType === 'GEN_DC') {
      drivenOutputs.set(pinKey(comp.id, 'OUT'), comp.state?.logicValue === 0 ? 0 : 1);
    } else if (comp.deviceType === 'GEN_DPULSE') {
      drivenOutputs.set(
        pinKey(comp.id, 'OUT'),
        simTimeMs >= 100 && simTimeMs < 300 ? 1 : 0
      );
    } else if (comp.deviceType === 'GEN_DPATTERN') {
      const rawBits = (comp.state?.patternBits || comp.value || '10110010').replace(/[^01]/g, '');
      const bits = rawBits.length > 0 ? rawBits : '10110010';
      const freq = Math.max(0.2, comp.state?.frequencyHz ?? 2);
      const stepIdx = Math.floor((simTimeMs / 1000) * freq) % bits.length;
      drivenOutputs.set(pinKey(comp.id, 'OUT'), bits[stepIdx] === '1' ? 1 : 0);
    } else if (comp.deviceType === 'DCLOCK') {
      const freq = Math.max(
        0.1,
        comp.state?.frequencyHz ?? getDeviceDef('DCLOCK')?.defaultFrequencyHz ?? 1
      );
      const periodMs = 1000 / freq;
      const phase = (simTimeMs % periodMs) / periodMs;
      drivenOutputs.set(pinKey(comp.id, 'OUT'), phase < 0.5 ? 1 : 0);
    } else if (comp.deviceType === 'PATTERN_GENERATOR') {
      const word = comp.state?.patternOutputs ?? 0;
      for (let b = 0; b < 8; b++) {
        drivenOutputs.set(pinKey(comp.id, `Q${b}`), (word & (1 << b)) !== 0 ? 1 : 0);
      }
    }
  }

  // Helper to evaluate combinational gates (and optionally apply async SET/RESET on flip-flops)
  const runCombinationalSettle = (allowAsyncFfClear: boolean) => {
    let netValues = resolveNets();
    for (let pass = 0; pass < 16; pass++) {
      let changed = false;

      const setOut = (compId: string, pid: string, level: LogicLevel) => {
        const k = pinKey(compId, pid);
        if (drivenOutputs.get(k) !== level) {
          drivenOutputs.set(k, level);
          changed = true;
        }
      };

      for (const comp of components) {
        const def = getDeviceDef(comp.deviceType);
        if (!def) continue;

        const getIn = (pid: string): LogicLevel => currentPinLevels[pinKey(comp.id, pid)] ?? 'Z';
        const inputLevels = def.pins.filter((p) => p.direction === 'input').map((p) => getIn(p.id));

        switch (comp.deviceType) {
          case 'AND':
          case 'AND_3':
          case '7408':
          case '74LS08':
          case '74LS11': {
            setOut(comp.id, 'Q', evalAnd(inputLevels.map(toBool)));
            break;
          }
          case 'NAND':
          case 'NAND_3':
          case '74LS00': {
            setOut(comp.id, 'Q', evalNand(inputLevels.map(toBool)));
            break;
          }
          case 'OR':
          case 'OR_3':
          case '74LS32': {
            setOut(comp.id, 'Q', evalOr(inputLevels.map(toBool)));
            break;
          }
          case 'NOR':
          case '74LS02': {
            setOut(comp.id, 'Q', evalNor(inputLevels.map(toBool)));
            break;
          }
          case 'NOT':
          case '7404':
          case '74LS04': {
            setOut(comp.id, 'Q', invertLevel(getIn('A')));
            break;
          }
          case 'BUFFER': {
            setOut(comp.id, 'Q', getIn('A'));
            break;
          }
          case 'XOR':
          case '74LS86': {
            setOut(comp.id, 'Q', evalXor2(toBool(getIn('A')), toBool(getIn('B'))));
            break;
          }
          case 'XNOR':
          case '74LS266':
          case '4077': {
            const a = toBool(getIn('A'));
            const b = toBool(getIn('B'));
            setOut(comp.id, 'Q', a === null || b === null ? 'Z' : a === b ? 1 : 0);
            break;
          }
          case '74LS00N':
          case '74LS08N':
          case '74LS32N':
          case '74LS86N': {
            const vcc = getIn('VCC');
            const gnd = getIn('GND');
            const powered = (vcc === 1 || vcc === 'Z') && (gnd === 0 || gnd === 'Z');
            for (let g = 1; g <= 4; g++) {
              if (!powered) {
                setOut(comp.id, `${g}Y`, 'Z');
                continue;
              }
              const a = toBool(getIn(`${g}A`));
              const b = toBool(getIn(`${g}B`));
              let out: LogicLevel = 'Z';
              if (comp.deviceType === '74LS00N') out = evalNand([a, b]);
              else if (comp.deviceType === '74LS08N') out = evalAnd([a, b]);
              else if (comp.deviceType === '74LS32N') out = evalOr([a, b]);
              else out = evalXor2(a, b);
              setOut(comp.id, `${g}Y`, out);
            }
            break;
          }
          case '74LS04N': {
            const vcc = getIn('VCC');
            const gnd = getIn('GND');
            const powered = (vcc === 1 || vcc === 'Z') && (gnd === 0 || gnd === 'Z');
            for (let g = 1; g <= 6; g++) {
              setOut(comp.id, `${g}Y`, powered ? invertLevel(getIn(`${g}A`)) : 'Z');
            }
            break;
          }
          case 'SR_LATCH': {
            const mem = componentMemory[comp.id];
            if (allowAsyncFfClear) {
              const s = getIn('S') === 1;
              const r = getIn('R') === 1;
              if (s && !r) {
                mem.q = 1;
                mem.qn = 0;
              } else if (!s && r) {
                mem.q = 0;
                mem.qn = 1;
              } else if (s && r) {
                mem.q = 0;
                mem.qn = 0;
              } else if (mem.q === undefined) {
                mem.q = 0;
                mem.qn = 1;
              }
            }
            setOut(comp.id, 'Q', mem.q ? 1 : 0);
            setOut(comp.id, 'QN', mem.qn === 0 ? 0 : 1);
            break;
          }
          case 'JKFF': {
            const mem = componentMemory[comp.id];
            if (mem.q === undefined) {
              mem.q = 0;
              mem.qn = 1;
            }
            if (allowAsyncFfClear) {
              const setPin = getIn('SET') === 1;
              const resetPin = getIn('RESET') === 1;
              if (setPin && resetPin) {
                mem.q = 1;
                mem.qn = 1;
              } else if (setPin) {
                mem.q = 1;
                mem.qn = 0;
              } else if (resetPin) {
                mem.q = 0;
                mem.qn = 1;
              }
            }
            setOut(comp.id, 'Q', mem.q === 1 ? 1 : 0);
            setOut(comp.id, 'QN', mem.qn === 1 ? 1 : 0);
            break;
          }
          case '74LS74':
          case '74LS76':
          case 'D_FF': {
            const mem = componentMemory[comp.id];
            if (mem.q === undefined) {
              mem.q = 0;
              mem.qn = 1;
            }
            setOut(comp.id, 'Q', mem.q === 1 ? 1 : 0);
            setOut(comp.id, 'QN', mem.qn === 1 ? 1 : 0);
            break;
          }
          case '74LS93':
          case '74LS90': {
            const count = componentMemory[comp.id].count ?? 0;
            setOut(comp.id, 'Q0', count & 1 ? 1 : 0);
            setOut(comp.id, 'Q1', count & 2 ? 1 : 0);
            setOut(comp.id, 'Q2', count & 4 ? 1 : 0);
            setOut(comp.id, 'Q3', count & 8 ? 1 : 0);
            break;
          }
          case '74LS161': {
            const count = componentMemory[comp.id].count ?? 0;
            const ent = getIn('ENT');
            setOut(comp.id, 'Q0', count & 1 ? 1 : 0);
            setOut(comp.id, 'Q1', count & 2 ? 1 : 0);
            setOut(comp.id, 'Q2', count & 4 ? 1 : 0);
            setOut(comp.id, 'Q3', count & 8 ? 1 : 0);
            setOut(comp.id, 'RCO', count === 15 && ent !== 0 ? 1 : 0);
            break;
          }
          case '74LS47': {
            const lt = getIn('LT') === 'Z' ? 1 : getIn('LT');
            const bi = getIn('BI') === 'Z' ? 1 : getIn('BI');
            const rbi = getIn('RBI') === 'Z' ? 1 : getIn('RBI');
            const bit0 = getIn('A') === 1 ? 1 : 0;
            const bit1 = getIn('B') === 1 ? 2 : 0;
            const bit2 = getIn('C') === 1 ? 4 : 0;
            const bit3 = getIn('D') === 1 ? 8 : 0;
            const digit = bit0 | bit1 | bit2 | bit3;
            let activeHighSegs: number[];
            if (bi === 0) {
              activeHighSegs = SEG_ACTIVE_HIGH_TABLE[15];
            } else if (lt === 0) {
              activeHighSegs = SEG_ACTIVE_HIGH_TABLE[8];
            } else if (digit === 0 && rbi === 0) {
              activeHighSegs = SEG_ACTIVE_HIGH_TABLE[15];
            } else {
              activeHighSegs = SEG_ACTIVE_HIGH_TABLE[digit] ?? SEG_ACTIVE_HIGH_TABLE[15];
            }
            const names = ['QA', 'QB', 'QC', 'QD', 'QE', 'QF', 'QG'];
            names.forEach((n, idx) => setOut(comp.id, n, activeHighSegs[idx] ? 0 : 1));
            break;
          }
          case '74LS48': {
            const bit0 = getIn('A') === 1 ? 1 : 0;
            const bit1 = getIn('B') === 1 ? 2 : 0;
            const bit2 = getIn('C') === 1 ? 4 : 0;
            const bit3 = getIn('D') === 1 ? 8 : 0;
            const digit = bit0 | bit1 | bit2 | bit3;
            const s = SEG_ACTIVE_HIGH_TABLE[digit] ?? SEG_ACTIVE_HIGH_TABLE[15];
            const names = ['QA', 'QB', 'QC', 'QD', 'QE', 'QF', 'QG'];
            names.forEach((n, idx) => setOut(comp.id, n, s[idx] ? 1 : 0));
            break;
          }
          case '74LS138': {
            const g1 = getIn('G1') === 'Z' ? 1 : getIn('G1');
            const a = getIn('A') === 1 ? 1 : 0;
            const b = getIn('B') === 1 ? 2 : 0;
            const c = getIn('C') === 1 ? 4 : 0;
            const sel = a | b | c;
            for (let idx = 0; idx < 8; idx++) {
              const active = g1 === 1 && idx === sel;
              setOut(comp.id, `Y${idx}`, active ? 0 : 1);
            }
            break;
          }
          case 'HALF_ADDER': {
            const a = toBool(getIn('A'));
            const b = toBool(getIn('B'));
            if (a === null || b === null) {
              setOut(comp.id, 'SUM', 'Z');
              setOut(comp.id, 'COUT', 'Z');
            } else {
              setOut(comp.id, 'SUM', a !== b ? 1 : 0);
              setOut(comp.id, 'COUT', a && b ? 1 : 0);
            }
            break;
          }
          case 'FULL_ADDER': {
            const a = toBool(getIn('A'));
            const b = toBool(getIn('B'));
            const cin = toBool(getIn('CIN'));
            if (a === null || b === null || cin === null) {
              setOut(comp.id, 'SUM', 'Z');
              setOut(comp.id, 'COUT', 'Z');
            } else {
              const sum = (a ? 1 : 0) + (b ? 1 : 0) + (cin ? 1 : 0);
              setOut(comp.id, 'SUM', sum & 1 ? 1 : 0);
              setOut(comp.id, 'COUT', sum >= 2 ? 1 : 0);
            }
            break;
          }
          case 'MUX_2_1': {
            const sel = toBool(getIn('S0'));
            if (sel === null) setOut(comp.id, 'Y', 'Z');
            else setOut(comp.id, 'Y', sel ? getIn('D1') : getIn('D0'));
            break;
          }
          case 'MUX_4_1': {
            const s0 = toBool(getIn('S0'));
            const s1 = toBool(getIn('S1'));
            if (s0 === null || s1 === null) {
              setOut(comp.id, 'Y', 'Z');
            } else {
              const idx = (s1 ? 2 : 0) + (s0 ? 1 : 0);
              setOut(comp.id, 'Y', getIn(`D${idx}`));
            }
            break;
          }
          default:
            break;
        }
      }

      netValues = resolveNets();
      if (!changed) break;
    }
    return netValues;
  };

  // Phase 1: Settle combinational gates using current sequential states BEFORE edge detection
  runCombinationalSettle(false);

  // Phase 2: Edge detection for sequential components
  for (const comp of components) {
    const mem = componentMemory[comp.id];
    const readIn = (pid: string): LogicLevel => currentPinLevels[pinKey(comp.id, pid)] ?? 'Z';
    const prevIn = (pid: string): LogicLevel => prevPinLevels[pinKey(comp.id, pid)] ?? 'Z';

    if (comp.deviceType === 'JKFF') {
      const setPin = readIn('SET') === 1;
      const resetPin = readIn('RESET') === 1;
      if (setPin && resetPin) {
        mem.q = 1;
        mem.qn = 1;
      } else if (setPin) {
        mem.q = 1;
        mem.qn = 0;
      } else if (resetPin) {
        mem.q = 0;
        mem.qn = 1;
      } else {
        const clkNow = readIn('CLK');
        const clkBefore = prevIn('CLK');
        const currentQ = mem.q ?? 0;
        if (clkBefore === 0 && clkNow === 1) {
          const j = readIn('J') === 1 ? 1 : 0;
          const k = readIn('K') === 1 ? 1 : 0;
          let nextQ = currentQ;
          if (j === 1 && k === 0) nextQ = 1;
          else if (j === 0 && k === 1) nextQ = 0;
          else if (j === 1 && k === 1) nextQ = currentQ === 1 ? 0 : 1;
          mem.q = nextQ;
          mem.qn = nextQ === 1 ? 0 : 1;
        } else if (mem.q === undefined) {
          mem.q = 0;
          mem.qn = 1;
        }
      }
    } else if (comp.deviceType === '74LS74') {
      const pre = readIn('PRE');
      const clr = readIn('CLR');
      if (pre === 0 && clr === 0) {
        mem.q = 1;
        mem.qn = 1;
      } else if (pre === 0) {
        mem.q = 1;
        mem.qn = 0;
      } else if (clr === 0) {
        mem.q = 0;
        mem.qn = 1;
      } else {
        const clkNow = readIn('CLK');
        const clkBefore = prevIn('CLK');
        if (clkBefore === 0 && clkNow === 1) {
          const dVal = readIn('D') === 1 ? 1 : 0;
          mem.q = dVal;
          mem.qn = dVal === 1 ? 0 : 1;
        } else if (mem.q === undefined) {
          mem.q = 0;
          mem.qn = 1;
        }
      }
    } else if (comp.deviceType === 'D_FF') {
      const clkNow = readIn('CLK');
      const clkBefore = prevIn('CLK');
      if (clkBefore === 0 && clkNow === 1) {
        const dVal = readIn('D') === 1 ? 1 : 0;
        mem.q = dVal;
        mem.qn = dVal === 1 ? 0 : 1;
      } else if (mem.q === undefined) {
        mem.q = 0;
        mem.qn = 1;
      }
    } else if (comp.deviceType === '74LS76') {
      const pre = readIn('PRE');
      const clr = readIn('CLR');
      if (pre === 0 && clr === 0) {
        mem.q = 1;
        mem.qn = 1;
      } else if (pre === 0) {
        mem.q = 1;
        mem.qn = 0;
      } else if (clr === 0) {
        mem.q = 0;
        mem.qn = 1;
      } else {
        const clkNow = readIn('CLK');
        const clkBefore = prevIn('CLK');
        const currentQ = mem.q ?? 0;
        if (clkBefore === 1 && clkNow === 0) {
          const j = readIn('J') === 1 ? 1 : 0;
          const k = readIn('K') === 1 ? 1 : 0;
          let nextQ = currentQ;
          if (j === 1 && k === 0) nextQ = 1;
          else if (j === 0 && k === 1) nextQ = 0;
          else if (j === 1 && k === 1) nextQ = currentQ === 1 ? 0 : 1;
          mem.q = nextQ;
          mem.qn = nextQ === 1 ? 0 : 1;
        } else if (mem.q === undefined) {
          mem.q = 0;
          mem.qn = 1;
        }
      }
    } else if (comp.deviceType === '74LS93' || comp.deviceType === '74LS90') {
      const mr1 = readIn('MR1') === 1;
      const mr2 = readIn('MR2') === 1;
      const mod = comp.deviceType === '74LS90' ? 10 : 16;
      if (mr1 && mr2) {
        mem.count = 0;
      } else {
        const clkNow = readIn('CLK');
        const clkBefore = prevIn('CLK');
        if (mem.count === undefined) mem.count = 0;
        if (clkBefore === 1 && clkNow === 0) {
          mem.count = (mem.count + 1) % mod;
        }
      }
    } else if (comp.deviceType === '74LS161') {
      const mr = readIn('MR');
      if (mr === 0) {
        mem.count = 0;
      } else {
        const clkNow = readIn('CLK');
        const clkBefore = prevIn('CLK');
        const enp = readIn('ENP');
        const ent = readIn('ENT');
        if (mem.count === undefined) mem.count = 0;
        if (clkBefore === 0 && clkNow === 1 && enp !== 0 && ent !== 0) {
          mem.count = (mem.count + 1) & 0x0f;
        }
      }
    }
  }

  // Phase 3: Iterative combinational convergence post-edge (including async feedback reset)
  const netValues = runCombinationalSettle(true);

  // Update Virtual Instrument measurements & logs post-convergence
  for (const comp of components) {
    const mem = componentMemory[comp.id];
    const readIn = (pid: string): LogicLevel => currentPinLevels[pinKey(comp.id, pid)] ?? 'Z';
    const prevIn = (pid: string): LogicLevel => prevPinLevels[pinKey(comp.id, pid)] ?? 'Z';

    if (comp.deviceType === 'COUNTER_TIMER') {
      const rst = readIn('RST') === 1;
      const ce = readIn('CE');
      if (rst) {
        mem.count = 0;
        mem.hz10 = 0;
        mem.lastEdgeMs = simTimeMs;
      } else if (ce !== 0) {
        if (mem.count === undefined) mem.count = 0;
        const clkNow = readIn('CLK');
        const clkBefore = prevIn('CLK');
        if (clkBefore === 0 && clkNow === 1) {
          mem.count += 1;
          if (mem.lastEdgeMs !== undefined && simTimeMs > mem.lastEdgeMs) {
            const periodMs = simTimeMs - mem.lastEdgeMs;
            mem.hz10 = Math.round(10000 / periodMs);
          }
          mem.lastEdgeMs = simTimeMs;
        }
      }
    } else if (comp.deviceType === 'DC_VOLTMETER') {
      const pos = readIn('POS');
      const neg = readIn('NEG');
      if ((pos === 0 || pos === 1) && (neg === 0 || neg === 1)) {
        mem.mv = (pos - neg) * 5000;
        mem.valid = 1;
      } else if (pos === 0 || pos === 1) {
        // If NEG is unconnected, still indicate high-Z floating or referenced
        mem.mv = pos * 5000;
        mem.valid = neg === 'Z' ? 0 : 1;
      } else {
        mem.mv = 0;
        mem.valid = 0;
      }
    } else if (comp.deviceType === 'DC_AMMETER') {
      const pos = readIn('POS');
      mem.ua = pos === 1 ? 12400 : pos === 0 ? 0 : 0; // ~12.4mA when high load energized
    } else if (comp.deviceType === 'VIRTUAL_TERMINAL') {
      const d0 = readIn('D0') === 1 ? 1 : 0;
      const d1 = readIn('D1') === 1 ? 2 : 0;
      const d2 = readIn('D2') === 1 ? 4 : 0;
      const d3 = readIn('D3') === 1 ? 8 : 0;
      const nibble = d0 | d1 | d2 | d3;
      const anyConnected =
        readIn('D0') !== 'Z' ||
        readIn('D1') !== 'Z' ||
        readIn('D2') !== 'Z' ||
        readIn('D3') !== 'Z';
      if (anyConnected && mem.lastNibble !== nibble) {
        mem.lastNibble = nibble;
        const t = (simTimeMs / 1000).toFixed(2);
        const bin = nibble.toString(2).padStart(4, '0');
        const lines = terminalLogs[comp.id] ?? [];
        lines.push(`[${t}s] BUS = ${bin} (0x${nibble.toString(16).toUpperCase()}, dec ${nibble})`);
        terminalLogs[comp.id] = lines.slice(-50);
      }
    } else if (comp.deviceType === 'I2C_DEBUGGER') {
      const sclNow = readIn('SCL');
      const sclBefore = prevIn('SCL');
      const sdaNow = readIn('SDA');
      const sdaBefore = prevIn('SDA');
      const t = (simTimeMs / 1000).toFixed(2);
      const lines = terminalLogs[comp.id] ?? [];
      if (sclNow === 1 && sdaBefore === 1 && sdaNow === 0) {
        lines.push(`[${t}s] <START>`);
      } else if (sclNow === 1 && sdaBefore === 0 && sdaNow === 1) {
        lines.push(`[${t}s] <STOP>`);
      } else if (sclBefore === 0 && sclNow === 1 && (sdaNow === 0 || sdaNow === 1)) {
        lines.push(`[${t}s] BIT=${sdaNow}`);
      }
      if (lines.length > 0) {
        terminalLogs[comp.id] = lines.slice(-50);
      }
    }
  }

  const wireLevels: Record<string, LogicLevel> = {};
  for (const w of wires) {
    const netId = graph.wireToNet.get(w.id);
    wireLevels[w.id] = netId !== undefined ? (netValues.get(netId) ?? 'Z') : 'Z';
  }

  const prevHistory = prevSnapshot?.traceHistory ?? [];
  const nextHistory = [
    ...prevHistory.slice(-119),
    {
      timeMs: simTimeMs,
      pinLevels: { ...currentPinLevels },
    },
  ];

  return {
    pinLevels: currentPinLevels,
    wireLevels,
    componentMemory,
    simTimeMs,
    traceHistory: nextHistory,
    terminalLogs,
  };
}
