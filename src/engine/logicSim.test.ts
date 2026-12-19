import test from 'node:test';
import assert from 'node:assert/strict';
import { pinKey, stepSimulation } from './logicSim';
import {
  ASYNC_COUNTER_7493_7490_LAB7_SAMPLE,
  ASYNC_COUNTER_MOD10_MOD6_7476_LAB7_SAMPLE,
  ASYNC_COUNTER_UP_DOWN_7476_LAB7_SAMPLE,
  BCD_7SEG_ANODE_RED_SAMPLE,
  BCD_7SEG_CATHODE_BLUE_SAMPLE,
  BCD_ADDER_LAB5_SAMPLE,
  BINARY_COUNTER_LAB4_SAMPLE,
  CLOCKED_RS_PROTEUS_DEMO_SAMPLE,
  COMPARATOR_7485_7486_SAMPLE,
  COUNTER_7408_PHOTO_SAMPLE,
  COUNTER_7SEG_SAMPLE,
  DECODER_74138_74155_SAMPLE,
  ENCODER_74147_LAB2_SAMPLE,
  EXP7_3BIT_DOWN_UP_74107_74109_SAMPLE,
  EXP7_BCD_AND_MOD12_74106_74107_SAMPLE,
  FLIPFLOP_D_6NAND_EDGE_LAB2_SAMPLE,
  FLIPFLOP_D_CLOCKED_SHIFT_LAB2_SAMPLE,
  FLIPFLOP_JK_7410_LAB3_SAMPLE,
  FLIPFLOP_RS_CLOCKED_LAB1_SAMPLE,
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
  // Default input is D=1 (8) -> digit 8, COM grounded (0)
  let snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, null, 50);
  assert.equal(snap.pinLevels[pinKey('b2b-ds1', 'COM')], 0);
  assert.deepEqual(
    ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map((s) => snap.pinLevels[pinKey('b2b-ds1', s)]),
    EXPECTED_7SEG[8]
  );

  for (let digit = 0; digit <= 9; digit++) {
    proj.components.find((c) => c.id === 'b2b-a')!.state = { logicValue: (digit & 1) as 0 | 1 };
    proj.components.find((c) => c.id === 'b2b-b')!.state = { logicValue: ((digit >> 1) & 1) as 0 | 1 };
    proj.components.find((c) => c.id === 'b2b-c')!.state = { logicValue: ((digit >> 2) & 1) as 0 | 1 };
    proj.components.find((c) => c.id === 'b2b-d')!.state = { logicValue: ((digit >> 3) & 1) as 0 | 1 };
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
  // Default input is A=1 (1) -> digit 1, COM tied to +5V (1), segments B & C active-low (0)
  let snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, null, 50);
  assert.equal(snap.pinLevels[pinKey('b2a-ds1', 'COM')], 1);
  assert.deepEqual(
    ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map((s) => snap.pinLevels[pinKey('b2a-ds1', s)]),
    EXPECTED_7SEG[1].map((v) => (v === 1 ? 0 : 1))
  );

  for (let digit = 0; digit <= 9; digit++) {
    proj.components.find((c) => c.id === 'b2a-a')!.state = { logicValue: (digit & 1) as 0 | 1 };
    proj.components.find((c) => c.id === 'b2a-b')!.state = { logicValue: ((digit >> 1) & 1) as 0 | 1 };
    proj.components.find((c) => c.id === 'b2a-c')!.state = { logicValue: ((digit >> 2) & 1) as 0 | 1 };
    proj.components.find((c) => c.id === 'b2a-d')!.state = { logicValue: ((digit >> 3) & 1) as 0 | 1 };
    snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
    assert.deepEqual(
      ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map((s) => snap.pinLevels[pinKey('b2a-ds1', s)]),
      EXPECTED_7SEG[digit].map((v) => (v === 1 ? 0 : 1)),
      `Common Anode active-low segments for digit ${digit}`
    );
  }
});

test('4008 4-bit Full Adder computes S1..S4 and CO across CI=0/1 and overflow cases', () => {
  const mkBit = (id: string, x: number, y: number, val: 0 | 1): PlacedComponent => ({
    id,
    deviceType: 'LOGICSTATE',
    reference: id,
    value: String(val),
    x,
    y,
    rotation: 0,
    mirrorX: false,
    mirrorY: false,
    state: { logicValue: val },
  });
  const comps: PlacedComponent[] = [
    { id: 'u1', deviceType: '4008', reference: 'U1', value: '4008', x: 0, y: 0, rotation: 0, mirrorX: false, mirrorY: false },
    mkBit('a1', -900, -800, 0),
    mkBit('a2', -900, -600, 1),
    mkBit('a3', -900, -400, 1),
    mkBit('a4', -900, -200, 0), // A = 6
    mkBit('b1', -900, 0, 1),
    mkBit('b2', -900, 200, 1),
    mkBit('b3', -900, 400, 1),
    mkBit('b4', -900, 600, 0), // B = 7
    mkBit('ci', -900, 900, 0), // CI = 0
  ];
  // Pin positions on 4008 at (0,0): A1..A4 at (-600,-800..-200), B1..B4 at (-600,0..600), CI at (-600,900)
  const wires = [
    { id: 'wa1', points: [{ x: -700, y: -800 }, { x: -600, y: -800 }] },
    { id: 'wa2', points: [{ x: -700, y: -600 }, { x: -600, y: -600 }] },
    { id: 'wa3', points: [{ x: -700, y: -400 }, { x: -600, y: -400 }] },
    { id: 'wa4', points: [{ x: -700, y: -200 }, { x: -600, y: -200 }] },
    { id: 'wb1', points: [{ x: -700, y: 0 }, { x: -600, y: 0 }] },
    { id: 'wb2', points: [{ x: -700, y: 200 }, { x: -600, y: 200 }] },
    { id: 'wb3', points: [{ x: -700, y: 400 }, { x: -600, y: 400 }] },
    { id: 'wb4', points: [{ x: -700, y: 600 }, { x: -600, y: 600 }] },
    { id: 'wci', points: [{ x: -700, y: 900 }, { x: -600, y: 900 }] },
  ];

  // 6 + 7 + 0 = 13 (1101, CO=0)
  let snap = stepSimulation(comps, wires, [], [], null, 50);
  assert.equal(snap.pinLevels[pinKey('u1', 'S1')], 1);
  assert.equal(snap.pinLevels[pinKey('u1', 'S2')], 0);
  assert.equal(snap.pinLevels[pinKey('u1', 'S3')], 1);
  assert.equal(snap.pinLevels[pinKey('u1', 'S4')], 1);
  assert.equal(snap.pinLevels[pinKey('u1', 'CO')], 0);

  // 9 + 9 + 1 = 19 (S=0011=3, CO=1)
  comps.find((c) => c.id === 'a1')!.state = { logicValue: 1 };
  comps.find((c) => c.id === 'a2')!.state = { logicValue: 0 };
  comps.find((c) => c.id === 'a3')!.state = { logicValue: 0 };
  comps.find((c) => c.id === 'a4')!.state = { logicValue: 1 }; // A=9
  comps.find((c) => c.id === 'b1')!.state = { logicValue: 1 };
  comps.find((c) => c.id === 'b2')!.state = { logicValue: 0 };
  comps.find((c) => c.id === 'b3')!.state = { logicValue: 0 };
  comps.find((c) => c.id === 'b4')!.state = { logicValue: 1 }; // B=9
  comps.find((c) => c.id === 'ci')!.state = { logicValue: 1 };
  snap = stepSimulation(comps, wires, [], [], snap, 50);
  assert.equal(snap.pinLevels[pinKey('u1', 'S1')], 1);
  assert.equal(snap.pinLevels[pinKey('u1', 'S2')], 1);
  assert.equal(snap.pinLevels[pinKey('u1', 'S3')], 0);
  assert.equal(snap.pinLevels[pinKey('u1', 'S4')], 0);
  assert.equal(snap.pinLevels[pinKey('u1', 'CO')], 1);
});

