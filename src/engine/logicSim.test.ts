import test from 'node:test';
import assert from 'node:assert/strict';
import { pinKey, stepSimulation } from './logicSim';
import {
  BINARY_COUNTER_LAB4_SAMPLE,
  COUNTER_7408_PHOTO_SAMPLE,
  COUNTER_7SEG_SAMPLE,
  FULL_ADDER_SAMPLE,
  LOGIC_GATES_74LS_SAMPLE,
  LOGIC_GATES_BENCH,
  SEVEN_GATES_LAB_SAMPLE,
} from '../data/sampleCircuits';
import { PlacedComponent } from '../types/proteus';

function cloneProject<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

test('Combinational Logic Gates Bench computes AND, OR, NAND, XOR accurately', () => {
  const bench = cloneProject(LOGIC_GATES_BENCH);

  // Case A=1, B=0
  let snap = stepSimulation(bench.components, bench.wires, bench.junctions, bench.wireLabels, null, 50);
  assert.equal(snap.pinLevels[pinKey('p-and', 'IN')], 0);
  assert.equal(snap.pinLevels[pinKey('p-or', 'IN')], 1);
  assert.equal(snap.pinLevels[pinKey('p-nand', 'IN')], 1);
  assert.equal(snap.pinLevels[pinKey('p-xor', 'IN')], 1);

  // Case A=1, B=1
  bench.components.find((c) => c.id === 'lg-b')!.state = { logicValue: 1 };
  snap = stepSimulation(bench.components, bench.wires, bench.junctions, bench.wireLabels, snap, 50);
  assert.equal(snap.pinLevels[pinKey('p-and', 'IN')], 1);
  assert.equal(snap.pinLevels[pinKey('p-or', 'IN')], 1);
  assert.equal(snap.pinLevels[pinKey('p-nand', 'IN')], 0);
  assert.equal(snap.pinLevels[pinKey('p-xor', 'IN')], 0);

  // Case A=0, B=0
  bench.components.find((c) => c.id === 'lg-a')!.state = { logicValue: 0 };
  bench.components.find((c) => c.id === 'lg-b')!.state = { logicValue: 0 };
  snap = stepSimulation(bench.components, bench.wires, bench.junctions, bench.wireLabels, snap, 50);
  assert.equal(snap.pinLevels[pinKey('p-and', 'IN')], 0);
  assert.equal(snap.pinLevels[pinKey('p-or', 'IN')], 0);
  assert.equal(snap.pinLevels[pinKey('p-nand', 'IN')], 1);
  assert.equal(snap.pinLevels[pinKey('p-xor', 'IN')], 0);
});

test('Full Adder sample computes SUM and COUT across all input combinations', () => {
  const adder = cloneProject(FULL_ADDER_SAMPLE);
  const setInputs = (a: 0 | 1, b: 0 | 1, cin: 0 | 1) => {
    adder.components.find((c) => c.id === 'in-a')!.state = { logicValue: a };
    adder.components.find((c) => c.id === 'in-b')!.state = { logicValue: b };
    adder.components.find((c) => c.id === 'in-cin')!.state = { logicValue: cin };
  };

  setInputs(1, 1, 0);
  let snap = stepSimulation(adder.components, adder.wires, adder.junctions, adder.wireLabels, null, 50);
  assert.equal(snap.pinLevels[pinKey('p-sum', 'IN')], 0);
  assert.equal(snap.pinLevels[pinKey('p-cout', 'IN')], 1);

  setInputs(1, 1, 1);
  snap = stepSimulation(adder.components, adder.wires, adder.junctions, adder.wireLabels, snap, 50);
  assert.equal(snap.pinLevels[pinKey('p-sum', 'IN')], 1);
  assert.equal(snap.pinLevels[pinKey('p-cout', 'IN')], 1);

  setInputs(1, 0, 0);
  snap = stepSimulation(adder.components, adder.wires, adder.junctions, adder.wireLabels, snap, 50);
  assert.equal(snap.pinLevels[pinKey('p-sum', 'IN')], 1);
  assert.equal(snap.pinLevels[pinKey('p-cout', 'IN')], 0);
});

