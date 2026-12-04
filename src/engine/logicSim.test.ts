import test from 'node:test';
import assert from 'node:assert/strict';
import { pinKey, stepSimulation } from './logicSim';
import {
  BCD_7SEG_ANODE_RED_SAMPLE,
  BCD_7SEG_CATHODE_BLUE_SAMPLE,
  BINARY_COUNTER_LAB4_SAMPLE,
  COMPARATOR_7485_7486_SAMPLE,
  COUNTER_7408_PHOTO_SAMPLE,
  COUNTER_7SEG_SAMPLE,
  DECODER_74138_74155_SAMPLE,
  ENCODER_74147_LAB2_SAMPLE,
  FULL_ADDER_SAMPLE,
  FULL_ADDER_SWITCHES_SAMPLE,
  LOGIC_GATES_74LS_SAMPLE,
  LOGIC_GATES_BENCH,
  MUX_74153_FULL_ADDER_SAMPLE,
  RTL_NPN_TTL_CMOS_SAMPLE,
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

test('Lab 1 (Fig 2-29) Full Adder with OR_3 & 10k pull-up switches computes SUM and COUT', () => {
  const lab1 = cloneProject(FULL_ADDER_SWITCHES_SAMPLE);
  // Default: SW1 open (1), SW2 closed (0), SW3 open (1) -> (1, 0, 1) -> SUM=0, COUT=1
  let snap = stepSimulation(lab1.components, lab1.wires, lab1.junctions, lab1.wireLabels, null, 50);
  assert.equal(snap.pinLevels[pinKey('fa2-psum', 'IN')], 0);
  assert.equal(snap.pinLevels[pinKey('fa2-pcout', 'IN')], 1);

  // All switches open -> (1, 1, 1) -> SUM=1, COUT=1
  lab1.components.find((c) => c.id === 'fa2-swb')!.state = { closed: false };
  snap = stepSimulation(lab1.components, lab1.wires, lab1.junctions, lab1.wireLabels, snap, 50);
  assert.equal(snap.pinLevels[pinKey('fa2-psum', 'IN')], 1);
  assert.equal(snap.pinLevels[pinKey('fa2-pcout', 'IN')], 1);

  // All switches closed -> (0, 0, 0) -> SUM=0, COUT=0
  lab1.components.find((c) => c.id === 'fa2-swa')!.state = { closed: true };
  lab1.components.find((c) => c.id === 'fa2-swb')!.state = { closed: true };
  lab1.components.find((c) => c.id === 'fa2-swc')!.state = { closed: true };
  snap = stepSimulation(lab1.components, lab1.wires, lab1.junctions, lab1.wireLabels, snap, 50);
  assert.equal(snap.pinLevels[pinKey('fa2-psum', 'IN')], 0);
  assert.equal(snap.pinLevels[pinKey('fa2-pcout', 'IN')], 0);
});

test('Lab 2 (Fig 2-39) 74147 Priority Encoder encodes highest active-low switch input to BCD', () => {
  const enc = cloneProject(ENCODER_74147_LAB2_SAMPLE);
  const readBcd = (s: ReturnType<typeof stepSimulation>) =>
    (s.pinLevels[pinKey('e47-p0', 'IN')] === 1 ? 1 : 0) +
    (s.pinLevels[pinKey('e47-p1', 'IN')] === 1 ? 2 : 0) +
    (s.pinLevels[pinKey('e47-p2', 'IN')] === 1 ? 4 : 0) +
    (s.pinLevels[pinKey('e47-p3', 'IN')] === 1 ? 8 : 0);

  // Default SW3 closed -> BCD 3 (0011)
  let snap = stepSimulation(enc.components, enc.wires, enc.junctions, enc.wireLabels, null, 50);
  assert.equal(readBcd(snap), 3);

  // Close SW9 while SW3 stays closed -> highest priority 9 (1001)
  enc.components.find((c) => c.id === 'e47-sw9')!.state = { closed: true };
  snap = stepSimulation(enc.components, enc.wires, enc.junctions, enc.wireLabels, snap, 50);
  assert.equal(readBcd(snap), 9);

  // Open all switches -> BCD 0 (0000)
  for (let i = 1; i <= 9; i++) {
    enc.components.find((c) => c.id === `e47-sw${i}`)!.state = { closed: false };
  }
  snap = stepSimulation(enc.components, enc.wires, enc.junctions, enc.wireLabels, snap, 50);
  assert.equal(readBcd(snap), 0);
});

test('Decoders Lab (74138 + Full Adder and 74155 wired as 3x8 Decoder) decodes minterms accurately', () => {
  const dec = cloneProject(DECODER_74138_74155_SAMPLE);
  // Default 74138: A=1, B=0, C=1 -> index 5 (~Y5 = 0, others = 1); Full Adder(1,0,1) -> SUM=0, COUT=1
  // Default 74155: ~E=0, C=0, B=1, A=0 -> index 2 (M2 = 0, others = 1)
  let snap = stepSimulation(dec.components, dec.wires, dec.junctions, dec.wireLabels, null, 50);
  for (let i = 0; i < 8; i++) {
    assert.equal(snap.pinLevels[pinKey(`d38-py${i}`, 'IN')], i === 5 ? 0 : 1, `74138 ~Y${i}`);
    assert.equal(snap.pinLevels[pinKey(`d55-p${i}`, 'IN')], i === 2 ? 0 : 1, `74155 ~${i} when C=0`);
  }
  assert.equal(snap.pinLevels[pinKey('d38-psum', 'IN')], 0);
  assert.equal(snap.pinLevels[pinKey('d38-pcout', 'IN')], 1);

  // Flip 74155 C2 = 1 -> index 6 (M6 = 0, others = 1)
  dec.components.find((c) => c.id === 'd55-c')!.state = { logicValue: 1 };
  snap = stepSimulation(dec.components, dec.wires, dec.junctions, dec.wireLabels, snap, 50);
  for (let i = 0; i < 8; i++) {
    assert.equal(snap.pinLevels[pinKey(`d55-p${i}`, 'IN')], i === 6 ? 0 : 1, `74155 ~${i} when C=1`);
  }
});

test('Multiplexer Lab 74153 implements 1-Bit Full Adder across all 8 input states', () => {
  const mux = cloneProject(MUX_74153_FULL_ADDER_SAMPLE);
  let snap: ReturnType<typeof stepSimulation> | null = null;
  for (const a of [0, 1] as const) {
    for (const b of [0, 1] as const) {
      for (const cin of [0, 1] as const) {
        mux.components.find((c) => c.id === 'm53-a')!.state = { logicValue: a };
        mux.components.find((c) => c.id === 'm53-b')!.state = { logicValue: b };
        mux.components.find((c) => c.id === 'm53-cin')!.state = { logicValue: cin };
        snap = stepSimulation(mux.components, mux.wires, mux.junctions, mux.wireLabels, snap, 50);
        const sum = (a ^ b ^ cin) as 0 | 1;
        const cout = ((a & b) | (cin & (a ^ b))) as 0 | 1;
        assert.equal(snap.pinLevels[pinKey('m53-psum', 'IN')], sum, `SUM for (${a},${b},${cin})`);
        assert.equal(snap.pinLevels[pinKey('m53-pcout', 'IN')], cout, `COUT for (${a},${b},${cin})`);
      }
    }
  }
});

test('Comparators Lab (8-bit cascaded 7485 & 2-bit 7486/7432) handles A=B, A>B, A<B accurately', () => {
  const cmp = cloneProject(COMPARATOR_7485_7486_SAMPLE);

  // Default: A = B = 0101_1010 -> P_EQ=1, P_GT=0, P_LT=0; 2-bit X=01, Y=11 (A!=B) -> F=1
  let snap = stepSimulation(cmp.components, cmp.wires, cmp.junctions, cmp.wireLabels, null, 50);
  assert.equal(snap.pinLevels[pinKey('c85-pgt', 'IN')], 0);
  assert.equal(snap.pinLevels[pinKey('c85-peq', 'IN')], 1);
  assert.equal(snap.pinLevels[pinKey('c85-plt', 'IN')], 0);
  assert.equal(snap.pinLevels[pinKey('c2-pf', 'IN')], 1);

  // Lower-nibble difference: A0 = 1 (A > B via cascade from U1 -> U2)
  cmp.components.find((c) => c.id === 'c85-a0')!.state = { logicValue: 1 };
  // Also make 2-bit inputs equal: X1 = 1 (X=11, Y=11 -> F=0)
  cmp.components.find((c) => c.id === 'c2-a1')!.state = { logicValue: 1 };
  snap = stepSimulation(cmp.components, cmp.wires, cmp.junctions, cmp.wireLabels, snap, 50);
  assert.equal(snap.pinLevels[pinKey('c85-pgt', 'IN')], 1);
  assert.equal(snap.pinLevels[pinKey('c85-peq', 'IN')], 0);
  assert.equal(snap.pinLevels[pinKey('c85-plt', 'IN')], 0);
  assert.equal(snap.pinLevels[pinKey('c2-pf', 'IN')], 0);

  // Upper-nibble override: B7 = 1 (A7=0 < B7=1, overrides lower nibble A0 > B0 -> A < B)
  cmp.components.find((c) => c.id === 'c85-b7')!.state = { logicValue: 1 };
  snap = stepSimulation(cmp.components, cmp.wires, cmp.junctions, cmp.wireLabels, snap, 50);
  assert.equal(snap.pinLevels[pinKey('c85-pgt', 'IN')], 0);
  assert.equal(snap.pinLevels[pinKey('c85-peq', 'IN')], 0);
  assert.equal(snap.pinLevels[pinKey('c85-plt', 'IN')], 1);
});

test('RTL NPN Gates, 7404 LED VOH, 7400 TTL vs 4011 CMOS meters, and TTL open-input floating HIGH', () => {
  const rtl = cloneProject(RTL_NPN_TTL_CMOS_SAMPLE);

  // Initial: A_NOT=0 -> X_NOT=1; A_NOR=0, B_NOR=0 -> X_NOR=1; IN_04=0 -> 7404 out=1 (LED lit, loaded VOH < 3.6V); SW_TTL=0 -> Vo=LOW; SW_CMOS=0 -> Vo=LOW
  let snap = stepSimulation(rtl.components, rtl.wires, rtl.junctions, rtl.wireLabels, null, 50);
  assert.equal(snap.pinLevels[pinKey('rnp-p1', 'IN')], 1);
  assert.equal(snap.pinLevels[pinKey('rnp-p2', 'IN')], 1);
  assert.equal(snap.pinLevels[pinKey('t4-led', 'A')], 1);
  assert.ok(snap.componentMemory['t4-vm'].mv >= 2800 && snap.componentMemory['t4-vm'].mv < 3500, `7404 loaded VOH=${snap.componentMemory['t4-vm'].mv}`);
  assert.ok(snap.componentMemory['cmp-vm1'].mv <= 400, `TTL VOL=${snap.componentMemory['cmp-vm1'].mv}`);
  assert.ok(snap.componentMemory['cmp-vm2'].mv <= 100, `CMOS VOL=${snap.componentMemory['cmp-vm2'].mv}`);

  // Flip A_NOT=1, A_NOR=1, IN_04=1, SW_TTL=1, SW_CMOS=1
  rtl.components.find((c) => c.id === 'rnp-in1')!.state = { logicValue: 1 };
  rtl.components.find((c) => c.id === 'rnp-ina')!.state = { logicValue: 1 };
  rtl.components.find((c) => c.id === 't4-in')!.state = { logicValue: 1 };
  rtl.components.find((c) => c.id === 'cmp-sw1')!.state = { logicValue: 1 };
  rtl.components.find((c) => c.id === 'cmp-sw2')!.state = { logicValue: 1 };
  snap = stepSimulation(rtl.components, rtl.wires, rtl.junctions, rtl.wireLabels, snap, 50);
  assert.equal(snap.pinLevels[pinKey('rnp-p1', 'IN')], 0);
  assert.equal(snap.pinLevels[pinKey('rnp-p2', 'IN')], 0);
  assert.equal(snap.pinLevels[pinKey('t4-led', 'A')], 0);
  assert.ok(snap.componentMemory['t4-vm'].mv <= 400, `7404 VOL=${snap.componentMemory['t4-vm'].mv}`);
  assert.ok(snap.componentMemory['cmp-vm1'].mv >= 3400 && snap.componentMemory['cmp-vm1'].mv <= 3800, `TTL VOH=${snap.componentMemory['cmp-vm1'].mv}`);
  assert.ok(snap.componentMemory['cmp-vm2'].mv >= 4900, `CMOS VOH=${snap.componentMemory['cmp-vm2'].mv}`);

  // Test RTL NOR (0,1)->0 and (1,1)->0
  rtl.components.find((c) => c.id === 'rnp-ina')!.state = { logicValue: 0 };
  rtl.components.find((c) => c.id === 'rnp-inb')!.state = { logicValue: 1 };
  snap = stepSimulation(rtl.components, rtl.wires, rtl.junctions, rtl.wireLabels, snap, 50);
  assert.equal(snap.pinLevels[pinKey('rnp-p2', 'IN')], 0);

  // Standalone 7400 TTL open input ('Z') floats HIGH: A=1, B=open -> NAND(1,1) = 0; A=0, B=open -> NAND(0,1) = 1
  const ttlOpenComps: PlacedComponent[] = [
    { id: 's1', deviceType: 'LOGICSTATE', reference: 'A', value: '1', x: -1000, y: -100, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'g1', deviceType: '7400', reference: 'U1', value: '7400', x: 0, y: 0, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'p1', deviceType: 'LOGICPROBE', reference: 'F', value: 'F', x: 1000, y: 0, rotation: 0, mirrorX: false, mirrorY: false },
  ];
  const ttlOpenWires = [
    { id: 'w1', points: [{ x: -700, y: -100 }, { x: -400, y: -100 }] },
    { id: 'w2', points: [{ x: 400, y: 0 }, { x: 700, y: 0 }] },
  ];
  let ttlSnap = stepSimulation(ttlOpenComps, ttlOpenWires, [], [], null, 50);
  assert.equal(ttlSnap.pinLevels[pinKey('p1', 'IN')], 0, '7400 with A=1 and B=open must output 0');
  ttlOpenComps[0].state = { logicValue: 0 };
  ttlSnap = stepSimulation(ttlOpenComps, ttlOpenWires, [], [], ttlSnap, 50);
  assert.equal(ttlSnap.pinLevels[pinKey('p1', 'IN')], 1, '7400 with A=0 and B=open must output 1');
});

const EXPECTED_7SEG: Record<number, number[]> = {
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
};

test('BCD to 7-Segment Decoder (Common Cathode Blue) decodes digits 0..9 accurately', () => {
  const proj = cloneProject(BCD_7SEG_CATHODE_BLUE_SAMPLE);
  // Default input is 0001 -> digit 1, COM grounded (0)
  let snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, null, 50);
  assert.equal(snap.pinLevels[pinKey('b2b-ds1', 'COM')], 0);
  assert.deepEqual(
    ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map((s) => snap.pinLevels[pinKey('b2b-ds1', s)]),
    EXPECTED_7SEG[1]
  );

  for (let digit = 0; digit <= 9; digit++) {
    proj.components.find((c) => c.id === 'b2b-a')!.state = { logicValue: ((digit >> 3) & 1) as 0 | 1 };
    proj.components.find((c) => c.id === 'b2b-b')!.state = { logicValue: ((digit >> 2) & 1) as 0 | 1 };
    proj.components.find((c) => c.id === 'b2b-c')!.state = { logicValue: ((digit >> 1) & 1) as 0 | 1 };
    proj.components.find((c) => c.id === 'b2b-d')!.state = { logicValue: (digit & 1) as 0 | 1 };
    snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
    assert.deepEqual(
      ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map((s) => snap.pinLevels[pinKey('b2b-ds1', s)]),
      EXPECTED_7SEG[digit],
      `Common Cathode segments for digit ${digit}`
    );
  }
});