const EXPECTED_7447_ACTIVE_LOW: Record<number, number[]> = {
  0: [0, 0, 0, 0, 0, 0, 1],
  1: [1, 0, 0, 1, 1, 1, 1],
  2: [0, 0, 1, 0, 0, 1, 0],
  3: [0, 0, 0, 0, 1, 1, 0],
  4: [1, 0, 0, 1, 1, 0, 0],
  5: [0, 1, 0, 0, 1, 0, 0],
  6: [1, 1, 0, 0, 0, 0, 0], // SN7447A / Proteus 7447: 6 omits top bar 'a'
  7: [0, 0, 0, 1, 1, 1, 1],
  8: [0, 0, 0, 0, 0, 0, 0],
  9: [0, 0, 0, 1, 1, 0, 0], // SN7447A / Proteus 7447: 9 omits bottom bar 'd'
  11: [1, 1, 0, 0, 1, 1, 0], // Invalid BCD 1011 lights only c, d, g
  14: [1, 1, 1, 0, 0, 0, 0], // Invalid BCD 1110 lights d, e, f, g
};

test('Lab 5 (Fig 2-54) BCD Adder (2x 4008 + Correction + 4x 7447) adds BCD digits 0..9 accurately', () => {
  const lab5 = cloneProject(BCD_ADDER_LAB5_SAMPLE);
  const readSegs = (s: ReturnType<typeof stepSimulation>, dsId: string) =>
    ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map((seg) => s.pinLevels[pinKey(dsId, seg)]);

  const setOperands = (a: number, b: number) => {
    for (let bit = 0; bit < 4; bit++) {
      const aVal = (a >> bit) & 1;
      const bVal = (b >> bit) & 1;
      // Pull-up + switch to GND: closed=true -> 0, closed=false -> 1
      lab5.components.find((c) => c.id === `bcd5-sw${bit + 1}`)!.state = { closed: aVal === 0 };
      lab5.components.find((c) => c.id === `bcd5-sw${bit + 5}`)!.state = { closed: bVal === 0 };
    }
  };

  // Default state: 6 + 7 = 13 -> DS1=6, DS2=7, DS4(tens)=1, DS3(units)=3
  let snap = stepSimulation(lab5.components, lab5.wires, lab5.junctions, lab5.wireLabels, null, 50);
  assert.deepEqual(readSegs(snap, 'bcd5-ds1'), EXPECTED_7447_ACTIVE_LOW[6], 'DS1 shows 6');
  assert.deepEqual(readSegs(snap, 'bcd5-ds2'), EXPECTED_7447_ACTIVE_LOW[7], 'DS2 shows 7');
  assert.deepEqual(readSegs(snap, 'bcd5-ds4'), EXPECTED_7447_ACTIVE_LOW[1], 'DS4 tens shows 1');
  assert.deepEqual(readSegs(snap, 'bcd5-ds3'), EXPECTED_7447_ACTIVE_LOW[3], 'DS3 units shows 3');

  // Test key BCD sums including carry boundaries: (0+0=00), (4+5=09), (5+5=10), (6+8=14), (9+9=18)
  const cases: Array<[number, number]> = [
    [0, 0],
    [4, 5],
    [5, 5],
    [6, 8],
    [7, 9],
    [9, 9],
  ];
  for (const [a, b] of cases) {
    setOperands(a, b);
    snap = stepSimulation(lab5.components, lab5.wires, lab5.junctions, lab5.wireLabels, snap, 50);
    const total = a + b;
    const tens = Math.floor(total / 10);
    const units = total % 10;
    assert.deepEqual(readSegs(snap, 'bcd5-ds1'), EXPECTED_7447_ACTIVE_LOW[a], `${a}+${b}: DS1=${a}`);
    assert.deepEqual(readSegs(snap, 'bcd5-ds2'), EXPECTED_7447_ACTIVE_LOW[b], `${a}+${b}: DS2=${b}`);
    assert.deepEqual(readSegs(snap, 'bcd5-ds4'), EXPECTED_7447_ACTIVE_LOW[tens], `${a}+${b}: DS4 tens=${tens}`);
    assert.deepEqual(readSegs(snap, 'bcd5-ds3'), EXPECTED_7447_ACTIVE_LOW[units], `${a}+${b}: DS3 units=${units}`);
  }
});

