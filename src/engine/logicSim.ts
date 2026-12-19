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

// Authentic SN7447A / Proteus 7447 table (6 omits top segment a, 9 omits bottom segment d)
const SEG_7447_ACTIVE_HIGH_TABLE: Record<number, number[]> = {
  ...SEG_ACTIVE_HIGH_TABLE,
  6: [0, 0, 1, 1, 1, 1, 1],
  9: [1, 1, 1, 0, 0, 1, 1],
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

function parseResistorOhms(val: string | undefined): number {
  if (!val) return 10000;
  const s = val.trim().toLowerCase().replace(/ω|ohm|r$/g, '');
  const m = s.match(/^([0-9]+(?:\.[0-9]+)?)\s*([km]?)/);
  if (!m) return 10000;
  const num = parseFloat(m[1]);
  if (!Number.isFinite(num) || num <= 0) return 10000;
  if (m[2] === 'k') return num * 1000;
  if (m[2] === 'm') return num * 1000000;
  return num;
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
    } else if (comp.deviceType === 'DCLOCK' || comp.deviceType === 'CLOCK') {
      const freq = Math.max(
        0.1,
        comp.state?.frequencyHz ?? getDeviceDef(comp.deviceType)?.defaultFrequencyHz ?? 1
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

  // Identify nets attached to passive resistors so fast single-net updates never bypass weak pull-ups
  const netsWithResistors = new Set<number>();
  for (const r of resistors) {
    const n1 = graph.pinToNet.get(pinKey(r.id, '1'));
    const n2 = graph.pinToNet.get(pinKey(r.id, '2'));
    if (n1 !== undefined) netsWithResistors.add(n1);
    if (n2 !== undefined) netsWithResistors.add(n2);
  }

  // Seed previous tick combinational gate outputs so cross-coupled latches & edge detectors hold state cleanly
  if (prevSnapshot) {
    const NON_COMB_SEED = new Set([
      'POWER',
      'GROUND',
      'LOGICSTATE',
      'GEN_DC',
      'GEN_DPULSE',
      'GEN_DPATTERN',
      'DCLOCK',
      'CLOCK',
      'PATTERN_GENERATOR',
      'RES',
      '2N2222',
      'NPN',
      'SR_LATCH',
      'RSFF_CLK',
      'JKFF',
      '74LS74',
      '74LS76',
      '7476',
      '7473',
      '74106',
      '74107',
      '74109',
      'D_FF',
      '74LS93',
      '74LS90',
      '74LS161',
      '7493',
      '7490',
      '7492',
    ]);
    for (const comp of components) {
      if (NON_COMB_SEED.has(comp.deviceType)) continue;
      const def = getDeviceDef(comp.deviceType);
      if (!def) continue;
      for (const pin of def.pins) {
        if (pin.direction !== 'output') continue;
        const pk = pinKey(comp.id, pin.id);
        const prevVal = prevPinLevels[pk];
        if (prevVal === 0 || prevVal === 1) {
          drivenOutputs.set(pk, prevVal);
        }
      }
    }
  }

  const frozenSteerOutputs = new Map<string, LogicLevel>();

  // Helper to evaluate combinational gates (and optionally apply async SET/RESET on flip-flops)
  const runCombinationalSettle = (allowAsyncFfClear: boolean) => {
    let netValues = resolveNets();
    for (let pass = 0; pass < 15; pass++) {
      let changed = false;

      const setOut = (compId: string, pid: string, level: LogicLevel) => {
        const k = pinKey(compId, pid);
        const effLevel = frozenSteerOutputs.get(k) ?? level;
        if (drivenOutputs.get(k) !== effLevel) {
          drivenOutputs.set(k, effLevel);
          changed = true;
          const netId = graph.pinToNet.get(k);
          if (netId !== undefined && !netsWithResistors.has(netId)) {
            const pkeys = graph.netPins.get(netId) ?? [];
            let has0 = false;
            let has1 = false;
            let hasX = false;
            for (const pk of pkeys) {
              const drv = drivenOutputs.get(pk);
              if (drv === 1) has1 = true;
              else if (drv === 0) has0 = true;
              else if (drv === 'X') hasX = true;
            }
            const resolved: LogicLevel =
              hasX || (has0 && has1) ? 'X' : has1 ? 1 : has0 ? 0 : 'Z';
            netValues.set(netId, resolved);
            for (const pk of pkeys) {
              currentPinLevels[pk] = resolved;
            }
          }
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
          case '74LS00':
          case '4011': {
            setOut(comp.id, 'Q', evalNand(inputLevels.map(toBool)));
            break;
          }
          case '7400':
          case '7410': {
            // Standard TTL: open ('Z') input floats HIGH (1)
            setOut(
              comp.id,
              'Q',
              evalNand(inputLevels.map((lv) => (lv === 'Z' ? true : toBool(lv))))
            );
            break;
          }
          case 'OR':
          case 'OR_3':
          case '7432':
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
          case '74LS04': {
            setOut(comp.id, 'Q', invertLevel(getIn('A')));
            break;
          }
          case '7404': {
            // Standard TTL: open ('Z') input floats HIGH -> output LOW (0)
            const a = getIn('A');
            setOut(comp.id, 'Q', a === 'Z' ? 0 : invertLevel(a));
            break;
          }
          case 'BUFFER': {
            setOut(comp.id, 'Q', getIn('A'));
            break;
          }
          case 'XOR':
          case '7486':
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
          case '2N2222':
          case 'NPN': {
            const bLevel = getIn('B');
            const eLevel = getIn('E');
            let baseOn = bLevel === 1;
            if (bLevel === 'X') {
              // Handle resistive input summing (e.g., dual 10k base resistors in RTL NOR)
              const bNet = graph.pinToNet.get(pinKey(comp.id, 'B'));
              if (bNet !== undefined) {
                const bPins = graph.netPins.get(bNet) ?? [];
                const hasStrongZero = bPins.some((pk) => drivenOutputs.get(pk) === 0);
                if (!hasStrongZero) {
                  for (const r of resistors) {
                    const n1 = graph.pinToNet.get(pinKey(r.id, '1'));
                    const n2 = graph.pinToNet.get(pinKey(r.id, '2'));
                    if (n1 === bNet && n2 !== undefined && netValues.get(n2) === 1) {
                      baseOn = true;
                      break;
                    }
                    if (n2 === bNet && n1 !== undefined && netValues.get(n1) === 1) {
                      baseOn = true;
                      break;
                    }
                  }
                }
              }
            }
            setOut(comp.id, 'C', baseOn && eLevel === 0 ? 0 : 'Z');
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
          case '74LS74': {
            const mem = componentMemory[comp.id];
            if (mem.q === undefined) {
              mem.q = 0;
              mem.qn = 1;
            }
            if (allowAsyncFfClear) {
              const pre = getIn('PRE');
              const clr = getIn('CLR');
              if (pre === 0 && clr === 0) {
                mem.q = 1;
                mem.qn = 1;
              } else if (pre === 0) {
                mem.q = 1;
                mem.qn = 0;
              } else if (clr === 0) {
                mem.q = 0;
                mem.qn = 1;
              }
            }
            setOut(comp.id, 'Q', mem.q === 1 ? 1 : 0);
            setOut(comp.id, 'QN', mem.qn === 1 ? 1 : 0);
            break;
          }
          case '74LS76':
          case '7476':
          case '7473':
          case '74106':
          case '74107':
          case '74109': {
            const mem = componentMemory[comp.id];
            if (mem.q === undefined) {
              mem.q = 0;
              mem.qn = 1;
            }
            if (allowAsyncFfClear) {
              const noPre = comp.deviceType === '7473' || comp.deviceType === '74107';
              const pre = noPre ? 1 : getIn('PRE');
              const clr = getIn('CLR');
              if (pre === 0 && clr === 0) {
                mem.q = 1;
                mem.qn = 1;
              } else if (pre === 0) {
                mem.q = 1;
                mem.qn = 0;
              } else if (clr === 0) {
                mem.q = 0;
                mem.qn = 1;
              }
            }
            setOut(comp.id, 'Q', mem.q === 1 ? 1 : 0);
            setOut(comp.id, 'QN', mem.qn === 1 ? 1 : 0);
            break;
          }
          case 'D_FF':
          case 'RSFF_CLK': {
            const mem = componentMemory[comp.id];
            if (mem.q === undefined) {
              mem.q = 0;
              mem.qn = 1;
            }
            if (allowAsyncFfClear && comp.deviceType === 'RSFF_CLK') {
              const pre = getIn('PRE');
              const clr = getIn('CLR');
              if (pre === 0 && clr === 0) {
                mem.q = 1;
                mem.qn = 1;
              } else if (pre === 0) {
                mem.q = 1;
                mem.qn = 0;
              } else if (clr === 0) {
                mem.q = 0;
                mem.qn = 1;
              }
            }
            setOut(comp.id, 'Q', mem.q === 1 ? 1 : 0);
            setOut(comp.id, 'QN', mem.qn === 1 ? 1 : 0);
            break;
          }
          case '74LS93':
          case '74LS90': {
            const mem = componentMemory[comp.id];
            if (allowAsyncFfClear && getIn('MR1') === 1 && getIn('MR2') === 1) {
              mem.count = 0;
            }
            const count = mem.count ?? 0;
            setOut(comp.id, 'Q0', count & 1 ? 1 : 0);
            setOut(comp.id, 'Q1', count & 2 ? 1 : 0);
            setOut(comp.id, 'Q2', count & 4 ? 1 : 0);
            setOut(comp.id, 'Q3', count & 8 ? 1 : 0);
            break;
          }
          case '7493': {
            const mem = componentMemory[comp.id];
            if (allowAsyncFfClear && getIn('R01') === 1 && getIn('R02') === 1) {
              mem.countA = 0;
              mem.countB = 0;
            }
            const a = mem.countA ?? 0;
            const b = mem.countB ?? 0;
            setOut(comp.id, 'QA', a & 1 ? 1 : 0);
            setOut(comp.id, 'QB', b & 1 ? 1 : 0);
            setOut(comp.id, 'QC', b & 2 ? 1 : 0);
            setOut(comp.id, 'QD', b & 4 ? 1 : 0);
            break;
          }
          case '7490': {
            const mem = componentMemory[comp.id];
            if (allowAsyncFfClear) {
              if (getIn('R91') === 1 && getIn('R92') === 1) {
                mem.countA = 1;
                mem.countB = 4; // QD=1, QC=0, QB=0, QA=1 -> 9
              } else if (getIn('R01') === 1 && getIn('R02') === 1) {
                mem.countA = 0;
                mem.countB = 0;
              }
            }
            const a = mem.countA ?? 0;
            const b = mem.countB ?? 0;
            setOut(comp.id, 'QA', a & 1 ? 1 : 0);
            setOut(comp.id, 'QB', b & 1 ? 1 : 0);
            setOut(comp.id, 'QC', b & 2 ? 1 : 0);
            setOut(comp.id, 'QD', b & 4 ? 1 : 0);
            break;
          }
          case '7492': {
            const mem = componentMemory[comp.id];
            if (allowAsyncFfClear && getIn('R01') === 1 && getIn('R02') === 1) {
              mem.countA = 0;
              mem.countB = 0;
            }
            const a = mem.countA ?? 0;
            const b = mem.countB ?? 0; // 0..5 -> mod-3 (QB,QC) + mod-2 (QD)
            const mod3 = b % 3;
            const bitD = b >= 3 ? 1 : 0;
            setOut(comp.id, 'QA', a & 1 ? 1 : 0);
            setOut(comp.id, 'QB', mod3 & 1 ? 1 : 0);
            setOut(comp.id, 'QC', mod3 & 2 ? 1 : 0);
            setOut(comp.id, 'QD', bitD);
            break;
          }
          case '74LS161': {
            const mem = componentMemory[comp.id];
            if (allowAsyncFfClear && getIn('MR') === 0) {
              mem.count = 0;
            }
            const count = mem.count ?? 0;
            const ent = getIn('ENT');
            setOut(comp.id, 'Q0', count & 1 ? 1 : 0);
            setOut(comp.id, 'Q1', count & 2 ? 1 : 0);
            setOut(comp.id, 'Q2', count & 4 ? 1 : 0);
            setOut(comp.id, 'Q3', count & 8 ? 1 : 0);
            setOut(comp.id, 'RCO', count === 15 && ent !== 0 ? 1 : 0);
            break;
          }
          case '74LS47':
          case '7447': {
            const table =
              comp.deviceType === '7447' ? SEG_7447_ACTIVE_HIGH_TABLE : SEG_ACTIVE_HIGH_TABLE;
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
              activeHighSegs = table[15];
            } else if (lt === 0) {
              activeHighSegs = table[8];
            } else if (digit === 0 && rbi === 0) {
              activeHighSegs = table[15];
            } else {
              activeHighSegs = table[digit] ?? table[15];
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
          case '74138': {
            const g1 = getIn('G1') === 'Z' ? 1 : getIn('G1');
            const g2a = getIn('G2A') === 'Z' ? 0 : getIn('G2A');
            const g2b = getIn('G2B') === 'Z' ? 0 : getIn('G2B');
            const a = getIn('A') === 1 ? 1 : 0;
            const b = getIn('B') === 1 ? 2 : 0;
            const c = getIn('C') === 1 ? 4 : 0;
            const sel = a | b | c;
            const en = g1 === 1 && g2a === 0 && g2b === 0;
            for (let idx = 0; idx < 8; idx++) {
              setOut(comp.id, `Y${idx}`, en && idx === sel ? 0 : 1);
            }
            break;
          }
          case '74155': {
            const a = getIn('A') === 1 ? 1 : 0;
            const b = getIn('B') === 1 ? 2 : 0;
            const sel = a | b;
            const en1 = getIn('1C') === 1 && getIn('1G') !== 1;
            const en2 = getIn('2C') === 0 && getIn('2G') !== 1;
            for (let idx = 0; idx < 4; idx++) {
              setOut(comp.id, `1Y${idx}`, en1 && idx === sel ? 0 : 1);
              setOut(comp.id, `2Y${idx}`, en2 && idx === sel ? 0 : 1);
            }
            break;
          }
          case '74153': {
            const a = getIn('A') === 1 ? 1 : 0;
            const b = getIn('B') === 1 ? 2 : 0;
            const sel = a | b;
            const g1 = getIn('1G') === 1 ? 1 : 0;
            const g2 = getIn('2G') === 1 ? 1 : 0;
            setOut(comp.id, '1Y', g1 === 1 ? 0 : getIn(`1C${sel}`));
            setOut(comp.id, '2Y', g2 === 1 ? 0 : getIn(`2C${sel}`));
            break;
          }
          case '7485':
          case '74LS85': {
            const aVal =
              (getIn('A0') === 1 ? 1 : 0) |
              (getIn('A1') === 1 ? 2 : 0) |
              (getIn('A2') === 1 ? 4 : 0) |
              (getIn('A3') === 1 ? 8 : 0);
            const bVal =
              (getIn('B0') === 1 ? 1 : 0) |
              (getIn('B1') === 1 ? 2 : 0) |
              (getIn('B2') === 1 ? 4 : 0) |
              (getIn('B3') === 1 ? 8 : 0);
            if (aVal > bVal) {
              setOut(comp.id, 'QA_GT_B', 1);
              setOut(comp.id, 'QA_EQ_B', 0);
              setOut(comp.id, 'QA_LT_B', 0);
            } else if (aVal < bVal) {
              setOut(comp.id, 'QA_GT_B', 0);
              setOut(comp.id, 'QA_EQ_B', 0);
              setOut(comp.id, 'QA_LT_B', 1);
            } else {
              const gtRaw = getIn('IA_GT_B');
              const eqRaw = getIn('IA_EQ_B');
              const ltRaw = getIn('IA_LT_B');
              const allFloat = gtRaw === 'Z' && eqRaw === 'Z' && ltRaw === 'Z';
              const iGt = gtRaw === 1;
              const iEq = allFloat ? true : eqRaw === 1;
              const iLt = ltRaw === 1;
              if (iEq) {
                setOut(comp.id, 'QA_GT_B', 0);
                setOut(comp.id, 'QA_EQ_B', 1);
                setOut(comp.id, 'QA_LT_B', 0);
              } else if (iGt && !iLt) {
                setOut(comp.id, 'QA_GT_B', 1);
                setOut(comp.id, 'QA_EQ_B', 0);
                setOut(comp.id, 'QA_LT_B', 0);
              } else if (!iGt && iLt) {
                setOut(comp.id, 'QA_GT_B', 0);
                setOut(comp.id, 'QA_EQ_B', 0);
                setOut(comp.id, 'QA_LT_B', 1);
              } else if (!iGt && !iLt) {
                setOut(comp.id, 'QA_GT_B', 1);
                setOut(comp.id, 'QA_EQ_B', 0);
                setOut(comp.id, 'QA_LT_B', 1);
              } else {
                setOut(comp.id, 'QA_GT_B', 0);
                setOut(comp.id, 'QA_EQ_B', 0);
                setOut(comp.id, 'QA_LT_B', 0);
              }
            }
            break;
          }
          case '74147':
          case '74LS147': {
            let activeDec = 0;
            for (let i = 9; i >= 1; i--) {
              if (getIn(`I${i}`) === 0) {
                activeDec = i;
                break;
              }
            }
            setOut(comp.id, 'Q0', activeDec & 1 ? 0 : 1);
            setOut(comp.id, 'Q1', activeDec & 2 ? 0 : 1);
            setOut(comp.id, 'Q2', activeDec & 4 ? 0 : 1);
            setOut(comp.id, 'Q3', activeDec & 8 ? 0 : 1);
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
          case '4008': {
            const aVal =
              (getIn('A1') === 1 ? 1 : 0) |
              (getIn('A2') === 1 ? 2 : 0) |
              (getIn('A3') === 1 ? 4 : 0) |
              (getIn('A4') === 1 ? 8 : 0);
            const bVal =
              (getIn('B1') === 1 ? 1 : 0) |
              (getIn('B2') === 1 ? 2 : 0) |
              (getIn('B3') === 1 ? 4 : 0) |
              (getIn('B4') === 1 ? 8 : 0);
            const ciVal = getIn('CI') === 1 ? 1 : 0;
            const sum = aVal + bVal + ciVal;
            setOut(comp.id, 'S1', sum & 1 ? 1 : 0);
            setOut(comp.id, 'S2', sum & 2 ? 1 : 0);
            setOut(comp.id, 'S3', sum & 4 ? 1 : 0);
            setOut(comp.id, 'S4', sum & 8 ? 1 : 0);
            setOut(comp.id, 'CO', sum >= 16 ? 1 : 0);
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

    // Prevent level-sensitive gate-level JK latches (e.g. 4x 7410) from collapsing to (1,1)
    // due to intra-tick race-around when J=1, K=1, CLK=1: evaluate steering gates once against prevSnapshot.
    if (!allowAsyncFfClear && prevSnapshot) {
      const NAND_TYPES = new Set(['NAND', 'NAND_3', '7400', '74LS00', '7410', '4011']);
      const TTL_TYPES = new Set(['7400', '7410']);
      const nandGates = components.filter((c) => NAND_TYPES.has(c.deviceType));
      const outNetToGate = new Map<number, PlacedComponent>();
      for (const g of nandGates) {
        const n = graph.pinToNet.get(pinKey(g.id, 'Q'));
        if (n !== undefined) outNetToGate.set(n, g);
      }

      const gateDrivers = (g: PlacedComponent): PlacedComponent[] => {
        const def = getDeviceDef(g.deviceType);
        if (!def) return [];
        const res: PlacedComponent[] = [];
        for (const p of def.pins) {
          if (p.direction !== 'input') continue;
          const net = graph.pinToNet.get(pinKey(g.id, p.id));
          if (net !== undefined) {
            const drv = outNetToGate.get(net);
            if (drv) res.push(drv);
          }
        }
        return res;
      };

      const isToggled = new Set<string>();
      for (let i = 0; i < nandGates.length; i++) {
        const l1 = nandGates[i];
        if (isToggled.has(l1.id)) continue;
        const l1Out = drivenOutputs.get(pinKey(l1.id, 'Q'));
        const l1Prev = prevPinLevels[pinKey(l1.id, 'Q')];
        if (l1Out !== 1 || (l1Prev !== 0 && l1Prev !== 1)) continue;

        const l1Drvs = gateDrivers(l1);
        for (let j = i + 1; j < nandGates.length; j++) {
          const l2 = nandGates[j];
          if (isToggled.has(l2.id)) continue;
          const l2Out = drivenOutputs.get(pinKey(l2.id, 'Q'));
          const l2Prev = prevPinLevels[pinKey(l2.id, 'Q')];
          if (l2Out !== 1 || (l2Prev !== 0 && l2Prev !== 1) || l1Prev === l2Prev) continue;

          const l2Drvs = gateDrivers(l2);
          // Must be mutually cross-coupled (L1 reads L2 and L2 reads L1)
          if (!l1Drvs.some((d) => d.id === l2.id) || !l2Drvs.some((d) => d.id === l1.id)) continue;

          // Find steering gate G1 -> L1 (reading L2) and G2 -> L2 (reading L1)
          const g1 = l1Drvs.find((d) => d.id !== l2.id && gateDrivers(d).some((gd) => gd.id === l2.id));
          const g2 = l2Drvs.find((d) => d.id !== l1.id && gateDrivers(d).some((gd) => gd.id === l1.id));
          if (!g1 || !g2 || g1.id === g2.id) continue;

          // Ensure all other inputs to L1 and L2 (e.g. ~PR, ~CLR) are currently HIGH (1)
          const otherInputsHigh = (latch: PlacedComponent, partner: PlacedComponent, steer: PlacedComponent) => {
            const def = getDeviceDef(latch.deviceType);
            if (!def) return false;
            const partnerNet = graph.pinToNet.get(pinKey(partner.id, 'Q'));
            const steerNet = graph.pinToNet.get(pinKey(steer.id, 'Q'));
            for (const p of def.pins) {
              if (p.direction !== 'input') continue;
              const n = graph.pinToNet.get(pinKey(latch.id, p.id));
              if (n === partnerNet || n === steerNet) continue;
              const lv = currentPinLevels[pinKey(latch.id, p.id)] ?? 'Z';
              const eff = TTL_TYPES.has(latch.deviceType) && lv === 'Z' ? 1 : lv;
              if (eff !== 1) return false;
            }
            return true;
          };
          if (!otherInputsHigh(l1, l2, g1) || !otherInputsHigh(l2, l1, g2)) continue;

          // Evaluate G1 and G2 using prevPinLevels on the feedback net from L2 / L1
          const evalSteer = (steer: PlacedComponent, feedbackLatch: PlacedComponent): LogicLevel => {
            const def = getDeviceDef(steer.deviceType);
            if (!def) return 'Z';
            const fbNet = graph.pinToNet.get(pinKey(feedbackLatch.id, 'Q'));
            const fbPrev = prevPinLevels[pinKey(feedbackLatch.id, 'Q')];
            const bools = def.pins
              .filter((p) => p.direction === 'input')
              .map((p) => {
                const n = graph.pinToNet.get(pinKey(steer.id, p.id));
                const lv = n === fbNet ? fbPrev : (currentPinLevels[pinKey(steer.id, p.id)] ?? 'Z');
                if (TTL_TYPES.has(steer.deviceType) && lv === 'Z') return true;
                return toBool(lv);
              });
            return evalNand(bools);
          };

          const s1 = evalSteer(g1, l2);
          const s2 = evalSteer(g2, l1);
          if ((s1 === 0 && s2 === 1) || (s1 === 1 && s2 === 0)) {
            frozenSteerOutputs.set(pinKey(g1.id, 'Q'), s1);
            frozenSteerOutputs.set(pinKey(g2.id, 'Q'), s2);
            drivenOutputs.set(pinKey(g1.id, 'Q'), s1);
            drivenOutputs.set(pinKey(g2.id, 'Q'), s2);
            drivenOutputs.set(pinKey(l1.id, 'Q'), s1 === 0 ? 1 : 0);
            drivenOutputs.set(pinKey(l2.id, 'Q'), s2 === 0 ? 1 : 0);
            isToggled.add(l1.id);
            isToggled.add(l2.id);
            netValues = resolveNets();
          }
        }
      }
    }

    return netValues;
  };

  // Phase 1: Settle combinational gates using current sequential states BEFORE edge detection
  runCombinationalSettle(false);

  // Phase 2: Edge detection & ripple-clock cascade propagation for sequential components
  let edgeBaselineLevels: Record<string, LogicLevel> = { ...prevPinLevels };
  for (let cascadePass = 0; cascadePass < 8; cascadePass++) {
    let seqChanged = false;
    for (const comp of components) {
      const mem = componentMemory[comp.id];
      const readIn = (pid: string): LogicLevel => currentPinLevels[pinKey(comp.id, pid)] ?? 'Z';
      const prevIn = (pid: string): LogicLevel => edgeBaselineLevels[pinKey(comp.id, pid)] ?? 'Z';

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
            if (mem.q !== nextQ || mem.qn !== (nextQ === 1 ? 0 : 1)) seqChanged = true;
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
            if (mem.q !== dVal || mem.qn !== (dVal === 1 ? 0 : 1)) seqChanged = true;
            mem.q = dVal;
            mem.qn = dVal === 1 ? 0 : 1;
          } else if (mem.q === undefined) {
            mem.q = 0;
            mem.qn = 1;
          }
        }
      } else if (comp.deviceType === 'RSFF_CLK') {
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
        } else if (readIn('CLK') === 1) {
          const s = readIn('S') === 1;
          const r = readIn('R') === 1;
          if (s && r) {
            mem.q = 1;
            mem.qn = 1;
          } else if (s) {
            mem.q = 1;
            mem.qn = 0;
          } else if (r) {
            mem.q = 0;
            mem.qn = 1;
          } else if (mem.q === undefined) {
            mem.q = 0;
            mem.qn = 1;
          }
        } else if (mem.q === undefined) {
          mem.q = 0;
          mem.qn = 1;
        }
      } else if (comp.deviceType === 'D_FF') {
        const clkNow = readIn('CLK');
        const clkBefore = prevIn('CLK');
        if (clkBefore === 0 && clkNow === 1) {
          const dVal = readIn('D') === 1 ? 1 : 0;
          if (mem.q !== dVal || mem.qn !== (dVal === 1 ? 0 : 1)) seqChanged = true;
          mem.q = dVal;
          mem.qn = dVal === 1 ? 0 : 1;
        } else if (mem.q === undefined) {
          mem.q = 0;
          mem.qn = 1;
        }
      } else if (
        comp.deviceType === '74LS76' ||
        comp.deviceType === '7476' ||
        comp.deviceType === '7473' ||
        comp.deviceType === '74106' ||
        comp.deviceType === '74107' ||
        comp.deviceType === '74109'
      ) {
        const noPre = comp.deviceType === '7473' || comp.deviceType === '74107';
        const is74109 = comp.deviceType === '74109';
        const pre = noPre ? 1 : readIn('PRE');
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
          const activeEdge = is74109
            ? clkBefore === 0 && clkNow === 1
            : clkBefore === 1 && clkNow === 0;
          if (activeEdge) {
            const jRaw = readIn('J');
            const j = jRaw === 1 || jRaw === 'Z' ? 1 : 0;
            // 74109 has active-low ~K input (KN): K_eff = NOT(~K); open TTL input floats HIGH (1) -> K_eff = 0
            const k = is74109
              ? (() => {
                  const knRaw = readIn('KN');
                  const kn = knRaw === 1 || knRaw === 'Z' ? 1 : 0;
                  return kn === 0 ? 1 : 0;
                })()
              : (() => {
                  const kRaw = readIn('K');
                  return kRaw === 1 || kRaw === 'Z' ? 1 : 0;
                })();
            let nextQ = currentQ;
            if (j === 1 && k === 0) nextQ = 1;
            else if (j === 0 && k === 1) nextQ = 0;
            else if (j === 1 && k === 1) nextQ = currentQ === 1 ? 0 : 1;
            if (mem.q !== nextQ || mem.qn !== (nextQ === 1 ? 0 : 1)) seqChanged = true;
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
            seqChanged = true;
          }
        }
      } else if (
        comp.deviceType === '7493' ||
        comp.deviceType === '7490' ||
        comp.deviceType === '7492'
      ) {
        const r0 = readIn('R01') === 1 && readIn('R02') === 1;
        const r9 = comp.deviceType === '7490' && readIn('R91') === 1 && readIn('R92') === 1;
        if (mem.countA === undefined) mem.countA = 0;
        if (mem.countB === undefined) mem.countB = 0;
        if (r9) {
          mem.countA = 1;
          mem.countB = 4;
        } else if (r0) {
          mem.countA = 0;
          mem.countB = 0;
        } else {
          const ckaNow = readIn('CKA');
          const ckaBefore = prevIn('CKA');
          if (ckaBefore === 1 && ckaNow === 0) {
            mem.countA = mem.countA ? 0 : 1;
            seqChanged = true;
          }
          const ckbNow = readIn('CKB');
          const ckbBefore = prevIn('CKB');
          const modB = comp.deviceType === '7490' ? 5 : comp.deviceType === '7492' ? 6 : 8;
          if (ckbBefore === 1 && ckbNow === 0) {
            mem.countB = (mem.countB + 1) % modB;
            seqChanged = true;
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
            seqChanged = true;
          }
        }
      }
    }

    edgeBaselineLevels = { ...currentPinLevels };
    if (!seqChanged) break;
    runCombinationalSettle(true);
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
    } else if (comp.deviceType === 'DC_VOLTMETER' || comp.deviceType === 'DC_AMMETER') {
      const compMap = new Map(components.map((c) => [c.id, c]));
      const inspectNet = (netId: number | undefined, level: LogicLevel) => {
        if (netId === undefined || (level !== 0 && level !== 1)) {
          return { family: 'none' as 'rail' | 'ttl' | 'cmos' | 'none', loadOhms: null as number | null, hasLed: false };
        }
        const pkeys = graph.netPins.get(netId) ?? [];
        let family: 'rail' | 'ttl' | 'cmos' | 'none' = 'none';
        for (const pk of pkeys) {
          const cid = pk.split(':')[0];
          const drvComp = compMap.get(cid);
          if (!drvComp) continue;
          const dt = drvComp.deviceType;
          const def = getDeviceDef(dt);
          const pDef = def?.pins.find((p) => pinKey(cid, p.id) === pk);
          if (dt === 'POWER' || dt === 'GROUND' || dt === 'GEN_DC' || dt === 'LOGICSTATE') {
            family = 'rail';
            break;
          }
          if (pDef && pDef.direction === 'output') {
            if (dt.startsWith('40')) family = 'cmos';
            else if (dt.startsWith('74')) family = 'ttl';
            else family = 'rail';
          }
        }
        // Check for resistive or LED load from this net to GROUND (0)
        let loadOhms: number | null = null;
        let hasLed = false;
        for (const r of resistors) {
          const n1 = graph.pinToNet.get(pinKey(r.id, '1'));
          const n2 = graph.pinToNet.get(pinKey(r.id, '2'));
          const otherNet = n1 === netId ? n2 : n2 === netId ? n1 : undefined;
          if (otherNet === undefined) continue;
          const otherVal = netValues.get(otherNet);
          if (otherVal === 0) {
            loadOhms = parseResistorOhms(r.value);
            break;
          }
          // Check if resistor feeds an LED whose cathode is at 0
          for (const led of components) {
            if (!led.deviceType.startsWith('LED')) continue;
            if (graph.pinToNet.get(pinKey(led.id, 'A')) === otherNet && (currentPinLevels[pinKey(led.id, 'K')] ?? 'Z') === 0) {
              loadOhms = parseResistorOhms(r.value);
              hasLed = true;
              break;
            }
          }
        }
        return { family, loadOhms, hasLed };
      };

      const computeNetMv = (pid: string): { mv: number; connected: boolean; family: string; loadOhms: number | null; hasLed: boolean } => {
        const lvl = readIn(pid);
        if (lvl !== 0 && lvl !== 1) return { mv: 0, connected: false, family: 'none', loadOhms: null, hasLed: false };
        const netId = graph.pinToNet.get(pinKey(comp.id, pid));
        const info = inspectNet(netId, lvl);
        if (lvl === 0) {
          const v = info.family === 'ttl' ? 200 : info.family === 'cmos' ? 20 : 0;
          return { mv: v, connected: true, ...info };
        }
        if (info.family === 'rail') return { mv: 5000, connected: true, ...info };
        if (info.family === 'cmos') {
          const v = info.loadOhms !== null ? Math.round((5000 * info.loadOhms) / (info.loadOhms + 150)) : 4980;
          return { mv: v, connected: true, ...info };
        }
        // TTL totem-pole VOH (~3.60V unloaded, ~130 ohm internal pull-up resistance)
        let v = 3600;
        if (info.loadOhms !== null) {
          v = info.hasLed
            ? 1800 + Math.round(((3600 - 1800) * info.loadOhms) / (info.loadOhms + 130))
            : Math.round((3600 * info.loadOhms) / (info.loadOhms + 130));
        }
        return { mv: v, connected: true, ...info };
      };

      if (comp.deviceType === 'DC_VOLTMETER') {
        const pInfo = computeNetMv('POS');
        const neg = readIn('NEG');
        const nInfo = computeNetMv('NEG');
        if (pInfo.connected && nInfo.connected) {
          mem.mv = pInfo.mv - nInfo.mv;
          mem.valid = 1;
        } else if (pInfo.connected) {
          mem.mv = pInfo.mv;
          mem.valid = neg === 'Z' ? 0 : 1;
        } else {
          mem.mv = 0;
          mem.valid = 0;
        }
      } else {
        // DC_AMMETER (bridges POS and NEG)
        const pInfo = computeNetMv('POS');
        const pos = readIn('POS');
        if (pInfo.loadOhms !== null && pos === 1) {
          const vEff = pInfo.hasLed ? Math.max(0, pInfo.mv - 1800) : pInfo.mv;
          mem.ua = Math.round((vEff / pInfo.loadOhms) * 1000);
        } else if (pInfo.family === 'cmos') {
          mem.ua = pos === 1 || pos === 0 ? 1 : 0;
        } else if (pInfo.family === 'ttl') {
          mem.ua = pos === 0 ? 1600 : pos === 1 ? 40 : 0;
        } else {
          mem.ua = pos === 1 ? 12400 : 0;
        }
      }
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