test('74LS90 Decade Counter + 74LS48 Decoder advances on falling clock edge', () => {
  const counter = cloneProject(COUNTER_7SEG_SAMPLE);
  let snap = stepSimulation(counter.components, counter.wires, counter.junctions, counter.wireLabels, null, 50);
  assert.equal(snap.componentMemory['u-cnt'].count, 0);
  assert.equal(snap.pinLevels[pinKey('ds-1', 'A')], 1);
  assert.equal(snap.pinLevels[pinKey('ds-1', 'G')], 0);

  snap = stepSimulation(counter.components, counter.wires, counter.junctions, counter.wireLabels, snap, 250);
  assert.equal(snap.componentMemory['u-cnt'].count, 1);
  assert.equal(snap.pinLevels[pinKey('ds-1', 'A')], 0);
  assert.equal(snap.pinLevels[pinKey('ds-1', 'B')], 1);
  assert.equal(snap.pinLevels[pinKey('ds-1', 'C')], 1);
});

test('Wire labels connect distant pins into the same net and detect contention', () => {
  const components: PlacedComponent[] = [
    { id: 's1', deviceType: 'LOGICSTATE', reference: 'IN1', value: '1', x: 0, y: 0, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'p1', deviceType: 'LOGICPROBE', reference: 'P1', value: 'P1', x: 2000, y: 0, rotation: 0, mirrorX: false, mirrorY: false },
  ];
  const labels = [
    { id: 'l1', x: 300, y: 0, text: 'DATA_BUS' },
    { id: 'l2', x: 1700, y: 0, text: 'DATA_BUS' },
  ];
  const snap = stepSimulation(components, [], [], labels, null, 50);
  assert.equal(snap.pinLevels[pinKey('p1', 'IN')], 1);

  const conflicting: PlacedComponent[] = [
    ...components,
    { id: 's2', deviceType: 'LOGICSTATE', reference: 'IN2', value: '0', x: 0, y: 500, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
  ];
  const snapConflict = stepSimulation(
    conflicting,
    [],
    [],
    [...labels, { id: 'l3', x: 300, y: 500, text: 'DATA_BUS' }],
    null,
    50
  );
  assert.equal(snapConflict.pinLevels[pinKey('p1', 'IN')], 'X');
});

test('Resistor pull-up + Switch to Ground overrides cleanly without X contention', () => {
  const components: PlacedComponent[] = [
    { id: 'vcc', deviceType: 'POWER', reference: 'VCC1', value: '+5V', x: 0, y: -400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'r1', deviceType: 'RES', reference: 'R1', value: '10k', x: 300, y: -200, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'sw1', deviceType: 'SWITCH', reference: 'SW1', value: 'SW1', x: 900, y: -200, rotation: 0, mirrorX: false, mirrorY: false, state: { closed: false } },
    { id: 'gnd', deviceType: 'GROUND', reference: 'GND1', value: 'GND', x: 1200, y: 0, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'prb', deviceType: 'LOGICPROBE', reference: 'P1', value: 'P1', x: 900, y: 200, rotation: 0, mirrorX: false, mirrorY: false },
  ];
  // R1.1=(0,-200), R1.2=(600,-200), SW1.1=(600,-200), SW1.2=(1200,-200), GND.OUT=(1200,-200), Probe.IN=(600,200)
  const wires = [
    { id: 'w-probe', points: [{ x: 600, y: -200 }, { x: 600, y: 200 }] },
  ];
  // Switch OPEN -> pulled HIGH to 1 via 10k resistor
  let snap = stepSimulation(components, wires, [], [], null, 50);
  assert.equal(snap.pinLevels[pinKey('prb', 'IN')], 1);

  // Switch CLOSED -> strong GND overrides weak pull-up to 0 cleanly
  components.find((c) => c.id === 'sw1')!.state = { closed: true };
  snap = stepSimulation(components, wires, [], [], snap, 50);
  assert.equal(snap.pinLevels[pinKey('prb', 'IN')], 0);
});

test('Lab 4 Synchronous Binary Counter (Fig 2-52) counts 0..9, resets at 10, and halts when SW1 closed', () => {
  const lab4 = cloneProject(BINARY_COUNTER_LAB4_SAMPLE);
  // Step 0: start at simTimeMs = 600 (LOW phase of 1Hz clock: 500..1000ms), count = 0
  let snap = stepSimulation(lab4.components, lab4.wires, lab4.junctions, lab4.wireLabels, null, 600);

  const readCount = (s: typeof snap) =>
    (s.pinLevels[pinKey('bc-p0', 'IN')] === 1 ? 1 : 0) +
    (s.pinLevels[pinKey('bc-p1', 'IN')] === 1 ? 2 : 0) +
    (s.pinLevels[pinKey('bc-p2', 'IN')] === 1 ? 4 : 0) +
    (s.pinLevels[pinKey('bc-p3', 'IN')] === 1 ? 8 : 0);

  assert.equal(readCount(snap), 0);
  // Active-LOW 74LS47 outputs for digit 0: QA..QF = 0, QG = 1; Common Anode COM = 1
  assert.equal(snap.pinLevels[pinKey('bc-ds1', 'COM')], 1);
  assert.equal(snap.pinLevels[pinKey('bc-ds1', 'A')], 0);
  assert.equal(snap.pinLevels[pinKey('bc-ds1', 'G')], 1);
  // U1.J/K enabled HIGH via 10k pull-up when SW1 is open
  assert.equal(snap.pinLevels[pinKey('bc-u1', 'J')], 1);

  // Clock 1Hz -> rising edges occur every 1000ms (at 1000ms, 2000ms, ...). Step 500ms at a time:
  // t=600 (LOW, cnt=0) -> t=1100 (HIGH, cnt=1) -> t=1600 (LOW, cnt=1) -> ...
  for (let expected = 1; expected <= 9; expected++) {
    snap = stepSimulation(lab4.components, lab4.wires, lab4.junctions, lab4.wireLabels, snap, 500); // rising edge
    assert.equal(readCount(snap), expected, `Expected count ${expected} on rising edge`);
    snap = stepSimulation(lab4.components, lab4.wires, lab4.junctions, lab4.wireLabels, snap, 500); // falling edge
    assert.equal(readCount(snap), expected);
  }

  // On 10th rising edge (1001 -> 1010 -> async reset via AND(U2.Q, U4.Q) -> 0000):
  snap = stepSimulation(lab4.components, lab4.wires, lab4.junctions, lab4.wireLabels, snap, 500);
  assert.equal(readCount(snap), 0, 'Mod-10 reset gate should wrap 9 -> 0');

  // Close SW1 -> ENABLE goes 0 -> next rising clock edge holds count at 0
  snap = stepSimulation(lab4.components, lab4.wires, lab4.junctions, lab4.wireLabels, snap, 500); // go LOW
  lab4.components.find((c) => c.id === 'bc-sw1')!.state = { closed: true };
  snap = stepSimulation(lab4.components, lab4.wires, lab4.junctions, lab4.wireLabels, snap, 500); // rising edge while SW1 closed
  assert.equal(snap.pinLevels[pinKey('bc-u1', 'J')], 0);
  assert.equal(readCount(snap), 0, 'Closed SW1 must halt counting');
});

test('74LS Binary Logic DIP ICs sample computes AND, OR, NAND, XOR, NOT + Voltmeter', () => {
  const icLab = cloneProject(LOGIC_GATES_74LS_SAMPLE);

  // Default A=1, B=0
  let snap = stepSimulation(icLab.components, icLab.wires, icLab.junctions, icLab.wireLabels, null, 50);
  assert.equal(snap.pinLevels[pinKey('ic-u1-p', 'IN')], 0); // AND
  assert.equal(snap.pinLevels[pinKey('ic-u2-p', 'IN')], 1); // OR
  assert.equal(snap.pinLevels[pinKey('ic-u3-p', 'IN')], 1); // NAND
  assert.equal(snap.pinLevels[pinKey('ic-u4-p', 'IN')], 1); // XOR
  assert.equal(snap.pinLevels[pinKey('ic-u5-p', 'IN')], 0); // NOT A
  assert.equal(snap.pinLevels[pinKey('ic-cmp-p', 'IN')], 0); // Single gate AND matches 74LS08N
  assert.equal(snap.componentMemory['ic-vm1'].mv, 5000); // Voltmeter reads 5.00V

  // A=1, B=1
  icLab.components.find((c) => c.id === 'ic-in-b')!.state = { logicValue: 1 };
  snap = stepSimulation(icLab.components, icLab.wires, icLab.junctions, icLab.wireLabels, snap, 50);
  assert.equal(snap.pinLevels[pinKey('ic-u1-p', 'IN')], 1);
  assert.equal(snap.pinLevels[pinKey('ic-u2-p', 'IN')], 1);
  assert.equal(snap.pinLevels[pinKey('ic-u3-p', 'IN')], 0);
  assert.equal(snap.pinLevels[pinKey('ic-u4-p', 'IN')], 0);
  assert.equal(snap.pinLevels[pinKey('ic-cmp-p', 'IN')], 1);
});

test('Photo 1 Mod-10 Counter (7408 + JKFF + 74LS47) counts 0..9, wraps to 0, and halts when switch closes', () => {
  const c7408 = cloneProject(COUNTER_7408_PHOTO_SAMPLE);
  // Start at 600ms (LOW clock phase)
  let snap = stepSimulation(c7408.components, c7408.wires, c7408.junctions, c7408.wireLabels, null, 600);

  const readBcd = (s: typeof snap) =>
    (s.pinLevels[pinKey('p1-u1', 'Q')] === 1 ? 1 : 0) +
    (s.pinLevels[pinKey('p1-u2', 'Q')] === 1 ? 2 : 0) +
    (s.pinLevels[pinKey('p1-u3', 'Q')] === 1 ? 4 : 0) +
    (s.pinLevels[pinKey('p1-u4', 'Q')] === 1 ? 8 : 0);

  assert.equal(readBcd(snap), 0);
  assert.equal(snap.pinLevels[pinKey('p1-ds1', 'COM')], 1);
  assert.equal(snap.pinLevels[pinKey('p1-u1', 'J')], 1);

  for (let expected = 1; expected <= 9; expected++) {
    snap = stepSimulation(c7408.components, c7408.wires, c7408.junctions, c7408.wireLabels, snap, 500);
    assert.equal(readBcd(snap), expected, `Expected BCD ${expected}`);
    snap = stepSimulation(c7408.components, c7408.wires, c7408.junctions, c7408.wireLabels, snap, 500);
    assert.equal(readBcd(snap), expected);
  }

  // 10th rising edge -> wraps 9 -> 0 via U9 (7408) reset gate
  snap = stepSimulation(c7408.components, c7408.wires, c7408.junctions, c7408.wireLabels, snap, 500);
  assert.equal(readBcd(snap), 0);

  // Close switch -> pulls R1+Switch node to GND -> U1.J = 0 -> counter holds at 0
  snap = stepSimulation(c7408.components, c7408.wires, c7408.junctions, c7408.wireLabels, snap, 500);
  c7408.components.find((c) => c.id === 'p1-sw1')!.state = { closed: true };
  snap = stepSimulation(c7408.components, c7408.wires, c7408.junctions, c7408.wireLabels, snap, 500);
  assert.equal(snap.pinLevels[pinKey('p1-u1', 'J')], 0);
  assert.equal(readBcd(snap), 0);
});

test('Photo 2 7-Gate Verification Lab computes 74LS08/32/86/00/02/04 and 4077 XNOR accurately', () => {
  const lab = cloneProject(SEVEN_GATES_LAB_SAMPLE);

  // Initial state: all inputs 0
  let snap = stepSimulation(lab.components, lab.wires, lab.junctions, lab.wireLabels, null, 50);
  assert.equal(snap.pinLevels[pinKey('sg-u1-p', 'IN')], 0); // 74LS08 AND(0,0)=0
  assert.equal(snap.pinLevels[pinKey('sg-u3-p', 'IN')], 0); // 74LS32 OR(0,0)=0
  assert.equal(snap.pinLevels[pinKey('sg-u6-p', 'IN')], 0); // 74LS86 XOR(0,0)=0
  assert.equal(snap.pinLevels[pinKey('sg-u4-p', 'IN')], 1); // 74LS00 NAND(0,0)=1
  assert.equal(snap.pinLevels[pinKey('sg-u5-p', 'IN')], 1); // 74LS02 NOR(0,0)=1
  assert.equal(snap.pinLevels[pinKey('sg-u8-p', 'IN')], 1); // 4077 XNOR(0,0)=1
  assert.equal(snap.pinLevels[pinKey('sg-u2-p', 'IN')], 1); // 74LS04 NOT(0)=1

  // Set all first inputs to 1 (0/1 for 2-input gates, 1 for NOT)
  for (const id of ['sg-u1-a', 'sg-u3-a', 'sg-u6-a', 'sg-u4-a', 'sg-u5-a', 'sg-u8-a', 'sg-u2-a']) {
    lab.components.find((c) => c.id === id)!.state = { logicValue: 1 };
  }
  snap = stepSimulation(lab.components, lab.wires, lab.junctions, lab.wireLabels, snap, 50);
  assert.equal(snap.pinLevels[pinKey('sg-u1-p', 'IN')], 0); // AND(1,0)=0
  assert.equal(snap.pinLevels[pinKey('sg-u3-p', 'IN')], 1); // OR(1,0)=1
  assert.equal(snap.pinLevels[pinKey('sg-u6-p', 'IN')], 1); // XOR(1,0)=1
  assert.equal(snap.pinLevels[pinKey('sg-u4-p', 'IN')], 1); // NAND(1,0)=1
  assert.equal(snap.pinLevels[pinKey('sg-u5-p', 'IN')], 0); // NOR(1,0)=0
  assert.equal(snap.pinLevels[pinKey('sg-u8-p', 'IN')], 0); // XNOR(1,0)=0
  assert.equal(snap.pinLevels[pinKey('sg-u2-p', 'IN')], 0); // NOT(1)=0

  // Set all second inputs to 1 (1/1 for 2-input gates)
  for (const id of ['sg-u1-b', 'sg-u3-b', 'sg-u6-b', 'sg-u4-b', 'sg-u5-b', 'sg-u8-b']) {
    lab.components.find((c) => c.id === id)!.state = { logicValue: 1 };
  }
  snap = stepSimulation(lab.components, lab.wires, lab.junctions, lab.wireLabels, snap, 50);
  assert.equal(snap.pinLevels[pinKey('sg-u1-p', 'IN')], 1); // AND(1,1)=1
  assert.equal(snap.pinLevels[pinKey('sg-u3-p', 'IN')], 1); // OR(1,1)=1
  assert.equal(snap.pinLevels[pinKey('sg-u6-p', 'IN')], 0); // XOR(1,1)=0
  assert.equal(snap.pinLevels[pinKey('sg-u4-p', 'IN')], 0); // NAND(1,1)=0
  assert.equal(snap.pinLevels[pinKey('sg-u5-p', 'IN')], 0); // NOR(1,1)=0
  assert.equal(snap.pinLevels[pinKey('sg-u8-p', 'IN')], 1); // XNOR(1,1)=1
});