test('7410 Triple 3-Input NAND Gate evaluates 3-input truth table and TTL open-HIGH', () => {
  const comps: PlacedComponent[] = [
    { id: 'a', deviceType: 'LOGICSTATE', reference: 'A', value: '1', x: -1000, y: -100, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'b', deviceType: 'LOGICSTATE', reference: 'B', value: '1', x: -1000, y: 0, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'c', deviceType: 'LOGICSTATE', reference: 'C', value: '1', x: -1000, y: 100, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'u1', deviceType: '7410', reference: 'U1', value: '7410', x: 0, y: 0, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'p', deviceType: 'LOGICPROBE', reference: 'P1', value: 'Y', x: 1000, y: 0, rotation: 0, mirrorX: false, mirrorY: false },
  ];
  const wires = [
    { id: 'w1', points: [{ x: -700, y: -100 }, { x: -400, y: -100 }] },
    { id: 'w2', points: [{ x: -700, y: 0 }, { x: -400, y: 0 }] },
    { id: 'w3', points: [{ x: -700, y: 100 }, { x: -400, y: 100 }] },
    { id: 'w4', points: [{ x: 400, y: 0 }, { x: 700, y: 0 }] },
  ];
  let snap = stepSimulation(comps, wires, [], [], null, 50);
  assert.equal(snap.pinLevels[pinKey('p', 'IN')], 0);

  comps[2].state = { logicValue: 0 };
  snap = stepSimulation(comps, wires, [], [], snap, 50);
  assert.equal(snap.pinLevels[pinKey('p', 'IN')], 1);

  // Disconnecting C leaves TTL open input floating HIGH -> NAND(1,1,1)=0
  const snapOpen = stepSimulation(comps, wires.filter((w) => w.id !== 'w3'), [], [], null, 50);
  assert.equal(snapOpen.pinLevels[pinKey('p', 'IN')], 0);
});

test('Exp 1 (IMG_0557/0558): Clocked RS Flip-Flop (RSFF_CLK & 7400+7410) matches Table 1 sequentially', () => {
  const proj = cloneProject(FLIPFLOP_RS_CLOCKED_LAB1_SAMPLE);
  const setAll = (clk: 0 | 1, s: 0 | 1, r: 0 | 1, pr: 0 | 1, clr: 0 | 1) => {
    proj.components.find((c) => c.id === 'rs1-clk')!.state = { logicValue: clk };
    proj.components.find((c) => c.id === 'rs1-s')!.state = { logicValue: s };
    proj.components.find((c) => c.id === 'rs1-r')!.state = { logicValue: r };
    proj.components.find((c) => c.id === 'rs1-pr')!.state = { logicValue: pr };
    proj.components.find((c) => c.id === 'rs1-clr')!.state = { logicValue: clr };
    proj.components.find((c) => c.id === 'rsg-clk')!.state = { logicValue: clk };
    proj.components.find((c) => c.id === 'rsg-s')!.state = { logicValue: s };
    proj.components.find((c) => c.id === 'rsg-r')!.state = { logicValue: r };
    proj.components.find((c) => c.id === 'rsg-pr')!.state = { logicValue: pr };
    proj.components.find((c) => c.id === 'rsg-clr')!.state = { logicValue: clr };
  };
  const assertBoth = (s: ReturnType<typeof stepSimulation>, expQ: 0 | 1, expQn: 0 | 1, label: string) => {
    assert.equal(s.pinLevels[pinKey('rs1-pq', 'IN')], expQ, `RSFF_CLK Q (${label})`);
    assert.equal(s.pinLevels[pinKey('rs1-pqn', 'IN')], expQn, `RSFF_CLK ~Q (${label})`);
    assert.equal(s.pinLevels[pinKey('rsg-pq', 'IN')], expQ, `7400+7410 Q (${label})`);
    assert.equal(s.pinLevels[pinKey('rsg-pqn', 'IN')], expQn, `7400+7410 ~Q (${label})`);
  };

  // Row 1: CLK=0, PR=1, CLR=1 -> initializes cleanly to complementary state (0,1)
  setAll(0, 0, 0, 1, 1);
  let snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, null, 50);
  assert.notEqual(snap.pinLevels[pinKey('rsg-pq', 'IN')], snap.pinLevels[pinKey('rsg-pqn', 'IN')]);

  // Row 2: CLK=1, PR=1, CLR=0 -> Q=0, ~Q=1
  setAll(1, 0, 0, 1, 0);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assertBoth(snap, 0, 1, 'PR=1,CLR=0');

  // Row 3: CLK=1, PR=0, CLR=1 -> Q=1, ~Q=0
  setAll(1, 0, 0, 0, 1);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assertBoth(snap, 1, 0, 'PR=0,CLR=1');

  // Row 4: Pulse S=0, R=1 -> Q=0, ~Q=1 and hold after CLK->0
  setAll(1, 0, 1, 1, 1);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  setAll(0, 0, 1, 1, 1);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assertBoth(snap, 0, 1, 'Reset S=0,R=1 then CLK=0');

  // Row 5: Pulse S=0, R=0 -> hold (0,1)
  setAll(1, 0, 0, 1, 1);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  setAll(0, 0, 0, 1, 1);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assertBoth(snap, 0, 1, 'Hold S=0,R=0');

  // Row 6: Pulse S=1, R=0 -> Set (1,0) and hold when CLK=0
  setAll(1, 1, 0, 1, 1);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  setAll(0, 1, 0, 1, 1);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assertBoth(snap, 1, 0, 'Set S=1,R=0 then CLK=0');

  // Row 7: Pulse S=0, R=0 -> hold (1,0)
  setAll(1, 0, 0, 1, 1);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  setAll(0, 0, 0, 1, 1);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assertBoth(snap, 1, 0, 'Hold after Set');

  // Row 8: Pulse S=0, R=1 -> Reset (0,1)
  setAll(1, 0, 1, 1, 1);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assertBoth(snap, 0, 1, 'Reset back to 0,1');

  // Row 9: PR=0, CLR=0 -> (1,1)
  setAll(1, 0, 0, 0, 0);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assertBoth(snap, 1, 1, 'PR=0,CLR=0 invalid');

  // Row 10: PR=1, CLR=1, CLK=1, S=1, R=1 -> (1,1)
  setAll(1, 1, 1, 1, 1);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assertBoth(snap, 1, 1, 'S=1,R=1,CLK=1 invalid');
});