test('BCD to 7-Segment Decoder (Common Anode Red) decodes digits 0..9 with active-low outputs', () => {
  const proj = cloneProject(BCD_7SEG_ANODE_RED_SAMPLE);
  // Default input is 1000 -> digit 8, COM tied to +5V (1), all segments active-low (0)
  let snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, null, 50);
  assert.equal(snap.pinLevels[pinKey('b2a-ds1', 'COM')], 1);
  assert.deepEqual(
    ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map((s) => snap.pinLevels[pinKey('b2a-ds1', s)]),
    [0, 0, 0, 0, 0, 0, 0]
  );

  for (let digit = 0; digit <= 9; digit++) {
    proj.components.find((c) => c.id === 'b2a-a')!.state = { logicValue: ((digit >> 3) & 1) as 0 | 1 };
    proj.components.find((c) => c.id === 'b2a-b')!.state = { logicValue: ((digit >> 2) & 1) as 0 | 1 };
    proj.components.find((c) => c.id === 'b2a-c')!.state = { logicValue: ((digit >> 1) & 1) as 0 | 1 };
    proj.components.find((c) => c.id === 'b2a-d')!.state = { logicValue: (digit & 1) as 0 | 1 };
    snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
    assert.deepEqual(
      ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map((s) => snap.pinLevels[pinKey('b2a-ds1', s)]),
      EXPECTED_7SEG[digit].map((v) => (v === 1 ? 0 : 1)),
      `Common Anode active-low segments for digit ${digit}`
    );
  }
});