test('Exp 2 (IMG_0559): Clocked DFF matches Table 2 & 4-Bit Left Shift Register shifts bits left', () => {
  const proj = cloneProject(FLIPFLOP_D_CLOCKED_SHIFT_LAB2_SAMPLE);
  // Start at t=600ms (LOW clock phase of 1Hz DCLOCK)
  let snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, null, 600);

  // Clocked DFF: default CLK=1, D=1, ~PR=1, ~CLR=1 -> Q=1, ~Q=0
  assert.equal(snap.pinLevels[pinKey('df2-pq', 'IN')], 1);
  assert.equal(snap.pinLevels[pinKey('df2-pqn', 'IN')], 0);

  // CLK=1, D=0 -> Q=0, ~Q=1; then CLK=0, D=1 -> still holds Q=0
  proj.components.find((c) => c.id === 'df2-d')!.state = { logicValue: 0 };
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assert.equal(snap.pinLevels[pinKey('df2-pq', 'IN')], 0);
  proj.components.find((c) => c.id === 'df2-clk')!.state = { logicValue: 0 };
  proj.components.find((c) => c.id === 'df2-d')!.state = { logicValue: 1 };
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assert.equal(snap.pinLevels[pinKey('df2-pq', 'IN')], 0, 'Clocked DFF must hold Q=0 when CLK=0');

  // Async ~PR=0 -> Q=1, Async ~CLR=0 -> Q=0 while CLK=0
  proj.components.find((c) => c.id === 'df2-pr')!.state = { logicValue: 0 };
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assert.equal(snap.pinLevels[pinKey('df2-pq', 'IN')], 1);
  proj.components.find((c) => c.id === 'df2-pr')!.state = { logicValue: 1 };
  proj.components.find((c) => c.id === 'df2-clr')!.state = { logicValue: 0 };
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assert.equal(snap.pinLevels[pinKey('df2-pq', 'IN')], 0);

  // 4-Bit Left Shift Register: clock in pattern 1, 0, 1, 0 -> Q3 Q2 Q1 Q0 = 1010
  const readShift = (s: typeof snap) =>
    `${s.pinLevels[pinKey('sr-pq3', 'IN')]}${s.pinLevels[pinKey('sr-pq2', 'IN')]}${s.pinLevels[pinKey('sr-pq1', 'IN')]}${s.pinLevels[pinKey('sr-pq0', 'IN')]}`;

  assert.equal(readShift(snap), '0000');
  const bits: Array<{ d: 0 | 1; expected: string }> = [
    { d: 1, expected: '0001' },
    { d: 0, expected: '0010' },
    { d: 1, expected: '0101' },
    { d: 0, expected: '1010' },
  ];
  // Currently simTimeMs = 600 + 4*50 = 800 (LOW phase of 1Hz DCLOCK)
  for (const b of bits) {
    proj.components.find((c) => c.id === 'sr-din')!.state = { logicValue: b.d };
    snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 500); // rising edge
    assert.equal(readShift(snap), b.expected, `Shift register after D_IN=${b.d}`);
    snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 500); // falling edge
  }

  // Async ~CLR=0 clears shift register back to 0000
  proj.components.find((c) => c.id === 'sr-clr')!.state = { logicValue: 0 };
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assert.equal(readShift(snap), '0000');
});

test('Exp 2 Q3 (IMG_0559 Bottom): 6-NAND Positive-Edge-Triggered DFF latches strictly on rising CLK edge', () => {
  const proj = cloneProject(FLIPFLOP_D_6NAND_EDGE_LAB2_SAMPLE);
  const setCD = (clk: 0 | 1, d: 0 | 1) => {
    proj.components.find((c) => c.id === 'd6-clk')!.state = { logicValue: clk };
    proj.components.find((c) => c.id === 'd6-d')!.state = { logicValue: d };
  };

  // Start CLK=0, D=1
  setCD(0, 1);
  let snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, null, 50);
  // Rising edge 0->1 with D=1 -> Q=1, ~Q=0
  setCD(1, 1);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assert.equal(snap.pinLevels[pinKey('d6-pq', 'IN')], 1);
  assert.equal(snap.pinLevels[pinKey('d6-pqn', 'IN')], 0);

  // Change D to 0 while CLK stays 1 -> must remain locked at Q=1, ~Q=0
  setCD(1, 0);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assert.equal(snap.pinLevels[pinKey('d6-pq', 'IN')], 1, 'Must ignore D=0 while CLK stays HIGH');
  assert.equal(snap.pinLevels[pinKey('d6-pqn', 'IN')], 0);

  // Falling edge CLK 1->0 with D=0 -> still holds Q=1
  setCD(0, 0);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assert.equal(snap.pinLevels[pinKey('d6-pq', 'IN')], 1, 'Must hold Q=1 on falling edge');

  // Rising edge CLK 0->1 with D=0 -> captures Q=0, ~Q=1
  setCD(1, 0);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assert.equal(snap.pinLevels[pinKey('d6-pq', 'IN')], 0);
  assert.equal(snap.pinLevels[pinKey('d6-pqn', 'IN')], 1);

  // Change D to 1 while CLK stays 1 -> must remain locked at Q=0, ~Q=1
  setCD(1, 1);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assert.equal(snap.pinLevels[pinKey('d6-pq', 'IN')], 0, 'Must ignore D=1 while CLK stays HIGH');
});

test('Exp 3 (IMG_0560): JKFF (RSFF+7408 and All-7410) matches Table 3 (Reset, Hold, Set, Toggle)', () => {
  const proj = cloneProject(FLIPFLOP_JK_7410_LAB3_SAMPLE);
  const setJK = (j: 0 | 1, k: 0 | 1, clk: 0 | 1 = 1) => {
    proj.components.find((c) => c.id === 'jk1-j')!.state = { logicValue: j };
    proj.components.find((c) => c.id === 'jk1-k')!.state = { logicValue: k };
    proj.components.find((c) => c.id === 'jk1-clk')!.state = { logicValue: clk };
    proj.components.find((c) => c.id === 'jk2-j')!.state = { logicValue: j };
    proj.components.find((c) => c.id === 'jk2-k')!.state = { logicValue: k };
    proj.components.find((c) => c.id === 'jk2-clk')!.state = { logicValue: clk };
  };
  const assertBoth = (s: ReturnType<typeof stepSimulation>, expQ: 0 | 1, expQn: 0 | 1, label: string) => {
    assert.equal(s.pinLevels[pinKey('jk1-pq', 'IN')], expQ, `RSFF+AND Q (${label})`);
    assert.equal(s.pinLevels[pinKey('jk1-pqn', 'IN')], expQn, `RSFF+AND ~Q (${label})`);
    assert.equal(s.pinLevels[pinKey('jk2-pq', 'IN')], expQ, `All-7410 Q (${label})`);
    assert.equal(s.pinLevels[pinKey('jk2-pqn', 'IN')], expQn, `All-7410 ~Q (${label})`);
  };

  // Table 3 Row 1: J=0, K=1 -> Reset (0, 1)
  setJK(0, 1);
  let snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, null, 50);
  assertBoth(snap, 0, 1, 'J=0,K=1');

  // Row 2: J=0, K=0 -> Hold (0, 1)
  setJK(0, 0);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assertBoth(snap, 0, 1, 'J=0,K=0 hold 0');

  // Row 3: J=1, K=0 -> Set (1, 0)
  setJK(1, 0);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assertBoth(snap, 1, 0, 'J=1,K=0');

  // Row 4: J=0, K=0 -> Hold (1, 0)
  setJK(0, 0);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assertBoth(snap, 1, 0, 'J=0,K=0 hold 1');

  // Row 5: J=0, K=1 -> Reset (0, 1)
  setJK(0, 1);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assertBoth(snap, 0, 1, 'J=0,K=1 again');

  // Row 6: J=1, K=1 -> Toggle (0,1 -> 1,0)
  setJK(1, 1);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assertBoth(snap, 1, 0, 'J=1,K=1 toggle 0->1');

  // Second step with J=1, K=1 -> Toggle (1,0 -> 0,1)
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assertBoth(snap, 0, 1, 'J=1,K=1 toggle 1->0');
});

test('Proteus Video Demo: Clocked RS Flip-Flop (U2:A/B 7400 + U1:A/B 7410 + CLOCK) gates S/R on CLK=1 and supports ~PR/~CLR', () => {
  const proj = cloneProject(CLOCKED_RS_PROTEUS_DEMO_SAMPLE);
  const setInputs = (s: 0 | 1, r: 0 | 1, pr: 0 | 1 = 1, clr: 0 | 1 = 1) => {
    proj.components.find((c) => c.id === 'vrs-s')!.state = { logicValue: s };
    proj.components.find((c) => c.id === 'vrs-r')!.state = { logicValue: r };
    proj.components.find((c) => c.id === 'vrs-pr')!.state = { logicValue: pr };
    proj.components.find((c) => c.id === 'vrs-clr')!.state = { logicValue: clr };
  };

  // t = 50ms -> 1Hz CLOCK is HIGH (1), S=0, R=0 -> holds complementary state
  let snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, null, 50);
  assert.equal(snap.pinLevels[pinKey('vrs-clk', 'OUT')], 1, '1Hz CLOCK should start HIGH at t=50ms');
  assert.notEqual(
    snap.pinLevels[pinKey('vrs-pq', 'IN')],
    snap.pinLevels[pinKey('vrs-pqn', 'IN')],
    'Initial state with S=0, R=0 must be complementary'
  );

  // Set S=1, R=0 while CLOCK=1 -> Q=1, ~Q=0
  setInputs(1, 0, 1, 1);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assert.equal(snap.pinLevels[pinKey('vrs-pq', 'IN')], 1);
  assert.equal(snap.pinLevels[pinKey('vrs-pqn', 'IN')], 0);

  // Advance to t=550ms -> CLOCK is LOW (0); change S=0, R=1 -> must hold Q=1, ~Q=0
  setInputs(0, 1, 1, 1);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 450);
  assert.equal(snap.pinLevels[pinKey('vrs-clk', 'OUT')], 0, '1Hz CLOCK should be LOW at t=550ms');
  assert.equal(snap.pinLevels[pinKey('vrs-pq', 'IN')], 1, 'Must hold Q=1 when CLOCK=0');
  assert.equal(snap.pinLevels[pinKey('vrs-pqn', 'IN')], 0);

  // Advance to t=1050ms -> CLOCK is HIGH (1) with S=0, R=1 -> Reset Q=0, ~Q=1
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 500);
  assert.equal(snap.pinLevels[pinKey('vrs-clk', 'OUT')], 1, '1Hz CLOCK should be HIGH at t=1050ms');
  assert.equal(snap.pinLevels[pinKey('vrs-pq', 'IN')], 0);
  assert.equal(snap.pinLevels[pinKey('vrs-pqn', 'IN')], 1);

  // Advance to t=1550ms -> CLOCK=0; test async ~PR=0 -> Q=1, ~Q=0 and ~CLR=0 -> Q=0, ~Q=1
  setInputs(0, 0, 0, 1);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 500);
  assert.equal(snap.pinLevels[pinKey('vrs-clk', 'OUT')], 0);
  assert.equal(snap.pinLevels[pinKey('vrs-pq', 'IN')], 1, '~PR=0 must asynchronously set Q=1');
  assert.equal(snap.pinLevels[pinKey('vrs-pqn', 'IN')], 0);

  setInputs(0, 0, 1, 0);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assert.equal(snap.pinLevels[pinKey('vrs-pq', 'IN')], 0, '~CLR=0 must asynchronously clear Q=0');
  assert.equal(snap.pinLevels[pinKey('vrs-pqn', 'IN')], 1);

  // Advance to t=2050ms -> CLOCK=1 with S=1, R=1 -> invalid NAND latch state (Q=1, ~Q=1)
  setInputs(1, 1, 1, 1);
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 450);
  assert.equal(snap.pinLevels[pinKey('vrs-clk', 'OUT')], 1);
  assert.equal(snap.pinLevels[pinKey('vrs-pq', 'IN')], 1);
  assert.equal(snap.pinLevels[pinKey('vrs-pqn', 'IN')], 1);
});

const readBcdSeg = (s: ReturnType<typeof stepSimulation>, id: string): number =>
  (s.pinLevels[pinKey(id, 'D0')] === 1 ? 1 : 0) |
  (s.pinLevels[pinKey(id, 'D1')] === 1 ? 2 : 0) |
  (s.pinLevels[pinKey(id, 'D2')] === 1 ? 4 : 0) |
  (s.pinLevels[pinKey(id, 'D3')] === 1 ? 8 : 0);

const decode7447Digit = (s: ReturnType<typeof stepSimulation>, dsId: string): number => {
  const segs = ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map((seg) => s.pinLevels[pinKey(dsId, seg)]);
  for (let d = 0; d <= 9; d++) {
    if (EXPECTED_7447_ACTIVE_LOW[d].every((v, i) => segs[i] === v)) return d;
  }
  return -1;
};

test('Exp 7 (Part 1): 4-Bit Asynchronous Up (0..15) & Down (15..0) Counters with 7476 ripple cleanly', () => {
  const proj = cloneProject(ASYNC_COUNTER_UP_DOWN_7476_LAB7_SAMPLE);
  // 2Hz CLOCK -> period 500ms: HIGH for [0, 250ms), LOW for [250, 500ms) -> 250ms steps hit HIGH, falling edge, HIGH, ...
  let snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, null, 50); // t=50 (HIGH)
  assert.equal(readBcdSeg(snap, 'up-seg'), 0);
  assert.equal(readBcdSeg(snap, 'dn-seg'), 0);

  for (let step = 1; step <= 16; step++) {
    snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 250); // falling edge
    assert.equal(readBcdSeg(snap, 'up-seg'), step % 16, `Up counter step ${step}`);
    assert.equal(readBcdSeg(snap, 'dn-seg'), (16 - (step % 16)) % 16, `Down counter step ${step}`);
    snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 250); // rising edge
  }

  // Advance 5 falling edges so both are nonzero, then assert ~CLR=0 resets both immediately
  for (let i = 0; i < 5; i++) {
    snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 250);
    snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 250);
  }
  assert.equal(readBcdSeg(snap, 'up-seg'), 5);
  assert.equal(readBcdSeg(snap, 'dn-seg'), 11);

  proj.components.find((c) => c.id === 'up-clr')!.state = { logicValue: 0 };
  proj.components.find((c) => c.id === 'dn-clr')!.state = { logicValue: 0 };
  snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 50);
  assert.equal(readBcdSeg(snap, 'up-seg'), 0, '~CLR=0 must reset Up counter to 0');
  assert.equal(readBcdSeg(snap, 'dn-seg'), 0, '~CLR=0 must reset Down counter to 0');
});

test('Exp 7 (Part 2): Mod-10 (0..9) & Mod-6 (0..5) Asynchronous Counters reset via 7400 NAND -> ~CLR', () => {
  const proj = cloneProject(ASYNC_COUNTER_MOD10_MOD6_7476_LAB7_SAMPLE);
  let snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, null, 50); // t=50 (HIGH)
  assert.equal(decode7447Digit(snap, 'm10-seg'), 0);
  assert.equal(readBcdSeg(snap, 'm6-seg'), 0);

  for (let step = 1; step <= 22; step++) {
    snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 250); // falling edge
    assert.equal(decode7447Digit(snap, 'm10-seg'), step % 10, `Mod-10 display at tick ${step}`);
    assert.equal(readBcdSeg(snap, 'm6-seg'), step % 6, `Mod-6 display at tick ${step}`);
    snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 250); // rising edge
  }
});

test('Exp 7 (Part 3): 7493 Mod-16 & 00-59 Asynchronous Counter (7490 Units + 7493 Mod-6 Tens + 2x 7447)', () => {
  const proj = cloneProject(ASYNC_COUNTER_7493_7490_LAB7_SAMPLE);
  // Start at t=10ms (both 2Hz and 5Hz clocks are HIGH)
  // 2Hz: HIGH [0,250), LOW [250,500) -> toggles every 250ms
  // 5Hz: HIGH [0,100), LOW [100,200) -> toggles every 100ms
  let snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, null, 10);
  assert.equal(readBcdSeg(snap, 'c93-seg'), 0);
  assert.equal(decode7447Digit(snap, 'c59-seg-t'), 0);
  assert.equal(decode7447Digit(snap, 'c59-seg-u'), 0);

  // Verify full 00..59..00 sequence on 5Hz clock (100ms half-period steps)
  for (let tick = 1; tick <= 62; tick++) {
    snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 100); // falling edge of 5Hz
    const expected = tick % 60;
    const tens = decode7447Digit(snap, 'c59-seg-t');
    const units = decode7447Digit(snap, 'c59-seg-u');
    assert.equal(tens * 10 + units, expected, `00-59 counter at tick ${tick}`);
    snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 100); // rising edge of 5Hz
  }

  // Verify 7493 Mod-16 section counts 0..15->0 cleanly with 2Hz steps and resets with R0=1
  const proj93 = cloneProject(ASYNC_COUNTER_7493_7490_LAB7_SAMPLE);
  let snap93 = stepSimulation(proj93.components, proj93.wires, proj93.junctions, proj93.wireLabels, null, 50);
  for (let step = 1; step <= 17; step++) {
    snap93 = stepSimulation(proj93.components, proj93.wires, proj93.junctions, proj93.wireLabels, snap93, 250);
    assert.equal(readBcdSeg(snap93, 'c93-seg'), step % 16, `7493 Mod-16 step ${step}`);
    snap93 = stepSimulation(proj93.components, proj93.wires, proj93.junctions, proj93.wireLabels, snap93, 250);
  }
  proj93.components.find((c) => c.id === 'c93-rst')!.state = { logicValue: 1 };
  snap93 = stepSimulation(proj93.components, proj93.wires, proj93.junctions, proj93.wireLabels, snap93, 50);
  assert.equal(readBcdSeg(snap93, 'c93-seg'), 0, '7493 R0=1 must clear count to 0');
});

test('7473 Dual JKFF (~CLR) and 7492 Divide-by-12 Counter operate accurately', () => {
  const comps: PlacedComponent[] = [
    { id: 'clk', deviceType: 'LOGICSTATE', reference: 'CLK', value: 'CLK', x: -1200, y: 0, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'clr', deviceType: 'LOGICSTATE', reference: 'CLR', value: '~CLR', x: 0, y: 1000, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'u73', deviceType: '7473', reference: 'U1', value: '7473', x: 0, y: 0, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'u92', deviceType: '7492', reference: 'U2', value: '7492', x: 0, y: 2000, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'gnd', deviceType: 'GROUND', reference: 'GND', value: 'GND', x: -1200, y: 2500, rotation: 0, mirrorX: false, mirrorY: false },
  ];
  const wires = [
    // 7473 CLK & ~CLR (J, K open -> TTL float HIGH)
    { id: 'w1', points: [{ x: -900, y: 0 }, { x: -600, y: 0 }] },
    { id: 'w2', points: [{ x: 300, y: 1000 }, { x: 0, y: 1000 }, { x: 0, y: 600 }] },
    // 7492 CKA = CLK, QA -> CKB, R01/R02 -> GND
    { id: 'w3', points: [{ x: -900, y: 0 }, { x: -900, y: 1700 }, { x: -600, y: 1700 }] },
    { id: 'w4', points: [{ x: 600, y: 1700 }, { x: 700, y: 1700 }, { x: 700, y: 1300 }, { x: -800, y: 1300 }, { x: -800, y: 1900 }, { x: -600, y: 1900 }] },
    { id: 'w5', points: [{ x: -1200, y: 2300 }, { x: -700, y: 2300 }, { x: -700, y: 2100 }, { x: -600, y: 2100 }] },
    { id: 'w6', points: [{ x: -600, y: 2300 }, { x: -700, y: 2300 }] },
  ];

  const clkComp = comps.find((c) => c.id === 'clk')!;
  const clrComp = comps.find((c) => c.id === 'clr')!;

  let snap = stepSimulation(comps, wires, [], [], null, 50);
  const seq92: string[] = [`${snap.pinLevels[pinKey('u92', 'QD')]}${snap.pinLevels[pinKey('u92', 'QC')]}${snap.pinLevels[pinKey('u92', 'QB')]}${snap.pinLevels[pinKey('u92', 'QA')]}`];
  assert.equal(snap.pinLevels[pinKey('u73', 'Q')], 0);

  for (let i = 1; i <= 12; i++) {
    clkComp.state = { logicValue: 0 };
    snap = stepSimulation(comps, wires, [], [], snap, 50);
    assert.equal(snap.pinLevels[pinKey('u73', 'Q')], i % 2, `7473 Q toggles on falling edge ${i}`);
    seq92.push(`${snap.pinLevels[pinKey('u92', 'QD')]}${snap.pinLevels[pinKey('u92', 'QC')]}${snap.pinLevels[pinKey('u92', 'QB')]}${snap.pinLevels[pinKey('u92', 'QA')]}`);
    clkComp.state = { logicValue: 1 };
    snap = stepSimulation(comps, wires, [], [], snap, 50);
  }
  // 7492 divides by 12: state 12 wraps back to 0000
  assert.equal(seq92[12], '0000', '7492 must wrap after 12 clocks');
  assert.equal(new Set(seq92.slice(0, 12)).size, 12, '7492 must step through 12 distinct states');

  // 7473 ~CLR=0 resets Q=0
  clkComp.state = { logicValue: 0 };
  snap = stepSimulation(comps, wires, [], [], snap, 50); // toggles Q -> 1
  assert.equal(snap.pinLevels[pinKey('u73', 'Q')], 1);
  clrComp.state = { logicValue: 0 };
  snap = stepSimulation(comps, wires, [], [], snap, 50);
  assert.equal(snap.pinLevels[pinKey('u73', 'Q')], 0, '7473 ~CLR=0 must asynchronously clear Q');
});

test('74109 Positive-Edge J-~K Flip-Flop obeys full truth table and async ~PR/~CLR', () => {
  const comps: PlacedComponent[] = [
    { id: 'j', deviceType: 'LOGICSTATE', reference: 'J', value: 'J', x: -1200, y: -200, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'clk', deviceType: 'LOGICSTATE', reference: 'CLK', value: 'CLK', x: -1200, y: 0, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'kn', deviceType: 'LOGICSTATE', reference: '~K', value: '~K', x: -1200, y: 200, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'pr', deviceType: 'LOGICSTATE', reference: '~PR', value: '~PR', x: 0, y: -1000, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'clr', deviceType: 'LOGICSTATE', reference: '~CLR', value: '~CLR', x: 0, y: 1000, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'u109', deviceType: '74109', reference: 'U1', value: '74109', x: 0, y: 0, rotation: 0, mirrorX: false, mirrorY: false },
  ];
  const wires = [
    { id: 'w1', points: [{ x: -900, y: -200 }, { x: -600, y: -200 }] },
    { id: 'w2', points: [{ x: -900, y: 0 }, { x: -600, y: 0 }] },
    { id: 'w3', points: [{ x: -900, y: 200 }, { x: -600, y: 200 }] },
    { id: 'w4', points: [{ x: 300, y: -1000 }, { x: 0, y: -1000 }, { x: 0, y: -600 }] },
    { id: 'w5', points: [{ x: 300, y: 1000 }, { x: 0, y: 1000 }, { x: 0, y: 600 }] },
  ];
  const setPin = (id: string, v: 0 | 1) => {
    comps.find((c) => c.id === id)!.state = { logicValue: v };
  };
  let snap = stepSimulation(comps, wires, [], [], null, 50);
  const pulse = (jVal: 0 | 1, knVal: 0 | 1) => {
    setPin('j', jVal);
    setPin('kn', knVal);
    setPin('clk', 0);
    snap = stepSimulation(comps, wires, [], [], snap, 50);
    setPin('clk', 1); // rising edge triggers 74109
    snap = stepSimulation(comps, wires, [], [], snap, 50);
    return snap.pinLevels[pinKey('u109', 'Q')];
  };

  // J=1, ~K=1 -> SET (1)
  assert.equal(pulse(1, 1), 1, '74109 J=1, ~K=1 must SET Q=1');
  // J=0, ~K=1 -> HOLD (1)
  assert.equal(pulse(0, 1), 1, '74109 J=0, ~K=1 must HOLD Q=1');
  // J=1, ~K=0 -> TOGGLE (1 -> 0)
  assert.equal(pulse(1, 0), 0, '74109 J=1, ~K=0 must TOGGLE 1->0');
  // J=1, ~K=0 -> TOGGLE (0 -> 1)
  assert.equal(pulse(1, 0), 1, '74109 J=1, ~K=0 must TOGGLE 0->1');
  // J=0, ~K=0 -> RESET (0)
  assert.equal(pulse(0, 0), 0, '74109 J=0, ~K=0 must RESET Q=0');
  // Async ~PR=0 sets immediately even when CLK is low
  setPin('clk', 0);
  setPin('pr', 0);
  snap = stepSimulation(comps, wires, [], [], snap, 50);
  assert.equal(snap.pinLevels[pinKey('u109', 'Q')], 1, '74109 ~PR=0 must preset Q=1');
  // Async ~CLR=0 clears immediately
  setPin('pr', 1);
  setPin('clr', 0);
  snap = stepSimulation(comps, wires, [], [], snap, 50);
  assert.equal(snap.pinLevels[pinKey('u109', 'Q')], 0, '74109 ~CLR=0 must clear Q=0');
});

test('Exp 7 (IMG_20261219_074908): 3-Bit Async Down (74107) & Up (74109) Counters + Oscilloscope channels', () => {
  const proj = cloneProject(EXP7_3BIT_DOWN_UP_74107_74109_SAMPLE);
  const readVal = (s: ReturnType<typeof stepSimulation>, ids: [string, string, string]) =>
    (s.pinLevels[pinKey(ids[0], 'IN')] === 1 ? 1 : 0) |
    (s.pinLevels[pinKey(ids[1], 'IN')] === 1 ? 2 : 0) |
    (s.pinLevels[pinKey(ids[2], 'IN')] === 1 ? 4 : 0);

  // 2Hz CLOCK -> 250ms steps hit HIGH (0), LOW (250), HIGH (500), ...
  let snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, null, 0);
  const downSeq: number[] = [readVal(snap, ['e7d-pq0', 'e7d-pq1', 'e7d-pq2'])];
  const upSeq: number[] = [readVal(snap, ['e7u-pq0', 'e7u-pq1', 'e7u-pq2'])];

  for (let i = 0; i < 16; i++) {
    snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 250);
    if (i % 2 === 0) {
      // Falling edge just triggered 74107 (DOWN)
      downSeq.push(readVal(snap, ['e7d-pq0', 'e7d-pq1', 'e7d-pq2']));
    } else {
      // Rising edge just triggered 74109 (UP)
      upSeq.push(readVal(snap, ['e7u-pq0', 'e7u-pq1', 'e7u-pq2']));
    }
  }

  assert.deepEqual(downSeq, [0, 7, 6, 5, 4, 3, 2, 1, 0], '74107 3-bit down counter must count 0->7->6->...->0');
  assert.deepEqual(upSeq, [0, 1, 2, 3, 4, 5, 6, 7, 0], '74109 3-bit up counter must count 0->1->2->...->7->0');

  // Verify Oscilloscope channels A..D are wired cleanly via wire labels
  assert.equal(snap.pinLevels[pinKey('e7d-osc', 'A')], snap.pinLevels[pinKey('e7d-clk', 'OUT')]);
  assert.equal(snap.pinLevels[pinKey('e7d-osc', 'B')], snap.pinLevels[pinKey('e7d-pq0', 'IN')]);
  assert.equal(snap.pinLevels[pinKey('e7d-osc', 'C')], snap.pinLevels[pinKey('e7d-pq1', 'IN')]);
  assert.equal(snap.pinLevels[pinKey('e7d-osc', 'D')], snap.pinLevels[pinKey('e7d-pq2', 'IN')]);
  assert.equal(snap.pinLevels[pinKey('e7u-osc', 'A')], snap.pinLevels[pinKey('e7u-clk', 'OUT')]);
  assert.equal(snap.pinLevels[pinKey('e7u-osc', 'B')], snap.pinLevels[pinKey('e7u-pq0', 'IN')]);
  assert.equal(snap.pinLevels[pinKey('e7u-osc', 'C')], snap.pinLevels[pinKey('e7u-pq1', 'IN')]);
  assert.equal(snap.pinLevels[pinKey('e7u-osc', 'D')], snap.pinLevels[pinKey('e7u-pq2', 'IN')]);
});

test('Exp 7 (Q2 & Exp 2): BCD (74107+7400) counts 0..9 & Mod-12 (74106+7400) counts 0..11 with ÷2, ÷4, ÷12 dividers', () => {
  const proj = cloneProject(EXP7_BCD_AND_MOD12_74106_74107_SAMPLE);
  const readNibble = (s: ReturnType<typeof stepSimulation>, ids: [string, string, string, string]) =>
    (s.pinLevels[pinKey(ids[0], 'IN')] === 1 ? 1 : 0) |
    (s.pinLevels[pinKey(ids[1], 'IN')] === 1 ? 2 : 0) |
    (s.pinLevels[pinKey(ids[2], 'IN')] === 1 ? 4 : 0) |
    (s.pinLevels[pinKey(ids[3], 'IN')] === 1 ? 8 : 0);

  let snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, null, 0);
  const bcdSeq: number[] = [readNibble(snap, ['e7b-pq0', 'e7b-pq1', 'e7b-pq2', 'e7b-pq3'])];
  const m12Seq: number[] = [readNibble(snap, ['e7m-pq0', 'e7m-pq1', 'e7m-pq2', 'e7m-pq3'])];

  for (let i = 0; i < 24; i++) {
    snap = stepSimulation(proj.components, proj.wires, proj.junctions, proj.wireLabels, snap, 250);
    if (i % 2 === 0) {
      bcdSeq.push(readNibble(snap, ['e7b-pq0', 'e7b-pq1', 'e7b-pq2', 'e7b-pq3']));
      m12Seq.push(readNibble(snap, ['e7m-pq0', 'e7m-pq1', 'e7m-pq2', 'e7m-pq3']));
    }
  }

  assert.deepEqual(bcdSeq, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2], 'BCD (74107+7400) must count 0..9 and wrap to 0');
  assert.deepEqual(m12Seq, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0], 'Mod-12 (74106+7400) must count 0..11 and wrap to 0');

  // Verify rising-edge counts across one full 12-clock cycle -> ÷2 (6), ÷4 (3), ÷12 (1), ÷12 (1)
  const risingEdges = (bitMask: number) => {
    let edges = 0;
    for (let i = 0; i < 12; i++) {
      const prev = (m12Seq[i] & bitMask) !== 0 ? 1 : 0;
      const curr = (m12Seq[i + 1] & bitMask) !== 0 ? 1 : 0;
      if (prev === 0 && curr === 1) edges++;
    }
    return edges;
  };
  assert.equal(risingEdges(1), 6, 'Q1 (LSB) divides by 2 (6 pulses per 12 clocks)');
  assert.equal(risingEdges(2), 3, 'Q2 divides by 4 (3 pulses per 12 clocks)');
  assert.equal(risingEdges(4), 1, 'Q3 divides by 12 (1 pulse per 12 clocks)');
  assert.equal(risingEdges(8), 1, 'Q4 (MSB) divides by 12 (1 pulse per 12 clocks)');

  // Verify Logic Analyser & Oscilloscope connections
  assert.equal(snap.pinLevels[pinKey('e7m-la', 'A0')], snap.pinLevels[pinKey('e7m-clk', 'OUT')]);
  assert.equal(snap.pinLevels[pinKey('e7m-la', 'A1')], snap.pinLevels[pinKey('e7m-pq0', 'IN')]);
  assert.equal(snap.pinLevels[pinKey('e7m-la', 'A2')], snap.pinLevels[pinKey('e7m-pq1', 'IN')]);
  assert.equal(snap.pinLevels[pinKey('e7m-la', 'A3')], snap.pinLevels[pinKey('e7m-pq2', 'IN')]);
  assert.equal(snap.pinLevels[pinKey('e7m-la', 'A4')], snap.pinLevels[pinKey('e7m-pq3', 'IN')]);
  assert.equal(snap.pinLevels[pinKey('e7b-osc', 'A')], snap.pinLevels[pinKey('e7m-clk', 'OUT')]);
  assert.equal(snap.pinLevels[pinKey('e7b-osc', 'D')], snap.pinLevels[pinKey('e7m-pq3', 'IN')]);
});


