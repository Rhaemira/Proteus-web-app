import { SchematicProject } from '../types/proteus';

export interface SampleCircuitEntry {
  id: string;
  name: string;
  subtitle: string;
  project: SchematicProject;
}

/**
 * Default Launch Project: 1-Bit Full Adder & Logic Gate Verification Bench
 * All coordinates are snapped to 100th grid; pins and orthogonal wires align cleanly.
 */
export const FULL_ADDER_SAMPLE: SchematicProject = {
  version: '8.13',
  title: 'Full Adder & Logic Gate Lab',
  author: 'Digital Systems Lab',
  revision: '1.0',
  sheetSize: 'A4',
  components: [
    // Inputs on left
    {
      id: 'in-a',
      deviceType: 'LOGICSTATE',
      reference: 'A',
      value: 'INPUT A',
      x: -2400,
      y: -900,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
      state: { logicValue: 1 },
    },
    {
      id: 'in-b',
      deviceType: 'LOGICSTATE',
      reference: 'B',
      value: 'INPUT B',
      x: -2400,
      y: -300,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
      state: { logicValue: 1 },
    },
    {
      id: 'in-cin',
      deviceType: 'LOGICSTATE',
      reference: 'CIN',
      value: 'CARRY IN',
      x: -2400,
      y: 500,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
      state: { logicValue: 0 },
    },

    // Gate-level Full Adder
    {
      id: 'u1-xor1',
      deviceType: 'XOR',
      reference: 'U1',
      value: '74LS86',
      x: -1000,
      y: -600,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'u2-xor2',
      deviceType: 'XOR',
      reference: 'U2',
      value: '74LS86',
      x: 400,
      y: -500,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'u3-and1',
      deviceType: 'AND',
      reference: 'U3',
      value: '74LS08',
      x: 400,
      y: 300,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'u4-and2',
      deviceType: 'AND',
      reference: 'U4',
      value: '74LS08',
      x: -1000,
      y: 1000,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'u5-or1',
      deviceType: 'OR',
      reference: 'U5',
      value: '74LS32',
      x: 1500,
      y: 400,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },

    // Outputs: Logic Probes + LEDs + Ground
    {
      id: 'p-sum',
      deviceType: 'LOGICPROBE_BIG',
      reference: 'SUM',
      value: 'SUM',
      x: 2400,
      y: -500,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'p-cout',
      deviceType: 'LOGICPROBE_BIG',
      reference: 'COUT',
      value: 'CARRY',
      x: 2400,
      y: 400,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'd-sum',
      deviceType: 'LED-GREEN',
      reference: 'D1',
      value: 'LED-GREEN',
      x: 1700,
      y: -1100,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'gnd-1',
      deviceType: 'GROUND',
      reference: 'GND1',
      value: 'GND',
      x: 2200,
      y: -900,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'd-cout',
      deviceType: 'LED-RED',
      reference: 'D2',
      value: 'LED-RED',
      x: 2300,
      y: 1100,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'gnd-2',
      deviceType: 'GROUND',
      reference: 'GND2',
      value: 'GND',
      x: 2800,
      y: 1300,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
  ],
  wires: [
    { id: 'w1', points: [{ x: -2100, y: -900 }, { x: -1700, y: -900 }, { x: -1700, y: -700 }, { x: -1400, y: -700 }] },
    { id: 'w2', points: [{ x: -2100, y: -300 }, { x: -1900, y: -300 }, { x: -1900, y: -500 }, { x: -1400, y: -500 }] },
    { id: 'w3', points: [{ x: -1700, y: -900 }, { x: -1700, y: 900 }, { x: -1400, y: 900 }] },
    { id: 'w4', points: [{ x: -1900, y: -300 }, { x: -1900, y: 1100 }, { x: -1400, y: 1100 }] },
    { id: 'w5', points: [{ x: -600, y: -600 }, { x: 0, y: -600 }] },
    { id: 'w6', points: [{ x: -300, y: -600 }, { x: -300, y: 200 }, { x: 0, y: 200 }] },
    { id: 'w7', points: [{ x: -2100, y: 500 }, { x: -100, y: 500 }, { x: -100, y: -400 }, { x: 0, y: -400 }] },
    { id: 'w8', points: [{ x: -100, y: 400 }, { x: 0, y: 400 }] },
    { id: 'w9', points: [{ x: 800, y: -500 }, { x: 2000, y: -500 }] },
    { id: 'w10', points: [{ x: 1200, y: -500 }, { x: 1200, y: -1100 }, { x: 1400, y: -1100 }] },
    { id: 'w11', points: [{ x: 2000, y: -1100 }, { x: 2200, y: -1100 }] },
    { id: 'w12', points: [{ x: 800, y: 300 }, { x: 1100, y: 300 }] },
    { id: 'w13', points: [{ x: -600, y: 1000 }, { x: 900, y: 1000 }, { x: 900, y: 500 }, { x: 1100, y: 500 }] },
    { id: 'w14', points: [{ x: 1900, y: 400 }, { x: 2000, y: 400 }] },
    { id: 'w15', points: [{ x: 1900, y: 400 }, { x: 1900, y: 1100 }, { x: 2000, y: 1100 }] },
    { id: 'w16', points: [{ x: 2600, y: 1100 }, { x: 2800, y: 1100 }] },
  ],
  junctions: [
    { id: 'j1', x: -1700, y: -900 },
    { id: 'j2', x: -1900, y: -300 },
    { id: 'j3', x: -300, y: -600 },
    { id: 'j4', x: -100, y: 400 },
    { id: 'j5', x: 1200, y: -500 },
    { id: 'j6', x: 1900, y: 400 },
  ],
  wireLabels: [],
  annotations: [
    { id: 't1', x: -2400, y: -1500, text: '1-BIT FULL ADDER (GATE-LEVEL IMPLEMENTATION)', fontSize: 16, color: '#000080' },
    { id: 't2', x: -2400, y: -1300, text: 'Toggle LOGICSTATE inputs A, B, CIN while simulation is running', fontSize: 11, color: '#374151' },
  ],
};

/**
 * Sample 2: Professor Lab 4 (Fig 2-52) - Synchronous 4-Bit Binary Counter (0-9) with JKFF, 74LS47 & 7SEG-COM-ANODE
 */
export const BINARY_COUNTER_LAB4_SAMPLE: SchematicProject = {
  version: '8.13',
  title: 'Lab 4: Synchronous 4-Bit Binary Counter (JKFF)',
  author: 'Digital Logic Lab',
  revision: '2.52',
  sheetSize: 'A4',
  components: [
    // Enable circuit: POWER (+5V) -> 10k RES -> ENABLE node <- SWITCH <- GROUND
    {
      id: 'bc-vcc1',
      deviceType: 'POWER',
      reference: 'VCC1',
      value: '+5V',
      x: -1600,
      y: -3000,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'bc-r1',
      deviceType: 'RES',
      reference: 'R1',
      value: '10k',
      x: -1900,
      y: -2700,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'bc-sw1',
      deviceType: 'SWITCH',
      reference: 'SW1',
      value: 'ENABLE',
      x: -2900,
      y: -2700,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
      state: { closed: false },
    },
    {
      id: 'bc-gnd1',
      deviceType: 'GROUND',
      reference: 'GND1',
      value: 'GND',
      x: -3400,
      y: -2300,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    // Synchronous Clock Source
    {
      id: 'bc-clk1',
      deviceType: 'DCLOCK',
      reference: 'CLK1',
      value: '1Hz',
      x: -3600,
      y: -1700,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
      state: { frequencyHz: 1 },
    },
    // 4x Positive-Edge JK Flip-Flops (U1 LSB .. U4 MSB)
    {
      id: 'bc-u1',
      deviceType: 'JKFF',
      reference: 'U1',
      value: 'JKFF',
      x: -400,
      y: -2100,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'bc-u2',
      deviceType: 'JKFF',
      reference: 'U2',
      value: 'JKFF',
      x: -400,
      y: -500,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'bc-u3',
      deviceType: 'JKFF',
      reference: 'U3',
      value: 'JKFF',
      x: -400,
      y: 1100,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'bc-u4',
      deviceType: 'JKFF',
      reference: 'U4',
      value: 'JKFF',
      x: -400,
      y: 2700,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    // Synchronous Carry Chain AND Gates (U5, U6, U7)
    {
      id: 'bc-and1',
      deviceType: 'AND',
      reference: 'U5',
      value: 'AND',
      x: -2000,
      y: -1400,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'bc-and2',
      deviceType: 'AND',
      reference: 'U6',
      value: 'AND',
      x: -2000,
      y: 200,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'bc-and3',
      deviceType: 'AND',
      reference: 'U7',
      value: 'AND',
      x: -2000,
      y: 1800,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    // Mod-10 Asynchronous Reset Detector AND Gate (U2.Q & U4.Q -> 1010)
    {
      id: 'bc-and-rst',
      deviceType: 'AND',
      reference: 'U8',
      value: 'AND',
      x: 2000,
      y: 1600,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    // 74LS47 Active-Low BCD-to-7Seg Decoder + Common Anode 7-Segment Display
    {
      id: 'bc-74ls47',
      deviceType: '74LS47',
      reference: 'U9',
      value: '74LS47',
      x: 1800,
      y: -1500,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'bc-ds1',
      deviceType: '7SEG-COM-ANODE',
      reference: 'DS1',
      value: '7SEG-CA',
      x: 3600,
      y: -1500,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'bc-vcc2',
      deviceType: 'POWER',
      reference: 'VCC2',
      value: '+5V',
      x: 3600,
      y: -2700,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    // Binary Bit Probes (Q0..Q3) + Counter Timer Instrument
    {
      id: 'bc-p0',
      deviceType: 'LOGICPROBE',
      reference: 'Q0',
      value: 'Q0 (LSB)',
      x: 3600,
      y: 100,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'bc-p1',
      deviceType: 'LOGICPROBE',
      reference: 'Q1',
      value: 'Q1',
      x: 3600,
      y: 400,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'bc-p2',
      deviceType: 'LOGICPROBE',
      reference: 'Q2',
      value: 'Q2',
      x: 3600,
      y: 700,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'bc-p3',
      deviceType: 'LOGICPROBE',
      reference: 'Q3',
      value: 'Q3 (MSB)',
      x: 3600,
      y: 1000,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'bc-ct1',
      deviceType: 'COUNTER_TIMER',
      reference: 'CT1',
      value: 'FREQ/CNT',
      x: 3600,
      y: 2200,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
  ],
  wires: [
    // VCC1 (-1600,-2800) -> R1.2 (-1600,-2700)
    { id: 'bw1', points: [{ x: -1600, y: -2800 }, { x: -1600, y: -2700 }] },
    // GND1 (-3400,-2500) -> SW1.1 (-3200,-2700)
    { id: 'bw2', points: [{ x: -3400, y: -2500 }, { x: -3400, y: -2700 }, { x: -3200, y: -2700 }] },
    // SW1.2 (-2600,-2700) -> R1.1 (-2200,-2700)
    { id: 'bw3', points: [{ x: -2600, y: -2700 }, { x: -2200, y: -2700 }] },
    // ENABLE bus from (-2600,-2700) down to U1.J/K and U5.A
    { id: 'bw4', points: [{ x: -2600, y: -2700 }, { x: -2600, y: -1500 }, { x: -2400, y: -1500 }] },
    { id: 'bw5', points: [{ x: -2600, y: -2500 }, { x: -1000, y: -2500 }] },
    { id: 'bw6', points: [{ x: -1200, y: -2500 }, { x: -1200, y: -2300 }, { x: -1000, y: -2300 }] },
    // Synchronous CLK bus at x = -2900
    { id: 'bw7', points: [{ x: -3300, y: -1700 }, { x: -1000, y: -1700 }] },
    { id: 'bw8', points: [{ x: -2900, y: -1700 }, { x: -2900, y: 3100 }, { x: -1000, y: 3100 }] },
    { id: 'bw9', points: [{ x: -2900, y: -100 }, { x: -1000, y: -100 }] },
    { id: 'bw10', points: [{ x: -2900, y: 1500 }, { x: -1000, y: 1500 }] },
    // Carry chain: U1.Q (200,-2400) -> 74LS47.A (1200,-2100)
    { id: 'bw11', points: [{ x: 200, y: -2400 }, { x: 400, y: -2400 }, { x: 400, y: -2100 }, { x: 1200, y: -2100 }] },
    // Tap U1.Q (400,-2100) -> U5.B (-2400,-1300)
    { id: 'bw12', points: [{ x: 400, y: -2100 }, { x: 400, y: -1100 }, { x: -2500, y: -1100 }, { x: -2500, y: -1300 }, { x: -2400, y: -1300 }] },
    // U5.Q (-1600,-1400) -> U2.J/K (-1000,-900/-700)
    { id: 'bw13', points: [{ x: -1600, y: -1400 }, { x: -1200, y: -1400 }, { x: -1200, y: -900 }, { x: -1000, y: -900 }] },
    { id: 'bw14', points: [{ x: -1200, y: -900 }, { x: -1200, y: -700 }, { x: -1000, y: -700 }] },
    // Tap U5.Q (-1500,-1400) -> U6.A (-2400, 100)
    { id: 'bw15', points: [{ x: -1500, y: -1400 }, { x: -1500, y: 0 }, { x: -2500, y: 0 }, { x: -2500, y: 100 }, { x: -2400, y: 100 }] },
    // U2.Q (200,-800) -> 74LS47.B (1200,-1900)
    { id: 'bw16', points: [{ x: 200, y: -800 }, { x: 800, y: -800 }, { x: 800, y: -1900 }, { x: 1200, y: -1900 }] },
    // Tap U2.Q (500,-800) -> U6.B (-2400, 300)
    { id: 'bw17', points: [{ x: 500, y: -800 }, { x: 500, y: 500 }, { x: -2500, y: 500 }, { x: -2500, y: 300 }, { x: -2400, y: 300 }] },
    // U6.Q (-1600, 200) -> U3.J/K (-1000, 700/900)
    { id: 'bw18', points: [{ x: -1600, y: 200 }, { x: -1200, y: 200 }, { x: -1200, y: 700 }, { x: -1000, y: 700 }] },
    { id: 'bw19', points: [{ x: -1200, y: 700 }, { x: -1200, y: 900 }, { x: -1000, y: 900 }] },
    // Tap U6.Q (-1500, 200) -> U7.A (-2400, 1700)
    { id: 'bw20', points: [{ x: -1500, y: 200 }, { x: -1500, y: 1600 }, { x: -2500, y: 1600 }, { x: -2500, y: 1700 }, { x: -2400, y: 1700 }] },
    // U3.Q (200, 800) -> 74LS47.C (1200,-1700)
    { id: 'bw21', points: [{ x: 200, y: 800 }, { x: 900, y: 800 }, { x: 900, y: -1700 }, { x: 1200, y: -1700 }] },
    // Tap U3.Q (600, 800) -> U7.B (-2400, 1900)
    { id: 'bw22', points: [{ x: 600, y: 800 }, { x: 600, y: 2100 }, { x: -2500, y: 2100 }, { x: -2500, y: 1900 }, { x: -2400, y: 1900 }] },
    // U7.Q (-1600, 1800) -> U4.J/K (-1000, 2300/2500)
    { id: 'bw23', points: [{ x: -1600, y: 1800 }, { x: -1200, y: 1800 }, { x: -1200, y: 2300 }, { x: -1000, y: 2300 }] },
    { id: 'bw24', points: [{ x: -1200, y: 2300 }, { x: -1200, y: 2500 }, { x: -1000, y: 2500 }] },
    // U4.Q (200, 2400) -> 74LS47.D (1200,-1500)
    { id: 'bw25', points: [{ x: 200, y: 2400 }, { x: 1000, y: 2400 }, { x: 1000, y: -1500 }, { x: 1200, y: -1500 }] },
    // Mod-10 Reset Detector U8: A <- U2.Q (800,-800), B <- U4.Q (1000, 1700)
    { id: 'bw26', points: [{ x: 800, y: -800 }, { x: 800, y: 1500 }, { x: 1600, y: 1500 }] },
    { id: 'bw27', points: [{ x: 1000, y: 1700 }, { x: 1600, y: 1700 }] },
    // U8.Q (2400, 1600) -> RESET bus at x = -1300 feeding U1..U4.RESET (-1000, -1900/-300/1300/2900)
    { id: 'bw28', points: [{ x: 2400, y: 1600 }, { x: 2600, y: 1600 }, { x: 2600, y: 3300 }, { x: -1300, y: 3300 }, { x: -1300, y: -1900 }, { x: -1000, y: -1900 }] },
    { id: 'bw29', points: [{ x: -1300, y: -300 }, { x: -1000, y: -300 }] },
    { id: 'bw30', points: [{ x: -1300, y: 1300 }, { x: -1000, y: 1300 }] },
    { id: 'bw31', points: [{ x: -1300, y: 2900 }, { x: -1000, y: 2900 }] },
    // 74LS47 QA..QG (2400, -2100..-900) -> 7SEG-COM-ANODE A..G (3000, -2100..-900)
    { id: 'bw32', points: [{ x: 2400, y: -2100 }, { x: 3000, y: -2100 }] },
    { id: 'bw33', points: [{ x: 2400, y: -1900 }, { x: 3000, y: -1900 }] },
    { id: 'bw34', points: [{ x: 2400, y: -1700 }, { x: 3000, y: -1700 }] },
    { id: 'bw35', points: [{ x: 2400, y: -1500 }, { x: 3000, y: -1500 }] },
    { id: 'bw36', points: [{ x: 2400, y: -1300 }, { x: 3000, y: -1300 }] },
    { id: 'bw37', points: [{ x: 2400, y: -1100 }, { x: 3000, y: -1100 }] },
    { id: 'bw38', points: [{ x: 2400, y: -900 }, { x: 3000, y: -900 }] },
    // VCC2 (3600,-2500) -> DS1.COM (3600,-2300)
    { id: 'bw39', points: [{ x: 3600, y: -2500 }, { x: 3600, y: -2300 }] },
    // Counter Timer CLK connected to U1.Q via Q0 wire label / direct wire? Use wire label Q0..Q3 + CLK!
  ],
  junctions: [
    { id: 'bj1', x: -2600, y: -2700 },
    { id: 'bj2', x: -2600, y: -2500 },
    { id: 'bj3', x: -1200, y: -2500 },
    { id: 'bj4', x: -2900, y: -1700 },
    { id: 'bj5', x: -2900, y: -100 },
    { id: 'bj6', x: -2900, y: 1500 },
    { id: 'bj7', x: 400, y: -2100 },
    { id: 'bj8', x: -1500, y: -1400 },
    { id: 'bj9', x: -1200, y: -900 },
    { id: 'bj10', x: 500, y: -800 },
    { id: 'bj11', x: 800, y: -800 },
    { id: 'bj12', x: -1500, y: 200 },
    { id: 'bj13', x: -1200, y: 700 },
    { id: 'bj14', x: 600, y: 800 },
    { id: 'bj15', x: 1000, y: 1700 },
    { id: 'bj16', x: -1200, y: 2300 },
    { id: 'bj17', x: -1300, y: -300 },
    { id: 'bj18', x: -1300, y: 1300 },
    { id: 'bj19', x: -1300, y: 2900 },
  ],
  wireLabels: [
    { id: 'bl-q0-a', x: 1100, y: -2100, text: 'Q0' },
    { id: 'bl-q1-a', x: 1100, y: -1900, text: 'Q1' },
    { id: 'bl-q2-a', x: 1100, y: -1700, text: 'Q2' },
    { id: 'bl-q3-a', x: 1100, y: -1500, text: 'Q3' },
    { id: 'bl-q0-b', x: 3300, y: 100, text: 'Q0' },
    { id: 'bl-q1-b', x: 3300, y: 400, text: 'Q1' },
    { id: 'bl-q2-b', x: 3300, y: 700, text: 'Q2' },
    { id: 'bl-q3-b', x: 3300, y: 1000, text: 'Q3' },
    { id: 'bl-clk-a', x: -3000, y: -1700, text: 'CLK_SIG' },
    { id: 'bl-clk-b', x: 3200, y: 2100, text: 'CLK_SIG' },
  ],
  annotations: [
    { id: 'bt1', x: -4600, y: -3400, text: 'شمارنده دودویی سنکرون ۰ تا ۹ (آزمایش ۴ - شکل ۲-۵۲)', fontSize: 15, color: '#000080' },
    { id: 'bt2', x: -4600, y: -3210, text: 'SYNCHRONOUS MOD-10 BINARY COUNTER (4x JKFF + 74LS47)', fontSize: 11, color: '#374151' },
    { id: 'bt3', x: -4600, y: -3030, text: 'SW1 Open = Count (10k Pull-Up) | SW1 Closed = Halt (GND)', fontSize: 10, color: '#047857' },
  ],
};

/**
 * Sample 3: Professor Request - Logic Gates Implemented via 74LS Binary Logic DIP ICs vs Discrete Gates
 */
export const LOGIC_GATES_74LS_SAMPLE: SchematicProject = {
  version: '8.13',
  title: '74LS Binary Logic ICs vs Discrete Gates',
  author: 'Digital Logic Lab',
  revision: '1.0',
  sheetSize: 'A4',
  components: [
    // Master Inputs + Terminal Output Ports for clean wiring across DIP ICs
    {
      id: 'ic-in-a',
      deviceType: 'LOGICSTATE',
      reference: 'A',
      value: 'IN_A',
      x: -4400,
      y: -2500,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
      state: { logicValue: 1 },
    },
    {
      id: 'ic-term-a',
      deviceType: 'TERMINAL_OUTPUT',
      reference: 'TA',
      value: 'IN_A',
      x: -3600,
      y: -2500,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'ic-in-b',
      deviceType: 'LOGICSTATE',
      reference: 'B',
      value: 'IN_B',
      x: -4400,
      y: -2000,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
      state: { logicValue: 0 },
    },
    {
      id: 'ic-term-b',
      deviceType: 'TERMINAL_OUTPUT',
      reference: 'TB',
      value: 'IN_B',
      x: -3600,
      y: -2000,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    // Voltmeter checking +5V Rail
    {
      id: 'ic-vm-vcc',
      deviceType: 'POWER',
      reference: 'VCC_RAIL',
      value: '+5V',
      x: -2800,
      y: -2700,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'ic-vm-gnd',
      deviceType: 'GROUND',
      reference: 'GND_RAIL',
      value: 'GND',
      x: -2800,
      y: -1900,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'ic-vm1',
      deviceType: 'DC_VOLTMETER',
      reference: 'VM1',
      value: 'VCC SUPPLY',
      x: -2100,
      y: -2300,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },

    // ---- U1: 74LS08N (Quad 2-Input AND DIP-14) at (-2600, -500) ----
    { id: 'ic-u1', deviceType: '74LS08N', reference: 'U1', value: '74LS08N (AND)', x: -2600, y: -500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'ic-u1-a', deviceType: 'TERMINAL_INPUT', reference: 'A1', value: 'IN_A', x: -4000, y: -1100, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'ic-u1-b', deviceType: 'TERMINAL_INPUT', reference: 'B1', value: 'IN_B', x: -4000, y: -900, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'ic-u1-p', deviceType: 'LOGICPROBE', reference: 'P_AND', value: 'AND', x: -3600, y: -700, rotation: 0, mirrorX: true, mirrorY: false },
    { id: 'ic-u1-vcc', deviceType: 'POWER', reference: 'V1', value: '+5V', x: -1800, y: -1400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'ic-u1-gnd', deviceType: 'GROUND', reference: 'G1', value: 'GND', x: -3400, y: 400, rotation: 0, mirrorX: false, mirrorY: false },

    // ---- U2: 74LS32N (Quad 2-Input OR DIP-14) at (-200, -500) ----
    { id: 'ic-u2', deviceType: '74LS32N', reference: 'U2', value: '74LS32N (OR)', x: -200, y: -500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'ic-u2-a', deviceType: 'TERMINAL_INPUT', reference: 'A2', value: 'IN_A', x: -1500, y: -1100, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'ic-u2-b', deviceType: 'TERMINAL_INPUT', reference: 'B2', value: 'IN_B', x: -1500, y: -900, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'ic-u2-p', deviceType: 'LOGICPROBE', reference: 'P_OR', value: 'OR', x: -1100, y: -700, rotation: 0, mirrorX: true, mirrorY: false },
    { id: 'ic-u2-vcc', deviceType: 'POWER', reference: 'V2', value: '+5V', x: 600, y: -1400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'ic-u2-gnd', deviceType: 'GROUND', reference: 'G2', value: 'GND', x: -1000, y: 400, rotation: 0, mirrorX: false, mirrorY: false },

    // ---- U3: 74LS00N (Quad 2-Input NAND DIP-14) at (2200, -500) ----
    { id: 'ic-u3', deviceType: '74LS00N', reference: 'U3', value: '74LS00N (NAND)', x: 2200, y: -500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'ic-u3-a', deviceType: 'TERMINAL_INPUT', reference: 'A3', value: 'IN_A', x: 900, y: -1100, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'ic-u3-b', deviceType: 'TERMINAL_INPUT', reference: 'B3', value: 'IN_B', x: 900, y: -900, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'ic-u3-p', deviceType: 'LOGICPROBE', reference: 'P_NAND', value: 'NAND', x: 1300, y: -700, rotation: 0, mirrorX: true, mirrorY: false },
    { id: 'ic-u3-vcc', deviceType: 'POWER', reference: 'V3', value: '+5V', x: 3000, y: -1400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'ic-u3-gnd', deviceType: 'GROUND', reference: 'G3', value: 'GND', x: 1400, y: 400, rotation: 0, mirrorX: false, mirrorY: false },

    // ---- U4: 74LS86N (Quad 2-Input XOR DIP-14) at (-2600, 1700) ----
    { id: 'ic-u4', deviceType: '74LS86N', reference: 'U4', value: '74LS86N (XOR)', x: -2600, y: 1700, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'ic-u4-a', deviceType: 'TERMINAL_INPUT', reference: 'A4', value: 'IN_A', x: -4000, y: 1100, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'ic-u4-b', deviceType: 'TERMINAL_INPUT', reference: 'B4', value: 'IN_B', x: -4000, y: 1300, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'ic-u4-p', deviceType: 'LOGICPROBE', reference: 'P_XOR', value: 'XOR', x: -3600, y: 1500, rotation: 0, mirrorX: true, mirrorY: false },
    { id: 'ic-u4-vcc', deviceType: 'POWER', reference: 'V4', value: '+5V', x: -1800, y: 800, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'ic-u4-gnd', deviceType: 'GROUND', reference: 'G4', value: 'GND', x: -3400, y: 2600, rotation: 0, mirrorX: false, mirrorY: false },

    // ---- U5: 74LS04N (Hex Inverter NOT DIP-14) at (-200, 1700) ----
    { id: 'ic-u5', deviceType: '74LS04N', reference: 'U5', value: '74LS04N (NOT)', x: -200, y: 1700, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'ic-u5-a', deviceType: 'TERMINAL_INPUT', reference: 'A5', value: 'IN_A', x: -1500, y: 1100, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'ic-u5-p', deviceType: 'LOGICPROBE', reference: 'P_NOT', value: 'NOT A', x: -1100, y: 1300, rotation: 0, mirrorX: true, mirrorY: false },
    { id: 'ic-u5-vcc', deviceType: 'POWER', reference: 'V5', value: '+5V', x: 600, y: 800, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'ic-u5-gnd', deviceType: 'GROUND', reference: 'G5', value: 'GND', x: -1000, y: 2600, rotation: 0, mirrorX: false, mirrorY: false },

    // ---- Reference Single-Gate (Discrete Symbol) Comparison Block at (2200, 1400) ----
    { id: 'ic-cmp-a', deviceType: 'TERMINAL_INPUT', reference: 'CA', value: 'IN_A', x: 1100, y: 1300, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'ic-cmp-b', deviceType: 'TERMINAL_INPUT', reference: 'CB', value: 'IN_B', x: 1100, y: 1500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'ic-cmp-and', deviceType: '74LS08', reference: 'U6', value: '74LS08 (Single)', x: 2000, y: 1400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'ic-cmp-p', deviceType: 'LOGICPROBE_BIG', reference: 'P_CMP', value: 'SINGLE', x: 2900, y: 1400, rotation: 0, mirrorX: false, mirrorY: false },
  ],
  wires: [
    // Master inputs
    { id: 'iw1', points: [{ x: -4100, y: -2500 }, { x: -3900, y: -2500 }] },
    { id: 'iw2', points: [{ x: -4100, y: -2000 }, { x: -3900, y: -2000 }] },
    // Voltmeter
    { id: 'iw3', points: [{ x: -2800, y: -2500 }, { x: -2800, y: -2400 }, { x: -2500, y: -2400 }] },
    { id: 'iw4', points: [{ x: -2800, y: -2100 }, { x: -2800, y: -2200 }, { x: -2500, y: -2200 }] },
    // U1 74LS08N
    { id: 'iw10', points: [{ x: -3700, y: -1100 }, { x: -3200, y: -1100 }] },
    { id: 'iw11', points: [{ x: -3700, y: -900 }, { x: -3200, y: -900 }] },
    { id: 'iw12', points: [{ x: -3200, y: -700 }, { x: -3300, y: -700 }] },
    { id: 'iw13', points: [{ x: -1800, y: -1200 }, { x: -1800, y: -1100 }, { x: -2000, y: -1100 }] },
    { id: 'iw14', points: [{ x: -3200, y: 100 }, { x: -3400, y: 100 }, { x: -3400, y: 200 }] },
    // U2 74LS32N
    { id: 'iw20', points: [{ x: -1200, y: -1100 }, { x: -800, y: -1100 }] },
    { id: 'iw21', points: [{ x: -1200, y: -900 }, { x: -800, y: -900 }] },
    { id: 'iw22', points: [{ x: -800, y: -700 }, { x: -900, y: -700 }] },
    { id: 'iw23', points: [{ x: 600, y: -1200 }, { x: 600, y: -1100 }, { x: 400, y: -1100 }] },
    { id: 'iw24', points: [{ x: -800, y: 100 }, { x: -1000, y: 100 }, { x: -1000, y: 200 }] },
    // U3 74LS00N
    { id: 'iw30', points: [{ x: 1200, y: -1100 }, { x: 1600, y: -1100 }] },
    { id: 'iw31', points: [{ x: 1200, y: -900 }, { x: 1600, y: -900 }] },
    { id: 'iw32', points: [{ x: 1600, y: -700 }, { x: 1500, y: -700 }] },
    { id: 'iw33', points: [{ x: 3000, y: -1200 }, { x: 3000, y: -1100 }, { x: 2800, y: -1100 }] },
    { id: 'iw34', points: [{ x: 1600, y: 100 }, { x: 1400, y: 100 }, { x: 1400, y: 200 }] },
    // U4 74LS86N
    { id: 'iw40', points: [{ x: -3700, y: 1100 }, { x: -3200, y: 1100 }] },
    { id: 'iw41', points: [{ x: -3700, y: 1300 }, { x: -3200, y: 1300 }] },
    { id: 'iw42', points: [{ x: -3200, y: 1500 }, { x: -3300, y: 1500 }] },
    { id: 'iw43', points: [{ x: -1800, y: 1000 }, { x: -1800, y: 1100 }, { x: -2000, y: 1100 }] },
    { id: 'iw44', points: [{ x: -3200, y: 2300 }, { x: -3400, y: 2300 }, { x: -3400, y: 2400 }] },
    // U5 74LS04N
    { id: 'iw50', points: [{ x: -1200, y: 1100 }, { x: -800, y: 1100 }] },
    { id: 'iw51', points: [{ x: -800, y: 1300 }, { x: -900, y: 1300 }] },
    { id: 'iw52', points: [{ x: 600, y: 1000 }, { x: 600, y: 1100 }, { x: 400, y: 1100 }] },
    { id: 'iw53', points: [{ x: -800, y: 2300 }, { x: -1000, y: 2300 }, { x: -1000, y: 2400 }] },
    // Comparison discrete single-gate symbol U6 (74LS08)
    { id: 'iw60', points: [{ x: 1400, y: 1300 }, { x: 1600, y: 1300 }] },
    { id: 'iw61', points: [{ x: 1400, y: 1500 }, { x: 1600, y: 1500 }] },
    { id: 'iw62', points: [{ x: 2400, y: 1400 }, { x: 2500, y: 1400 }] },
  ],
  junctions: [],
  wireLabels: [],
  annotations: [
    { id: 'it1', x: -4400, y: -3250, text: 'پیاده‌سازی گیت‌های منطقی با آی‌سی‌های سری 74LS (پکیج DIP-14)', fontSize: 15, color: '#000080' },
    { id: 'it2', x: -4400, y: -3050, text: 'LOGIC GATES WITH 74LS BINARY TTL ICs (74LS08N, 74LS32N, 74LS00N, 74LS86N, 74LS04N)', fontSize: 11, color: '#374151' },
    { id: 'it3', x: 750, y: 1980, text: 'گزارش کار: مقایسه گیت تک‌شاخه در برابر آی‌سی واقعی DIP-14', fontSize: 13, color: '#800000' },
    { id: 'it4', x: 750, y: 2190, text: '۱) در طراحی شماتیک: نماد تک‌گیتی (Single-Gate) خواناتر و سیم‌کشی آن ساده‌تر است', fontSize: 11, color: '#1f2937' },
    { id: 'it5', x: 750, y: 2380, text: '۲) در پیاده‌سازی عملی (بردبورد/PCB): آی‌سی‌های 74LSxxN قابل استفاده‌ترند (چند گیت + VCC/GND مشترک)', fontSize: 11, color: '#047857' },
  ],
};

/**
 * Sample 4: Decade Counter (74LS90) + 74LS48 BCD Decoder + 7-Segment Display + Logic Analyser
 */
export const COUNTER_7SEG_SAMPLE: SchematicProject = {
  version: '8.13',
  title: 'BCD Counter & 7-Segment Display',
  author: 'Digital Systems Lab',
  revision: '1.0',
  sheetSize: 'A4',
  components: [
    {
      id: 'clk-1',
      deviceType: 'DCLOCK',
      reference: 'CLK1',
      value: '2Hz',
      x: -2500,
      y: -200,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
      state: { frequencyHz: 2 },
    },
    {
      id: 'gnd-mr',
      deviceType: 'GROUND',
      reference: 'GND1',
      value: 'GND',
      x: -2200,
      y: 400,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'u-cnt',
      deviceType: '74LS90',
      reference: 'U1',
      value: '74LS90',
      x: -1200,
      y: 0,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
      state: { memory: { count: 0 } },
    },
    {
      id: 'u-dec',
      deviceType: '74LS48',
      reference: 'U2',
      value: '74LS48',
      x: 400,
      y: 0,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'ds-1',
      deviceType: '7SEG-COM-CAT-GRN',
      reference: 'DS1',
      value: '7SEG-GRN',
      x: 2400,
      y: 0,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'gnd-seg',
      deviceType: 'GROUND',
      reference: 'GND2',
      value: 'GND',
      x: 2400,
      y: 1000,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'p-q0',
      deviceType: 'LOGICPROBE',
      reference: 'Q0',
      value: 'Q0',
      x: 0,
      y: -1100,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'p-q1',
      deviceType: 'LOGICPROBE',
      reference: 'Q1',
      value: 'Q1',
      x: -200,
      y: -800,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'la-1',
      deviceType: 'LOGIC_ANALYSER',
      reference: 'LA1',
      value: 'LOGIC ANALYSER',
      x: 3000,
      y: -1100,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
  ],
  wires: [
    { id: 'cw1', points: [{ x: -2200, y: -200 }, { x: -1800, y: -200 }] },
    { id: 'cw2', points: [{ x: -2200, y: 200 }, { x: -1800, y: 200 }] },
    { id: 'cw3', points: [{ x: -2000, y: 200 }, { x: -2000, y: 100 }, { x: -1800, y: 100 }] },
    { id: 'cw4', points: [{ x: -600, y: -300 }, { x: -200, y: -300 }] },
    { id: 'cw5', points: [{ x: -600, y: -100 }, { x: -200, y: -100 }] },
    { id: 'cw6', points: [{ x: -600, y: 100 }, { x: -200, y: 100 }] },
    { id: 'cw7', points: [{ x: -600, y: 300 }, { x: -200, y: 300 }] },
    { id: 'cw8', points: [{ x: -300, y: -300 }, { x: -300, y: -1100 }] },
    { id: 'cw9', points: [{ x: -500, y: -100 }, { x: -500, y: -800 }] },
    { id: 'cw10', points: [{ x: 1000, y: -600 }, { x: 1700, y: -600 }, { x: 1700, y: -400 }, { x: 1800, y: -400 }] },
    { id: 'cw11', points: [{ x: 1000, y: -400 }, { x: 1600, y: -400 }, { x: 1600, y: -300 }, { x: 1800, y: -300 }] },
    { id: 'cw12', points: [{ x: 1000, y: -200 }, { x: 1800, y: -200 }] },
    { id: 'cw13', points: [{ x: 1000, y: 0 }, { x: 1500, y: 0 }, { x: 1500, y: -100 }, { x: 1800, y: -100 }] },
    { id: 'cw14', points: [{ x: 1000, y: 200 }, { x: 1400, y: 200 }, { x: 1400, y: 0 }, { x: 1800, y: 0 }] },
    { id: 'cw15', points: [{ x: 1000, y: 400 }, { x: 1300, y: 400 }, { x: 1300, y: 100 }, { x: 1800, y: 100 }] },
    { id: 'cw16', points: [{ x: 1000, y: 600 }, { x: 1200, y: 600 }, { x: 1200, y: 200 }, { x: 1800, y: 200 }] },
    { id: 'cw17', points: [{ x: 2400, y: 700 }, { x: 2400, y: 800 }] },
    { id: 'cw18', points: [{ x: -300, y: -1100 }, { x: -300, y: -1400 }, { x: 2600, y: -1400 }] },
    { id: 'cw19', points: [{ x: -500, y: -800 }, { x: -500, y: -1300 }, { x: 2600, y: -1300 }] },
  ],
  junctions: [
    { id: 'cj1', x: -2000, y: 200 },
    { id: 'cj2', x: -300, y: -300 },
    { id: 'cj3', x: -500, y: -100 },
  ],
  wireLabels: [],
  annotations: [
    { id: 'ct1', x: -2500, y: -1600, text: 'MOD-10 DECADE COUNTER WITH 74LS48 & 7-SEGMENT DISPLAY', fontSize: 16, color: '#000080' },
  ],
};

/**
 * Sample 5: Combinational Logic Gates Truth Table Workbench
 */
export const LOGIC_GATES_BENCH: SchematicProject = {
  version: '8.13',
  title: 'Combinational Logic Gates Bench',
  author: 'Digital Systems Lab',
  revision: '1.0',
  sheetSize: 'A4',
  components: [
    {
      id: 'lg-a',
      deviceType: 'LOGICSTATE',
      reference: 'A',
      value: 'INPUT A',
      x: -2200,
      y: -900,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
      state: { logicValue: 1 },
    },
    {
      id: 'lg-b',
      deviceType: 'LOGICSTATE',
      reference: 'B',
      value: 'INPUT B',
      x: -2200,
      y: -300,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
      state: { logicValue: 0 },
    },
    { id: 'g-and', deviceType: 'AND', reference: 'U1', value: 'AND', x: -400, y: -1200, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'g-or', deviceType: 'OR', reference: 'U2', value: 'OR', x: -400, y: -500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'g-nand', deviceType: 'NAND', reference: 'U3', value: 'NAND', x: -400, y: 200, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'g-xor', deviceType: 'XOR', reference: 'U4', value: 'XOR', x: -400, y: 900, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'p-and', deviceType: 'LOGICPROBE', reference: 'P1', value: 'AND', x: 700, y: -1200, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'p-or', deviceType: 'LOGICPROBE', reference: 'P2', value: 'OR', x: 700, y: -500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'p-nand', deviceType: 'LOGICPROBE', reference: 'P3', value: 'NAND', x: 700, y: 200, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'p-xor', deviceType: 'LOGICPROBE', reference: 'P4', value: 'XOR', x: 700, y: 900, rotation: 0, mirrorX: false, mirrorY: false },
  ],
  wires: [
    { id: 'lw1', points: [{ x: -1900, y: -900 }, { x: -1500, y: -900 }] },
    { id: 'lw2', points: [{ x: -1500, y: -1300 }, { x: -1500, y: 800 }] },
    { id: 'lw3', points: [{ x: -1500, y: -1300 }, { x: -800, y: -1300 }] },
    { id: 'lw4', points: [{ x: -1500, y: -600 }, { x: -800, y: -600 }] },
    { id: 'lw5', points: [{ x: -1500, y: 100 }, { x: -800, y: 100 }] },
    { id: 'lw6', points: [{ x: -1500, y: 800 }, { x: -800, y: 800 }] },
    { id: 'lw7', points: [{ x: -1900, y: -300 }, { x: -1200, y: -300 }] },
    { id: 'lw8', points: [{ x: -1200, y: -1100 }, { x: -1200, y: 1000 }] },
    { id: 'lw9', points: [{ x: -1200, y: -1100 }, { x: -800, y: -1100 }] },
    { id: 'lw10', points: [{ x: -1200, y: -400 }, { x: -800, y: -400 }] },
    { id: 'lw11', points: [{ x: -1200, y: 300 }, { x: -800, y: 300 }] },
    { id: 'lw12', points: [{ x: -1200, y: 1000 }, { x: -800, y: 1000 }] },
    { id: 'lw13', points: [{ x: 0, y: -1200 }, { x: 400, y: -1200 }] },
    { id: 'lw14', points: [{ x: 0, y: -500 }, { x: 400, y: -500 }] },
    { id: 'lw15', points: [{ x: 0, y: 200 }, { x: 400, y: 200 }] },
    { id: 'lw16', points: [{ x: 0, y: 900 }, { x: 400, y: 900 }] },
  ],
  junctions: [
    { id: 'lj1', x: -1500, y: -900 },
    { id: 'lj2', x: -1500, y: -600 },
    { id: 'lj3', x: -1500, y: 100 },
    { id: 'lj4', x: -1200, y: -300 },
    { id: 'lj5', x: -1200, y: -400 },
    { id: 'lj6', x: -1200, y: 300 },
  ],
  wireLabels: [],
  annotations: [
    { id: 'lt1', x: -2200, y: -1600, text: 'COMBINATIONAL LOGIC GATES WORKBENCH', fontSize: 16, color: '#000080' },
  ],
};

/**
 * Sample 6: JK & D Flip-Flop Synchronous Timing Lab with Oscilloscope
 */
export const FLIPFLOP_LAB_SAMPLE: SchematicProject = {
  version: '8.13',
  title: 'Sequential Flip-Flop Timing Lab',
  author: 'Digital Systems Lab',
  revision: '1.0',
  sheetSize: 'A4',
  components: [
    {
      id: 'ff-clk',
      deviceType: 'DCLOCK',
      reference: 'CLK1',
      value: '2Hz',
      x: -2300,
      y: 0,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
      state: { frequencyHz: 2 },
    },
    {
      id: 'ff-d',
      deviceType: 'LOGICSTATE',
      reference: 'D_IN',
      value: 'D_IN',
      x: -2300,
      y: -700,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
      state: { logicValue: 1 },
    },
    {
      id: 'ff-vcc',
      deviceType: 'POWER',
      reference: 'VCC1',
      value: '+5V',
      x: -700,
      y: -900,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'ff-vcc2',
      deviceType: 'POWER',
      reference: 'VCC2',
      value: '+5V',
      x: -700,
      y: 900,
      rotation: 180,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'ff-u1',
      deviceType: '74LS74',
      reference: 'U1',
      value: '74LS74',
      x: -700,
      y: 0,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'ff-p1',
      deviceType: 'LOGICPROBE_BIG',
      reference: 'Q',
      value: 'Q',
      x: 800,
      y: -200,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'ff-p2',
      deviceType: 'LOGICPROBE_BIG',
      reference: 'QN',
      value: '~Q',
      x: 800,
      y: 400,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
    {
      id: 'ff-osc',
      deviceType: 'OSCILLOSCOPE',
      reference: 'OSC1',
      value: 'OSCILLOSCOPE',
      x: 2000,
      y: -200,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    },
  ],
  wires: [
    { id: 'fw1', points: [{ x: -2000, y: -700 }, { x: -1600, y: -700 }, { x: -1600, y: -200 }, { x: -1200, y: -200 }] },
    { id: 'fw2', points: [{ x: -2000, y: 0 }, { x: -1200, y: 0 }] },
    { id: 'fw3', points: [{ x: -700, y: -700 }, { x: -700, y: -500 }] },
    { id: 'fw4', points: [{ x: -700, y: 700 }, { x: -700, y: 500 }] },
    { id: 'fw5', points: [{ x: -200, y: -200 }, { x: 400, y: -200 }] },
    { id: 'fw6', points: [{ x: -200, y: 200 }, { x: 100, y: 200 }, { x: 100, y: 400 }, { x: 400, y: 400 }] },
    { id: 'fw7', points: [{ x: -1800, y: 0 }, { x: -1800, y: -1100 }, { x: 1300, y: -1100 }, { x: 1300, y: -400 }, { x: 1600, y: -400 }] },
    { id: 'fw8', points: [{ x: 200, y: -200 }, { x: 200, y: -600 }, { x: 1200, y: -600 }, { x: 1200, y: -300 }, { x: 1600, y: -300 }] },
  ],
  junctions: [
    { id: 'fj1', x: -1800, y: 0 },
    { id: 'fj2', x: 200, y: -200 },
  ],
  wireLabels: [],
  annotations: [
    { id: 'ft1', x: -2300, y: -1400, text: '74LS74 D-TYPE FLIP-FLOP & OSCILLOSCOPE CAPTURE', fontSize: 16, color: '#000080' },
  ],
};

export const COUNTER_7408_PHOTO_SAMPLE: SchematicProject = {
  version: '8.13',
  title: 'Mod-10 Binary Counter (7408 + JKFF)',
  author: 'Digital Logic Lab',
  revision: '1.0',
  sheetSize: 'A4',
  components: [
    // Power, 10k vertical pull-up resistor R1, SPST Switch, Ground (matching photo 1)
    { id: 'p1-vcc1', deviceType: 'POWER', reference: 'VCC1', value: '+5V', x: -3500, y: -2400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'p1-r1', deviceType: 'RES', reference: 'R1', value: '10k', x: -3500, y: -1800, rotation: 90, mirrorX: false, mirrorY: false },
    { id: 'p1-sw1', deviceType: 'SWITCH', reference: 'SW1', value: 'SPST', x: -4000, y: -1400, rotation: 0, mirrorX: false, mirrorY: false, state: { closed: false }, hideReference: true, hideValue: true },
    { id: 'p1-gnd1', deviceType: 'GROUND', reference: 'GND1', value: 'GND', x: -4500, y: -1000, rotation: 0, mirrorX: false, mirrorY: false },

    // Clock pulse generator
    { id: 'p1-clk', deviceType: 'DCLOCK', reference: 'CLK1', value: '1Hz', x: -2400, y: -900, rotation: 0, mirrorX: false, mirrorY: false, state: { frequencyHz: 1 }, hideReference: true, hideValue: true },

    // 4x JKFF Flip-Flops (U1..U4)
    { id: 'p1-u1', deviceType: 'JKFF', reference: 'U1', value: 'JKFF', x: -300, y: -1300, rotation: 0, mirrorX: false, mirrorY: false, state: { memory: { q: 0, qn: 1 } } },
    { id: 'p1-u2', deviceType: 'JKFF', reference: 'U2', value: 'JKFF', x: -300, y: 0, rotation: 0, mirrorX: false, mirrorY: false, state: { memory: { q: 0, qn: 1 } } },
    { id: 'p1-u3', deviceType: 'JKFF', reference: 'U3', value: 'JKFF', x: -300, y: 1300, rotation: 0, mirrorX: false, mirrorY: false, state: { memory: { q: 0, qn: 1 } } },
    { id: 'p1-u4', deviceType: 'JKFF', reference: 'U4', value: 'JKFF', x: -300, y: 2600, rotation: 0, mirrorX: false, mirrorY: false, state: { memory: { q: 0, qn: 1 } } },

    // 3x Vertical 7408 Synchronous Carry AND Gates (U5, U6, U7) pointing down
    { id: 'p1-u5', deviceType: '7408', reference: 'U5', value: '7408', x: -3200, y: -500, rotation: 90, mirrorX: false, mirrorY: false },
    { id: 'p1-u6', deviceType: '7408', reference: 'U6', value: '7408', x: -3000, y: 700, rotation: 90, mirrorX: false, mirrorY: false },
    { id: 'p1-u7', deviceType: '7408', reference: 'U7', value: '7408', x: -2800, y: 1900, rotation: 90, mirrorX: false, mirrorY: false },

    // U8 (74LS47), U9 (7408 Mod-10 Reset facing left), DS1 (7SEG-COM-ANODE) + VCC
    { id: 'p1-u8', deviceType: '74LS47', reference: 'U8', value: '74LS47', x: 2400, y: -1100, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'p1-u9', deviceType: '7408', reference: 'U9', value: '7408', x: 2400, y: 500, rotation: 180, mirrorX: false, mirrorY: false },
    { id: 'p1-ds1', deviceType: '7SEG-COM-ANODE', reference: 'DS1', value: '7SEG-CA', x: 4200, y: -1100, rotation: 0, mirrorX: false, mirrorY: false, hideReference: true, hideValue: true },
    { id: 'p1-vcc2', deviceType: 'POWER', reference: 'VCC2', value: '+5V', x: 4200, y: -2300, rotation: 0, mirrorX: false, mirrorY: false },
  ],
  wires: [
    // VCC1 -> R1.1, GND1 -> SW1.1, SW1.2 & R1.2 -> ENABLE bus
    { id: 'pw1', points: [{ x: -3500, y: -2200 }, { x: -3500, y: -2100 }] },
    { id: 'pw2', points: [{ x: -4500, y: -1200 }, { x: -4500, y: -1400 }, { x: -4300, y: -1400 }] },
    { id: 'pw3', points: [{ x: -3700, y: -1400 }, { x: -3500, y: -1400 }, { x: -3300, y: -1400 }, { x: -1200, y: -1400 }, { x: -1200, y: -1700 }, { x: -900, y: -1700 }] },
    { id: 'pw4', points: [{ x: -3500, y: -1500 }, { x: -3500, y: -1400 }] },
    { id: 'pw5', points: [{ x: -1200, y: -1400 }, { x: -1200, y: -1500 }, { x: -900, y: -1500 }] },
    { id: 'pw6', points: [{ x: -3300, y: -1400 }, { x: -3300, y: -900 }] },

    // Shared Clock to U1..U4 CLK pins (-900, -900 / 400 / 1700 / 3000)
    { id: 'pw7', points: [{ x: -2100, y: -900 }, { x: -1700, y: -900 }, { x: -900, y: -900 }] },
    { id: 'pw8', points: [{ x: -1700, y: -900 }, { x: -1700, y: 3000 }, { x: -900, y: 3000 }] },
    { id: 'pw9', points: [{ x: -1700, y: 400 }, { x: -900, y: 400 }] },
    { id: 'pw10', points: [{ x: -1700, y: 1700 }, { x: -900, y: 1700 }] },

    // U5.Q (-3200, -100) -> U2.J/K & U6.B (-3100, 300)
    { id: 'pw11', points: [{ x: -3200, y: -100 }, { x: -3200, y: 100 }, { x: -1200, y: 100 }, { x: -1200, y: -400 }, { x: -900, y: -400 }] },
    { id: 'pw12', points: [{ x: -1200, y: -200 }, { x: -900, y: -200 }] },
    { id: 'pw13', points: [{ x: -3100, y: 100 }, { x: -3100, y: 300 }] },

    // U6.Q (-3000, 1100) -> U3.J/K & U7.B (-2900, 1500)
    { id: 'pw14', points: [{ x: -3000, y: 1100 }, { x: -3000, y: 1300 }, { x: -1200, y: 1300 }, { x: -1200, y: 900 }, { x: -900, y: 900 }] },
    { id: 'pw15', points: [{ x: -1200, y: 1100 }, { x: -900, y: 1100 }] },
    { id: 'pw16', points: [{ x: -2900, y: 1300 }, { x: -2900, y: 1500 }] },

    // U7.Q (-2800, 2300) -> U4.J/K
    { id: 'pw17', points: [{ x: -2800, y: 2300 }, { x: -2800, y: 2400 }, { x: -1200, y: 2400 }, { x: -1200, y: 2200 }, { x: -900, y: 2200 }] },
    { id: 'pw18', points: [{ x: -1200, y: 2400 }, { x: -900, y: 2400 }] },

    // Q0 (U1.Q = 300, -1600) -> U8.A (1800, -1700) & U5.A (-3100, -900)
    { id: 'pw19', points: [{ x: 300, y: -1600 }, { x: 1100, y: -1600 }, { x: 1100, y: -1700 }, { x: 1800, y: -1700 }] },
    { id: 'pw20', points: [{ x: 1100, y: -1700 }, { x: 1100, y: -2100 }, { x: -3100, y: -2100 }, { x: -3100, y: -900 }] },

    // Q1 (U2.Q = 300, -300) -> U8.B (1800, -1500), U6.A (-2900, 300), U9.B (2800, 400)
    { id: 'pw21', points: [{ x: 300, y: -300 }, { x: 1300, y: -300 }, { x: 1300, y: -1500 }, { x: 1800, y: -1500 }] },
    { id: 'pw22', points: [{ x: 800, y: -300 }, { x: 800, y: -600 }, { x: -2900, y: -600 }, { x: -2900, y: 300 }] },
    { id: 'pw23', points: [{ x: 1300, y: -300 }, { x: 3200, y: -300 }, { x: 3200, y: 400 }, { x: 2800, y: 400 }] },

    // Q2 (U3.Q = 300, 1000) -> U8.C (1800, -1300) & U7.A (-2700, 1500)
    { id: 'pw24', points: [{ x: 300, y: 1000 }, { x: 1500, y: 1000 }, { x: 1500, y: -1300 }, { x: 1800, y: -1300 }] },
    { id: 'pw25', points: [{ x: 900, y: 1000 }, { x: 900, y: 600 }, { x: -2700, y: 600 }, { x: -2700, y: 1500 }] },

    // Q3 (U4.Q = 300, 2300) -> U8.D (1800, -1100) & U9.A (2800, 600)
    { id: 'pw26', points: [{ x: 300, y: 2300 }, { x: 1700, y: 2300 }, { x: 1700, y: -1100 }, { x: 1800, y: -1100 }] },
    { id: 'pw27', points: [{ x: 1700, y: 600 }, { x: 2800, y: 600 }] },

    // U9.Q (2000, 500) -> RESET bus of U1..U4 (-900, -1100 / 200 / 1500 / 2800)
    { id: 'pw28', points: [{ x: 2000, y: 500 }, { x: 1900, y: 500 }, { x: 1900, y: 3200 }, { x: -1500, y: 3200 }, { x: -1500, y: -1100 }, { x: -900, y: -1100 }] },
    { id: 'pw29', points: [{ x: -1500, y: 200 }, { x: -900, y: 200 }] },
    { id: 'pw30', points: [{ x: -1500, y: 1500 }, { x: -900, y: 1500 }] },
    { id: 'pw31', points: [{ x: -1500, y: 2800 }, { x: -900, y: 2800 }] },

    // U8 (74LS47) -> DS1 (7SEG-COM-ANODE) & VCC2
    { id: 'pw32', points: [{ x: 3000, y: -1700 }, { x: 3600, y: -1700 }] },
    { id: 'pw33', points: [{ x: 3000, y: -1500 }, { x: 3600, y: -1500 }] },
    { id: 'pw34', points: [{ x: 3000, y: -1300 }, { x: 3600, y: -1300 }] },
    { id: 'pw35', points: [{ x: 3000, y: -1100 }, { x: 3600, y: -1100 }] },
    { id: 'pw36', points: [{ x: 3000, y: -900 }, { x: 3600, y: -900 }] },
    { id: 'pw37', points: [{ x: 3000, y: -700 }, { x: 3600, y: -700 }] },
    { id: 'pw38', points: [{ x: 3000, y: -500 }, { x: 3600, y: -500 }] },
    { id: 'pw39', points: [{ x: 4200, y: -2100 }, { x: 4200, y: -1900 }] },
  ],
  junctions: [
    { id: 'pj1', x: -3500, y: -1400 },
    { id: 'pj2', x: -3300, y: -1400 },
    { id: 'pj3', x: -1200, y: -1400 },
    { id: 'pj4', x: -1700, y: -900 },
    { id: 'pj5', x: -1700, y: 400 },
    { id: 'pj6', x: -1700, y: 1700 },
    { id: 'pj7', x: -3100, y: 100 },
    { id: 'pj8', x: -1200, y: -200 },
    { id: 'pj9', x: -2900, y: 1300 },
    { id: 'pj10', x: -1200, y: 1100 },
    { id: 'pj11', x: -1200, y: 2400 },
    { id: 'pj12', x: 1100, y: -1700 },
    { id: 'pj13', x: 800, y: -300 },
    { id: 'pj14', x: 1300, y: -300 },
    { id: 'pj15', x: 900, y: 1000 },
    { id: 'pj16', x: 1700, y: 600 },
    { id: 'pj17', x: -1500, y: 200 },
    { id: 'pj18', x: -1500, y: 1500 },
    { id: 'pj19', x: -1500, y: 2800 },
  ],
  wireLabels: [],
  annotations: [],
};

export const SEVEN_GATES_LAB_SAMPLE: SchematicProject = {
  version: '8.13',
  title: '74LS & 4077 Logic Gates Verification Bench',
  author: 'Digital Logic Lab',
  revision: '1.0',
  sheetSize: 'A4',
  components: [
    // Column 1: U1:A (74LS08 AND), U3:A (74LS32 OR), U6:A (74LS86 XOR)
    { id: 'sg-u1', deviceType: '74LS08', reference: 'U1:A', value: '74LS08', x: -2100, y: -1200, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'sg-u1-a', deviceType: 'LOGICSTATE', reference: 'I1', value: '0', x: -3200, y: -1300, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 }, hideReference: true, hideValue: true },
    { id: 'sg-u1-b', deviceType: 'LOGICSTATE', reference: 'I2', value: '0', x: -3200, y: -1100, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 }, hideReference: true, hideValue: true },
    { id: 'sg-u1-p', deviceType: 'LOGICPROBE', reference: 'P1', value: 'OUT', x: -700, y: -1200, rotation: 0, mirrorX: false, mirrorY: false, hideReference: true, hideValue: true },

    { id: 'sg-u3', deviceType: '74LS32', reference: 'U3:A', value: '74LS32', x: -2100, y: 0, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'sg-u3-a', deviceType: 'LOGICSTATE', reference: 'I3', value: '0', x: -3200, y: -100, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 }, hideReference: true, hideValue: true },
    { id: 'sg-u3-b', deviceType: 'LOGICSTATE', reference: 'I4', value: '0', x: -3200, y: 100, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 }, hideReference: true, hideValue: true },
    { id: 'sg-u3-p', deviceType: 'LOGICPROBE', reference: 'P3', value: 'OUT', x: -700, y: 0, rotation: 0, mirrorX: false, mirrorY: false, hideReference: true, hideValue: true },

    { id: 'sg-u6', deviceType: '74LS86', reference: 'U6:A', value: '74LS86', x: -2100, y: 1200, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'sg-u6-a', deviceType: 'LOGICSTATE', reference: 'I5', value: '0', x: -3200, y: 1100, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 }, hideReference: true, hideValue: true },
    { id: 'sg-u6-b', deviceType: 'LOGICSTATE', reference: 'I6', value: '0', x: -3200, y: 1300, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 }, hideReference: true, hideValue: true },
    { id: 'sg-u6-p', deviceType: 'LOGICPROBE', reference: 'P6', value: 'OUT', x: -700, y: 1200, rotation: 0, mirrorX: false, mirrorY: false, hideReference: true, hideValue: true },

    // Column 2: U4:A (74LS00 NAND), U5:A (74LS02 NOR), U8:A (4077 XNOR)
    { id: 'sg-u4', deviceType: '74LS00', reference: 'U4:A', value: '74LS00', x: 900, y: -1200, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'sg-u4-a', deviceType: 'LOGICSTATE', reference: 'I7', value: '0', x: -200, y: -1300, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 }, hideReference: true, hideValue: true },
    { id: 'sg-u4-b', deviceType: 'LOGICSTATE', reference: 'I8', value: '0', x: -200, y: -1100, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 }, hideReference: true, hideValue: true },
    { id: 'sg-u4-p', deviceType: 'LOGICPROBE', reference: 'P4', value: 'OUT', x: 2300, y: -1200, rotation: 0, mirrorX: false, mirrorY: false, hideReference: true, hideValue: true },

    { id: 'sg-u5', deviceType: '74LS02', reference: 'U5:A', value: '74LS02', x: 900, y: 0, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'sg-u5-a', deviceType: 'LOGICSTATE', reference: 'I9', value: '0', x: -200, y: -100, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 }, hideReference: true, hideValue: true },
    { id: 'sg-u5-b', deviceType: 'LOGICSTATE', reference: 'I10', value: '0', x: -200, y: 100, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 }, hideReference: true, hideValue: true },
    { id: 'sg-u5-p', deviceType: 'LOGICPROBE', reference: 'P5', value: 'OUT', x: 2300, y: 0, rotation: 0, mirrorX: false, mirrorY: false, hideReference: true, hideValue: true },

    { id: 'sg-u8', deviceType: '4077', reference: 'U8:A', value: '4077', x: 900, y: 1200, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'sg-u8-a', deviceType: 'LOGICSTATE', reference: 'I11', value: '0', x: -200, y: 1100, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 }, hideReference: true, hideValue: true },
    { id: 'sg-u8-b', deviceType: 'LOGICSTATE', reference: 'I12', value: '0', x: -200, y: 1300, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 }, hideReference: true, hideValue: true },
    { id: 'sg-u8-p', deviceType: 'LOGICPROBE', reference: 'P8', value: 'OUT', x: 2300, y: 1200, rotation: 0, mirrorX: false, mirrorY: false, hideReference: true, hideValue: true },

    // Column 3: U2:A (74LS04 NOT)
    { id: 'sg-u2', deviceType: '74LS04', reference: 'U2:A', value: '74LS04', x: 3600, y: -1200, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'sg-u2-a', deviceType: 'LOGICSTATE', reference: 'I13', value: '0', x: 2700, y: -1200, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 }, hideReference: true, hideValue: true },
    { id: 'sg-u2-p', deviceType: 'LOGICPROBE', reference: 'P2', value: 'OUT', x: 4800, y: -1200, rotation: 0, mirrorX: false, mirrorY: false, hideReference: true, hideValue: true },
  ],
  wires: [
    // U1:A (74LS08)
    { id: 'sw1', points: [{ x: -2900, y: -1300 }, { x: -2500, y: -1300 }] },
    { id: 'sw2', points: [{ x: -2900, y: -1100 }, { x: -2500, y: -1100 }] },
    { id: 'sw3', points: [{ x: -1700, y: -1200 }, { x: -1000, y: -1200 }] },
    // U3:A (74LS32)
    { id: 'sw4', points: [{ x: -2900, y: -100 }, { x: -2500, y: -100 }] },
    { id: 'sw5', points: [{ x: -2900, y: 100 }, { x: -2500, y: 100 }] },
    { id: 'sw6', points: [{ x: -1700, y: 0 }, { x: -1000, y: 0 }] },
    // U6:A (74LS86)
    { id: 'sw7', points: [{ x: -2900, y: 1100 }, { x: -2500, y: 1100 }] },
    { id: 'sw8', points: [{ x: -2900, y: 1300 }, { x: -2500, y: 1300 }] },
    { id: 'sw9', points: [{ x: -1700, y: 1200 }, { x: -1000, y: 1200 }] },
    // U4:A (74LS00)
    { id: 'sw10', points: [{ x: 100, y: -1300 }, { x: 500, y: -1300 }] },
    { id: 'sw11', points: [{ x: 100, y: -1100 }, { x: 500, y: -1100 }] },
    { id: 'sw12', points: [{ x: 1300, y: -1200 }, { x: 2000, y: -1200 }] },
    // U5:A (74LS02)
    { id: 'sw13', points: [{ x: 100, y: -100 }, { x: 500, y: -100 }] },
    { id: 'sw14', points: [{ x: 100, y: 100 }, { x: 500, y: 100 }] },
    { id: 'sw15', points: [{ x: 1300, y: 0 }, { x: 2000, y: 0 }] },
    // U8:A (4077)
    { id: 'sw16', points: [{ x: 100, y: 1100 }, { x: 500, y: 1100 }] },
    { id: 'sw17', points: [{ x: 100, y: 1300 }, { x: 500, y: 1300 }] },
    { id: 'sw18', points: [{ x: 1300, y: 1200 }, { x: 2000, y: 1200 }] },
    // U2:A (74LS04)
    { id: 'sw19', points: [{ x: 3000, y: -1200 }, { x: 3200, y: -1200 }] },
    { id: 'sw20', points: [{ x: 4000, y: -1200 }, { x: 4500, y: -1200 }] },
  ],
  junctions: [],
  wireLabels: [],
  annotations: [],
};

export const FULL_ADDER_SWITCHES_SAMPLE: SchematicProject = {
  version: '8.13',
  title: 'Lab 1 (Fig 2-29): Full Adder with OR_3 & Pull-Up Switches',
  author: 'Digital Logic Lab',
  revision: '2.29',
  sheetSize: 'A4',
  components: [
    { id: 'fa2-vcc', deviceType: 'POWER', reference: 'VCC', value: '+5V', x: -2900, y: -2000, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'fa2-r1', deviceType: 'RES', reference: 'R1', value: '10k', x: -3300, y: -1300, rotation: 90, mirrorX: false, mirrorY: false },
    { id: 'fa2-r2', deviceType: 'RES', reference: 'R2', value: '10k', x: -2900, y: -1300, rotation: 90, mirrorX: false, mirrorY: false },
    { id: 'fa2-r3', deviceType: 'RES', reference: 'R3', value: '10k', x: -2500, y: -1300, rotation: 90, mirrorX: false, mirrorY: false },
    { id: 'fa2-swa', deviceType: 'SWITCH', reference: 'SW1', value: 'a', x: -3800, y: -600, rotation: 0, mirrorX: false, mirrorY: false, state: { closed: false } },
    { id: 'fa2-swb', deviceType: 'SWITCH', reference: 'SW2', value: 'b', x: -3800, y: -200, rotation: 0, mirrorX: false, mirrorY: false, state: { closed: true } },
    { id: 'fa2-swc', deviceType: 'SWITCH', reference: 'SW3', value: 'cin', x: -3800, y: 200, rotation: 0, mirrorX: false, mirrorY: false, state: { closed: false } },
    { id: 'fa2-gnd', deviceType: 'GROUND', reference: 'GND', value: 'GND', x: -4100, y: 700, rotation: 0, mirrorX: false, mirrorY: false },

    { id: 'fa2-u1', deviceType: 'XOR', reference: 'U1', value: 'XOR', x: -800, y: -500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'fa2-u2', deviceType: 'XOR', reference: 'U2', value: 'XOR', x: 500, y: -400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'fa2-u3', deviceType: 'AND', reference: 'U3', value: 'AND', x: -800, y: 500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'fa2-u4', deviceType: 'AND', reference: 'U4', value: 'AND', x: -800, y: 1100, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'fa2-u5', deviceType: 'AND', reference: 'U5', value: 'AND', x: -800, y: 1700, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'fa2-u6', deviceType: 'OR_3', reference: 'U6', value: 'OR_3', x: 500, y: 1100, rotation: 0, mirrorX: false, mirrorY: false },

    { id: 'fa2-psum', deviceType: 'LOGICPROBE_BIG', reference: 'SUM', value: 'SUM', x: 1500, y: -400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'fa2-pcout', deviceType: 'LOGICPROBE_BIG', reference: 'COUT', value: 'Cout', x: 1500, y: 1100, rotation: 0, mirrorX: false, mirrorY: false },
  ],
  wires: [
    // VCC & 3x 10k pull-up resistors
    { id: 'fa2-w1', points: [{ x: -2900, y: -1800 }, { x: -2900, y: -1600 }] },
    { id: 'fa2-w2', points: [{ x: -3300, y: -1600 }, { x: -2500, y: -1600 }] },
    // GND bus for switches
    { id: 'fa2-w3', points: [{ x: -4100, y: -600 }, { x: -4100, y: 500 }] },
    // Pull-up bottom drops to switches & logic lines a, b, cin
    { id: 'fa2-w4', points: [{ x: -3300, y: -1000 }, { x: -3300, y: -600 }] },
    { id: 'fa2-w5', points: [{ x: -2900, y: -1000 }, { x: -2900, y: -200 }] },
    { id: 'fa2-w6', points: [{ x: -2500, y: -1000 }, { x: -2500, y: 200 }] },
    // Signal a -> U1.A, U3.A, U4.A
    { id: 'fa2-w7', points: [{ x: -3500, y: -600 }, { x: -1200, y: -600 }] },
    { id: 'fa2-w8', points: [{ x: -2000, y: -600 }, { x: -2000, y: 1000 }, { x: -1200, y: 1000 }] },
    { id: 'fa2-w9', points: [{ x: -2000, y: 400 }, { x: -1200, y: 400 }] },
    // Signal b -> U1.B, U3.B, U5.A
    { id: 'fa2-w10', points: [{ x: -3500, y: -200 }, { x: -1500, y: -200 }, { x: -1500, y: -400 }, { x: -1200, y: -400 }] },
    { id: 'fa2-w11', points: [{ x: -1800, y: -200 }, { x: -1800, y: 1600 }, { x: -1200, y: 1600 }] },
    { id: 'fa2-w12', points: [{ x: -1800, y: 600 }, { x: -1200, y: 600 }] },
    // Signal cin -> U2.B, U4.B, U5.B
    { id: 'fa2-w13', points: [{ x: -3500, y: 200 }, { x: -100, y: 200 }, { x: -100, y: -300 }, { x: 100, y: -300 }] },
    { id: 'fa2-w14', points: [{ x: -1600, y: 200 }, { x: -1600, y: 1800 }, { x: -1200, y: 1800 }] },
    { id: 'fa2-w15', points: [{ x: -1600, y: 1200 }, { x: -1200, y: 1200 }] },
    // Gates interconnections
    { id: 'fa2-w16', points: [{ x: -400, y: -500 }, { x: 100, y: -500 }] },
    { id: 'fa2-w17', points: [{ x: 900, y: -400 }, { x: 1200, y: -400 }] },
    { id: 'fa2-w18', points: [{ x: -400, y: 500 }, { x: -100, y: 500 }, { x: -100, y: 1000 }, { x: 100, y: 1000 }] },
    { id: 'fa2-w19', points: [{ x: -400, y: 1100 }, { x: 100, y: 1100 }] },
    { id: 'fa2-w20', points: [{ x: -400, y: 1700 }, { x: -100, y: 1700 }, { x: -100, y: 1200 }, { x: 100, y: 1200 }] },
    { id: 'fa2-w21', points: [{ x: 900, y: 1100 }, { x: 1200, y: 1100 }] },
  ],
  junctions: [
    { id: 'fa2-j1', x: -2900, y: -1600 },
    { id: 'fa2-j2', x: -4100, y: -200 },
    { id: 'fa2-j3', x: -4100, y: 200 },
    { id: 'fa2-j4', x: -3300, y: -600 },
    { id: 'fa2-j5', x: -2900, y: -200 },
    { id: 'fa2-j6', x: -2500, y: 200 },
    { id: 'fa2-j7', x: -2000, y: -600 },
    { id: 'fa2-j8', x: -2000, y: 400 },
    { id: 'fa2-j9', x: -1800, y: -200 },
    { id: 'fa2-j10', x: -1800, y: 600 },
    { id: 'fa2-j11', x: -1600, y: 200 },
    { id: 'fa2-j12', x: -1600, y: 1200 },
  ],
  wireLabels: [],
  annotations: [
    { id: 'fa2-t1', x: -4100, y: -2400, text: 'آزمایش ۱ (شکل ۲-۲۹): تمام جمع کننده با گیت OR_3 و کلیدهای پول‌آپ', fontSize: 15, color: '#000080' },
    { id: 'fa2-t2', x: -4100, y: -2200, text: 'Open Switch = 1 (10k Pull-Up) | Closed Switch = 0 (GND)', fontSize: 11, color: '#374151' },
  ],
};

export const ENCODER_74147_LAB2_SAMPLE: SchematicProject = {
  version: '8.13',
  title: 'Lab 2 (Fig 2-39): 74147 Priority Encoder',
  author: 'Digital Logic Lab',
  revision: '2.39',
  sheetSize: 'A4',
  components: [
    { id: 'e47-vcc', deviceType: 'POWER', reference: 'VCC', value: '+5V', x: -1400, y: -2100, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e47-gnd', deviceType: 'GROUND', reference: 'GND', value: 'GND', x: -3700, y: 1600, rotation: 0, mirrorX: false, mirrorY: false },

    // 9x 10k Pull-up resistors (vertical, R1..R9 left-to-right; R9 feeds I1, R1 feeds I9 to prevent wire crossings)
    ...Array.from({ length: 9 }, (_, i) => ({
      id: `e47-r${i + 1}`,
      deviceType: 'RES',
      reference: `R${i + 1}`,
      value: '10k',
      x: -2600 + i * 300,
      y: -1300,
      rotation: 90 as const,
      mirrorX: false,
      mirrorY: false,
    })),

    // 9x Input Switches S1..S9 (default S3 closed -> BCD 3 = 0011)
    ...Array.from({ length: 9 }, (_, i) => ({
      id: `e47-sw${i + 1}`,
      deviceType: 'SWITCH',
      reference: `SW${i + 1}`,
      value: `IN ${i + 1}`,
      x: -3400,
      y: -500 + i * 200,
      rotation: 0 as const,
      mirrorX: false,
      mirrorY: false,
      state: { closed: i === 2 },
    })),

    // 74147 Priority Encoder IC
    { id: 'e47-u1', deviceType: '74147', reference: 'U1', value: '74147', x: 1200, y: 300, rotation: 0, mirrorX: false, mirrorY: false },

    // 4x NOT Gates converting active-low Q0..Q3 to positive BCD bits
    { id: 'e47-n0', deviceType: 'NOT', reference: 'U2', value: 'NOT', x: 2800, y: -300, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e47-n1', deviceType: 'NOT', reference: 'U3', value: 'NOT', x: 2800, y: 100, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e47-n2', deviceType: 'NOT', reference: 'U4', value: 'NOT', x: 2800, y: 500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e47-n3', deviceType: 'NOT', reference: 'U5', value: 'NOT', x: 2800, y: 900, rotation: 0, mirrorX: false, mirrorY: false },

    { id: 'e47-p0', deviceType: 'LOGICPROBE', reference: 'BCD0', value: 'B0', x: 3700, y: -300, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e47-p1', deviceType: 'LOGICPROBE', reference: 'BCD1', value: 'B1', x: 3700, y: 100, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e47-p2', deviceType: 'LOGICPROBE', reference: 'BCD2', value: 'B2', x: 3700, y: 500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e47-p3', deviceType: 'LOGICPROBE', reference: 'BCD3', value: 'B3', x: 3700, y: 900, rotation: 0, mirrorX: false, mirrorY: false },
  ],
  wires: [
    // VCC to top resistor rail
    { id: 'e47-wvcc', points: [{ x: -1400, y: -1900 }, { x: -1400, y: -1600 }] },
    { id: 'e47-wrail', points: [{ x: -2600, y: -1600 }, { x: -200, y: -1600 }] },
    // GND bus for all 9 switches
    { id: 'e47-wgnd', points: [{ x: -3700, y: -500 }, { x: -3700, y: 1400 }] },
    // Horizontal switch lines to 74147 inputs I1..I9 & vertical resistor drops
    ...Array.from({ length: 9 }, (_, i) => ({
      id: `e47-wh${i + 1}`,
      points: [{ x: -3100, y: -500 + i * 200 }, { x: 600, y: -500 + i * 200 }],
    })),
    ...Array.from({ length: 9 }, (_, i) => ({
      id: `e47-wr${i + 1}`,
      points: [
        { x: -2600 + (8 - i) * 300, y: -1000 },
        { x: -2600 + (8 - i) * 300, y: -500 + i * 200 },
      ],
    })),
    // 74147 Q0..Q3 (1800, 0/200/400/600) -> NOT gates (2400, -300/100/500/900)
    { id: 'e47-wq0', points: [{ x: 1800, y: 0 }, { x: 2000, y: 0 }, { x: 2000, y: -300 }, { x: 2400, y: -300 }] },
    { id: 'e47-wq1', points: [{ x: 1800, y: 200 }, { x: 2200, y: 200 }, { x: 2200, y: 100 }, { x: 2400, y: 100 }] },
    { id: 'e47-wq2', points: [{ x: 1800, y: 400 }, { x: 2200, y: 400 }, { x: 2200, y: 500 }, { x: 2400, y: 500 }] },
    { id: 'e47-wq3', points: [{ x: 1800, y: 600 }, { x: 2000, y: 600 }, { x: 2000, y: 900 }, { x: 2400, y: 900 }] },
    // NOT outputs -> Probes
    { id: 'e47-wp0', points: [{ x: 3200, y: -300 }, { x: 3400, y: -300 }] },
    { id: 'e47-wp1', points: [{ x: 3200, y: 100 }, { x: 3400, y: 100 }] },
    { id: 'e47-wp2', points: [{ x: 3200, y: 500 }, { x: 3400, y: 500 }] },
    { id: 'e47-wp3', points: [{ x: 3200, y: 900 }, { x: 3400, y: 900 }] },
  ],
  junctions: [
    ...Array.from({ length: 7 }, (_, i) => ({ id: `e47-jtop${i}`, x: -2300 + i * 300, y: -1600 })),
    ...Array.from({ length: 8 }, (_, i) => ({ id: `e47-jg${i}`, x: -3700, y: -300 + i * 200 })),
    ...Array.from({ length: 9 }, (_, i) => ({ id: `e47-jd${i}`, x: -2600 + (8 - i) * 300, y: -500 + i * 200 })),
  ],
  wireLabels: [],
  annotations: [
    { id: 'e47-t1', x: -3700, y: -2500, text: 'آزمایش ۲ (شکل ۲-۳۹): انکدر با تقدم ورودی 74147', fontSize: 15, color: '#000080' },
    { id: 'e47-t2', x: -3700, y: -2300, text: '74147 PRIORITY ENCODER (Active-Low Inputs 1..9 -> Inverted to Positive BCD Q3..Q0)', fontSize: 11, color: '#374151' },
  ],
};

export const DECODER_74138_74155_SAMPLE: SchematicProject = {
  version: '8.13',
  title: 'Decoders Lab: 74138 & 74155 3x8 Decoders',
  author: 'Digital Logic Lab',
  revision: '1.0',
  sheetSize: 'A4',
  components: [
    // Left Half: 74138 3x8 Decoder + Full Adder
    { id: 'd38-a', deviceType: 'LOGICSTATE', reference: 'A', value: 'A', x: -4300, y: -1100, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'd38-b', deviceType: 'LOGICSTATE', reference: 'B', value: 'B', x: -4300, y: -800, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'd38-c', deviceType: 'LOGICSTATE', reference: 'CIN', value: 'C', x: -4300, y: -500, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'd38-vcc', deviceType: 'POWER', reference: 'VCC1', value: '+5V', x: -3600, y: -300, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'd38-gnd', deviceType: 'GROUND', reference: 'GND1', value: 'GND', x: -3600, y: 300, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'd38-u1', deviceType: '74138', reference: 'U1', value: '74138', x: -2700, y: -600, rotation: 0, mirrorX: false, mirrorY: false },
    ...Array.from({ length: 8 }, (_, idx) => ({
      id: `d38-py${idx}`,
      deviceType: 'LOGICPROBE',
      reference: `Y${idx}`,
      value: `~Y${idx}`,
      x: -1400,
      y: -1300 + idx * 200,
      rotation: 0 as const,
      mirrorX: false,
      mirrorY: false,
      hideReference: true,
    })),
    // Full Adder from 74138 active-low minterms: SUM = ~(Y1*Y2*Y4*Y7), COUT = ~(Y3*Y5*Y6*Y7)
    { id: 'd38-sa1', deviceType: 'AND', reference: 'U3', value: 'AND', x: -2800, y: 1200, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'd38-sa2', deviceType: 'AND', reference: 'U4', value: 'AND', x: -2800, y: 1800, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'd38-sn', deviceType: 'NAND', reference: 'U5', value: 'SUM', x: -1600, y: 1500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'd38-psum', deviceType: 'LOGICPROBE_BIG', reference: 'SUM', value: 'SUM', x: -700, y: 1500, rotation: 0, mirrorX: false, mirrorY: false },

    { id: 'd38-ca1', deviceType: 'AND', reference: 'U6', value: 'AND', x: -2800, y: 2400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'd38-ca2', deviceType: 'AND', reference: 'U7', value: 'AND', x: -2800, y: 3000, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'd38-cn', deviceType: 'NAND', reference: 'U8', value: 'COUT', x: -1600, y: 2700, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'd38-pcout', deviceType: 'LOGICPROBE_BIG', reference: 'COUT', value: 'COUT', x: -700, y: 2700, rotation: 0, mirrorX: false, mirrorY: false },

    // Right Half: 74155 Dual 2x4 configured as 3x8 Decoder (Fig 1-3)
    { id: 'd55-e', deviceType: 'LOGICSTATE', reference: 'E_N', value: '~E', x: 800, y: -1500, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'd55-c', deviceType: 'LOGICSTATE', reference: 'C2', value: 'C', x: 800, y: -1200, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'd55-b', deviceType: 'LOGICSTATE', reference: 'B2', value: 'B', x: 800, y: -700, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'd55-a', deviceType: 'LOGICSTATE', reference: 'A2', value: 'A', x: 800, y: -500, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'd55-u2', deviceType: '74155', reference: 'U2', value: '74155', x: 2400, y: -600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'd55-p4', deviceType: 'LOGICPROBE', reference: 'M4', value: '~4', x: 3700, y: -1300, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'd55-p5', deviceType: 'LOGICPROBE', reference: 'M5', value: '~5', x: 3700, y: -1100, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'd55-p6', deviceType: 'LOGICPROBE', reference: 'M6', value: '~6', x: 3700, y: -900, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'd55-p7', deviceType: 'LOGICPROBE', reference: 'M7', value: '~7', x: 3700, y: -700, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'd55-p0', deviceType: 'LOGICPROBE', reference: 'M0', value: '~0', x: 3700, y: -500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'd55-p1', deviceType: 'LOGICPROBE', reference: 'M1', value: '~1', x: 3700, y: -300, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'd55-p2', deviceType: 'LOGICPROBE', reference: 'M2', value: '~2', x: 3700, y: -100, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'd55-p3', deviceType: 'LOGICPROBE', reference: 'M3', value: '~3', x: 3700, y: 100, rotation: 0, mirrorX: false, mirrorY: false },
  ],
  wires: [
    // 74138 inputs
    { id: 'd38-w1', points: [{ x: -4000, y: -1100 }, { x: -3300, y: -1100 }] },
    { id: 'd38-w2', points: [{ x: -4000, y: -800 }, { x: -3600, y: -800 }, { x: -3600, y: -900 }, { x: -3300, y: -900 }] },
    { id: 'd38-w3', points: [{ x: -4000, y: -500 }, { x: -3500, y: -500 }, { x: -3500, y: -700 }, { x: -3300, y: -700 }] },
    { id: 'd38-w4', points: [{ x: -3600, y: -100 }, { x: -3400, y: -100 }, { x: -3400, y: -500 }, { x: -3300, y: -500 }] },
    { id: 'd38-w5', points: [{ x: -3600, y: 100 }, { x: -3300, y: 100 }, { x: -3300, y: -300 }] },
    { id: 'd38-w6', points: [{ x: -3300, y: -100 }, { x: -3300, y: -100 }] },
    { id: 'd38-w6b', points: [{ x: -3400, y: 100 }, { x: -3400, y: -100 }, { x: -3300, y: -100 }] },
    ...Array.from({ length: 8 }, (_, idx) => ({
      id: `d38-wy${idx}`,
      points: [{ x: -2100, y: -1300 + idx * 200 }, { x: -1700, y: -1300 + idx * 200 }],
    })),
    // Full adder gate outputs
    { id: 'd38-ws1', points: [{ x: -2400, y: 1200 }, { x: -2200, y: 1200 }, { x: -2200, y: 1400 }, { x: -2000, y: 1400 }] },
    { id: 'd38-ws2', points: [{ x: -2400, y: 1800 }, { x: -2200, y: 1800 }, { x: -2200, y: 1600 }, { x: -2000, y: 1600 }] },
    { id: 'd38-ws3', points: [{ x: -1200, y: 1500 }, { x: -1000, y: 1500 }] },
    { id: 'd38-wc1', points: [{ x: -2400, y: 2400 }, { x: -2200, y: 2400 }, { x: -2200, y: 2600 }, { x: -2000, y: 2600 }] },
    { id: 'd38-wc2', points: [{ x: -2400, y: 3000 }, { x: -2200, y: 3000 }, { x: -2200, y: 2800 }, { x: -2000, y: 2800 }] },
    { id: 'd38-wc3', points: [{ x: -1200, y: 2700 }, { x: -1000, y: 2700 }] },

    // 74155 3x8 wiring
    { id: 'd55-wc', points: [{ x: 1100, y: -1200 }, { x: 1800, y: -1200 }] },
    { id: 'd55-wc2', points: [{ x: 1400, y: -1200 }, { x: 1400, y: 0 }, { x: 1800, y: 0 }] },
    { id: 'd55-we', points: [{ x: 1100, y: -1500 }, { x: 1600, y: -1500 }, { x: 1600, y: -1000 }, { x: 1800, y: -1000 }] },
    { id: 'd55-we2', points: [{ x: 1600, y: -1000 }, { x: 1600, y: -200 }, { x: 1800, y: -200 }] },
    { id: 'd55-wb', points: [{ x: 1100, y: -700 }, { x: 1800, y: -700 }] },
    { id: 'd55-wa', points: [{ x: 1100, y: -500 }, { x: 1800, y: -500 }] },
    ...Array.from({ length: 8 }, (_, idx) => ({
      id: `d55-wo${idx}`,
      points: [{ x: 3000, y: -1300 + idx * 200 }, { x: 3400, y: -1300 + idx * 200 }],
    })),
  ],
  junctions: [
    { id: 'd38-jg1', x: -3400, y: 100 },
    { id: 'd55-jc1', x: 1400, y: -1200 },
    { id: 'd55-je1', x: 1600, y: -1000 },
  ],
  wireLabels: [
    { id: 'd38-ly1a', x: -1900, y: -1100, text: 'M1' },
    { id: 'd38-ly2a', x: -1900, y: -900, text: 'M2' },
    { id: 'd38-ly3a', x: -1900, y: -700, text: 'M3' },
    { id: 'd38-ly4a', x: -1900, y: -500, text: 'M4' },
    { id: 'd38-ly5a', x: -1900, y: -300, text: 'M5' },
    { id: 'd38-ly6a', x: -1900, y: -100, text: 'M6' },
    { id: 'd38-ly7a', x: -1900, y: 100, text: 'M7' },
    { id: 'd38-ly1b', x: -3200, y: 1100, text: 'M1' },
    { id: 'd38-ly2b', x: -3200, y: 1300, text: 'M2' },
    { id: 'd38-ly4b', x: -3200, y: 1700, text: 'M4' },
    { id: 'd38-ly7b', x: -3200, y: 1900, text: 'M7' },
    { id: 'd38-ly3b', x: -3200, y: 2300, text: 'M3' },
    { id: 'd38-ly5b', x: -3200, y: 2500, text: 'M5' },
    { id: 'd38-ly6b', x: -3200, y: 2900, text: 'M6' },
    { id: 'd38-ly7c', x: -3200, y: 3100, text: 'M7' },
  ],
  annotations: [
    { id: 'd38-t1', x: -4300, y: -2000, text: 'آزمایش دیکدر و دی‌مالتی‌پلکسر (74138 + Full Adder & 74155 3x8 Decoder)', fontSize: 15, color: '#000080' },
  ],
};

export const MUX_74153_FULL_ADDER_SAMPLE: SchematicProject = {
  version: '8.13',
  title: 'Multiplexer Lab: 74153 Dual 4x1 MUX Full Adder',
  author: 'Digital Logic Lab',
  revision: '1.0',
  sheetSize: 'A4',
  components: [
    { id: 'm53-a', deviceType: 'LOGICSTATE', reference: 'A', value: 'A', x: -3300, y: -200, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'm53-b', deviceType: 'LOGICSTATE', reference: 'B', value: 'B', x: -3300, y: 200, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'm53-cin', deviceType: 'LOGICSTATE', reference: 'CIN', value: 'CIN', x: -3300, y: -900, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'm53-not', deviceType: 'NOT', reference: 'U2', value: 'NOT', x: -2100, y: -600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'm53-vcc', deviceType: 'POWER', reference: 'VCC', value: '+5V', x: -1600, y: 1300, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'm53-gnd', deviceType: 'GROUND', reference: 'GND', value: 'GND', x: -1600, y: 800, rotation: 0, mirrorX: false, mirrorY: false },

    { id: 'm53-u1', deviceType: '74153', reference: 'U1', value: '74153', x: -200, y: 0, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'm53-psum', deviceType: 'LOGICPROBE_BIG', reference: 'SUM', value: 'SUM', x: 1300, y: -600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'm53-pcout', deviceType: 'LOGICPROBE_BIG', reference: 'COUT', value: 'COUT', x: 1300, y: 600, rotation: 0, mirrorX: false, mirrorY: false },
  ],
  wires: [
    // Select A & B
    { id: 'm53-wa', points: [{ x: -3000, y: -200 }, { x: -1900, y: -200 }, { x: -1900, y: -100 }, { x: -800, y: -100 }] },
    { id: 'm53-wb', points: [{ x: -3000, y: 200 }, { x: -1900, y: 200 }, { x: -1900, y: 100 }, { x: -800, y: 100 }] },
    // CIN & ~CIN
    { id: 'm53-wc1', points: [{ x: -3000, y: -900 }, { x: -800, y: -900 }] },
    { id: 'm53-wc2', points: [{ x: -2700, y: -900 }, { x: -2700, y: -600 }, { x: -2500, y: -600 }] },
    { id: 'm53-wc3', points: [{ x: -1700, y: -600 }, { x: -1300, y: -600 }, { x: -1300, y: -700 }, { x: -800, y: -700 }] },
    { id: 'm53-wc4', points: [{ x: -1300, y: -600 }, { x: -1300, y: -500 }, { x: -800, y: -500 }] },
    { id: 'm53-wc5', points: [{ x: -1100, y: -900 }, { x: -1100, y: -300 }, { x: -800, y: -300 }] },
    // Carry inputs: 2C1=CIN, 2C2=CIN, 2C0=GND, 2C3=VCC, 1G=GND, 2G=GND
    { id: 'm53-wc6', points: [{ x: -1100, y: -300 }, { x: -1100, y: 700 }, { x: -800, y: 700 }] },
    { id: 'm53-wc7', points: [{ x: -1100, y: 700 }, { x: -1100, y: 900 }, { x: -800, y: 900 }] },
    { id: 'm53-wg1', points: [{ x: -1600, y: 600 }, { x: -1600, y: 500 }, { x: -800, y: 500 }] },
    { id: 'm53-wg2', points: [{ x: -1500, y: 500 }, { x: -1500, y: 300 }, { x: -800, y: 300 }] },
    { id: 'm53-wg3', points: [{ x: -1500, y: 300 }, { x: -1500, y: -1100 }, { x: -800, y: -1100 }] },
    { id: 'm53-wv', points: [{ x: -1600, y: 1500 }, { x: -1600, y: 1600 }, { x: -1000, y: 1600 }, { x: -1000, y: 1100 }, { x: -800, y: 1100 }] },
    // Outputs
    { id: 'm53-wo1', points: [{ x: 400, y: -600 }, { x: 1000, y: -600 }] },
    { id: 'm53-wo2', points: [{ x: 400, y: 600 }, { x: 1000, y: 600 }] },
  ],
  junctions: [
    { id: 'm53-j1', x: -2700, y: -900 },
    { id: 'm53-j2', x: -1300, y: -600 },
    { id: 'm53-j3', x: -1100, y: -900 },
    { id: 'm53-j4', x: -1100, y: -300 },
    { id: 'm53-j5', x: -1100, y: 700 },
    { id: 'm53-j6', x: -1500, y: 500 },
    { id: 'm53-j7', x: -1500, y: 300 },
  ],
  wireLabels: [],
  annotations: [
    { id: 'm53-t1', x: -3300, y: -1600, text: 'پیاده‌سازی مدار Full Adder با مالتی‌پلکسر 74153 (سوال ۲-۱)', fontSize: 15, color: '#000080' },
    { id: 'm53-t2', x: -3300, y: -1400, text: '1Y = SUM (1C0=Cin, 1C1=~Cin, 1C2=~Cin, 1C3=Cin) | 2Y = COUT (2C0=0, 2C1=Cin, 2C2=Cin, 2C3=1)', fontSize: 11, color: '#374151' },
  ],
};

export const COMPARATOR_7485_7486_SAMPLE: SchematicProject = {
  version: '8.13',
  title: 'Comparators Lab: 8-Bit 7485 Cascade & 2-Bit 7486/7432',
  author: 'Digital Logic Lab',
  revision: '1.0',
  sheetSize: 'A4',
  components: [
    // Low Nibble Inputs (A3..A0, B3..B0) & Cascade Initial
    { id: 'c85-a0', deviceType: 'LOGICSTATE', reference: 'A0', value: 'A0', x: -3900, y: -2000, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'c85-a1', deviceType: 'LOGICSTATE', reference: 'A1', value: 'A1', x: -3900, y: -1800, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'c85-a2', deviceType: 'LOGICSTATE', reference: 'A2', value: 'A2', x: -3900, y: -1600, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'c85-a3', deviceType: 'LOGICSTATE', reference: 'A3', value: 'A3', x: -3900, y: -1400, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'c85-b0', deviceType: 'LOGICSTATE', reference: 'B0', value: 'B0', x: -3900, y: -1200, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'c85-b1', deviceType: 'LOGICSTATE', reference: 'B1', value: 'B1', x: -3900, y: -1000, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'c85-b2', deviceType: 'LOGICSTATE', reference: 'B2', value: 'B2', x: -3900, y: -800, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'c85-b3', deviceType: 'LOGICSTATE', reference: 'B3', value: 'B3', x: -3900, y: -600, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'c85-gnd', deviceType: 'GROUND', reference: 'GND1', value: 'GND', x: -3300, y: 200, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'c85-vcc', deviceType: 'POWER', reference: 'VCC1', value: '+5V', x: -3100, y: -400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'c85-u1', deviceType: '7485', reference: 'U1', value: '7485 (LOW)', x: -2200, y: -1000, rotation: 0, mirrorX: false, mirrorY: false },

    // High Nibble Inputs (A7..A4, B7..B4) -> U2 (7485)
    { id: 'c85-a4', deviceType: 'LOGICSTATE', reference: 'A4', value: 'A4', x: -700, y: -2000, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'c85-a5', deviceType: 'LOGICSTATE', reference: 'A5', value: 'A5', x: -700, y: -1800, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'c85-a6', deviceType: 'LOGICSTATE', reference: 'A6', value: 'A6', x: -700, y: -1600, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'c85-a7', deviceType: 'LOGICSTATE', reference: 'A7', value: 'A7', x: -700, y: -1400, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'c85-b4', deviceType: 'LOGICSTATE', reference: 'B4', value: 'B4', x: -700, y: -1200, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'c85-b5', deviceType: 'LOGICSTATE', reference: 'B5', value: 'B5', x: -700, y: -1000, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'c85-b6', deviceType: 'LOGICSTATE', reference: 'B6', value: 'B6', x: -700, y: -800, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'c85-b7', deviceType: 'LOGICSTATE', reference: 'B7', value: 'B7', x: -700, y: -600, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'c85-u2', deviceType: '7485', reference: 'U2', value: '7485 (HIGH)', x: 800, y: -1000, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'c85-pgt', deviceType: 'LOGICPROBE_BIG', reference: 'P_GT', value: 'A>B', x: 2300, y: -1600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'c85-peq', deviceType: 'LOGICPROBE_BIG', reference: 'P_EQ', value: 'A=B', x: 2300, y: -1000, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'c85-plt', deviceType: 'LOGICPROBE_BIG', reference: 'P_LT', value: 'A<B', x: 2300, y: -400, rotation: 0, mirrorX: false, mirrorY: false },

    // Bottom: 2-Bit Equality Comparator (7486 XOR + 7432 OR + LED)
    { id: 'c2-a0', deviceType: 'LOGICSTATE', reference: 'X0', value: 'a0', x: -3300, y: 1200, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'c2-b0', deviceType: 'LOGICSTATE', reference: 'Y0', value: 'b0', x: -3300, y: 1400, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'c2-a1', deviceType: 'LOGICSTATE', reference: 'X1', value: 'a1', x: -3300, y: 1900, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'c2-b1', deviceType: 'LOGICSTATE', reference: 'Y1', value: 'b1', x: -3300, y: 2100, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'c2-u3', deviceType: '7486', reference: 'U3', value: '7486', x: -2000, y: 1300, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'c2-u4', deviceType: '7486', reference: 'U4', value: '7486', x: -2000, y: 2000, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'c2-u5', deviceType: '7432', reference: 'U5', value: '7432', x: -500, y: 1600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'c2-pf', deviceType: 'LOGICPROBE_BIG', reference: 'F', value: 'A!=B', x: 700, y: 1600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'c2-led', deviceType: 'LED-RED', reference: 'D1', value: 'LED-RED', x: 700, y: 2100, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'c2-gnd', deviceType: 'GROUND', reference: 'GND2', value: 'GND', x: 1300, y: 2300, rotation: 0, mirrorX: false, mirrorY: false },
  ],
  wires: [
    ...Array.from({ length: 8 }, (_, idx) => ({
      id: `c85-wu1-${idx}`,
      points: [{ x: -3600, y: -2000 + idx * 200 }, { x: -2800, y: -2000 + idx * 200 }],
    })),
    { id: 'c85-wg1', points: [{ x: -3300, y: 0 }, { x: -2800, y: 0 }] },
    { id: 'c85-wg2', points: [{ x: -3300, y: 0 }, { x: -3300, y: -400 }, { x: -2800, y: -400 }] },
    { id: 'c85-wv1', points: [{ x: -3100, y: -200 }, { x: -2800, y: -200 }] },
    // U2 nibble inputs
    ...Array.from({ length: 8 }, (_, idx) => ({
      id: `c85-wu2-${idx}`,
      points: [{ x: -400, y: -2000 + idx * 200 }, { x: 200, y: -2000 + idx * 200 }],
    })),
    // Cascade U1 outputs (-1600, -1300/-1000/-700) -> U2 cascade inputs (200, 0/-200/-400)
    { id: 'c85-wc1', points: [{ x: -1600, y: -1300 }, { x: -1200, y: -1300 }, { x: -1200, y: 0 }, { x: 200, y: 0 }] },
    { id: 'c85-wc2', points: [{ x: -1600, y: -1000 }, { x: -1300, y: -1000 }, { x: -1300, y: -200 }, { x: 200, y: -200 }] },
    { id: 'c85-wc3', points: [{ x: -1600, y: -700 }, { x: -1400, y: -700 }, { x: -1400, y: -400 }, { x: 200, y: -400 }] },
    // U2 outputs -> Probes
    { id: 'c85-wo1', points: [{ x: 1400, y: -1300 }, { x: 1700, y: -1300 }, { x: 1700, y: -1600 }, { x: 1900, y: -1600 }] },
    { id: 'c85-wo2', points: [{ x: 1400, y: -1000 }, { x: 1900, y: -1000 }] },
    { id: 'c85-wo3', points: [{ x: 1400, y: -700 }, { x: 1700, y: -700 }, { x: 1700, y: -400 }, { x: 1900, y: -400 }] },

    // 2-Bit Comparator (7486 + 7432)
    { id: 'c2-w1', points: [{ x: -3000, y: 1200 }, { x: -2400, y: 1200 }] },
    { id: 'c2-w2', points: [{ x: -3000, y: 1400 }, { x: -2400, y: 1400 }] },
    { id: 'c2-w3', points: [{ x: -3000, y: 1900 }, { x: -2400, y: 1900 }] },
    { id: 'c2-w4', points: [{ x: -3000, y: 2100 }, { x: -2400, y: 2100 }] },
    { id: 'c2-w5', points: [{ x: -1600, y: 1300 }, { x: -1200, y: 1300 }, { x: -1200, y: 1500 }, { x: -900, y: 1500 }] },
    { id: 'c2-w6', points: [{ x: -1600, y: 2000 }, { x: -1200, y: 2000 }, { x: -1200, y: 1700 }, { x: -900, y: 1700 }] },
    { id: 'c2-w7', points: [{ x: -100, y: 1600 }, { x: 400, y: 1600 }] },
    { id: 'c2-w8', points: [{ x: 100, y: 1600 }, { x: 100, y: 2100 }, { x: 400, y: 2100 }] },
    { id: 'c2-w9', points: [{ x: 1000, y: 2100 }, { x: 1300, y: 2100 }] },
  ],
  junctions: [
    { id: 'c85-jg1', x: -3300, y: 0 },
    { id: 'c2-jf', x: 100, y: 1600 },
  ],
  wireLabels: [],
  annotations: [
    { id: 'c85-t1', x: -3900, y: -2550, text: 'آزمایش مقایسه کننده‌ها: مقایسه کننده ۸ بیتی (2x 7485) و مقایسه کننده ۲ بیتی (7486 + 7432)', fontSize: 15, color: '#000080' },
    { id: 'c85-t2', x: -3300, y: 800, text: '2-BIT EQUALITY COMPARATOR (7486 XOR + 7432 OR): F=0 when A=B, F=1 when A!=B', fontSize: 11, color: '#374151' },
  ],
};

export const RTL_NPN_TTL_CMOS_SAMPLE: SchematicProject = {
  version: '8.13',
  title: 'RTL NPN Gates & 7400 TTL vs 4011 CMOS Lab',
  author: 'Digital Logic Lab',
  revision: '1.0',
  sheetSize: 'A4',
  components: [
    // 1. RTL NOT Gate (2N2222)
    { id: 'rnp-in1', deviceType: 'LOGICSTATE', reference: 'A_NOT', value: 'A', x: -4200, y: -1100, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'rnp-rb1', deviceType: 'RES', reference: 'R1', value: '10k', x: -3400, y: -1100, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'rnp-q1', deviceType: '2N2222', reference: 'Q1', value: '2N2222', x: -2700, y: -1100, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'rnp-rc1', deviceType: 'RES', reference: 'R2', value: '4.7k', x: -2700, y: -1800, rotation: 90, mirrorX: false, mirrorY: false },
    { id: 'rnp-vcc1', deviceType: 'POWER', reference: 'VCC1', value: '+5V', x: -2700, y: -2400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'rnp-gnd1', deviceType: 'GROUND', reference: 'GND1', value: 'GND', x: -2700, y: -400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'rnp-p1', deviceType: 'LOGICPROBE', reference: 'X_NOT', value: 'X', x: -1700, y: -1400, rotation: 0, mirrorX: false, mirrorY: false },

    // 2. RTL 2-Input NOR Gate (2x 2N2222)
    { id: 'rnp-ina', deviceType: 'LOGICSTATE', reference: 'A_NOR', value: 'A', x: -4200, y: 1200, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'rnp-rb2', deviceType: 'RES', reference: 'R3', value: '10k', x: -3400, y: 1200, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'rnp-q2', deviceType: '2N2222', reference: 'Q2', value: '2N2222', x: -2700, y: 1200, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'rnp-inb', deviceType: 'LOGICSTATE', reference: 'B_NOR', value: 'B', x: -4200, y: 2000, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'rnp-rb3', deviceType: 'RES', reference: 'R4', value: '10k', x: -3400, y: 2000, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'rnp-q3', deviceType: '2N2222', reference: 'Q3', value: '2N2222', x: -2700, y: 2000, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'rnp-rc2', deviceType: 'RES', reference: 'R5', value: '4.7k', x: -2700, y: 400, rotation: 90, mirrorX: false, mirrorY: false },
    { id: 'rnp-vcc2', deviceType: 'POWER', reference: 'VCC2', value: '+5V', x: -2700, y: -100, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'rnp-gnd2', deviceType: 'GROUND', reference: 'GND2', value: 'GND', x: -2700, y: 2700, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'rnp-p2', deviceType: 'LOGICPROBE', reference: 'X_NOR', value: 'NOR', x: -1700, y: 800, rotation: 0, mirrorX: false, mirrorY: false },

    // 3. 7404 LED Load + Voltmeter (VOH loaded)
    { id: 't4-in', deviceType: 'LOGICSTATE', reference: 'IN_04', value: 'A', x: -400, y: -1500, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 't4-u1', deviceType: '7404', reference: 'U1', value: '7404', x: 700, y: -1500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 't4-r', deviceType: 'RES', reference: 'R_LED', value: '330', x: 1800, y: -1500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 't4-led', deviceType: 'LED-RED', reference: 'D1', value: 'LED-RED', x: 2600, y: -1500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 't4-gnd', deviceType: 'GROUND', reference: 'GND3', value: 'GND', x: 2900, y: -1100, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 't4-vm', deviceType: 'DC_VOLTMETER', reference: 'VM1', value: '7404 VOH', x: 2200, y: -2100, rotation: 0, mirrorX: false, mirrorY: false },

    // 4. 7400 (TTL) vs 4011 (CMOS) 3-Stage Chain with Ammeter & Voltmeter
    { id: 'cmp-sw1', deviceType: 'LOGICSTATE', reference: 'SW_TTL', value: 'SW', x: -400, y: 0, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'cmp-vcc1', deviceType: 'POWER', reference: 'V_T', value: '+5V', x: 300, y: -500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'cmp-t1', deviceType: '7400', reference: 'G1_TTL', value: '7400', x: 700, y: -100, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'cmp-t2', deviceType: '7400', reference: 'G2_TTL', value: '7400', x: 1900, y: -200, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'cmp-am1', deviceType: 'DC_AMMETER', reference: 'AM1', value: 'TTL I', x: 3100, y: -200, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'cmp-t3', deviceType: '7400', reference: 'G3_TTL', value: '7400', x: 4300, y: -300, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'cmp-vm1', deviceType: 'DC_VOLTMETER', reference: 'VM2', value: 'TTL Vo', x: 3400, y: 500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'cmp-gnd1', deviceType: 'GROUND', reference: 'GND4', value: 'GND', x: 2700, y: 800, rotation: 0, mirrorX: false, mirrorY: false },

    { id: 'cmp-sw2', deviceType: 'LOGICSTATE', reference: 'SW_CMOS', value: 'SW', x: -400, y: 1800, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'cmp-vcc2', deviceType: 'POWER', reference: 'V_C', value: '+5V', x: 300, y: 1300, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'cmp-c1', deviceType: '4011', reference: 'G1_CMOS', value: '4011', x: 700, y: 1700, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'cmp-c2', deviceType: '4011', reference: 'G2_CMOS', value: '4011', x: 1900, y: 1600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'cmp-am2', deviceType: 'DC_AMMETER', reference: 'AM2', value: 'CMOS I', x: 3100, y: 1600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'cmp-c3', deviceType: '4011', reference: 'G3_CMOS', value: '4011', x: 4300, y: 1500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'cmp-vm2', deviceType: 'DC_VOLTMETER', reference: 'VM3', value: 'CMOS Vo', x: 3400, y: 2300, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'cmp-gnd2', deviceType: 'GROUND', reference: 'GND5', value: 'GND', x: 2700, y: 2600, rotation: 0, mirrorX: false, mirrorY: false },
  ],
  wires: [
    // RTL NOT
    { id: 'rnp-w1', points: [{ x: -3900, y: -1100 }, { x: -3700, y: -1100 }] },
    { id: 'rnp-w2', points: [{ x: -3100, y: -1100 }, { x: -3000, y: -1100 }] },
    { id: 'rnp-w3', points: [{ x: -2700, y: -2200 }, { x: -2700, y: -2100 }] },
    { id: 'rnp-w4', points: [{ x: -2700, y: -1500 }, { x: -2700, y: -1400 }] },
    { id: 'rnp-w5', points: [{ x: -2700, y: -1400 }, { x: -2000, y: -1400 }] },
    { id: 'rnp-w6', points: [{ x: -2700, y: -800 }, { x: -2700, y: -600 }] },
    // RTL NOR
    { id: 'rnp-w7', points: [{ x: -3900, y: 1200 }, { x: -3700, y: 1200 }] },
    { id: 'rnp-w8', points: [{ x: -3100, y: 1200 }, { x: -3000, y: 1200 }] },
    { id: 'rnp-w9', points: [{ x: -3900, y: 2000 }, { x: -3700, y: 2000 }] },
    { id: 'rnp-w10', points: [{ x: -3100, y: 2000 }, { x: -3000, y: 2000 }] },
    { id: 'rnp-w11', points: [{ x: -2700, y: 100 }, { x: -2700, y: 100 }] },
    { id: 'rnp-w12', points: [{ x: -2700, y: 700 }, { x: -2700, y: 900 }] },
    { id: 'rnp-w13', points: [{ x: -2700, y: 800 }, { x: -2000, y: 800 }] },
    { id: 'rnp-w14', points: [{ x: -2700, y: 800 }, { x: -2200, y: 800 }, { x: -2200, y: 1700 }, { x: -2700, y: 1700 }] },
    { id: 'rnp-w15', points: [{ x: -2700, y: 1500 }, { x: -2700, y: 1600 }, { x: -2500, y: 1600 }, { x: -2500, y: 2400 }, { x: -2700, y: 2400 }] },
    { id: 'rnp-w16', points: [{ x: -2700, y: 2300 }, { x: -2700, y: 2500 }] },
    // 7404 LED + Voltmeter
    { id: 't4-w1', points: [{ x: -100, y: -1500 }, { x: 300, y: -1500 }] },
    { id: 't4-w2', points: [{ x: 1100, y: -1500 }, { x: 1500, y: -1500 }] },
    { id: 't4-w3', points: [{ x: 2100, y: -1500 }, { x: 2300, y: -1500 }] },
    { id: 't4-w4', points: [{ x: 2900, y: -1500 }, { x: 2900, y: -1300 }] },
    { id: 't4-w5', points: [{ x: 1300, y: -1500 }, { x: 1300, y: -2200 }, { x: 1800, y: -2200 }] },
    { id: 't4-w6', points: [{ x: 1800, y: -2000 }, { x: 1700, y: -2000 }, { x: 1700, y: -1300 }, { x: 2900, y: -1300 }] },
    // TTL 7400 Chain
    { id: 'cmp-wt1', points: [{ x: -100, y: 0 }, { x: 300, y: 0 }] },
    { id: 'cmp-wt2', points: [{ x: 300, y: -300 }, { x: 300, y: -200 }] },
    { id: 'cmp-wt3', points: [{ x: 1100, y: -100 }, { x: 1500, y: -100 }] },
    { id: 'cmp-wt4', points: [{ x: 300, y: -300 }, { x: 1500, y: -300 }] },
    { id: 'cmp-wt5', points: [{ x: 2300, y: -200 }, { x: 2700, y: -200 }] },
    { id: 'cmp-wt6', points: [{ x: 3500, y: -200 }, { x: 3900, y: -200 }] },
    { id: 'cmp-wt7', points: [{ x: 1500, y: -300 }, { x: 1500, y: -400 }, { x: 3900, y: -400 }] },
    { id: 'cmp-wt8', points: [{ x: 2500, y: -200 }, { x: 2500, y: 400 }, { x: 3000, y: 400 }] },
    { id: 'cmp-wt9', points: [{ x: 2700, y: 600 }, { x: 3000, y: 600 }] },
    // CMOS 4011 Chain
    { id: 'cmp-wc1', points: [{ x: -100, y: 1800 }, { x: 300, y: 1800 }] },
    { id: 'cmp-wc2', points: [{ x: 300, y: 1500 }, { x: 300, y: 1600 }] },
    { id: 'cmp-wc3', points: [{ x: 1100, y: 1700 }, { x: 1500, y: 1700 }] },
    { id: 'cmp-wc4', points: [{ x: 300, y: 1500 }, { x: 1500, y: 1500 }] },
    { id: 'cmp-wc5', points: [{ x: 2300, y: 1600 }, { x: 2700, y: 1600 }] },
    { id: 'cmp-wc6', points: [{ x: 3500, y: 1600 }, { x: 3900, y: 1600 }] },
    { id: 'cmp-wc7', points: [{ x: 1500, y: 1500 }, { x: 1500, y: 1400 }, { x: 3900, y: 1400 }] },
    { id: 'cmp-wc8', points: [{ x: 2500, y: 1600 }, { x: 2500, y: 2200 }, { x: 3000, y: 2200 }] },
    { id: 'cmp-wc9', points: [{ x: 2700, y: 2400 }, { x: 3000, y: 2400 }] },
  ],
  junctions: [
    { id: 'rnp-j1', x: -2700, y: -1400 },
    { id: 'rnp-j2', x: -2700, y: 800 },
    { id: 'rnp-j3', x: -2700, y: 2400 },
    { id: 't4-j1', x: 1300, y: -1500 },
    { id: 't4-j2', x: 2900, y: -1300 },
    { id: 'cmp-jt1', x: 300, y: -300 },
    { id: 'cmp-jt2', x: 1500, y: -300 },
    { id: 'cmp-jt3', x: 2500, y: -200 },
    { id: 'cmp-jc1', x: 300, y: 1500 },
    { id: 'cmp-jc2', x: 1500, y: 1500 },
    { id: 'cmp-jc3', x: 2500, y: 1600 },
  ],
  wireLabels: [],
  annotations: [
    { id: 'rnp-t1', x: -4200, y: -2700, text: 'آزمایش گیت‌های ترانزیستوری (RTL NOT/NOR) و مقایسه پارامترهای TTL (7400/7404) با CMOS (4011)', fontSize: 14, color: '#000080' },
  ],
};

function createBcd7SegDecoderProject(mode: 'cathode-blue' | 'anode-red'): SchematicProject {
  const isAnode = mode === 'anode-red';
  const p = isAnode ? 'b2a' : 'b2b';

  const components: SchematicProject['components'] = [
    // BCD Inputs A (LSB, weight 1) .. D (MSB, weight 8) matching 74LS47 / Proteus videos
    {
      id: `${p}-a`,
      deviceType: 'LOGICSTATE',
      reference: 'A',
      value: 'A (1)',
      x: -4700,
      y: -2400,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
      state: { logicValue: isAnode ? 1 : 0 },
    },
    {
      id: `${p}-b`,
      deviceType: 'LOGICSTATE',
      reference: 'B',
      value: 'B (2)',
      x: -4700,
      y: -1200,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
      state: { logicValue: 0 },
    },
    {
      id: `${p}-c`,
      deviceType: 'LOGICSTATE',
      reference: 'C',
      value: 'C (4)',
      x: -4700,
      y: 0,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
      state: { logicValue: 0 },
    },
    {
      id: `${p}-d`,
      deviceType: 'LOGICSTATE',
      reference: 'D',
      value: 'D (8)',
      x: -4700,
      y: 1200,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
      state: { logicValue: isAnode ? 0 : 1 },
    },
  ];

  // Input NOT gates: !A (nX0), !B (nX1), !C (nX2), plus !D (nX3) for Anode
  components.push(
    {
      id: `${p}-nx0`,
      deviceType: 'NOT',
      reference: 'U1',
      value: 'NOT',
      x: -3500,
      y: -2400,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
      hideValue: !isAnode,
    },
    {
      id: `${p}-nx1`,
      deviceType: 'NOT',
      reference: 'U2',
      value: 'NOT',
      x: -3500,
      y: -1200,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
      hideValue: !isAnode,
    },
    {
      id: `${p}-nx2`,
      deviceType: 'NOT',
      reference: 'U3',
      value: 'NOT',
      x: -3500,
      y: 0,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
      hideValue: !isAnode,
    }
  );
  if (isAnode) {
    components.push({
      id: `${p}-nx3`,
      deviceType: 'NOT',
      reference: 'U4',
      value: 'NOT',
      x: -3500,
      y: 1200,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
    });
  }

  // AND product terms (X0=A, X1=B, X2=C, X3=D; 600-unit vertical pitch)
  const andDefs: Array<{ id: string; ref: string; x: number; y: number }> = [
    ...(isAnode ? [{ id: `${p}-and-nx3x2`, ref: 'U5', x: -2100, y: -2400 }] : []),
    { id: `${p}-and-x2x0`, ref: isAnode ? 'U6' : 'U4', x: -2100, y: -1800 },
    { id: `${p}-and-nx2nx0`, ref: isAnode ? 'U7' : 'U5', x: -2100, y: -1200 },
    { id: `${p}-and-nx1nx0`, ref: isAnode ? 'U8' : 'U6', x: -2100, y: -600 },
    { id: `${p}-and-x1x0`, ref: isAnode ? 'U9' : 'U7', x: -2100, y: 0 },
    { id: `${p}-and-x1nx0`, ref: isAnode ? 'U10' : 'U8', x: -2100, y: 600 },
    { id: `${p}-and-nx2x1`, ref: isAnode ? 'U11' : 'U9', x: -2100, y: 1200 },
    { id: `${p}-and-x2nx1`, ref: isAnode ? 'U12' : 'U10', x: -2100, y: 1800 },
    { id: `${p}-and-x2nx0`, ref: isAnode ? 'U17' : 'U11', x: -2100, y: 2400 },
    { id: `${p}-and-x2nx1x0`, ref: isAnode ? 'U32' : 'U12', x: -2100, y: 3000 },
  ];
  for (const g of andDefs) {
    components.push({
      id: g.id,
      deviceType: 'AND',
      reference: g.ref,
      value: 'AND',
      x: g.x,
      y: g.y,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
      hideValue: !isAnode,
    });
  }

  // OR sum-of-products gates (600-unit vertical pitch inside sheet bounds)
  const orDefs: Array<{ id: string; ref: string; x: number; y: number }> = [
    { id: `${p}-or-a1`, ref: 'U20', x: 700, y: -2400 },
    { id: `${p}-or-a2`, ref: 'U21', x: 700, y: -1800 },
    { id: `${p}-or-a`, ref: 'U22', x: 1600, y: -2000 },
    { id: `${p}-or-b1`, ref: 'U23', x: 700, y: -1200 },
    { id: `${p}-or-b`, ref: 'U24', x: 1600, y: -1400 },
    { id: `${p}-or-c1`, ref: 'U25', x: 700, y: -600 },
    { id: `${p}-or-c`, ref: 'U26', x: 1600, y: -800 },
    { id: `${p}-or-d1`, ref: 'U13', x: 700, y: 0 },
    { id: `${p}-or-d2`, ref: 'U14', x: 700, y: 600 },
    { id: `${p}-or-d3`, ref: 'U15', x: 1600, y: 0 },
    { id: `${p}-or-d`, ref: 'U18', x: 2500, y: 200 },
    { id: `${p}-or-e`, ref: 'U16', x: 2500, y: 1000 },
    { id: `${p}-or-f1`, ref: 'U27', x: 700, y: 1200 },
    { id: `${p}-or-f2`, ref: 'U28', x: 700, y: 1800 },
    { id: `${p}-or-f`, ref: 'U19', x: 1600, y: 1800 },
    { id: `${p}-or-g1`, ref: 'U29', x: 700, y: 2400 },
    { id: `${p}-or-g2`, ref: 'U30', x: 700, y: 3000 },
    { id: `${p}-or-g`, ref: 'U31', x: 1600, y: 2400 },
  ];
  for (const g of orDefs) {
    components.push({
      id: g.id,
      deviceType: 'OR',
      reference: g.ref,
      value: 'OR',
      x: g.x,
      y: g.y,
      rotation: 0,
      mirrorX: false,
      mirrorY: false,
      hideValue: !isAnode,
    });
  }

  // Output stage: either direct 7SEG-COM-CAT-BLUE + GROUND, or 7 output NOT inverters + 7SEG-COM-ANODE + POWER
  if (isAnode) {
    const outInvs = [
      { id: `${p}-inv-a`, ref: 'U40', y: -1500 },
      { id: `${p}-inv-b`, ref: 'U34', y: -1000 },
      { id: `${p}-inv-c`, ref: 'U35', y: -500 },
      { id: `${p}-inv-d`, ref: 'U36', y: 0 },
      { id: `${p}-inv-e`, ref: 'U37', y: 500 },
      { id: `${p}-inv-f`, ref: 'U38', y: 1200 },
      { id: `${p}-inv-g`, ref: 'U39', y: 1800 },
    ];
    for (const inv of outInvs) {
      components.push({
        id: inv.id,
        deviceType: 'NOT',
        reference: inv.ref,
        value: 'NOT',
        x: 3300,
        y: inv.y,
        rotation: 0,
        mirrorX: false,
        mirrorY: false,
      });
    }
    components.push(
      {
        id: `${p}-ds1`,
        deviceType: '7SEG-COM-ANODE',
        reference: 'DS1',
        value: '7SEG-CA',
        x: 4700,
        y: 0,
        rotation: 0,
        mirrorX: false,
        mirrorY: false,
      },
      {
        id: `${p}-vcc`,
        deviceType: 'POWER',
        reference: 'VCC1',
        value: '+5V',
        x: 4700,
        y: -1300,
        rotation: 0,
        mirrorX: false,
        mirrorY: false,
      }
    );
  } else {
    components.push(
      {
        id: `${p}-ds1`,
        deviceType: '7SEG-COM-CAT-BLUE',
        reference: 'DS1',
        value: '7SEG-BLUE',
        x: 4400,
        y: 200,
        rotation: 0,
        mirrorX: false,
        mirrorY: false,
      },
      {
        id: `${p}-gnd`,
        deviceType: 'GROUND',
        reference: 'GND1',
        value: 'GND',
        x: 4400,
        y: 1400,
        rotation: 0,
        mirrorX: false,
        mirrorY: false,
      }
    );
  }

  // Wires & Junctions
  const wires: SchematicProject['wires'] = [];
  const junctions: SchematicProject['junctions'] = [];
  let wireIdx = 1;
  let juncIdx = 1;
  const addWire = (pts: Array<{ x: number; y: number }>) => {
    wires.push({ id: `${p}-w${wireIdx++}`, points: pts });
  };
  const addJunc = (x: number, y: number) => {
    junctions.push({ id: `${p}-j${juncIdx++}`, x, y });
  };

  // Left vertical input & inverted trunks (X0=A, X1=B, X2=C, X3=D)
  const LEFT_X: Record<string, number> = {
    X0: -4300,
    X1: -4200,
    X2: -4100,
    X3: -4000,
    nX0: -3000,
    nX1: -2900,
    nX2: -2800,
    nX3: -2700,
  };

  const BUS_X: Record<string, number> = {
    X3: -1400,
    X2: -1300,
    X1: -1200,
    X0: -1100,
    nX2: -1000,
    nX1: -900,
    nX0: -800,
    nX3X2: -700,
    X2X0: -600,
    nX2nX0: -500,
    nX1nX0: -400,
    X1X0: -300,
    X1nX0: -200,
    nX2X1: -100,
    X2nX1: 0,
    X2nX0: 100,
    X2nX1X0: 200,
  };
  const FEED_Y: Record<string, number> = {
    X3: -2800,
    X2: -2900,
    X1: -3000,
    X0: -3100,
    nX2: -3200,
    nX1: -3300,
    nX0: -3400,
    nX3X2: -2400,
    X2X0: -1800,
    nX2nX0: -1200,
    nX1nX0: -600,
    X1X0: 0,
    X1nX0: 600,
    nX2X1: 1200,
    X2nX1: 1800,
    X2nX0: 2400,
    X2nX1X0: 3000,
  };

  // Connect input pins A(X0), B(X1), C(X2), D(X3) to NOT gates, vertical trunks & top bus feeds
  addWire([{ x: -4400, y: -2400 }, { x: -3900, y: -2400 }]);
  addJunc(LEFT_X.X0, -2400);
  addWire([{ x: LEFT_X.X0, y: FEED_Y.X0 }, { x: LEFT_X.X0, y: 3100 }]);
  addWire([{ x: LEFT_X.X0, y: FEED_Y.X0 }, { x: BUS_X.X0, y: FEED_Y.X0 }]);

  addWire([{ x: -4400, y: -1200 }, { x: -3900, y: -1200 }]);
  addJunc(LEFT_X.X1, -1200);
  addWire([{ x: LEFT_X.X1, y: FEED_Y.X1 }, { x: LEFT_X.X1, y: 1300 }]);
  addWire([{ x: LEFT_X.X1, y: FEED_Y.X1 }, { x: BUS_X.X1, y: FEED_Y.X1 }]);

  addWire([{ x: -4400, y: 0 }, { x: -3900, y: 0 }]);
  addJunc(LEFT_X.X2, 0);
  addWire([{ x: LEFT_X.X2, y: FEED_Y.X2 }, { x: LEFT_X.X2, y: 2300 }]);
  addWire([{ x: LEFT_X.X2, y: FEED_Y.X2 }, { x: BUS_X.X2, y: FEED_Y.X2 }]);

  if (isAnode) {
    addWire([{ x: -4400, y: 1200 }, { x: -3900, y: 1200 }]);
    addJunc(LEFT_X.X3, 1200);
  } else {
    addWire([{ x: -4400, y: 1200 }, { x: LEFT_X.X3, y: 1200 }]);
  }
  addWire([{ x: LEFT_X.X3, y: 1200 }, { x: LEFT_X.X3, y: FEED_Y.X3 }, { x: BUS_X.X3, y: FEED_Y.X3 }]);

  // Inverted trunks (nX0=!A, nX1=!B, nX2=!C, and nX3=!D for Anode)
  addWire([{ x: -3100, y: -2400 }, { x: LEFT_X.nX0, y: -2400 }]);
  addJunc(LEFT_X.nX0, -2400);
  addWire([{ x: LEFT_X.nX0, y: FEED_Y.nX0 }, { x: LEFT_X.nX0, y: 2500 }]);
  addWire([{ x: LEFT_X.nX0, y: FEED_Y.nX0 }, { x: BUS_X.nX0, y: FEED_Y.nX0 }]);

  addWire([{ x: -3100, y: -1200 }, { x: LEFT_X.nX1, y: -1200 }]);
  addJunc(LEFT_X.nX1, -1200);
  addWire([{ x: LEFT_X.nX1, y: FEED_Y.nX1 }, { x: LEFT_X.nX1, y: 1900 }]);
  addWire([{ x: LEFT_X.nX1, y: FEED_Y.nX1 }, { x: BUS_X.nX1, y: FEED_Y.nX1 }]);

  addWire([{ x: -3100, y: 0 }, { x: LEFT_X.nX2, y: 0 }]);
  addJunc(LEFT_X.nX2, 0);
  addWire([{ x: LEFT_X.nX2, y: FEED_Y.nX2 }, { x: LEFT_X.nX2, y: 1100 }]);
  addWire([{ x: LEFT_X.nX2, y: FEED_Y.nX2 }, { x: BUS_X.nX2, y: FEED_Y.nX2 }]);

  if (isAnode) {
    addWire([
      { x: -3100, y: 1200 },
      { x: LEFT_X.nX3, y: 1200 },
      { x: LEFT_X.nX3, y: -2500 },
      { x: -2500, y: -2500 },
    ]);
    addWire([{ x: LEFT_X.X2, y: -2300 }, { x: -2500, y: -2300 }]);
    addJunc(LEFT_X.X2, -2300);
  }

  // Left AND taps (all on unique ODD y-coordinates!)
  const andInputTaps: Array<{ sig: keyof typeof LEFT_X; y: number }> = [
    { sig: 'X2', y: -1900 },
    { sig: 'X0', y: -1700 },
    { sig: 'nX2', y: -1300 },
    { sig: 'nX0', y: -1100 },
    { sig: 'nX1', y: -700 },
    { sig: 'nX0', y: -500 },
    { sig: 'X1', y: -100 },
    { sig: 'X0', y: 100 },
    { sig: 'X1', y: 500 },
    { sig: 'nX0', y: 700 },
    { sig: 'nX2', y: 1100 },
    { sig: 'X1', y: 1300 },
    { sig: 'X2', y: 1700 },
    { sig: 'nX1', y: 1900 },
    { sig: 'X2', y: 2300 },
    { sig: 'nX0', y: 2500 },
    { sig: 'X0', y: 3100 },
  ];
  for (const tap of andInputTaps) {
    addWire([{ x: LEFT_X[tap.sig], y: tap.y }, { x: -2500, y: tap.y }]);
    addJunc(LEFT_X[tap.sig], tap.y);
  }
  // Cascaded X2.!X1.X0 AND gate at (-2100, 3000) receives X2nX1 from (-1700, 1800)
  addJunc(-1600, 1800);
  addWire([
    { x: -1600, y: 1800 },
    { x: -1600, y: 2700 },
    { x: -2600, y: 2700 },
    { x: -2600, y: 2900 },
    { x: -2500, y: 2900 },
  ]);

  // Connect AND outputs into central bus columns
  if (isAnode) {
    addWire([{ x: -1700, y: -2400 }, { x: BUS_X.nX3X2, y: -2400 }]);
  }
  addWire([{ x: -1700, y: -1800 }, { x: BUS_X.X2X0, y: -1800 }]);
  addWire([{ x: -1700, y: -1200 }, { x: BUS_X.nX2nX0, y: -1200 }]);
  addWire([{ x: -1700, y: -600 }, { x: BUS_X.nX1nX0, y: -600 }]);
  addWire([{ x: -1700, y: 0 }, { x: BUS_X.X1X0, y: 0 }]);
  addWire([{ x: -1700, y: 600 }, { x: BUS_X.X1nX0, y: 600 }]);
  addWire([{ x: -1700, y: 1200 }, { x: BUS_X.nX2X1, y: 1200 }]);
  addWire([{ x: -1700, y: 1800 }, { x: BUS_X.X2nX1, y: 1800 }]);
  addWire([{ x: -1700, y: 2400 }, { x: BUS_X.X2nX0, y: 2400 }]);
  addWire([{ x: -1700, y: 3000 }, { x: BUS_X.X2nX1X0, y: 3000 }]);

  // OR taps from central bus columns (every tap y is a unique ODD hundred!)
  const orTaps: Array<{ sig: string; targetX: number; y: number }> = [
    { sig: 'X3', targetX: 300, y: -2500 },
    { sig: 'X1', targetX: 300, y: -2300 },
    { sig: 'X2X0', targetX: 300, y: -1900 },
    { sig: 'nX2nX0', targetX: 300, y: -1700 },
    { sig: 'nX2', targetX: 1200, y: -1500 },
    { sig: 'nX1nX0', targetX: 300, y: -1300 },
    { sig: 'X1X0', targetX: 300, y: -1100 },
    { sig: 'X0', targetX: 1200, y: -900 },
    { sig: isAnode ? 'nX3X2' : 'X2', targetX: 300, y: -700 },
    { sig: 'nX1', targetX: 300, y: -500 },
    { sig: 'nX2nX0', targetX: 300, y: -100 },
    { sig: 'nX2X1', targetX: 300, y: 100 },
    { sig: 'X3', targetX: 2100, y: 300 },
    { sig: 'X1nX0', targetX: 300, y: 500 },
    { sig: 'X2nX1X0', targetX: 300, y: 700 },
    { sig: 'nX2nX0', targetX: 2100, y: 900 },
    { sig: 'X3', targetX: 300, y: 1100 },
    { sig: 'nX1nX0', targetX: 300, y: 1300 },
    { sig: 'X1nX0', targetX: 2100, y: 1500 },
    { sig: 'X2nX1', targetX: 300, y: 1700 },
    { sig: 'X2nX0', targetX: 300, y: 1900 },
    { sig: 'X3', targetX: 300, y: 2300 },
    { sig: 'nX2X1', targetX: 300, y: 2500 },
    { sig: 'X2nX1', targetX: 300, y: 2900 },
    { sig: 'X1nX0', targetX: 300, y: 3100 },
  ];

  const sigTapYs = new Map<string, number[]>();
  for (const t of orTaps) {
    const list = sigTapYs.get(t.sig) ?? [];
    list.push(t.y);
    sigTapYs.set(t.sig, list);
  }
  for (const [sig, ys] of sigTapYs.entries()) {
    const bx = BUS_X[sig];
    const minY = Math.min(FEED_Y[sig], ...ys);
    const maxY = Math.max(FEED_Y[sig], ...ys);
    addWire([{ x: bx, y: minY }, { x: bx, y: maxY }]);
    if (FEED_Y[sig] > minY && FEED_Y[sig] < maxY) {
      addJunc(bx, FEED_Y[sig]);
    }
    for (const ty of ys) {
      const tap = orTaps.find((o) => o.sig === sig && o.y === ty)!;
      if (sig === 'X1nX0' && ty === 1500) {
        addWire([
          { x: bx, y: 1500 },
          { x: 2100, y: 1500 },
          { x: 2100, y: 1100 },
        ]);
      } else {
        addWire([{ x: bx, y: ty }, { x: tap.targetX, y: ty }]);
      }
      addJunc(bx, ty);
    }
  }

  // Cascade wires inside OR stage
  // Segment A: or_a1 (-2400) & or_a2 (-1800) -> or_a (-2000)
  addWire([{ x: 1100, y: -2400 }, { x: 1200, y: -2400 }, { x: 1200, y: -2100 }]);
  addWire([{ x: 1100, y: -1800 }, { x: 1200, y: -1800 }, { x: 1200, y: -1900 }]);
  // Segment B: or_b1 (-1200) -> or_b (-1400)
  addWire([{ x: 1100, y: -1200 }, { x: 1100, y: -1300 }, { x: 1200, y: -1300 }]);
  // Segment C: or_c1 (-600) -> or_c (-800)
  addWire([{ x: 1100, y: -600 }, { x: 1100, y: -700 }, { x: 1200, y: -700 }]);
  // Segment D: or_d1 (0) & or_d2 (600) -> or_d3 (0) -> or_d (200)
  addWire([{ x: 1100, y: 0 }, { x: 1100, y: -100 }, { x: 1200, y: -100 }]);
  addWire([{ x: 1100, y: 600 }, { x: 1100, y: 100 }, { x: 1200, y: 100 }]);
  addWire([{ x: 2000, y: 0 }, { x: 2000, y: 100 }, { x: 2100, y: 100 }]);
  // Segment F: or_f1 (1200) & or_f2 (1800) -> or_f (1800)
  addWire([{ x: 1100, y: 1200 }, { x: 1200, y: 1200 }, { x: 1200, y: 1700 }]);
  addWire([{ x: 1100, y: 1800 }, { x: 1100, y: 1900 }, { x: 1200, y: 1900 }]);
  // Segment G: or_g1 (2400) & or_g2 (3000) -> or_g (2400)
  addWire([{ x: 1100, y: 2400 }, { x: 1200, y: 2400 }, { x: 1200, y: 2300 }]);
  addWire([{ x: 1100, y: 3000 }, { x: 1100, y: 2500 }, { x: 1200, y: 2500 }]);

  // Output routing to Display
  if (isAnode) {
    // segA..segG -> U40, U34..U39 NOT inputs (x=2900)
    addWire([{ x: 2000, y: -2000 }, { x: 2800, y: -2000 }, { x: 2800, y: -1500 }, { x: 2900, y: -1500 }]);
    addWire([{ x: 2000, y: -1400 }, { x: 2700, y: -1400 }, { x: 2700, y: -1000 }, { x: 2900, y: -1000 }]);
    addWire([{ x: 2000, y: -800 }, { x: 2600, y: -800 }, { x: 2600, y: -500 }, { x: 2900, y: -500 }]);
    addWire([{ x: 2900, y: 200 }, { x: 2900, y: 0 }]);
    addWire([{ x: 2900, y: 1000 }, { x: 2900, y: 500 }]);
    addWire([{ x: 2000, y: 1800 }, { x: 2200, y: 1800 }, { x: 2200, y: 1200 }, { x: 2900, y: 1200 }]);
    addWire([{ x: 2000, y: 2400 }, { x: 2800, y: 2400 }, { x: 2800, y: 1800 }, { x: 2900, y: 1800 }]);

    // U40, U34..U39 NOT outputs (x=3700) -> 7SEG-COM-ANODE pins A..G (x=4100, y=-600..600 step 200)
    addWire([{ x: 3700, y: -1500 }, { x: 4000, y: -1500 }, { x: 4000, y: -600 }, { x: 4100, y: -600 }]);
    addWire([{ x: 3700, y: -1000 }, { x: 3900, y: -1000 }, { x: 3900, y: -400 }, { x: 4100, y: -400 }]);
    addWire([{ x: 3700, y: -500 }, { x: 3800, y: -500 }, { x: 3800, y: -200 }, { x: 4100, y: -200 }]);
    addWire([{ x: 3700, y: 0 }, { x: 4100, y: 0 }]);
    addWire([{ x: 3700, y: 500 }, { x: 3800, y: 500 }, { x: 3800, y: 200 }, { x: 4100, y: 200 }]);
    addWire([{ x: 3700, y: 1200 }, { x: 3900, y: 1200 }, { x: 3900, y: 400 }, { x: 4100, y: 400 }]);
    addWire([{ x: 3700, y: 1800 }, { x: 4000, y: 1800 }, { x: 4000, y: 600 }, { x: 4100, y: 600 }]);

    // POWER (+5V) -> COM pin at top of 7SEG-COM-ANODE
    addWire([{ x: 4700, y: -1100 }, { x: 4700, y: -800 }]);
  } else {
    // segA..segG -> 7SEG-COM-CAT-BLUE pins A..G (x=3800, y=-100..500 step 100)
    addWire([{ x: 2000, y: -2000 }, { x: 3700, y: -2000 }, { x: 3700, y: -100 }, { x: 3800, y: -100 }]);
    addWire([{ x: 2000, y: -1400 }, { x: 3600, y: -1400 }, { x: 3600, y: 0 }, { x: 3800, y: 0 }]);
    addWire([{ x: 2000, y: -800 }, { x: 3500, y: -800 }, { x: 3500, y: 100 }, { x: 3800, y: 100 }]);
    addWire([{ x: 2900, y: 200 }, { x: 3800, y: 200 }]);
    addWire([{ x: 2900, y: 1000 }, { x: 3500, y: 1000 }, { x: 3500, y: 300 }, { x: 3800, y: 300 }]);
    addWire([{ x: 2000, y: 1800 }, { x: 3600, y: 1800 }, { x: 3600, y: 400 }, { x: 3800, y: 400 }]);
    addWire([{ x: 2000, y: 2400 }, { x: 3700, y: 2400 }, { x: 3700, y: 500 }, { x: 3800, y: 500 }]);

    // COM pin at bottom -> GROUND
    addWire([{ x: 4400, y: 900 }, { x: 4400, y: 1200 }]);
  }

  return {
    version: '8.13',
    title: isAnode ? 'BCD to 7-Seg (Common Anode)' : 'BCD to 7-Seg (Common Cathode)',
    author: 'Digital Systems Lab',
    revision: '1.0',
    sheetSize: 'A3',
    components,
    wires,
    junctions,
    wireLabels: [],
    annotations: [
      {
        id: `${p}-note`,
        x: -4700,
        y: -3320,
        text: isAnode
          ? 'BCD to 7-Segment Decoder (Common Anode Red)'
          : 'BCD to 7-Segment Decoder (Common Cathode Blue)',
        fontSize: 13,
        color: '#000080',
      },
    ],
  };
}

export const BCD_7SEG_CATHODE_BLUE_SAMPLE: SchematicProject = createBcd7SegDecoderProject('cathode-blue');
export const BCD_7SEG_ANODE_RED_SAMPLE: SchematicProject = createBcd7SegDecoderProject('anode-red');

function createBcdAdderLab5Project(): SchematicProject {
  const p = 'bcd5';

  const components: SchematicProject['components'] = [
    // Top Operand A (default 6 = 0110 -> SW1 closed=0, SW2 open=1, SW3 open=1, SW4 closed=0)
    { id: `${p}-vcc-a`, deviceType: 'POWER', reference: 'VCC1', value: '+5V', x: -3400, y: -2700, rotation: 0, mirrorX: false, mirrorY: false },
    { id: `${p}-r1`, deviceType: 'RES', reference: 'R1', value: '10k', x: -3900, y: -2000, rotation: 90, mirrorX: false, mirrorY: false },
    { id: `${p}-r2`, deviceType: 'RES', reference: 'R2', value: '10k', x: -3600, y: -2000, rotation: 90, mirrorX: false, mirrorY: false },
    { id: `${p}-r3`, deviceType: 'RES', reference: 'R3', value: '10k', x: -3300, y: -2000, rotation: 90, mirrorX: false, mirrorY: false },
    { id: `${p}-r4`, deviceType: 'RES', reference: 'R4', value: '10k', x: -3000, y: -2000, rotation: 90, mirrorX: false, mirrorY: false },
    { id: `${p}-sw1`, deviceType: 'SWITCH', reference: 'SW1', value: 'A1', x: -4400, y: -1400, rotation: 0, mirrorX: false, mirrorY: false, hideValue: true, state: { closed: true } },
    { id: `${p}-sw2`, deviceType: 'SWITCH', reference: 'SW2', value: 'A2', x: -4400, y: -1100, rotation: 0, mirrorX: false, mirrorY: false, hideValue: true, state: { closed: false } },
    { id: `${p}-sw3`, deviceType: 'SWITCH', reference: 'SW3', value: 'A3', x: -4400, y: -800, rotation: 0, mirrorX: false, mirrorY: false, hideValue: true, state: { closed: false } },
    { id: `${p}-sw4`, deviceType: 'SWITCH', reference: 'SW4', value: 'A4', x: -4400, y: -500, rotation: 0, mirrorX: false, mirrorY: false, hideValue: true, state: { closed: true } },
    { id: `${p}-gnd-a`, deviceType: 'GROUND', reference: 'GND1', value: 'GND', x: -4700, y: -100, rotation: 0, mirrorX: false, mirrorY: false },

    // Bottom Operand B (default 7 = 0111 -> SW5 open=1, SW6 open=1, SW7 open=1, SW8 closed=0)
    { id: `${p}-vcc-b`, deviceType: 'POWER', reference: 'VCC2', value: '+5V', x: -3400, y: 200, rotation: 0, mirrorX: false, mirrorY: false },
    { id: `${p}-r5`, deviceType: 'RES', reference: 'R5', value: '10k', x: -3900, y: 900, rotation: 90, mirrorX: false, mirrorY: false },
    { id: `${p}-r6`, deviceType: 'RES', reference: 'R6', value: '10k', x: -3600, y: 900, rotation: 90, mirrorX: false, mirrorY: false },
    { id: `${p}-r7`, deviceType: 'RES', reference: 'R7', value: '10k', x: -3300, y: 900, rotation: 90, mirrorX: false, mirrorY: false },
    { id: `${p}-r8`, deviceType: 'RES', reference: 'R8', value: '10k', x: -3000, y: 900, rotation: 90, mirrorX: false, mirrorY: false },
    { id: `${p}-sw5`, deviceType: 'SWITCH', reference: 'SW5', value: 'B1', x: -4400, y: 1500, rotation: 0, mirrorX: false, mirrorY: false, hideValue: true, state: { closed: false } },
    { id: `${p}-sw6`, deviceType: 'SWITCH', reference: 'SW6', value: 'B2', x: -4400, y: 1800, rotation: 0, mirrorX: false, mirrorY: false, hideValue: true, state: { closed: false } },
    { id: `${p}-sw7`, deviceType: 'SWITCH', reference: 'SW7', value: 'B3', x: -4400, y: 2100, rotation: 0, mirrorX: false, mirrorY: false, hideValue: true, state: { closed: false } },
    { id: `${p}-sw8`, deviceType: 'SWITCH', reference: 'SW8', value: 'B4', x: -4400, y: 2400, rotation: 0, mirrorX: false, mirrorY: false, hideValue: true, state: { closed: true } },
    { id: `${p}-gnd-b`, deviceType: 'GROUND', reference: 'GND2', value: 'GND', x: -4700, y: 2800, rotation: 0, mirrorX: false, mirrorY: false },

    // Left Decoders & Displays (Operand A & B)
    { id: `${p}-u2`, deviceType: '7447', reference: 'U2', value: '7447', x: -1900, y: -2000, rotation: 0, mirrorX: false, mirrorY: false },
    { id: `${p}-ds1`, deviceType: '7SEG-COM-ANODE', reference: 'DS1', value: '7SEG-CA', x: -500, y: -2000, rotation: 0, mirrorX: false, mirrorY: false },
    { id: `${p}-vcc-ds1`, deviceType: 'POWER', reference: 'VCC3', value: '+5V', x: -500, y: -3000, rotation: 0, mirrorX: false, mirrorY: false },

    { id: `${p}-u1`, deviceType: '4008', reference: 'U1', value: '4008', x: -1900, y: 200, rotation: 0, mirrorX: false, mirrorY: false },
    { id: `${p}-gnd-u1`, deviceType: 'GROUND', reference: 'GND3', value: 'GND', x: -2400, y: 1400, rotation: 0, mirrorX: false, mirrorY: false },

    { id: `${p}-u3`, deviceType: '7447', reference: 'U3', value: '7447', x: -1900, y: 2300, rotation: 0, mirrorX: false, mirrorY: false },
    { id: `${p}-ds2`, deviceType: '7SEG-COM-ANODE', reference: 'DS2', value: '7SEG-CA', x: -500, y: 2300, rotation: 0, mirrorX: false, mirrorY: false },
    { id: `${p}-vcc-ds2`, deviceType: 'POWER', reference: 'VCC4', value: '+5V', x: -500, y: 1300, rotation: 0, mirrorX: false, mirrorY: false },

    // BCD Correction Logic: C = CO + S4.S3 + S4.S2
    { id: `${p}-u4`, deviceType: 'AND', reference: 'U4', value: 'AND', x: -200, y: 0, rotation: 0, mirrorX: false, mirrorY: false, hideValue: true },
    { id: `${p}-u5`, deviceType: 'AND', reference: 'U5', value: 'AND', x: -200, y: 500, rotation: 0, mirrorX: false, mirrorY: false, hideValue: true },
    { id: `${p}-u6`, deviceType: 'OR_3', reference: 'U6', value: 'OR_3', x: 800, y: 300, rotation: 0, mirrorX: false, mirrorY: false },

    // Second 4008 Adder (+6 correction when C=1)
    { id: `${p}-u7`, deviceType: '4008', reference: 'U7', value: '4008', x: 2100, y: -200, rotation: 0, mirrorX: false, mirrorY: false },
    { id: `${p}-gnd-u7`, deviceType: 'GROUND', reference: 'GND4', value: 'GND', x: 1300, y: 900, rotation: 0, mirrorX: false, mirrorY: false },

    // Output Units Display (DS3) & Tens Display (DS4)
    { id: `${p}-u8`, deviceType: '7447', reference: 'U8', value: '7447', x: 3400, y: -400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: `${p}-ds3`, deviceType: '7SEG-COM-ANODE', reference: 'DS3', value: '7SEG-CA', x: 4700, y: -400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: `${p}-vcc-ds3`, deviceType: 'POWER', reference: 'VCC5', value: '+5V', x: 4700, y: -1400, rotation: 0, mirrorX: false, mirrorY: false },

    { id: `${p}-u9`, deviceType: '7447', reference: 'U9', value: '7447', x: 3400, y: 1700, rotation: 0, mirrorX: false, mirrorY: false },
    { id: `${p}-gnd-u9`, deviceType: 'GROUND', reference: 'GND5', value: 'GND', x: 2600, y: 1900, rotation: 0, mirrorX: false, mirrorY: false },
    { id: `${p}-ds4`, deviceType: '7SEG-COM-ANODE', reference: 'DS4', value: '7SEG-CA', x: 4700, y: 1700, rotation: 0, mirrorX: false, mirrorY: false },
    { id: `${p}-vcc-ds4`, deviceType: 'POWER', reference: 'VCC6', value: '+5V', x: 4700, y: 700, rotation: 0, mirrorX: false, mirrorY: false },
  ];

  const wires: SchematicProject['wires'] = [];
  const junctions: SchematicProject['junctions'] = [];
  let wi = 1;
  let ji = 1;
  const w = (pts: Array<{ x: number; y: number }>) => wires.push({ id: `${p}-w${wi++}`, points: pts });
  const j = (x: number, y: number) => junctions.push({ id: `${p}-j${ji++}`, x, y });

  // Operand A pull-ups & switches
  w([{ x: -3400, y: -2500 }, { x: -3400, y: -2300 }]);
  w([{ x: -3900, y: -2300 }, { x: -3000, y: -2300 }]);
  j(-3600, -2300);
  j(-3400, -2300);
  j(-3300, -2300);
  w([{ x: -4700, y: -1400 }, { x: -4700, y: -300 }]);
  j(-4700, -1100);
  j(-4700, -800);
  j(-4700, -500);

  w([{ x: -3900, y: -1700 }, { x: -3900, y: -1400 }]);
  w([{ x: -3600, y: -1700 }, { x: -3600, y: -1100 }]);
  w([{ x: -3300, y: -1700 }, { x: -3300, y: -800 }]);
  w([{ x: -3000, y: -1700 }, { x: -3000, y: -500 }]);
  j(-3900, -1400);
  j(-3600, -1100);
  j(-3300, -800);
  j(-3000, -500);

  // Operand A lines -> U1.A1..A4 & U2.A..D
  w([{ x: -4100, y: -1400 }, { x: -2900, y: -1400 }, { x: -2900, y: -600 }, { x: -2500, y: -600 }]);
  w([{ x: -2900, y: -1400 }, { x: -2900, y: -2600 }, { x: -2500, y: -2600 }]);
  j(-2900, -1400);

  w([{ x: -4100, y: -1100 }, { x: -2800, y: -1100 }, { x: -2800, y: -400 }, { x: -2500, y: -400 }]);
  w([{ x: -2800, y: -1100 }, { x: -2800, y: -2400 }, { x: -2500, y: -2400 }]);
  j(-2800, -1100);

  w([{ x: -4100, y: -800 }, { x: -2700, y: -800 }, { x: -2700, y: -200 }, { x: -2500, y: -200 }]);
  w([{ x: -2700, y: -800 }, { x: -2700, y: -2200 }, { x: -2500, y: -2200 }]);
  j(-2700, -800);

  w([{ x: -4100, y: -500 }, { x: -2600, y: -500 }, { x: -2600, y: 0 }, { x: -2500, y: 0 }]);
  w([{ x: -2600, y: -500 }, { x: -2600, y: -2000 }, { x: -2500, y: -2000 }]);
  j(-2600, -500);

  // Operand B pull-ups & switches
  w([{ x: -3400, y: 400 }, { x: -3400, y: 600 }]);
  w([{ x: -3900, y: 600 }, { x: -3000, y: 600 }]);
  j(-3600, 600);
  j(-3400, 600);
  j(-3300, 600);
  w([{ x: -4700, y: 1500 }, { x: -4700, y: 2600 }]);
  j(-4700, 1800);
  j(-4700, 2100);
  j(-4700, 2400);

  w([{ x: -3900, y: 1200 }, { x: -3900, y: 1500 }]);
  w([{ x: -3600, y: 1200 }, { x: -3600, y: 1800 }]);
  w([{ x: -3300, y: 1200 }, { x: -3300, y: 2100 }]);
  w([{ x: -3000, y: 1200 }, { x: -3000, y: 2400 }]);
  j(-3900, 1500);
  j(-3600, 1800);
  j(-3300, 2100);
  j(-3000, 2400);

  // Operand B lines -> U1.B1..B4 & U3.A..D
  w([{ x: -4100, y: 1500 }, { x: -2900, y: 1500 }, { x: -2900, y: 200 }, { x: -2500, y: 200 }]);
  w([{ x: -2900, y: 1500 }, { x: -2900, y: 1700 }, { x: -2500, y: 1700 }]);
  j(-2900, 1500);

  w([{ x: -4100, y: 1800 }, { x: -2800, y: 1800 }, { x: -2800, y: 400 }, { x: -2500, y: 400 }]);
  w([{ x: -2800, y: 1800 }, { x: -2800, y: 1900 }, { x: -2500, y: 1900 }]);
  j(-2800, 1800);

  w([{ x: -4100, y: 2100 }, { x: -2500, y: 2100 }]);
  w([{ x: -2700, y: 2100 }, { x: -2700, y: 600 }, { x: -2500, y: 600 }]);
  j(-2700, 2100);

  w([{ x: -4100, y: 2400 }, { x: -2600, y: 2400 }, { x: -2600, y: 800 }, { x: -2500, y: 800 }]);
  w([{ x: -2600, y: 2300 }, { x: -2500, y: 2300 }]);
  j(-2600, 2300);

  // U1.CI -> GND3
  w([{ x: -2500, y: 1100 }, { x: -2500, y: 1200 }, { x: -2400, y: 1200 }]);

  // Left displays: U2 -> DS1, U3 -> DS2, plus COM -> +5V
  for (let idx = 0; idx < 7; idx++) {
    const dy = -600 + idx * 200;
    w([{ x: -1300, y: -2000 + dy }, { x: -1100, y: -2000 + dy }]);
    w([{ x: -1300, y: 2300 + dy }, { x: -1100, y: 2300 + dy }]);
  }

  // U1.S1..S4 -> U7.A1..A4
  w([{ x: -1300, y: -600 }, { x: -400, y: -600 }, { x: -400, y: -1000 }, { x: 1500, y: -1000 }]);
  w([{ x: -1300, y: -400 }, { x: -500, y: -400 }, { x: -500, y: -800 }, { x: 1500, y: -800 }]);
  w([{ x: -1300, y: -200 }, { x: -600, y: -200 }, { x: -600, y: -600 }, { x: 1500, y: -600 }]);
  w([{ x: -1300, y: 0 }, { x: -700, y: 0 }, { x: -700, y: -400 }, { x: 1500, y: -400 }]);

  // Correction taps: S4->U4.B, U5.A; S3->U4.A; S2->U5.B
  w([{ x: -900, y: 0 }, { x: -900, y: 100 }, { x: -600, y: 100 }]);
  j(-900, 0);
  w([{ x: -900, y: 100 }, { x: -900, y: 400 }, { x: -600, y: 400 }]);
  j(-900, 100);
  w([{ x: -800, y: -200 }, { x: -800, y: -100 }, { x: -600, y: -100 }]);
  j(-800, -200);
  w([{ x: -1000, y: -400 }, { x: -1000, y: 600 }, { x: -600, y: 600 }]);
  j(-1000, -400);

  // U4, U5, U1.CO -> U6 (OR_3)
  w([{ x: 200, y: 0 }, { x: 300, y: 0 }, { x: 300, y: 200 }, { x: 400, y: 200 }]);
  w([{ x: 200, y: 500 }, { x: 300, y: 500 }, { x: 300, y: 300 }, { x: 400, y: 300 }]);
  w([{ x: -1300, y: 1100 }, { x: 350, y: 1100 }]);
  // Keep every point on 100th grid
  wires.pop();
  w([{ x: -1300, y: 1100 }, { x: 300, y: 1100 }, { x: 300, y: 600 }, { x: 400, y: 600 }, { x: 400, y: 400 }]);

  // U6.Q -> U7.B2, U7.B3 & U9.A
  w([{ x: 1200, y: 300 }, { x: 1400, y: 300 }, { x: 1400, y: 0 }, { x: 1500, y: 0 }]);
  w([{ x: 1400, y: 200 }, { x: 1500, y: 200 }]);
  j(1400, 200);
  j(1400, 300);
  w([{ x: 1400, y: 300 }, { x: 1400, y: 1100 }, { x: 2800, y: 1100 }]);

  // GND4 -> U7.B1, U7.B4, U7.CI (critical fix: CI must be grounded!)
  w([{ x: 1300, y: 700 }, { x: 1500, y: 700 }]);
  w([{ x: 1300, y: 700 }, { x: 1300, y: -200 }, { x: 1500, y: -200 }]);
  j(1300, 700);
  w([{ x: 1300, y: 400 }, { x: 1500, y: 400 }]);
  j(1300, 400);

  // U7.S1..S4 -> U8.A..D
  w([{ x: 2700, y: -1000 }, { x: 2800, y: -1000 }]);
  w([{ x: 2700, y: -800 }, { x: 2800, y: -800 }]);
  w([{ x: 2700, y: -600 }, { x: 2800, y: -600 }]);
  w([{ x: 2700, y: -400 }, { x: 2800, y: -400 }]);

  // GND5 -> U9.B, U9.C, U9.D
  w([{ x: 2600, y: 1700 }, { x: 2800, y: 1700 }]);
  w([{ x: 2600, y: 1700 }, { x: 2600, y: 1300 }, { x: 2800, y: 1300 }]);
  j(2600, 1700);
  w([{ x: 2600, y: 1500 }, { x: 2800, y: 1500 }]);
  j(2600, 1500);

  // Right displays: U8 -> DS3 (Units), U9 -> DS4 (Tens)
  for (let idx = 0; idx < 7; idx++) {
    const dy = -600 + idx * 200;
    w([{ x: 4000, y: -400 + dy }, { x: 4100, y: -400 + dy }]);
    w([{ x: 4000, y: 1700 + dy }, { x: 4100, y: 1700 + dy }]);
  }

  return {
    version: '8.13',
    title: 'Lab 5 (Fig 2-54): BCD Adder (4008 + 7447)',
    author: 'Digital Logic Lab',
    revision: '2.54',
    sheetSize: 'A4',
    components,
    wires,
    junctions,
    wireLabels: [],
    annotations: [
      {
        id: `${p}-note`,
        x: -4800,
        y: -3320,
        text: 'آزمایش ۵ (شکل ۲-۵۴): جمع‌کننده دو رقم BCD با دو آی‌سی 4008، مدار تصحیح (C = K + S4·S3 + S4·S2) و مبدل 7447',
        fontSize: 13,
        color: '#000080',
      },
    ],
  };
}

export const BCD_ADDER_LAB5_SAMPLE: SchematicProject = createBcdAdderLab5Project();

/**
 * Lab Experiment 1 (IMG_0557 & IMG_0558):
 * Clocked RS Flip-Flop (Block symbol RSFF_CLK + Gate-level 2x 7400 & 2x 7410)
 */
export const FLIPFLOP_RS_CLOCKED_LAB1_SAMPLE: SchematicProject = {
  version: '8.13',
  title: 'Exp 1: Clocked RS Flip-Flop (7400 + 7410)',
  author: 'Digital Logic Lab',
  revision: '1.0',
  sheetSize: 'A4',
  components: [
    // Section A: R-S F.F. Block Symbol
    { id: 'rs1-u1', deviceType: 'RSFF_CLK', reference: 'U1', value: 'R-S F.F.', x: 0, y: -1100, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'rs1-r', deviceType: 'LOGICSTATE', reference: 'R1', value: 'R', x: -1600, y: -1500, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'rs1-clk', deviceType: 'LOGICSTATE', reference: 'CLK1', value: 'CLK', x: -1600, y: -1100, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'rs1-s', deviceType: 'LOGICSTATE', reference: 'S1', value: 'S', x: -1600, y: -700, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'rs1-pr', deviceType: 'LOGICSTATE', reference: 'PR1', value: '~PR', x: -900, y: -1900, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'rs1-clr', deviceType: 'LOGICSTATE', reference: 'CLR1', value: '~CLR', x: -900, y: -300, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'rs1-pq', deviceType: 'LOGICPROBE_BIG', reference: 'Q1', value: 'Q', x: 1600, y: -1400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'rs1-pqn', deviceType: 'LOGICPROBE_BIG', reference: 'QN1', value: '~Q', x: 1600, y: -800, rotation: 0, mirrorX: false, mirrorY: false },

    // Section B: Gate-Level Clocked RS Flip-Flop (2x 7400 + 2x 7410)
    { id: 'rsg-u2', deviceType: '7400', reference: 'U2', value: '7400', x: -600, y: 900, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'rsg-u3', deviceType: '7400', reference: 'U3', value: '7400', x: -600, y: 1900, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'rsg-u4', deviceType: '7410', reference: 'U4', value: '7410', x: 800, y: 900, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'rsg-u5', deviceType: '7410', reference: 'U5', value: '7410', x: 800, y: 1900, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'rsg-s', deviceType: 'LOGICSTATE', reference: 'S2', value: 'S', x: -2100, y: 800, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'rsg-clk', deviceType: 'LOGICSTATE', reference: 'CLK2', value: 'CLK', x: -2100, y: 1400, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'rsg-r', deviceType: 'LOGICSTATE', reference: 'R2', value: 'R', x: -2100, y: 2000, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'rsg-pr', deviceType: 'LOGICSTATE', reference: 'PR2', value: '~PR', x: -600, y: 300, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'rsg-clr', deviceType: 'LOGICSTATE', reference: 'CLR2', value: '~CLR', x: -600, y: 2500, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'rsg-pq', deviceType: 'LOGICPROBE_BIG', reference: 'Q2', value: 'Q', x: 2600, y: 900, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'rsg-pqn', deviceType: 'LOGICPROBE_BIG', reference: 'QN2', value: '~Q', x: 2600, y: 1900, rotation: 0, mirrorX: false, mirrorY: false },
  ],
  wires: [
    // Section A wires
    { id: 'rs1-w1', points: [{ x: -1300, y: -1500 }, { x: -900, y: -1500 }, { x: -900, y: -1300 }, { x: -600, y: -1300 }] },
    { id: 'rs1-w2', points: [{ x: -1300, y: -1100 }, { x: -600, y: -1100 }] },
    { id: 'rs1-w3', points: [{ x: -1300, y: -700 }, { x: -900, y: -700 }, { x: -900, y: -900 }, { x: -600, y: -900 }] },
    { id: 'rs1-w4', points: [{ x: -600, y: -1900 }, { x: 0, y: -1900 }, { x: 0, y: -1700 }] },
    { id: 'rs1-w5', points: [{ x: -600, y: -300 }, { x: 0, y: -300 }, { x: 0, y: -500 }] },
    { id: 'rs1-w6', points: [{ x: 600, y: -1300 }, { x: 900, y: -1300 }, { x: 900, y: -1400 }, { x: 1200, y: -1400 }] },
    { id: 'rs1-w7', points: [{ x: 600, y: -900 }, { x: 900, y: -900 }, { x: 900, y: -800 }, { x: 1200, y: -800 }] },

    // Section B wires
    { id: 'rsg-w1', points: [{ x: -1800, y: 800 }, { x: -1000, y: 800 }] },
    { id: 'rsg-w2', points: [{ x: -1800, y: 1400 }, { x: -1300, y: 1400 }, { x: -1300, y: 1000 }, { x: -1000, y: 1000 }] },
    { id: 'rsg-w3', points: [{ x: -1300, y: 1400 }, { x: -1300, y: 1800 }, { x: -1000, y: 1800 }] },
    { id: 'rsg-w4', points: [{ x: -1800, y: 2000 }, { x: -1000, y: 2000 }] },
    { id: 'rsg-w5', points: [{ x: -300, y: 300 }, { x: 200, y: 300 }, { x: 200, y: 800 }, { x: 400, y: 800 }] },
    { id: 'rsg-w6', points: [{ x: -300, y: 2500 }, { x: 200, y: 2500 }, { x: 200, y: 2000 }, { x: 400, y: 2000 }] },
    { id: 'rsg-w7', points: [{ x: -200, y: 900 }, { x: 400, y: 900 }] },
    { id: 'rsg-w8', points: [{ x: -200, y: 1900 }, { x: 400, y: 1900 }] },
    { id: 'rsg-w9', points: [{ x: 1200, y: 900 }, { x: 2200, y: 900 }] },
    { id: 'rsg-w10', points: [{ x: 1200, y: 1900 }, { x: 2200, y: 1900 }] },
    { id: 'rsg-w11', points: [{ x: 1500, y: 900 }, { x: 1500, y: 1300 }, { x: 100, y: 1300 }, { x: 100, y: 1800 }, { x: 400, y: 1800 }] },
    { id: 'rsg-w12', points: [{ x: 1700, y: 1900 }, { x: 1700, y: 1500 }, { x: 200, y: 1500 }, { x: 200, y: 1000 }, { x: 400, y: 1000 }] },
  ],
  junctions: [
    { id: 'rsg-j1', x: -1300, y: 1400 },
    { id: 'rsg-j2', x: 1500, y: 900 },
    { id: 'rsg-j3', x: 1700, y: 1900 },
  ],
  wireLabels: [],
  annotations: [
    { id: 'rs-t1', x: -2500, y: -2450, text: 'آزمایش ۱: فلیپ‌فلاپ RS کلاک‌دار (نماد R-S F.F. و مدار داخلی با 7400 و 7410)', fontSize: 15, color: '#000080' },
    { id: 'rs-t2', x: -2500, y: -100, text: 'مدار گیتی (2× 7400 + 2× 7410) — تحریک با سطح HIGH کلاک (CLK=1) و ورودی‌های فعال-پایین ~PR / ~CLR', fontSize: 13, color: '#0f172a' },
  ],
};

/**
 * Lab Experiment 2 (IMG_0559 Top & Q2):
 * Clocked D Flip-Flop (7400 + 7410 + 7404) & 4-Bit Left Shift Register (4x 74LS74)
 */
export const FLIPFLOP_D_CLOCKED_SHIFT_LAB2_SAMPLE: SchematicProject = {
  version: '8.13',
  title: 'Exp 2: Clocked D Flip-Flop & 4-Bit Left Shift Register',
  author: 'Digital Logic Lab',
  revision: '1.0',
  sheetSize: 'A4',
  components: [
    // Section A: Clocked DFF converted from Exp 1 (7400 + 7410 + 7404)
    { id: 'df2-u1', deviceType: '7404', reference: 'U1', value: '7404', x: -1400, y: -400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'df2-u2', deviceType: '7400', reference: 'U2', value: '7400', x: -600, y: -1500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'df2-u3', deviceType: '7400', reference: 'U3', value: '7400', x: -600, y: -500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'df2-u4', deviceType: '7410', reference: 'U4', value: '7410', x: 800, y: -1500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'df2-u5', deviceType: '7410', reference: 'U5', value: '7410', x: 800, y: -500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'df2-d', deviceType: 'LOGICSTATE', reference: 'D_IN', value: 'D', x: -2400, y: -1600, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'df2-clk', deviceType: 'LOGICSTATE', reference: 'CLK1', value: 'CLK', x: -2400, y: -1000, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'df2-pr', deviceType: 'LOGICSTATE', reference: 'PR1', value: '~PR', x: -600, y: -2100, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'df2-clr', deviceType: 'LOGICSTATE', reference: 'CLR1', value: '~CLR', x: -600, y: 100, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'df2-pq', deviceType: 'LOGICPROBE_BIG', reference: 'Q', value: 'Q', x: 2600, y: -1500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'df2-pqn', deviceType: 'LOGICPROBE_BIG', reference: 'QN', value: '~Q', x: 2600, y: -500, rotation: 0, mirrorX: false, mirrorY: false },

    // Section B: 4-Bit Left Shift Register (Q2) built from 4x 74LS74
    { id: 'sr-ff0', deviceType: '74LS74', reference: 'FF0', value: '74LS74', x: -1900, y: 1700, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'sr-ff1', deviceType: '74LS74', reference: 'FF1', value: '74LS74', x: -500, y: 1700, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'sr-ff2', deviceType: '74LS74', reference: 'FF2', value: '74LS74', x: 900, y: 1700, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'sr-ff3', deviceType: '74LS74', reference: 'FF3', value: '74LS74', x: 2300, y: 1700, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'sr-din', deviceType: 'LOGICSTATE', reference: 'SER_IN', value: 'D_IN', x: -2900, y: 1500, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'sr-clk', deviceType: 'DCLOCK', reference: 'SR_CLK', value: '1Hz', x: -2900, y: 2600, rotation: 0, mirrorX: false, mirrorY: false, state: { frequencyHz: 1 } },
    { id: 'sr-clr', deviceType: 'LOGICSTATE', reference: 'SR_CLR', value: '~CLR', x: -2900, y: 2200, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'sr-vcc', deviceType: 'POWER', reference: 'VCC1', value: '+5V', x: -2300, y: 1000, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'sr-pq0', deviceType: 'LOGICPROBE', reference: 'Q0', value: 'Q0 (LSB)', x: -1200, y: 700, rotation: 270, mirrorX: false, mirrorY: false },
    { id: 'sr-pq1', deviceType: 'LOGICPROBE', reference: 'Q1', value: 'Q1', x: 200, y: 700, rotation: 270, mirrorX: false, mirrorY: false },
    { id: 'sr-pq2', deviceType: 'LOGICPROBE', reference: 'Q2', value: 'Q2', x: 1600, y: 700, rotation: 270, mirrorX: false, mirrorY: false },
    { id: 'sr-pq3', deviceType: 'LOGICPROBE', reference: 'Q3', value: 'Q3 (MSB)', x: 3000, y: 700, rotation: 270, mirrorX: false, mirrorY: false },
  ],
  wires: [
    // Section A: Clocked DFF
    { id: 'df2-w1', points: [{ x: -2100, y: -1600 }, { x: -1000, y: -1600 }] },
    { id: 'df2-w2', points: [{ x: -1900, y: -1600 }, { x: -1900, y: -400 }, { x: -1800, y: -400 }] },
    { id: 'df2-w3', points: [{ x: -2100, y: -1000 }, { x: -1300, y: -1000 }, { x: -1300, y: -1400 }, { x: -1000, y: -1400 }] },
    { id: 'df2-w4', points: [{ x: -1300, y: -1000 }, { x: -1300, y: -600 }, { x: -1000, y: -600 }] },
    { id: 'df2-w5', points: [{ x: -300, y: -2100 }, { x: 200, y: -2100 }, { x: 200, y: -1600 }, { x: 400, y: -1600 }] },
    { id: 'df2-w6', points: [{ x: -300, y: 100 }, { x: 200, y: 100 }, { x: 200, y: -400 }, { x: 400, y: -400 }] },
    { id: 'df2-w7', points: [{ x: -200, y: -1500 }, { x: 400, y: -1500 }] },
    { id: 'df2-w8', points: [{ x: -200, y: -500 }, { x: 400, y: -500 }] },
    { id: 'df2-w9', points: [{ x: 1200, y: -1500 }, { x: 2200, y: -1500 }] },
    { id: 'df2-w10', points: [{ x: 1200, y: -500 }, { x: 2200, y: -500 }] },
    { id: 'df2-w11', points: [{ x: 1500, y: -1500 }, { x: 1500, y: -1100 }, { x: 100, y: -1100 }, { x: 100, y: -600 }, { x: 400, y: -600 }] },
    { id: 'df2-w12', points: [{ x: 1700, y: -500 }, { x: 1700, y: -900 }, { x: 200, y: -900 }, { x: 200, y: -1400 }, { x: 400, y: -1400 }] },

    // Section B: 4-bit Left Shift Register
    { id: 'sr-w1', points: [{ x: -2600, y: 1500 }, { x: -2400, y: 1500 }] },
    { id: 'sr-w2', points: [{ x: -1400, y: 1500 }, { x: -1000, y: 1500 }] },
    { id: 'sr-w3', points: [{ x: 0, y: 1500 }, { x: 400, y: 1500 }] },
    { id: 'sr-w4', points: [{ x: 1400, y: 1500 }, { x: 1800, y: 1500 }] },
    { id: 'sr-w5', points: [{ x: 2800, y: 1500 }, { x: 3000, y: 1500 }, { x: 3000, y: 1000 }] },
    { id: 'sr-w6', points: [{ x: -1200, y: 1500 }, { x: -1200, y: 1000 }] },
    { id: 'sr-w7', points: [{ x: 200, y: 1500 }, { x: 200, y: 1000 }] },
    { id: 'sr-w8', points: [{ x: 1600, y: 1500 }, { x: 1600, y: 1000 }] },
    // ~PRE bus (+5V at y=1200)
    { id: 'sr-w9', points: [{ x: -2300, y: 1200 }, { x: 2300, y: 1200 }] },
    // ~CLR bus (y=2200)
    { id: 'sr-w10', points: [{ x: -2600, y: 2200 }, { x: 2300, y: 2200 }] },
    // CLK bus (y=2600)
    { id: 'sr-w11', points: [{ x: -2600, y: 2600 }, { x: 1600, y: 2600 }] },
    { id: 'sr-w12', points: [{ x: -2500, y: 2600 }, { x: -2500, y: 1700 }, { x: -2400, y: 1700 }] },
    { id: 'sr-w13', points: [{ x: -1200, y: 2600 }, { x: -1200, y: 1700 }, { x: -1000, y: 1700 }] },
    { id: 'sr-w14', points: [{ x: 200, y: 2600 }, { x: 200, y: 1700 }, { x: 400, y: 1700 }] },
    { id: 'sr-w15', points: [{ x: 1600, y: 2600 }, { x: 1600, y: 1700 }, { x: 1800, y: 1700 }] },
  ],
  junctions: [
    { id: 'df2-j1', x: -1900, y: -1600 },
    { id: 'df2-j2', x: -1300, y: -1000 },
    { id: 'df2-j3', x: 1500, y: -1500 },
    { id: 'df2-j4', x: 1700, y: -500 },
    { id: 'sr-j1', x: -1200, y: 1500 },
    { id: 'sr-j2', x: 200, y: 1500 },
    { id: 'sr-j3', x: 1600, y: 1500 },
    { id: 'sr-j4', x: -1900, y: 1200 },
    { id: 'sr-j5', x: -500, y: 1200 },
    { id: 'sr-j6', x: 900, y: 1200 },
    { id: 'sr-j7', x: -1900, y: 2200 },
    { id: 'sr-j8', x: -500, y: 2200 },
    { id: 'sr-j9', x: 900, y: 2200 },
    { id: 'sr-j10', x: -2500, y: 2600 },
    { id: 'sr-j11', x: -1200, y: 2600 },
    { id: 'sr-j12', x: 200, y: 2600 },
  ],
  wireLabels: [],
  annotations: [
    { id: 'df2-t1', x: -2900, y: -2500, text: 'آزمایش ۲: فلیپ‌فلاپ D کلاک‌دار (تبدیل مدار آزمایش ۱ با اینورتر 7404)', fontSize: 15, color: '#000080' },
    { id: 'df2-t2', x: -2900, y: 400, text: 'سؤال ۲: شیفت رجیستر ۴ بیتی چپ‌گرد (D_IN → Q0 → Q1 → Q2 → Q3، هر پالس کلاک عدد باینری را ×۲ می‌کند)', fontSize: 13, color: '#0f172a' },
  ],
};

/**
 * Lab Experiment 2 Question 3 (IMG_0559 Bottom):
 * 6-NAND Positive-Edge-Triggered D Flip-Flop (5x 7400 + 1x 7410)
 */
export const FLIPFLOP_D_6NAND_EDGE_LAB2_SAMPLE: SchematicProject = {
  version: '8.13',
  title: 'Exp 2 (Q3): 6-NAND Edge-Triggered D Flip-Flop',
  author: 'Digital Logic Lab',
  revision: '1.0',
  sheetSize: 'A4',
  components: [
    { id: 'd6-u1', deviceType: '7400', reference: 'U1', value: '7400', x: -400, y: -1400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'd6-u2', deviceType: '7400', reference: 'U2', value: '7400', x: -400, y: -600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'd6-u3', deviceType: '7410', reference: 'U3', value: '7410', x: -400, y: 500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'd6-u4', deviceType: '7400', reference: 'U4', value: '7400', x: -400, y: 1400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'd6-u5', deviceType: '7400', reference: 'U5', value: '7400', x: 1200, y: -600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'd6-u6', deviceType: '7400', reference: 'U6', value: '7400', x: 1200, y: 500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'd6-clk', deviceType: 'LOGICSTATE', reference: 'CLK', value: 'CLK', x: -1900, y: 0, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'd6-d', deviceType: 'LOGICSTATE', reference: 'D', value: 'D', x: -1900, y: 1500, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'd6-pq', deviceType: 'LOGICPROBE_BIG', reference: 'Q', value: 'Q', x: 2700, y: -600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'd6-pqn', deviceType: 'LOGICPROBE_BIG', reference: 'QN', value: '~Q', x: 2700, y: 500, rotation: 0, mirrorX: false, mirrorY: false },
  ],
  wires: [
    // Inputs CLK and D
    { id: 'd6-w1', points: [{ x: -1600, y: 0 }, { x: -1200, y: 0 }, { x: -1200, y: -500 }, { x: -800, y: -500 }] },
    { id: 'd6-w2', points: [{ x: -1200, y: 0 }, { x: -1200, y: 500 }, { x: -800, y: 500 }] },
    { id: 'd6-w3', points: [{ x: -1600, y: 1500 }, { x: -800, y: 1500 }] },

    // U1.Q (n1) -> U2.A
    { id: 'd6-w4', points: [{ x: 0, y: -1400 }, { x: 200, y: -1400 }, { x: 200, y: -1000 }, { x: -1000, y: -1000 }, { x: -1000, y: -700 }, { x: -800, y: -700 }] },

    // U2.Q (n2) -> U5.A, U1.B, U3.A
    { id: 'd6-w5', points: [{ x: 0, y: -600 }, { x: 300, y: -600 }, { x: 300, y: -700 }, { x: 800, y: -700 }] },
    { id: 'd6-w6', points: [{ x: 300, y: -600 }, { x: 300, y: -1100 }, { x: -1100, y: -1100 }, { x: -1100, y: -1300 }, { x: -800, y: -1300 }] },
    { id: 'd6-w7', points: [{ x: 300, y: -600 }, { x: 300, y: 0 }, { x: -1000, y: 0 }, { x: -1000, y: 400 }, { x: -800, y: 400 }] },

    // U3.Q (n3) -> U6.B, U4.A
    { id: 'd6-w8', points: [{ x: 0, y: 500 }, { x: 200, y: 500 }, { x: 200, y: 600 }, { x: 800, y: 600 }] },
    { id: 'd6-w9', points: [{ x: 200, y: 500 }, { x: 200, y: 900 }, { x: -1000, y: 900 }, { x: -1000, y: 1300 }, { x: -800, y: 1300 }] },

    // U4.Q (n4) -> U3.C and long feedback bus up to U1.A
    { id: 'd6-w10', points: [{ x: 0, y: 1400 }, { x: 400, y: 1400 }, { x: 400, y: 1000 }, { x: -1100, y: 1000 }, { x: -1100, y: 600 }, { x: -800, y: 600 }] },
    { id: 'd6-w11', points: [{ x: 400, y: 1000 }, { x: 400, y: -1800 }, { x: -1100, y: -1800 }, { x: -1100, y: -1500 }, { x: -800, y: -1500 }] },

    // Output latch U5 & U6
    { id: 'd6-w12', points: [{ x: 1600, y: -600 }, { x: 2300, y: -600 }] },
    { id: 'd6-w13', points: [{ x: 1600, y: 500 }, { x: 2300, y: 500 }] },
    { id: 'd6-w14', points: [{ x: 1800, y: -600 }, { x: 1800, y: -200 }, { x: 600, y: -200 }, { x: 600, y: 400 }, { x: 800, y: 400 }] },
    { id: 'd6-w15', points: [{ x: 1900, y: 500 }, { x: 1900, y: 100 }, { x: 700, y: 100 }, { x: 700, y: -500 }, { x: 800, y: -500 }] },
  ],
  junctions: [
    { id: 'd6-j1', x: -1200, y: 0 },
    { id: 'd6-j2', x: 300, y: -600 },
    { id: 'd6-j3', x: 200, y: 500 },
    { id: 'd6-j4', x: 400, y: 1000 },
    { id: 'd6-j5', x: 1800, y: -600 },
    { id: 'd6-j6', x: 1900, y: 500 },
  ],
  wireLabels: [],
  annotations: [
    { id: 'd6-t1', x: -2000, y: -2250, text: 'آزمایش ۲ (سؤال ۳): فلیپ‌فلاپ D حساس به لبه مثبت کلاک (۵ گیت 7400 + ۱ گیت سه ورودی 7410)', fontSize: 15, color: '#000080' },
    { id: 'd6-t2', x: -2000, y: 1900, text: 'نکته: تغییر ورودی D تنها در لبه بالارونده کلاک (CLK: 0→1) به خروجی Q منتقل می‌شود و در سطح HIGH ثابت قفل می‌ماند.', fontSize: 13, color: '#0f172a' },
  ],
};

/**
 * Lab Experiment 3 (IMG_0560 Top & Question):
 * JK Flip-Flop from RSFF_CLK + 2x 7408 AND, plus All-7410 4-Gate JK Flip-Flop
 */
export const FLIPFLOP_JK_7410_LAB3_SAMPLE: SchematicProject = {
  version: '8.13',
  title: 'Exp 3: JK Flip-Flop (RSFF + 7408 & All-7410)',
  author: 'Digital Logic Lab',
  revision: '1.0',
  sheetSize: 'A4',
  components: [
    // Section A: JKFF from RSFF_CLK + 2x 7408 AND gates
    { id: 'jk1-u1', deviceType: 'RSFF_CLK', reference: 'U1', value: 'R-S F.F.', x: 500, y: -1400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'jk1-u2', deviceType: '7408', reference: 'U2', value: '7408', x: -900, y: -1700, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'jk1-u3', deviceType: '7408', reference: 'U3', value: '7408', x: -900, y: -1100, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'jk1-k', deviceType: 'LOGICSTATE', reference: 'K1', value: 'K', x: -2400, y: -1800, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'jk1-clk', deviceType: 'LOGICSTATE', reference: 'CLK1', value: 'CLK', x: -2400, y: -1400, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'jk1-j', deviceType: 'LOGICSTATE', reference: 'J1', value: 'J', x: -2400, y: -1000, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'jk1-pr', deviceType: 'LOGICSTATE', reference: 'PR1', value: '~PR', x: -300, y: -2100, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'jk1-clr', deviceType: 'LOGICSTATE', reference: 'CLR1', value: '~CLR', x: -300, y: -700, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'jk1-pq', deviceType: 'LOGICPROBE_BIG', reference: 'Q1', value: 'Q', x: 2100, y: -1700, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'jk1-pqn', deviceType: 'LOGICPROBE_BIG', reference: 'QN1', value: '~Q', x: 2100, y: -1100, rotation: 0, mirrorX: false, mirrorY: false },

    // Section B: Question — JKFF using ONLY 7410 (4x 3-Input NAND)
    { id: 'jk2-u4', deviceType: '7410', reference: 'U4', value: '7410', x: -600, y: 900, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'jk2-u5', deviceType: '7410', reference: 'U5', value: '7410', x: -600, y: 1900, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'jk2-u6', deviceType: '7410', reference: 'U6', value: '7410', x: 800, y: 900, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'jk2-u7', deviceType: '7410', reference: 'U7', value: '7410', x: 800, y: 1900, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'jk2-j', deviceType: 'LOGICSTATE', reference: 'J2', value: 'J', x: -2100, y: 900, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'jk2-clk', deviceType: 'LOGICSTATE', reference: 'CLK2', value: 'CLK', x: -2100, y: 1400, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'jk2-k', deviceType: 'LOGICSTATE', reference: 'K2', value: 'K', x: -2100, y: 1900, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'jk2-pr', deviceType: 'LOGICSTATE', reference: 'PR2', value: '~PR', x: -600, y: 300, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'jk2-clr', deviceType: 'LOGICSTATE', reference: 'CLR2', value: '~CLR', x: -600, y: 2500, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'jk2-pq', deviceType: 'LOGICPROBE_BIG', reference: 'Q2', value: 'Q', x: 2600, y: 900, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'jk2-pqn', deviceType: 'LOGICPROBE_BIG', reference: 'QN2', value: '~Q', x: 2600, y: 1900, rotation: 0, mirrorX: false, mirrorY: false },
  ],
  wires: [
    // Section A wires
    { id: 'jk1-w1', points: [{ x: -2100, y: -1800 }, { x: -1700, y: -1800 }, { x: -1700, y: -1600 }, { x: -1300, y: -1600 }] },
    { id: 'jk1-w2', points: [{ x: -2100, y: -1400 }, { x: -100, y: -1400 }] },
    { id: 'jk1-w3', points: [{ x: -2100, y: -1000 }, { x: -1700, y: -1000 }, { x: -1700, y: -1200 }, { x: -1300, y: -1200 }] },
    { id: 'jk1-w4', points: [{ x: -500, y: -1700 }, { x: -300, y: -1700 }, { x: -300, y: -1600 }, { x: -100, y: -1600 }] },
    { id: 'jk1-w5', points: [{ x: -500, y: -1100 }, { x: -300, y: -1100 }, { x: -300, y: -1200 }, { x: -100, y: -1200 }] },
    { id: 'jk1-w6', points: [{ x: 0, y: -2100 }, { x: 500, y: -2100 }, { x: 500, y: -2000 }] },
    { id: 'jk1-w7', points: [{ x: 0, y: -700 }, { x: 500, y: -700 }, { x: 500, y: -800 }] },
    { id: 'jk1-w8', points: [{ x: 1100, y: -1600 }, { x: 1500, y: -1600 }, { x: 1500, y: -1700 }, { x: 1700, y: -1700 }] },
    { id: 'jk1-w9', points: [{ x: 1100, y: -1200 }, { x: 1500, y: -1200 }, { x: 1500, y: -1100 }, { x: 1700, y: -1100 }] },
    { id: 'jk1-w10', points: [{ x: 1300, y: -1600 }, { x: 1300, y: -2300 }, { x: -1500, y: -2300 }, { x: -1500, y: -1800 }, { x: -1300, y: -1800 }] },
    { id: 'jk1-w11', points: [{ x: 1300, y: -1200 }, { x: 1300, y: -500 }, { x: -1500, y: -500 }, { x: -1500, y: -1000 }, { x: -1300, y: -1000 }] },

    // Section B: All-7410 JKFF
    { id: 'jk2-w1', points: [{ x: -1800, y: 900 }, { x: -1000, y: 900 }] },
    { id: 'jk2-w2', points: [{ x: -1800, y: 1400 }, { x: -1300, y: 1400 }, { x: -1300, y: 1000 }, { x: -1000, y: 1000 }] },
    { id: 'jk2-w3', points: [{ x: -1300, y: 1400 }, { x: -1300, y: 1800 }, { x: -1000, y: 1800 }] },
    { id: 'jk2-w4', points: [{ x: -1800, y: 1900 }, { x: -1000, y: 1900 }] },
    { id: 'jk2-w5', points: [{ x: -300, y: 300 }, { x: 200, y: 300 }, { x: 200, y: 800 }, { x: 400, y: 800 }] },
    { id: 'jk2-w6', points: [{ x: -300, y: 2500 }, { x: 200, y: 2500 }, { x: 200, y: 2000 }, { x: 400, y: 2000 }] },
    { id: 'jk2-w7', points: [{ x: -200, y: 900 }, { x: 400, y: 900 }] },
    { id: 'jk2-w8', points: [{ x: -200, y: 1900 }, { x: 400, y: 1900 }] },
    { id: 'jk2-w9', points: [{ x: 1200, y: 900 }, { x: 2200, y: 900 }] },
    { id: 'jk2-w10', points: [{ x: 1200, y: 1900 }, { x: 2200, y: 1900 }] },
    { id: 'jk2-w11', points: [{ x: 1500, y: 900 }, { x: 1500, y: 1300 }, { x: 100, y: 1300 }, { x: 100, y: 1800 }, { x: 400, y: 1800 }] },
    { id: 'jk2-w12', points: [{ x: 1700, y: 1900 }, { x: 1700, y: 1500 }, { x: 200, y: 1500 }, { x: 200, y: 1000 }, { x: 400, y: 1000 }] },
    { id: 'jk2-w13', points: [{ x: 1900, y: 900 }, { x: 1900, y: 2800 }, { x: -1500, y: 2800 }, { x: -1500, y: 2000 }, { x: -1000, y: 2000 }] },
    { id: 'jk2-w14', points: [{ x: 2000, y: 1900 }, { x: 2000, y: 0 }, { x: -1500, y: 0 }, { x: -1500, y: 800 }, { x: -1000, y: 800 }] },
  ],
  junctions: [
    { id: 'jk1-j1', x: 1300, y: -1600 },
    { id: 'jk1-j2', x: 1300, y: -1200 },
    { id: 'jk2-j1', x: -1300, y: 1400 },
    { id: 'jk2-j2', x: 1500, y: 900 },
    { id: 'jk2-j3', x: 1700, y: 1900 },
    { id: 'jk2-j4', x: 1900, y: 900 },
    { id: 'jk2-j5', x: 2000, y: 1900 },
  ],
  wireLabels: [],
  annotations: [
    { id: 'jk-t1', x: -2400, y: -2650, text: 'آزمایش ۳: ساخت فلیپ‌فلاپ JK با R-S F.F. و دو گیت 7408 (AND)', fontSize: 15, color: '#000080' },
    { id: 'jk-t2', x: -2400, y: -280, text: 'سؤال آزمایش ۳: فلیپ‌فلاپ JK تنها با استفاده از ۴ گیت سه ورودی 7410 (NAND سه ورودی)', fontSize: 14, color: '#0f172a' },
  ],
};

export const CLOCKED_RS_PROTEUS_DEMO_SAMPLE: SchematicProject = {
  version: '8.13',
  title: 'Clocked RS Flip-Flop (Proteus Live Demo: 7400 + 7410 + CLOCK)',
  author: 'Digital Logic Lab',
  revision: '1.0',
  sheetSize: 'A4',
  components: [
    { id: 'vrs-u2a', deviceType: '7400', reference: 'U2:A', value: '7400', x: -600, y: -700, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'vrs-u2b', deviceType: '7400', reference: 'U2:B', value: '7400', x: -600, y: 700, rotation: 0, mirrorX: false, mirrorY: false, pinNumbers: { A: '4', B: '5', Q: '6' } },
    { id: 'vrs-u1a', deviceType: '7410', reference: 'U1:A', value: '7410', x: 1200, y: -700, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'vrs-u1b', deviceType: '7410', reference: 'U1:B', value: '7410', x: 1200, y: 700, rotation: 0, mirrorX: false, mirrorY: false, pinNumbers: { A: '3', B: '4', C: '5', Q: '6' } },
    { id: 'vrs-s', deviceType: 'LOGICSTATE', reference: 'S', value: 'S', x: -1900, y: -800, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 }, hideReference: true, hideValue: true },
    { id: 'vrs-clk', deviceType: 'CLOCK', reference: 'CLK', value: '1Hz', x: -2200, y: 0, rotation: 0, mirrorX: false, mirrorY: false, state: { frequencyHz: 1 }, hideReference: true, hideValue: true },
    { id: 'vrs-r', deviceType: 'LOGICSTATE', reference: 'R', value: 'R', x: -1900, y: 800, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 }, hideReference: true, hideValue: true },
    { id: 'vrs-pr', deviceType: 'LOGICSTATE', reference: '~PR', value: '~PR', x: 100, y: -1000, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 }, hideReference: true, hideValue: true },
    { id: 'vrs-clr', deviceType: 'LOGICSTATE', reference: '~CLR', value: '~CLR', x: 100, y: 900, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 }, hideReference: true, hideValue: true },
    { id: 'vrs-pq', deviceType: 'LOGICPROBE', reference: 'Q', value: 'Q', x: 2700, y: -700, rotation: 0, mirrorX: false, mirrorY: false, hideReference: true, hideValue: true },
    { id: 'vrs-pqn', deviceType: 'LOGICPROBE', reference: '~Q', value: '~Q', x: 2700, y: 700, rotation: 0, mirrorX: false, mirrorY: false, hideReference: true, hideValue: true },
  ],
  wires: [
    { id: 'vrs-w1', points: [{ x: -1600, y: -800 }, { x: -1000, y: -800 }] },
    { id: 'vrs-w2', points: [{ x: -1000, y: -600 }, { x: -1400, y: -600 }, { x: -1400, y: 600 }, { x: -1000, y: 600 }] },
    { id: 'vrs-w3', points: [{ x: -1900, y: 0 }, { x: -1400, y: 0 }] },
    { id: 'vrs-w4', points: [{ x: -1600, y: 800 }, { x: -1000, y: 800 }] },
    { id: 'vrs-w5', points: [{ x: 400, y: -1000 }, { x: 600, y: -1000 }, { x: 600, y: -800 }, { x: 800, y: -800 }] },
    { id: 'vrs-w6', points: [{ x: 400, y: 900 }, { x: 600, y: 900 }, { x: 600, y: 800 }, { x: 800, y: 800 }] },
    { id: 'vrs-w7', points: [{ x: -200, y: -700 }, { x: 800, y: -700 }] },
    { id: 'vrs-w8', points: [{ x: -200, y: 700 }, { x: 800, y: 700 }] },
    { id: 'vrs-w9', points: [{ x: 1600, y: -700 }, { x: 2400, y: -700 }] },
    { id: 'vrs-w10', points: [{ x: 1600, y: 700 }, { x: 2400, y: 700 }] },
    { id: 'vrs-w11', points: [{ x: 800, y: 600 }, { x: 2100, y: -700 }] },
    { id: 'vrs-w12', points: [{ x: 800, y: -600 }, { x: 2100, y: 700 }] },
  ],
  junctions: [
    { id: 'vrs-j1', x: -1400, y: 0 },
    { id: 'vrs-j2', x: 2100, y: -700 },
    { id: 'vrs-j3', x: 2100, y: 700 },
  ],
  wireLabels: [],
  annotations: [],
};

/**
 * Lab Experiment 7 (Asynchronous / Ripple Counters):
 * Section A: 4-Bit Asynchronous Up Counter (4x 7476, Q -> ~CLK, counts 0..15)
 * Section B: 4-Bit Asynchronous Down Counter (4x 7476, ~Q -> ~CLK, counts 15..0)
 */
export const ASYNC_COUNTER_UP_DOWN_7476_LAB7_SAMPLE: SchematicProject = {
  version: '8.13',
  title: 'Exp 7: 4-Bit Asynchronous Up & Down Counters (7476)',
  author: 'Digital Logic Lab',
  revision: '1.0',
  sheetSize: 'A4',
  components: [
    // Section A: 4-Bit Async UP Counter (y = -1500)
    { id: 'up-u1', deviceType: '7476', reference: 'U1', value: '7476', x: -2600, y: -1500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'up-u2', deviceType: '7476', reference: 'U2', value: '7476', x: -1000, y: -1500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'up-u3', deviceType: '7476', reference: 'U3', value: '7476', x: 600, y: -1500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'up-u4', deviceType: '7476', reference: 'U4', value: '7476', x: 2200, y: -1500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'up-clk', deviceType: 'CLOCK', reference: 'CLK1', value: '2Hz', x: -3800, y: -1500, rotation: 0, mirrorX: false, mirrorY: false, state: { frequencyHz: 2 } },
    { id: 'up-clr', deviceType: 'LOGICSTATE', reference: 'CLR1', value: '~CLR', x: -3800, y: -900, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'up-vcc', deviceType: 'POWER', reference: 'VCC1', value: '+5V', x: -3400, y: -2400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'up-pq0', deviceType: 'LOGICPROBE', reference: 'Q0', value: 'Q0', x: -1900, y: -2600, rotation: 270, mirrorX: false, mirrorY: false, hideValue: true },
    { id: 'up-pq1', deviceType: 'LOGICPROBE', reference: 'Q1', value: 'Q1', x: -300, y: -2600, rotation: 270, mirrorX: false, mirrorY: false, hideValue: true },
    { id: 'up-pq2', deviceType: 'LOGICPROBE', reference: 'Q2', value: 'Q2', x: 1300, y: -2600, rotation: 270, mirrorX: false, mirrorY: false, hideValue: true },
    { id: 'up-pq3', deviceType: 'LOGICPROBE', reference: 'Q3', value: 'Q3', x: 2900, y: -2600, rotation: 270, mirrorX: false, mirrorY: false, hideValue: true },
    { id: 'up-seg', deviceType: '7SEG-BCD', reference: 'DS1', value: 'UP (0-F)', x: 3900, y: -1500, rotation: 0, mirrorX: false, mirrorY: false },

    // Section B: 4-Bit Async DOWN Counter (y = 1400)
    { id: 'dn-u5', deviceType: '7476', reference: 'U5', value: '7476', x: -2600, y: 1400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'dn-u6', deviceType: '7476', reference: 'U6', value: '7476', x: -1000, y: 1400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'dn-u7', deviceType: '7476', reference: 'U7', value: '7476', x: 600, y: 1400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'dn-u8', deviceType: '7476', reference: 'U8', value: '7476', x: 2200, y: 1400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'dn-clk', deviceType: 'CLOCK', reference: 'CLK2', value: '2Hz', x: -3800, y: 1400, rotation: 0, mirrorX: false, mirrorY: false, state: { frequencyHz: 2 } },
    { id: 'dn-clr', deviceType: 'LOGICSTATE', reference: 'CLR2', value: '~CLR', x: -3800, y: 2000, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'dn-vcc', deviceType: 'POWER', reference: 'VCC2', value: '+5V', x: -3400, y: 500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'dn-pq0', deviceType: 'LOGICPROBE', reference: 'DQ0', value: 'Q0', x: -1900, y: 300, rotation: 270, mirrorX: false, mirrorY: false, hideValue: true },
    { id: 'dn-pq1', deviceType: 'LOGICPROBE', reference: 'DQ1', value: 'Q1', x: -300, y: 300, rotation: 270, mirrorX: false, mirrorY: false, hideValue: true },
    { id: 'dn-pq2', deviceType: 'LOGICPROBE', reference: 'DQ2', value: 'Q2', x: 1300, y: 300, rotation: 270, mirrorX: false, mirrorY: false, hideValue: true },
    { id: 'dn-pq3', deviceType: 'LOGICPROBE', reference: 'DQ3', value: 'Q3', x: 2900, y: 300, rotation: 270, mirrorX: false, mirrorY: false, hideValue: true },
    { id: 'dn-seg', deviceType: '7SEG-BCD', reference: 'DS2', value: 'DOWN (F-0)', x: 3900, y: 1400, rotation: 0, mirrorX: false, mirrorY: false },
  ],
  wires: [
    // Section A: Clock & Ripple Chain (Q -> ~CLK)
    { id: 'up-w1', points: [{ x: -3500, y: -1500 }, { x: -3200, y: -1500 }] },
    { id: 'up-w2', points: [{ x: -2000, y: -1700 }, { x: -1900, y: -1700 }, { x: -1900, y: -1500 }, { x: -1600, y: -1500 }] },
    { id: 'up-w3', points: [{ x: -400, y: -1700 }, { x: -300, y: -1700 }, { x: -300, y: -1500 }, { x: 0, y: -1500 }] },
    { id: 'up-w4', points: [{ x: 1200, y: -1700 }, { x: 1300, y: -1700 }, { x: 1300, y: -1500 }, { x: 1600, y: -1500 }] },
    // Section A: VCC (+5V) rail at y=-2200 -> ~PRE, J, K
    { id: 'up-w5', points: [{ x: -3400, y: -2200 }, { x: 2200, y: -2200 }] },
    { id: 'up-w6', points: [{ x: -3400, y: -2200 }, { x: -3400, y: -1300 }, { x: -3200, y: -1300 }] },
    { id: 'up-w7', points: [{ x: -3400, y: -1700 }, { x: -3200, y: -1700 }] },
    { id: 'up-w8', points: [{ x: -1800, y: -2200 }, { x: -1800, y: -1300 }, { x: -1600, y: -1300 }] },
    { id: 'up-w9', points: [{ x: -1800, y: -1700 }, { x: -1600, y: -1700 }] },
    { id: 'up-w10', points: [{ x: -200, y: -2200 }, { x: -200, y: -1300 }, { x: 0, y: -1300 }] },
    { id: 'up-w11', points: [{ x: -200, y: -1700 }, { x: 0, y: -1700 }] },
    { id: 'up-w12', points: [{ x: 1400, y: -2200 }, { x: 1400, y: -1300 }, { x: 1600, y: -1300 }] },
    { id: 'up-w13', points: [{ x: 1400, y: -1700 }, { x: 1600, y: -1700 }] },
    // Section A: ~CLR bus at y=-900
    { id: 'up-w14', points: [{ x: -3500, y: -900 }, { x: 2200, y: -900 }] },
    // Section A: Probes (up to y=-2300) & 7SEG-BCD bus (y=-700,-600,-500)
    { id: 'up-w15', points: [{ x: -1900, y: -2300 }, { x: -1900, y: -1700 }] },
    { id: 'up-w16', points: [{ x: -300, y: -2300 }, { x: -300, y: -1700 }] },
    { id: 'up-w17', points: [{ x: 1300, y: -2300 }, { x: 1300, y: -1700 }] },
    { id: 'up-w18', points: [{ x: 2900, y: -2300 }, { x: 2900, y: -1700 }] },
    { id: 'up-w19', points: [{ x: -1900, y: -1500 }, { x: -1900, y: -700 }, { x: 3300, y: -700 }, { x: 3300, y: -1800 }, { x: 3400, y: -1800 }] },
    { id: 'up-w20', points: [{ x: -300, y: -1500 }, { x: -300, y: -600 }, { x: 3200, y: -600 }, { x: 3200, y: -1600 }, { x: 3400, y: -1600 }] },
    { id: 'up-w21', points: [{ x: 1300, y: -1500 }, { x: 1300, y: -500 }, { x: 3100, y: -500 }, { x: 3100, y: -1400 }, { x: 3400, y: -1400 }] },
    { id: 'up-w22', points: [{ x: 2800, y: -1700 }, { x: 3000, y: -1700 }, { x: 3000, y: -1200 }, { x: 3400, y: -1200 }] },

    // Section B: Clock & Ripple Chain (~Q -> ~CLK)
    { id: 'dn-w1', points: [{ x: -3500, y: 1400 }, { x: -3200, y: 1400 }] },
    { id: 'dn-w2', points: [{ x: -2000, y: 1600 }, { x: -1900, y: 1600 }, { x: -1900, y: 1400 }, { x: -1600, y: 1400 }] },
    { id: 'dn-w3', points: [{ x: -400, y: 1600 }, { x: -300, y: 1600 }, { x: -300, y: 1400 }, { x: 0, y: 1400 }] },
    { id: 'dn-w4', points: [{ x: 1200, y: 1600 }, { x: 1300, y: 1600 }, { x: 1300, y: 1400 }, { x: 1600, y: 1400 }] },
    // Section B: VCC (+5V) rail at y=700 -> ~PRE, J, K
    { id: 'dn-w5', points: [{ x: -3400, y: 700 }, { x: 2200, y: 700 }] },
    { id: 'dn-w6', points: [{ x: -3400, y: 700 }, { x: -3400, y: 1600 }, { x: -3200, y: 1600 }] },
    { id: 'dn-w7', points: [{ x: -3400, y: 1200 }, { x: -3200, y: 1200 }] },
    { id: 'dn-w8', points: [{ x: -1800, y: 700 }, { x: -1800, y: 1600 }, { x: -1600, y: 1600 }] },
    { id: 'dn-w9', points: [{ x: -1800, y: 1200 }, { x: -1600, y: 1200 }] },
    { id: 'dn-w10', points: [{ x: -200, y: 700 }, { x: -200, y: 1600 }, { x: 0, y: 1600 }] },
    { id: 'dn-w11', points: [{ x: -200, y: 1200 }, { x: 0, y: 1200 }] },
    { id: 'dn-w12', points: [{ x: 1400, y: 700 }, { x: 1400, y: 1600 }, { x: 1600, y: 1600 }] },
    { id: 'dn-w13', points: [{ x: 1400, y: 1200 }, { x: 1600, y: 1200 }] },
    // Section B: ~CLR bus at y=2000
    { id: 'dn-w14', points: [{ x: -3500, y: 2000 }, { x: 2200, y: 2000 }] },
    // Section B: Probes (up to y=600) & 7SEG-BCD bus (y=2200,2300,2400)
    { id: 'dn-w15', points: [{ x: -2000, y: 1200 }, { x: -1900, y: 1200 }, { x: -1900, y: 600 }] },
    { id: 'dn-w16', points: [{ x: -400, y: 1200 }, { x: -300, y: 1200 }, { x: -300, y: 600 }] },
    { id: 'dn-w17', points: [{ x: 1200, y: 1200 }, { x: 1300, y: 1200 }, { x: 1300, y: 600 }] },
    { id: 'dn-w18', points: [{ x: 2800, y: 1200 }, { x: 2900, y: 1200 }, { x: 2900, y: 600 }] },
    { id: 'dn-w19', points: [{ x: -1900, y: 1200 }, { x: -1900, y: 1300 }, { x: -1700, y: 1300 }, { x: -1700, y: 2200 }, { x: 3300, y: 2200 }, { x: 3300, y: 1100 }, { x: 3400, y: 1100 }] },
    { id: 'dn-w20', points: [{ x: -300, y: 1200 }, { x: -300, y: 1300 }, { x: -100, y: 1300 }, { x: -100, y: 2300 }, { x: 3200, y: 2300 }, { x: 3200, y: 1300 }, { x: 3400, y: 1300 }] },
    { id: 'dn-w21', points: [{ x: 1300, y: 1200 }, { x: 1300, y: 1300 }, { x: 1500, y: 1300 }, { x: 1500, y: 2400 }, { x: 3100, y: 2400 }, { x: 3100, y: 1500 }, { x: 3400, y: 1500 }] },
    { id: 'dn-w22', points: [{ x: 2900, y: 1200 }, { x: 3000, y: 1200 }, { x: 3000, y: 1700 }, { x: 3400, y: 1700 }] },
  ],
  junctions: [
    { id: 'up-j1', x: -3400, y: -2200 },
    { id: 'up-j2', x: -1800, y: -2200 },
    { id: 'up-j3', x: -200, y: -2200 },
    { id: 'up-j4', x: 1400, y: -2200 },
    { id: 'up-j5', x: -3400, y: -1700 },
    { id: 'up-j6', x: -1800, y: -1700 },
    { id: 'up-j7', x: -200, y: -1700 },
    { id: 'up-j8', x: 1400, y: -1700 },
    { id: 'up-j9', x: -1900, y: -1700 },
    { id: 'up-j10', x: -300, y: -1700 },
    { id: 'up-j11', x: 1300, y: -1700 },
    { id: 'up-j12', x: 2900, y: -1700 },
    { id: 'up-j13', x: -1900, y: -1500 },
    { id: 'up-j14', x: -300, y: -1500 },
    { id: 'up-j15', x: 1300, y: -1500 },
    { id: 'dn-j1', x: -3400, y: 700 },
    { id: 'dn-j2', x: -1800, y: 700 },
    { id: 'dn-j3', x: -200, y: 700 },
    { id: 'dn-j4', x: 1400, y: 700 },
    { id: 'dn-j5', x: -3400, y: 1200 },
    { id: 'dn-j6', x: -1800, y: 1200 },
    { id: 'dn-j7', x: -200, y: 1200 },
    { id: 'dn-j8', x: 1400, y: 1200 },
    { id: 'dn-j9', x: -1900, y: 1200 },
    { id: 'dn-j10', x: -300, y: 1200 },
    { id: 'dn-j11', x: 1300, y: 1200 },
    { id: 'dn-j12', x: 2900, y: 1200 },
  ],
  wireLabels: [],
  annotations: [
    { id: 'ac7-t1', x: -3800, y: -3000, text: 'آزمایش ۷ (بخش ۱): شمارنده آسنکرون ۴ بیتی بالاشمار (Q → ~CLK) با چهار فلیپ‌فلاپ 7476 (۰ تا ۱۵)', fontSize: 15, color: '#000080' },
    { id: 'ac7-t2', x: -3800, y: -150, text: 'آزمایش ۷ (بخش ۲): شمارنده آسنکرون ۴ بیتی پایین‌شمار (~Q → ~CLK) با چهار فلیپ‌فلاپ 7476 (۱۵ تا ۰)', fontSize: 15, color: '#000080' },
  ],
};

/**
 * Lab Experiment 7 (Modulo-N Asynchronous Counters with 7476 + 7400 NAND Reset):
 * Section A: Mod-10 (BCD) Ripple Counter (Q3 & Q1 -> 7400 -> ~CLR) + 7447 + 7SEG-COM-ANODE (0..9)
 * Section B: Mod-6 Ripple Counter (Q2 & Q1 -> 7400 -> ~CLR) + 7SEG-BCD (0..5)
 */
export const ASYNC_COUNTER_MOD10_MOD6_7476_LAB7_SAMPLE: SchematicProject = {
  version: '8.13',
  title: 'Exp 7: Mod-10 & Mod-6 Asynchronous Counters (7476 + 7400)',
  author: 'Digital Logic Lab',
  revision: '1.0',
  sheetSize: 'A4',
  components: [
    // Section A: Mod-10 BCD Ripple Counter (y = -1600)
    { id: 'm10-u1', deviceType: '7476', reference: 'U1', value: '7476', x: -3600, y: -1600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'm10-u2', deviceType: '7476', reference: 'U2', value: '7476', x: -2000, y: -1600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'm10-u3', deviceType: '7476', reference: 'U3', value: '7476', x: -400, y: -1600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'm10-u4', deviceType: '7476', reference: 'U4', value: '7476', x: 1200, y: -1600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'm10-nand', deviceType: '7400', reference: 'U5', value: '7400', x: 1200, y: -300, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'm10-dec', deviceType: '7447', reference: 'U6', value: '7447', x: 2900, y: -1300, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'm10-seg', deviceType: '7SEG-COM-ANODE', reference: 'DS1', value: 'MOD-10 (0-9)', x: 4200, y: -1300, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'm10-clk', deviceType: 'CLOCK', reference: 'CLK1', value: '2Hz', x: -4700, y: -1600, rotation: 0, mirrorX: false, mirrorY: false, state: { frequencyHz: 2 } },
    { id: 'm10-vcc', deviceType: 'POWER', reference: 'VCC1', value: '+5V', x: -4300, y: -2400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'm10-segvcc', deviceType: 'POWER', reference: 'VCC_CA', value: '+5V', x: 4200, y: -2300, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'm10-pq0', deviceType: 'LOGICPROBE', reference: 'Q0', value: 'Q0', x: -2900, y: -2600, rotation: 270, mirrorX: false, mirrorY: false, hideValue: true },
    { id: 'm10-pq1', deviceType: 'LOGICPROBE', reference: 'Q1', value: 'Q1', x: -1300, y: -2600, rotation: 270, mirrorX: false, mirrorY: false, hideValue: true },
    { id: 'm10-pq2', deviceType: 'LOGICPROBE', reference: 'Q2', value: 'Q2', x: 300, y: -2600, rotation: 270, mirrorX: false, mirrorY: false, hideValue: true },
    { id: 'm10-pq3', deviceType: 'LOGICPROBE', reference: 'Q3', value: 'Q3', x: 1900, y: -2600, rotation: 270, mirrorX: false, mirrorY: false, hideValue: true },

    // Section B: Mod-6 Ripple Counter (y = 1600)
    { id: 'm6-u7', deviceType: '7476', reference: 'U7', value: '7476', x: -2400, y: 1600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'm6-u8', deviceType: '7476', reference: 'U8', value: '7476', x: -800, y: 1600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'm6-u9', deviceType: '7476', reference: 'U9', value: '7476', x: 800, y: 1600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'm6-nand', deviceType: '7400', reference: 'U10', value: '7400', x: -400, y: 2600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'm6-seg', deviceType: '7SEG-BCD', reference: 'DS2', value: 'MOD-6 (0-5)', x: 2700, y: 1700, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'm6-gnd', deviceType: 'GROUND', reference: 'GND1', value: 'GND', x: 2000, y: 2300, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'm6-clk', deviceType: 'CLOCK', reference: 'CLK2', value: '2Hz', x: -3500, y: 1600, rotation: 0, mirrorX: false, mirrorY: false, state: { frequencyHz: 2 } },
    { id: 'm6-vcc', deviceType: 'POWER', reference: 'VCC2', value: '+5V', x: -3100, y: 800, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'm6-pq0', deviceType: 'LOGICPROBE', reference: 'MQ0', value: 'Q0', x: -1700, y: 550, rotation: 270, mirrorX: false, mirrorY: false, hideValue: true },
    { id: 'm6-pq1', deviceType: 'LOGICPROBE', reference: 'MQ1', value: 'Q1', x: -100, y: 550, rotation: 270, mirrorX: false, mirrorY: false, hideValue: true },
    { id: 'm6-pq2', deviceType: 'LOGICPROBE', reference: 'MQ2', value: 'Q2', x: 1500, y: 550, rotation: 270, mirrorX: false, mirrorY: false, hideValue: true },
  ],
  wires: [
    // Section A: Clock & Ripple Chain (Q -> ~CLK)
    { id: 'm10-w1', points: [{ x: -4400, y: -1600 }, { x: -4200, y: -1600 }] },
    { id: 'm10-w2', points: [{ x: -3000, y: -1800 }, { x: -2900, y: -1800 }, { x: -2900, y: -1600 }, { x: -2600, y: -1600 }] },
    { id: 'm10-w3', points: [{ x: -1400, y: -1800 }, { x: -1300, y: -1800 }, { x: -1300, y: -1600 }, { x: -1000, y: -1600 }] },
    { id: 'm10-w4', points: [{ x: 200, y: -1800 }, { x: 300, y: -1800 }, { x: 300, y: -1600 }, { x: 600, y: -1600 }] },
    // Section A: +5V rail at y=-2200 -> ~PRE, J, K
    { id: 'm10-w5', points: [{ x: -4300, y: -2200 }, { x: 1200, y: -2200 }] },
    { id: 'm10-w6', points: [{ x: -4300, y: -2200 }, { x: -4300, y: -1400 }, { x: -4200, y: -1400 }] },
    { id: 'm10-w7', points: [{ x: -4300, y: -1800 }, { x: -4200, y: -1800 }] },
    { id: 'm10-w8', points: [{ x: -2800, y: -2200 }, { x: -2800, y: -1400 }, { x: -2600, y: -1400 }] },
    { id: 'm10-w9', points: [{ x: -2800, y: -1800 }, { x: -2600, y: -1800 }] },
    { id: 'm10-w10', points: [{ x: -1200, y: -2200 }, { x: -1200, y: -1400 }, { x: -1000, y: -1400 }] },
    { id: 'm10-w11', points: [{ x: -1200, y: -1800 }, { x: -1000, y: -1800 }] },
    { id: 'm10-w12', points: [{ x: 400, y: -2200 }, { x: 400, y: -1400 }, { x: 600, y: -1400 }] },
    { id: 'm10-w13', points: [{ x: 400, y: -1800 }, { x: 600, y: -1800 }] },
    // Section A: ~CLR bus at y=-1000 & 7400 reset gate (Q3 & Q1 -> ~CLR)
    { id: 'm10-w14', points: [{ x: -3600, y: -1000 }, { x: 1600, y: -1000 }, { x: 1600, y: -300 }] },
    { id: 'm10-w15', points: [{ x: -1300, y: -700 }, { x: -1300, y: -400 }, { x: 800, y: -400 }] },
    { id: 'm10-w16', points: [{ x: 1900, y: -1300 }, { x: 1900, y: 100 }, { x: 700, y: 100 }, { x: 700, y: -200 }, { x: 800, y: -200 }] },
    // Section A: Probes & Q0..Q3 -> 7447 -> 7SEG-COM-ANODE
    { id: 'm10-w17', points: [{ x: -2900, y: -2300 }, { x: -2900, y: -1800 }] },
    { id: 'm10-w18', points: [{ x: -1300, y: -2300 }, { x: -1300, y: -1800 }] },
    { id: 'm10-w19', points: [{ x: 300, y: -2300 }, { x: 300, y: -1800 }] },
    { id: 'm10-w20', points: [{ x: 1900, y: -2300 }, { x: 1900, y: -1800 }] },
    { id: 'm10-w21', points: [{ x: -2900, y: -1600 }, { x: -2900, y: -800 }, { x: 2200, y: -800 }, { x: 2200, y: -1900 }, { x: 2300, y: -1900 }] },
    { id: 'm10-w22', points: [{ x: -1300, y: -1600 }, { x: -1300, y: -700 }, { x: 2100, y: -700 }, { x: 2100, y: -1700 }, { x: 2300, y: -1700 }] },
    { id: 'm10-w23', points: [{ x: 300, y: -1600 }, { x: 300, y: -600 }, { x: 2000, y: -600 }, { x: 2000, y: -1500 }, { x: 2300, y: -1500 }] },
    { id: 'm10-w24', points: [{ x: 1800, y: -1800 }, { x: 1900, y: -1800 }, { x: 1900, y: -1300 }, { x: 2300, y: -1300 }] },
    { id: 'm10-w25', points: [{ x: 3500, y: -1900 }, { x: 3600, y: -1900 }] },
    { id: 'm10-w26', points: [{ x: 3500, y: -1700 }, { x: 3600, y: -1700 }] },
    { id: 'm10-w27', points: [{ x: 3500, y: -1500 }, { x: 3600, y: -1500 }] },
    { id: 'm10-w28', points: [{ x: 3500, y: -1300 }, { x: 3600, y: -1300 }] },
    { id: 'm10-w29', points: [{ x: 3500, y: -1100 }, { x: 3600, y: -1100 }] },
    { id: 'm10-w30', points: [{ x: 3500, y: -900 }, { x: 3600, y: -900 }] },
    { id: 'm10-w31', points: [{ x: 3500, y: -700 }, { x: 3600, y: -700 }] },

    // Section B: Mod-6 Clock & Ripple Chain (Q -> ~CLK)
    { id: 'm6-w1', points: [{ x: -3200, y: 1600 }, { x: -3000, y: 1600 }] },
    { id: 'm6-w2', points: [{ x: -1800, y: 1400 }, { x: -1700, y: 1400 }, { x: -1700, y: 1600 }, { x: -1400, y: 1600 }] },
    { id: 'm6-w3', points: [{ x: -200, y: 1400 }, { x: -100, y: 1400 }, { x: -100, y: 1600 }, { x: 200, y: 1600 }] },
    // Section B: +5V rail at y=1000 -> ~PRE, J, K
    { id: 'm6-w4', points: [{ x: -3100, y: 1000 }, { x: 800, y: 1000 }] },
    { id: 'm6-w5', points: [{ x: -3100, y: 1000 }, { x: -3100, y: 1800 }, { x: -3000, y: 1800 }] },
    { id: 'm6-w6', points: [{ x: -3100, y: 1400 }, { x: -3000, y: 1400 }] },
    { id: 'm6-w7', points: [{ x: -1600, y: 1000 }, { x: -1600, y: 1800 }, { x: -1400, y: 1800 }] },
    { id: 'm6-w8', points: [{ x: -1600, y: 1400 }, { x: -1400, y: 1400 }] },
    { id: 'm6-w9', points: [{ x: 0, y: 1000 }, { x: 0, y: 1800 }, { x: 200, y: 1800 }] },
    { id: 'm6-w10', points: [{ x: 0, y: 1400 }, { x: 200, y: 1400 }] },
    // Section B: ~CLR bus at y=2200 & 7400 reset gate (Q2 & Q1 -> ~CLR)
    { id: 'm6-w11', points: [{ x: -2400, y: 2200 }, { x: 800, y: 2200 }] },
    { id: 'm6-w12', points: [{ x: 0, y: 2600 }, { x: 100, y: 2600 }, { x: 100, y: 2200 }] },
    { id: 'm6-w13', points: [{ x: -100, y: 1900 }, { x: -100, y: 2300 }, { x: -900, y: 2300 }, { x: -900, y: 2500 }, { x: -800, y: 2500 }] },
    { id: 'm6-w14', points: [{ x: 1500, y: 1800 }, { x: 1500, y: 2900 }, { x: -1000, y: 2900 }, { x: -1000, y: 2700 }, { x: -800, y: 2700 }] },
    // Section B: Probes & Q0..Q2 -> 7SEG-BCD
    { id: 'm6-w15', points: [{ x: -1700, y: 850 }, { x: -1700, y: 1400 }] },
    { id: 'm6-w16', points: [{ x: -100, y: 850 }, { x: -100, y: 1400 }] },
    { id: 'm6-w17', points: [{ x: 1500, y: 850 }, { x: 1500, y: 1400 }] },
    { id: 'm6-w18', points: [{ x: -1700, y: 1600 }, { x: -1700, y: 2100 }, { x: 1900, y: 2100 }, { x: 1900, y: 1400 }, { x: 2200, y: 1400 }] },
    { id: 'm6-w19', points: [{ x: -100, y: 1600 }, { x: -100, y: 2300 }, { x: 1800, y: 2300 }, { x: 1800, y: 1600 }, { x: 2200, y: 1600 }] },
    { id: 'm6-w20', points: [{ x: 1400, y: 1400 }, { x: 1500, y: 1400 }, { x: 1500, y: 1800 }, { x: 2200, y: 1800 }] },
    { id: 'm6-w21', points: [{ x: 2000, y: 2100 }, { x: 2000, y: 2000 }, { x: 2200, y: 2000 }] },
  ],
  junctions: [
    { id: 'm10-j1', x: -4300, y: -2200 },
    { id: 'm10-j2', x: -2800, y: -2200 },
    { id: 'm10-j3', x: -1200, y: -2200 },
    { id: 'm10-j4', x: 400, y: -2200 },
    { id: 'm10-j5', x: -4300, y: -1800 },
    { id: 'm10-j6', x: -2800, y: -1800 },
    { id: 'm10-j7', x: -1200, y: -1800 },
    { id: 'm10-j8', x: 400, y: -1800 },
    { id: 'm10-j9', x: -2900, y: -1800 },
    { id: 'm10-j10', x: -1300, y: -1800 },
    { id: 'm10-j11', x: 300, y: -1800 },
    { id: 'm10-j12', x: 1900, y: -1800 },
    { id: 'm10-j13', x: -2900, y: -1600 },
    { id: 'm10-j14', x: -1300, y: -1600 },
    { id: 'm10-j15', x: 300, y: -1600 },
    { id: 'm10-j16', x: -1300, y: -700 },
    { id: 'm10-j17', x: 1900, y: -1300 },
    { id: 'm10-j18', x: 1200, y: -1000 },
    { id: 'm6-j1', x: -3100, y: 1000 },
    { id: 'm6-j2', x: -1600, y: 1000 },
    { id: 'm6-j3', x: 0, y: 1000 },
    { id: 'm6-j4', x: -3100, y: 1400 },
    { id: 'm6-j5', x: -1600, y: 1400 },
    { id: 'm6-j6', x: 0, y: 1400 },
    { id: 'm6-j7', x: -1700, y: 1400 },
    { id: 'm6-j8', x: -100, y: 1400 },
    { id: 'm6-j9', x: 1500, y: 1400 },
    { id: 'm6-j10', x: -1700, y: 1600 },
    { id: 'm6-j11', x: -100, y: 1600 },
    { id: 'm6-j12', x: -100, y: 2300 },
    { id: 'm6-j13', x: 1500, y: 1800 },
    { id: 'm6-j14', x: 100, y: 2200 },
  ],
  wireLabels: [],
  annotations: [
    { id: 'mod-t1', x: -4600, y: -3000, text: 'آزمایش ۷ (شمارنده پیمانه ۱۰ / BCD): چهار فلیپ‌فلاپ 7476 + گیت 7400 (Q3 & Q1 → ~CLR) + درایور 7447 (۰ تا ۹)', fontSize: 15, color: '#000080' },
    { id: 'mod-t2', x: -3500, y: 100, text: 'آزمایش ۷ (شمارنده پیمانه ۶): سه فلیپ‌فلاپ 7476 + گیت 7400 (Q2 & Q1 → ~CLR) (۰ تا ۵)', fontSize: 15, color: '#000080' },
  ],
};

/**
 * Lab Experiment 7 (MSI TTL Ripple Counters: 7493 & 7490):
 * Section A: 7493 Mod-16 4-Bit Binary Counter (QA -> ~CKB, R0(1)/R0(2) Reset Switch)
 * Section B: 00-59 Asynchronous Digital Clock Counter (7490 Units 0..9 -> 7493 Tens Mod-6 0..5 -> 2x 7447 -> 2x 7SEG)
 */
export const ASYNC_COUNTER_7493_7490_LAB7_SAMPLE: SchematicProject = {
  version: '8.13',
  title: 'Exp 7: 7493 Mod-16 & 00-59 Counter (7490 + 7493 + 7447)',
  author: 'Digital Logic Lab',
  revision: '1.0',
  sheetSize: 'A4',
  components: [
    // Section A: 7493 Mod-16 Counter (y = -1600)
    { id: 'c93-u1', deviceType: '7493', reference: 'U1', value: '7493', x: -800, y: -1600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'c93-clk', deviceType: 'CLOCK', reference: 'CLK1', value: '2Hz', x: -2400, y: -1900, rotation: 0, mirrorX: false, mirrorY: false, state: { frequencyHz: 2 } },
    { id: 'c93-rst', deviceType: 'LOGICSTATE', reference: 'RST', value: 'R0', x: -2400, y: -1400, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 0 } },
    { id: 'c93-seg', deviceType: '7SEG-BCD', reference: 'DS1', value: '7493 (0-F)', x: 1500, y: -1600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'c93-pqa', deviceType: 'LOGICPROBE', reference: 'QA', value: 'QA', x: 200, y: -2500, rotation: 270, mirrorX: false, mirrorY: false, hideValue: true },
    { id: 'c93-pqb', deviceType: 'LOGICPROBE', reference: 'QB', value: 'QB', x: 400, y: -2500, rotation: 270, mirrorX: false, mirrorY: false, hideValue: true },
    { id: 'c93-pqc', deviceType: 'LOGICPROBE', reference: 'QC', value: 'QC', x: 600, y: -2500, rotation: 270, mirrorX: false, mirrorY: false, hideValue: true },
    { id: 'c93-pqd', deviceType: 'LOGICPROBE', reference: 'QD', value: 'QD', x: 800, y: -2500, rotation: 270, mirrorX: false, mirrorY: false, hideValue: true },

    // Section B: 00-59 Clock Counter (7490 Units 0..9 + 7493 Tens Mod-6 0..5 -> 2x 7447 -> 2x 7SEG-COM-ANODE)
    { id: 'c59-u2', deviceType: '7490', reference: 'U2', value: '7490 (UNITS)', x: -2600, y: 2000, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'c59-u3', deviceType: '7493', reference: 'U3', value: '7493 (MOD-6)', x: -600, y: 500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'c59-dec-t', deviceType: '7447', reference: 'U4', value: '7447', x: 1000, y: 800, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'c59-dec-u', deviceType: '7447', reference: 'U5', value: '7447', x: 1800, y: 2300, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'c59-seg-t', deviceType: '7SEG-COM-ANODE', reference: 'DS_TENS', value: 'TENS (0-5)', x: 2400, y: 800, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'c59-seg-u', deviceType: '7SEG-COM-ANODE', reference: 'DS_UNITS', value: 'UNITS (0-9)', x: 4200, y: 800, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'c59-clk', deviceType: 'CLOCK', reference: 'CLK2', value: '5Hz', x: -4100, y: 1500, rotation: 0, mirrorX: false, mirrorY: false, state: { frequencyHz: 5 } },
    { id: 'c59-gnd', deviceType: 'GROUND', reference: 'GND1', value: 'GND', x: -3600, y: 2800, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'c59-vcc-t', deviceType: 'POWER', reference: 'VCC_T', value: '+5V', x: 2400, y: -200, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'c59-vcc-u', deviceType: 'POWER', reference: 'VCC_U', value: '+5V', x: 4200, y: -200, rotation: 0, mirrorX: false, mirrorY: false },
  ],
  wires: [
    // Section A: 7493 Mod-16
    { id: 'c93-w1', points: [{ x: -2100, y: -1900 }, { x: -1400, y: -1900 }] },
    { id: 'c93-w2', points: [{ x: -200, y: -1900 }, { x: 1000, y: -1900 }] },
    { id: 'c93-w3', points: [{ x: -200, y: -1700 }, { x: 1000, y: -1700 }] },
    { id: 'c93-w4', points: [{ x: -200, y: -1500 }, { x: 1000, y: -1500 }] },
    { id: 'c93-w5', points: [{ x: -200, y: -1300 }, { x: 1000, y: -1300 }] },
    { id: 'c93-w6', points: [{ x: 0, y: -1900 }, { x: 0, y: -2300 }, { x: -1600, y: -2300 }, { x: -1600, y: -1700 }, { x: -1400, y: -1700 }] },
    { id: 'c93-w7', points: [{ x: -2100, y: -1400 }, { x: -1700, y: -1400 }] },
    { id: 'c93-w8', points: [{ x: -1400, y: -1500 }, { x: -1700, y: -1500 }, { x: -1700, y: -1300 }, { x: -1400, y: -1300 }] },
    { id: 'c93-w9', points: [{ x: 200, y: -2200 }, { x: 200, y: -1900 }] },
    { id: 'c93-w10', points: [{ x: 400, y: -2200 }, { x: 400, y: -1700 }] },
    { id: 'c93-w11', points: [{ x: 600, y: -2200 }, { x: 600, y: -1500 }] },
    { id: 'c93-w12', points: [{ x: 800, y: -2200 }, { x: 800, y: -1300 }] },

    // Section B: 7490 Units (0..9)
    { id: 'c59-w1', points: [{ x: -3800, y: 1500 }, { x: -3200, y: 1500 }] },
    { id: 'c59-w2', points: [{ x: -2000, y: 1700 }, { x: 1200, y: 1700 }] },
    { id: 'c59-w3', points: [{ x: -2000, y: 1900 }, { x: 1200, y: 1900 }] },
    { id: 'c59-w4', points: [{ x: -2000, y: 2100 }, { x: 1200, y: 2100 }] },
    { id: 'c59-w5', points: [{ x: -2000, y: 2300 }, { x: 1200, y: 2300 }] },
    // 7490 QA -> ~CKB
    { id: 'c59-w6', points: [{ x: -1800, y: 1700 }, { x: -1800, y: 1100 }, { x: -3400, y: 1100 }, { x: -3400, y: 1700 }, { x: -3200, y: 1700 }] },
    // 7490 R0(1), R0(2), R9(1), R9(2) -> GND
    { id: 'c59-w7', points: [{ x: -3600, y: 2600 }, { x: -3300, y: 2600 }, { x: -3300, y: 1900 }, { x: -3200, y: 1900 }] },
    { id: 'c59-w8', points: [{ x: -3300, y: 2100 }, { x: -3200, y: 2100 }] },
    { id: 'c59-w9', points: [{ x: -3300, y: 2300 }, { x: -3200, y: 2300 }] },
    { id: 'c59-w10', points: [{ x: -3300, y: 2500 }, { x: -3200, y: 2500 }] },

    // Section B: 7490 QD -> 7493 Tens (~CKA), plus 7493 QA -> ~CKB & Mod-6 (QB & QC -> R01/R02)
    { id: 'c59-w11', points: [{ x: -1600, y: 2300 }, { x: -1600, y: 200 }, { x: -1200, y: 200 }] },
    { id: 'c59-w12', points: [{ x: 0, y: 200 }, { x: 400, y: 200 }] },
    { id: 'c59-w13', points: [{ x: 0, y: 400 }, { x: 400, y: 400 }] },
    { id: 'c59-w14', points: [{ x: 0, y: 600 }, { x: 400, y: 600 }] },
    { id: 'c59-w15', points: [{ x: 0, y: 800 }, { x: 400, y: 800 }] },
    { id: 'c59-w16', points: [{ x: 200, y: 200 }, { x: 200, y: -200 }, { x: -1400, y: -200 }, { x: -1400, y: 400 }, { x: -1200, y: 400 }] },
    { id: 'c59-w17', points: [{ x: 100, y: 400 }, { x: 100, y: 1200 }, { x: -1400, y: 1200 }, { x: -1400, y: 600 }, { x: -1200, y: 600 }] },
    { id: 'c59-w18', points: [{ x: 200, y: 600 }, { x: 200, y: 1300 }, { x: -1500, y: 1300 }, { x: -1500, y: 800 }, { x: -1200, y: 800 }] },

    // Section B: 7447 (Tens) -> DS_TENS
    { id: 'c59-w19', points: [{ x: 1600, y: 200 }, { x: 1800, y: 200 }] },
    { id: 'c59-w20', points: [{ x: 1600, y: 400 }, { x: 1800, y: 400 }] },
    { id: 'c59-w21', points: [{ x: 1600, y: 600 }, { x: 1800, y: 600 }] },
    { id: 'c59-w22', points: [{ x: 1600, y: 800 }, { x: 1800, y: 800 }] },
    { id: 'c59-w23', points: [{ x: 1600, y: 1000 }, { x: 1800, y: 1000 }] },
    { id: 'c59-w24', points: [{ x: 1600, y: 1200 }, { x: 1800, y: 1200 }] },
    { id: 'c59-w25', points: [{ x: 1600, y: 1400 }, { x: 1800, y: 1400 }] },

    // Section B: 7447 (Units) -> DS_UNITS
    { id: 'c59-w26', points: [{ x: 2400, y: 1700 }, { x: 2900, y: 1700 }, { x: 2900, y: 200 }, { x: 3600, y: 200 }] },
    { id: 'c59-w27', points: [{ x: 2400, y: 1900 }, { x: 3000, y: 1900 }, { x: 3000, y: 400 }, { x: 3600, y: 400 }] },
    { id: 'c59-w28', points: [{ x: 2400, y: 2100 }, { x: 3100, y: 2100 }, { x: 3100, y: 600 }, { x: 3600, y: 600 }] },
    { id: 'c59-w29', points: [{ x: 2400, y: 2300 }, { x: 3200, y: 2300 }, { x: 3200, y: 800 }, { x: 3600, y: 800 }] },
    { id: 'c59-w30', points: [{ x: 2400, y: 2500 }, { x: 3300, y: 2500 }, { x: 3300, y: 1000 }, { x: 3600, y: 1000 }] },
    { id: 'c59-w31', points: [{ x: 2400, y: 2700 }, { x: 3400, y: 2700 }, { x: 3400, y: 1200 }, { x: 3600, y: 1200 }] },
    { id: 'c59-w32', points: [{ x: 2400, y: 2900 }, { x: 3500, y: 2900 }, { x: 3500, y: 1400 }, { x: 3600, y: 1400 }] },
  ],
  junctions: [
    { id: 'c93-j1', x: 0, y: -1900 },
    { id: 'c93-j2', x: 200, y: -1900 },
    { id: 'c93-j3', x: 400, y: -1700 },
    { id: 'c93-j4', x: 600, y: -1500 },
    { id: 'c93-j5', x: 800, y: -1300 },
    { id: 'c93-j6', x: -1700, y: -1400 },
    { id: 'c59-j1', x: -1800, y: 1700 },
    { id: 'c59-j2', x: -1600, y: 2300 },
    { id: 'c59-j3', x: -3300, y: 2100 },
    { id: 'c59-j4', x: -3300, y: 2300 },
    { id: 'c59-j5', x: -3300, y: 2500 },
    { id: 'c59-j6', x: 200, y: 200 },
    { id: 'c59-j7', x: 100, y: 400 },
    { id: 'c59-j8', x: 200, y: 600 },
  ],
  wireLabels: [],
  annotations: [
    { id: 'c7-t1', x: -2500, y: -2950, text: 'آزمایش ۷ (تراشه 7493): شمارنده باینری آسنکرون ۴ بیتی پیمانه ۱۶ (QA → ~CKB و ریست R0(1)/R0(2))', fontSize: 15, color: '#000080' },
    { id: 'c7-t2', x: -4100, y: -400, text: 'آزمایش ۷ (ساعت دیجیتال 00 تا 59): یکان پیمانه ۱۰ با 7490 (0-9) + دهگان پیمانه ۶ با 7493 (QB & QC → R0)', fontSize: 15, color: '#000080' },
  ],
};

export const BLANK_PROJECT: SchematicProject = {
  version: '8.13',
  title: 'New Schematic',
  author: 'Student',
  revision: '1.0',
  sheetSize: 'A4',
  components: [],
  wires: [],
  junctions: [],
  wireLabels: [],
  annotations: [],
};

/**
 * Experiment 7 (IMG_20261219_074908_259):
 * (1-1) 3-Bit Asynchronous DOWN Counter (7 -> 0) using 74107 (Negative-Edge JKFF, ~Q -> ~CLK) + OSCILLOSCOPE
 * (1-2) 3-Bit Asynchronous UP Counter (0 -> 7) using 74109 (Positive-Edge J-~K FF, ~Q -> CLK) + OSCILLOSCOPE
 * (1-3 & Q1) 10 kHz frequency division ratios: Q0 = f/2 (5 kHz), Q1 = f/4 (2.5 kHz), Q2 = f/8 (1.25 kHz)
 */
export const EXP7_3BIT_DOWN_UP_74107_74109_SAMPLE: SchematicProject = {
  version: '8.13',
  title: 'Exp 7 (1-1 to 1-3): 3-Bit Async Down (74107) & Up (74109) + Scope',
  author: 'Digital Logic Lab',
  revision: '1.0',
  sheetSize: 'A4',
  components: [
    // Section A: (1-1) 3-Bit Async DOWN Counter (7 -> 0) with 74107 (neg-edge JKFF)
    { id: 'e7d-u1', deviceType: '74107', reference: 'U1', value: '74107', x: -2400, y: -1500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7d-u2', deviceType: '74107', reference: 'U2', value: '74107', x: -800, y: -1500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7d-u3', deviceType: '74107', reference: 'U3', value: '74107', x: 800, y: -1500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7d-clk', deviceType: 'CLOCK', reference: 'CLK1', value: '2Hz (10kHz)', x: -3600, y: -1500, rotation: 0, mirrorX: false, mirrorY: false, state: { frequencyHz: 2 } },
    { id: 'e7d-clr', deviceType: 'LOGICSTATE', reference: 'CLR1', value: '~CLR', x: -3600, y: -900, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'e7d-vcc', deviceType: 'POWER', reference: 'VCC1', value: '+5V', x: -3200, y: -2400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7d-gnd', deviceType: 'GROUND', reference: 'GND1', value: 'GND', x: 1800, y: -1000, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7d-pq0', deviceType: 'LOGICPROBE', reference: 'Q0', value: 'Q0 (f/2)', x: -1700, y: -2600, rotation: 270, mirrorX: false, mirrorY: false },
    { id: 'e7d-pq1', deviceType: 'LOGICPROBE', reference: 'Q1', value: 'Q1 (f/4)', x: -100, y: -2600, rotation: 270, mirrorX: false, mirrorY: false },
    { id: 'e7d-pq2', deviceType: 'LOGICPROBE', reference: 'Q2', value: 'Q2 (f/8)', x: 1500, y: -2600, rotation: 270, mirrorX: false, mirrorY: false },
    { id: 'e7d-seg', deviceType: '7SEG-BCD', reference: 'DS1', value: 'DOWN (7-0)', x: 2600, y: -1500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7d-osc', deviceType: 'OSCILLOSCOPE', reference: 'OSC1', value: 'SCOPE (1-3)', x: 4100, y: -1500, rotation: 0, mirrorX: false, mirrorY: false },

    // Section B: (1-2) 3-Bit Async UP Counter (0 -> 7) with 74109 (pos-edge J-~K FF)
    { id: 'e7u-u4', deviceType: '74109', reference: 'U4', value: '74109', x: -2400, y: 1400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7u-u5', deviceType: '74109', reference: 'U5', value: '74109', x: -800, y: 1400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7u-u6', deviceType: '74109', reference: 'U6', value: '74109', x: 800, y: 1400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7u-clk', deviceType: 'CLOCK', reference: 'CLK2', value: '2Hz (10kHz)', x: -3600, y: 1400, rotation: 0, mirrorX: false, mirrorY: false, state: { frequencyHz: 2 } },
    { id: 'e7u-clr', deviceType: 'LOGICSTATE', reference: 'CLR2', value: '~CLR', x: -3600, y: 2000, rotation: 0, mirrorX: false, mirrorY: false, state: { logicValue: 1 } },
    { id: 'e7u-vcc', deviceType: 'POWER', reference: 'VCC2', value: '+5V', x: -3200, y: 600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7u-gndk', deviceType: 'GROUND', reference: 'GND2', value: 'GND (~K)', x: -3300, y: 2500, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7u-gndd', deviceType: 'GROUND', reference: 'GND3', value: 'GND', x: 1800, y: 1900, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7u-pq0', deviceType: 'LOGICPROBE', reference: 'UQ0', value: 'Q0 (f/2)', x: -1700, y: 300, rotation: 270, mirrorX: false, mirrorY: false },
    { id: 'e7u-pq1', deviceType: 'LOGICPROBE', reference: 'UQ1', value: 'Q1 (f/4)', x: -100, y: 300, rotation: 270, mirrorX: false, mirrorY: false },
    { id: 'e7u-pq2', deviceType: 'LOGICPROBE', reference: 'UQ2', value: 'Q2 (f/8)', x: 1500, y: 300, rotation: 270, mirrorX: false, mirrorY: false },
    { id: 'e7u-seg', deviceType: '7SEG-BCD', reference: 'DS2', value: 'UP (0-7)', x: 2600, y: 1400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7u-osc', deviceType: 'OSCILLOSCOPE', reference: 'OSC2', value: 'SCOPE (1-2)', x: 4100, y: 1400, rotation: 0, mirrorX: false, mirrorY: false },
  ],
  wires: [
    // Section A (74107 DOWN: ~Q -> ~CLK)
    { id: 'e7d-w1', points: [{ x: -3300, y: -1500 }, { x: -3000, y: -1500 }] },
    { id: 'e7d-w2', points: [{ x: -1800, y: -1300 }, { x: -1700, y: -1300 }, { x: -1700, y: -1500 }, { x: -1400, y: -1500 }] },
    { id: 'e7d-w3', points: [{ x: -200, y: -1300 }, { x: -100, y: -1300 }, { x: -100, y: -1500 }, { x: 200, y: -1500 }] },
    // Section A: VCC (+5V) -> J, K (74107 has no ~PR)
    { id: 'e7d-w4', points: [{ x: -3200, y: -2200 }, { x: 0, y: -2200 }] },
    { id: 'e7d-w5', points: [{ x: -3200, y: -2200 }, { x: -3200, y: -1300 }, { x: -3000, y: -1300 }] },
    { id: 'e7d-w6', points: [{ x: -3200, y: -1700 }, { x: -3000, y: -1700 }] },
    { id: 'e7d-w7', points: [{ x: -1600, y: -2200 }, { x: -1600, y: -1300 }, { x: -1400, y: -1300 }] },
    { id: 'e7d-w8', points: [{ x: -1600, y: -1700 }, { x: -1400, y: -1700 }] },
    { id: 'e7d-w9', points: [{ x: 0, y: -2200 }, { x: 0, y: -1300 }, { x: 200, y: -1300 }] },
    { id: 'e7d-w10', points: [{ x: 0, y: -1700 }, { x: 200, y: -1700 }] },
    // Section A: ~CLR bus at y=-900
    { id: 'e7d-w11', points: [{ x: -3300, y: -900 }, { x: 800, y: -900 }] },
    // Section A: Q probes
    { id: 'e7d-w12', points: [{ x: -1800, y: -1700 }, { x: -1700, y: -1700 }, { x: -1700, y: -2300 }] },
    { id: 'e7d-w13', points: [{ x: -200, y: -1700 }, { x: -100, y: -1700 }, { x: -100, y: -2300 }] },
    { id: 'e7d-w14', points: [{ x: 1400, y: -1700 }, { x: 1500, y: -1700 }, { x: 1500, y: -2300 }] },
    // Section A: 7SEG-BCD & OSCILLOSCOPE stubs
    { id: 'e7d-w15', points: [{ x: 1900, y: -1800 }, { x: 2100, y: -1800 }] },
    { id: 'e7d-w16', points: [{ x: 1900, y: -1600 }, { x: 2100, y: -1600 }] },
    { id: 'e7d-w17', points: [{ x: 1900, y: -1400 }, { x: 2100, y: -1400 }] },
    { id: 'e7d-w18', points: [{ x: 1800, y: -1200 }, { x: 2100, y: -1200 }] },
    { id: 'e7d-w19', points: [{ x: 3400, y: -1700 }, { x: 3700, y: -1700 }] },
    { id: 'e7d-w20', points: [{ x: 3400, y: -1600 }, { x: 3700, y: -1600 }] },
    { id: 'e7d-w21', points: [{ x: 3400, y: -1400 }, { x: 3700, y: -1400 }] },
    { id: 'e7d-w22', points: [{ x: 3400, y: -1300 }, { x: 3700, y: -1300 }] },

    // Section B (74109 UP: pos-edge, ~Q -> CLK, J=1, ~K=0, ~PR=1)
    { id: 'e7u-w1', points: [{ x: -3300, y: 1400 }, { x: -3000, y: 1400 }] },
    { id: 'e7u-w2', points: [{ x: -1800, y: 1600 }, { x: -1700, y: 1600 }, { x: -1700, y: 1400 }, { x: -1400, y: 1400 }] },
    { id: 'e7u-w3', points: [{ x: -200, y: 1600 }, { x: -100, y: 1600 }, { x: -100, y: 1400 }, { x: 200, y: 1400 }] },
    // Section B: VCC (+5V) rail at y=800 -> ~PR and J
    { id: 'e7u-w4', points: [{ x: -3200, y: 800 }, { x: 800, y: 800 }] },
    { id: 'e7u-w5', points: [{ x: -3200, y: 800 }, { x: -3200, y: 1200 }, { x: -3000, y: 1200 }] },
    { id: 'e7u-w6', points: [{ x: -1600, y: 800 }, { x: -1600, y: 1200 }, { x: -1400, y: 1200 }] },
    { id: 'e7u-w7', points: [{ x: 0, y: 800 }, { x: 0, y: 1200 }, { x: 200, y: 1200 }] },
    // Section B: GND rail at y=2300 -> ~K (active-low K for toggle mode)
    { id: 'e7u-w8', points: [{ x: -3300, y: 2300 }, { x: 100, y: 2300 }] },
    { id: 'e7u-w9', points: [{ x: -3100, y: 2300 }, { x: -3100, y: 1600 }, { x: -3000, y: 1600 }] },
    { id: 'e7u-w10', points: [{ x: -1500, y: 2300 }, { x: -1500, y: 1600 }, { x: -1400, y: 1600 }] },
    { id: 'e7u-w11', points: [{ x: 100, y: 2300 }, { x: 100, y: 1600 }, { x: 200, y: 1600 }] },
    // Section B: ~CLR bus at y=2000
    { id: 'e7u-w12', points: [{ x: -3300, y: 2000 }, { x: 800, y: 2000 }] },
    // Section B: Q probes
    { id: 'e7u-w13', points: [{ x: -1800, y: 1200 }, { x: -1700, y: 1200 }, { x: -1700, y: 600 }] },
    { id: 'e7u-w14', points: [{ x: -200, y: 1200 }, { x: -100, y: 1200 }, { x: -100, y: 600 }] },
    { id: 'e7u-w15', points: [{ x: 1400, y: 1200 }, { x: 1500, y: 1200 }, { x: 1500, y: 600 }] },
    // Section B: 7SEG-BCD & OSCILLOSCOPE stubs
    { id: 'e7u-w16', points: [{ x: 1900, y: 1100 }, { x: 2100, y: 1100 }] },
    { id: 'e7u-w17', points: [{ x: 1900, y: 1300 }, { x: 2100, y: 1300 }] },
    { id: 'e7u-w18', points: [{ x: 1900, y: 1500 }, { x: 2100, y: 1500 }] },
    { id: 'e7u-w19', points: [{ x: 1800, y: 1700 }, { x: 2100, y: 1700 }] },
    { id: 'e7u-w20', points: [{ x: 3400, y: 1200 }, { x: 3700, y: 1200 }] },
    { id: 'e7u-w21', points: [{ x: 3400, y: 1300 }, { x: 3700, y: 1300 }] },
    { id: 'e7u-w22', points: [{ x: 3400, y: 1500 }, { x: 3700, y: 1500 }] },
    { id: 'e7u-w23', points: [{ x: 3400, y: 1600 }, { x: 3700, y: 1600 }] },
  ],
  junctions: [
    { id: 'e7d-j1', x: -3200, y: -2200 },
    { id: 'e7d-j2', x: -1600, y: -2200 },
    { id: 'e7d-j3', x: -3200, y: -1700 },
    { id: 'e7d-j4', x: -1600, y: -1700 },
    { id: 'e7d-j5', x: 0, y: -1700 },
    { id: 'e7d-j6', x: -2400, y: -900 },
    { id: 'e7d-j7', x: -800, y: -900 },
    { id: 'e7u-j1', x: -3200, y: 800 },
    { id: 'e7u-j2', x: -2400, y: 800 },
    { id: 'e7u-j3', x: -1600, y: 800 },
    { id: 'e7u-j4', x: -800, y: 800 },
    { id: 'e7u-j5', x: 0, y: 800 },
    { id: 'e7u-j6', x: -3100, y: 2300 },
    { id: 'e7u-j7', x: -1500, y: 2300 },
    { id: 'e7u-j8', x: -2400, y: 2000 },
    { id: 'e7u-j9', x: -800, y: 2000 },
  ],
  wireLabels: [
    { id: 'e7d-l1', x: -3150, y: -1500, text: 'DN_CLK' },
    { id: 'e7d-l2', x: -1700, y: -2000, text: 'DN_Q0' },
    { id: 'e7d-l3', x: -100, y: -2000, text: 'DN_Q1' },
    { id: 'e7d-l4', x: 1500, y: -2000, text: 'DN_Q2' },
    { id: 'e7d-l5', x: 1950, y: -1800, text: 'DN_Q0' },
    { id: 'e7d-l6', x: 1950, y: -1600, text: 'DN_Q1' },
    { id: 'e7d-l7', x: 1950, y: -1400, text: 'DN_Q2' },
    { id: 'e7d-l8', x: 3500, y: -1700, text: 'DN_CLK' },
    { id: 'e7d-l9', x: 3500, y: -1600, text: 'DN_Q0' },
    { id: 'e7d-l10', x: 3500, y: -1400, text: 'DN_Q1' },
    { id: 'e7d-l11', x: 3500, y: -1300, text: 'DN_Q2' },

    { id: 'e7u-l1', x: -3150, y: 1400, text: 'UP_CLK' },
    { id: 'e7u-l2', x: -1700, y: 900, text: 'UP_Q0' },
    { id: 'e7u-l3', x: -100, y: 900, text: 'UP_Q1' },
    { id: 'e7u-l4', x: 1500, y: 900, text: 'UP_Q2' },
    { id: 'e7u-l5', x: 1950, y: 1100, text: 'UP_Q0' },
    { id: 'e7u-l6', x: 1950, y: 1300, text: 'UP_Q1' },
    { id: 'e7u-l7', x: 1950, y: 1500, text: 'UP_Q2' },
    { id: 'e7u-l8', x: 3500, y: 1200, text: 'UP_CLK' },
    { id: 'e7u-l9', x: 3500, y: 1300, text: 'UP_Q0' },
    { id: 'e7u-l10', x: 3500, y: 1500, text: 'UP_Q1' },
    { id: 'e7u-l11', x: 3500, y: 1600, text: 'UP_Q2' },
  ],
  annotations: [
    { id: 'e7du-t1', x: -3600, y: -3050, text: 'آزمایش ۷ (۱-۱ و ۱-۳): شمارنده آسنکرون ۳ بیتی نزولی (7 → 0) با 74107 (لبه پایین‌رونده، ~Q → ~CLK) + اسیلوسکوپ OSC1', fontSize: 15, color: '#000080' },
    { id: 'e7du-t2', x: -3600, y: -580, text: 'پاسخ سؤال ۱ (کلاک 10kHz): نسبت فرکانس خروجی‌ها — Q0 = f/2 (5 kHz)  |  Q1 = f/4 (2.5 kHz)  |  Q2 = f/8 (1.25 kHz)', fontSize: 12, color: '#991b1b' },
    { id: 'e7du-t3', x: -3600, y: -290, text: 'آزمایش ۷ (۱-۲): شمارنده آسنکرون ۳ بیتی صعودی (0 → 7) با 74109 (لبه بالارونده J=1, ~K=0، ~Q → CLK) + اسیلوسکوپ OSC2', fontSize: 15, color: '#000080' },
  ],
};

/**
 * Experiment 7 (IMG_20261219_074908_259 Q2 & IMG_20261219_074913_280 Exp 2-1/2-2):
 * Section A (Q2): Minimum-Gate Asynchronous BCD (0 -> 9) Counter using 4x 74107 (T-FF) + 1x 7400 NAND (Q1 & Q3 -> ~CLR)
 * Section B (Exp 2-1/2-2): Mod-12 (N=12) Asynchronous Counter using 4x 74106 + 1x 7400 NAND (Q2 & Q3 -> ~CLR) + OSC1 & LA1
 */
export const EXP7_BCD_AND_MOD12_74106_74107_SAMPLE: SchematicProject = {
  version: '8.13',
  title: 'Exp 7 (Q2 & Exp 2): BCD (74107) & Mod-12 (74106) + Scope/LA',
  author: 'Digital Logic Lab',
  revision: '1.0',
  sheetSize: 'A4',
  components: [
    // Section A: Q2 Minimum-Gate BCD (0 -> 9) with 4x 74107 + 7400 NAND
    { id: 'e7b-u1', deviceType: '74107', reference: 'U1', value: '74107', x: -3600, y: -1600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7b-u2', deviceType: '74107', reference: 'U2', value: '74107', x: -2000, y: -1600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7b-u3', deviceType: '74107', reference: 'U3', value: '74107', x: -400, y: -1600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7b-u4', deviceType: '74107', reference: 'U4', value: '74107', x: 1200, y: -1600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7b-nand', deviceType: '7400', reference: 'U5', value: '7400', x: 1200, y: -300, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7b-clk', deviceType: 'CLOCK', reference: 'CLK1', value: '2Hz', x: -4900, y: -1600, rotation: 0, mirrorX: false, mirrorY: false, state: { frequencyHz: 2 } },
    { id: 'e7b-vcc', deviceType: 'POWER', reference: 'VCC1', value: '+5V', x: -4400, y: -2400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7b-pq0', deviceType: 'LOGICPROBE', reference: 'BQ0', value: 'Q0', x: -2900, y: -2600, rotation: 270, mirrorX: false, mirrorY: false, hideValue: true },
    { id: 'e7b-pq1', deviceType: 'LOGICPROBE', reference: 'BQ1', value: 'Q1', x: -1300, y: -2600, rotation: 270, mirrorX: false, mirrorY: false, hideValue: true },
    { id: 'e7b-pq2', deviceType: 'LOGICPROBE', reference: 'BQ2', value: 'Q2', x: 300, y: -2600, rotation: 270, mirrorX: false, mirrorY: false, hideValue: true },
    { id: 'e7b-pq3', deviceType: 'LOGICPROBE', reference: 'BQ3', value: 'Q3', x: 1900, y: -2600, rotation: 270, mirrorX: false, mirrorY: false, hideValue: true },
    { id: 'e7b-seg', deviceType: '7SEG-BCD', reference: 'DS1', value: 'BCD (0-9)', x: 3000, y: -1600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7b-osc', deviceType: 'OSCILLOSCOPE', reference: 'OSC1', value: 'MOD-12 SCOPE', x: 4400, y: -1500, rotation: 0, mirrorX: false, mirrorY: false },

    // Section B: Exp 2 (2-1 & 2-2) Mod-12 (N=12) Counter with 4x 74106 + 7400 NAND
    { id: 'e7m-u6', deviceType: '74106', reference: 'U6', value: '74106', x: -3600, y: 1400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7m-u7', deviceType: '74106', reference: 'U7', value: '74106', x: -2000, y: 1400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7m-u8', deviceType: '74106', reference: 'U8', value: '74106', x: -400, y: 1400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7m-u9', deviceType: '74106', reference: 'U9', value: '74106', x: 1200, y: 1400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7m-nand', deviceType: '7400', reference: 'U10', value: '7400', x: 1200, y: 2700, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7m-clk', deviceType: 'CLOCK', reference: 'CLK2', value: '2Hz (100k)', x: -4900, y: 1400, rotation: 0, mirrorX: false, mirrorY: false, state: { frequencyHz: 2 } },
    { id: 'e7m-vcc', deviceType: 'POWER', reference: 'VCC2', value: '+5V', x: -4400, y: 600, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7m-pq0', deviceType: 'LOGICPROBE', reference: 'MQ0', value: 'Q1 (÷2)', x: -2900, y: 400, rotation: 270, mirrorX: false, mirrorY: false },
    { id: 'e7m-pq1', deviceType: 'LOGICPROBE', reference: 'MQ1', value: 'Q2 (÷4)', x: -1300, y: 400, rotation: 270, mirrorX: false, mirrorY: false },
    { id: 'e7m-pq2', deviceType: 'LOGICPROBE', reference: 'MQ2', value: 'Q3 (÷12)', x: 300, y: 400, rotation: 270, mirrorX: false, mirrorY: false },
    { id: 'e7m-pq3', deviceType: 'LOGICPROBE', reference: 'MQ3', value: 'Q4 (÷12)', x: 1900, y: 400, rotation: 270, mirrorX: false, mirrorY: false },
    { id: 'e7m-seg', deviceType: '7SEG-BCD', reference: 'DS2', value: 'MOD-12 (0-B)', x: 3000, y: 1400, rotation: 0, mirrorX: false, mirrorY: false },
    { id: 'e7m-la', deviceType: 'LOGIC_ANALYSER', reference: 'LA1', value: 'TIMING (2-2)', x: 4400, y: 1500, rotation: 0, mirrorX: false, mirrorY: false },
  ],
  wires: [
    // Section A: BCD (74107 UP, Q -> ~CLK)
    { id: 'e7b-w1', points: [{ x: -4600, y: -1600 }, { x: -4200, y: -1600 }] },
    { id: 'e7b-w2', points: [{ x: -3000, y: -1800 }, { x: -2900, y: -1800 }, { x: -2900, y: -1600 }, { x: -2600, y: -1600 }] },
    { id: 'e7b-w3', points: [{ x: -1400, y: -1800 }, { x: -1300, y: -1800 }, { x: -1300, y: -1600 }, { x: -1000, y: -1600 }] },
    { id: 'e7b-w4', points: [{ x: 200, y: -1800 }, { x: 300, y: -1800 }, { x: 300, y: -1600 }, { x: 600, y: -1600 }] },
    // Section A: VCC (+5V) -> J, K (T-FF mode)
    { id: 'e7b-w5', points: [{ x: -4400, y: -2200 }, { x: 400, y: -2200 }] },
    { id: 'e7b-w6', points: [{ x: -4400, y: -2200 }, { x: -4400, y: -1400 }, { x: -4200, y: -1400 }] },
    { id: 'e7b-w7', points: [{ x: -4400, y: -1800 }, { x: -4200, y: -1800 }] },
    { id: 'e7b-w8', points: [{ x: -2800, y: -2200 }, { x: -2800, y: -1400 }, { x: -2600, y: -1400 }] },
    { id: 'e7b-w9', points: [{ x: -2800, y: -1800 }, { x: -2600, y: -1800 }] },
    { id: 'e7b-w10', points: [{ x: -1200, y: -2200 }, { x: -1200, y: -1400 }, { x: -1000, y: -1400 }] },
    { id: 'e7b-w11', points: [{ x: -1200, y: -1800 }, { x: -1000, y: -1800 }] },
    { id: 'e7b-w12', points: [{ x: 400, y: -2200 }, { x: 400, y: -1400 }, { x: 600, y: -1400 }] },
    { id: 'e7b-w13', points: [{ x: 400, y: -1800 }, { x: 600, y: -1800 }] },
    // Section A: Probes
    { id: 'e7b-w14', points: [{ x: -2900, y: -2300 }, { x: -2900, y: -1800 }] },
    { id: 'e7b-w15', points: [{ x: -1300, y: -2300 }, { x: -1300, y: -1800 }] },
    { id: 'e7b-w16', points: [{ x: 300, y: -2300 }, { x: 300, y: -1800 }] },
    { id: 'e7b-w17', points: [{ x: 1800, y: -1800 }, { x: 1900, y: -1800 }, { x: 1900, y: -2300 }] },
    // Section A: 7400 NAND reset (Q1 & Q3 -> ~CLR at 10 = 1010)
    { id: 'e7b-w18', points: [{ x: 500, y: -400 }, { x: 800, y: -400 }] },
    { id: 'e7b-w19', points: [{ x: 500, y: -200 }, { x: 800, y: -200 }] },
    { id: 'e7b-w20', points: [{ x: 1600, y: -300 }, { x: 1600, y: -800 }, { x: -3600, y: -800 }, { x: -3600, y: -1000 }] },
    { id: 'e7b-w21', points: [{ x: -2000, y: -800 }, { x: -2000, y: -1000 }] },
    { id: 'e7b-w22', points: [{ x: -400, y: -800 }, { x: -400, y: -1000 }] },
    { id: 'e7b-w23', points: [{ x: 1200, y: -800 }, { x: 1200, y: -1000 }] },
    // Section A: DS1 stubs & Mod-12 Scope stubs
    { id: 'e7b-w24', points: [{ x: 2200, y: -1900 }, { x: 2500, y: -1900 }] },
    { id: 'e7b-w25', points: [{ x: 2200, y: -1700 }, { x: 2500, y: -1700 }] },
    { id: 'e7b-w26', points: [{ x: 2200, y: -1500 }, { x: 2500, y: -1500 }] },
    { id: 'e7b-w27', points: [{ x: 2200, y: -1300 }, { x: 2500, y: -1300 }] },
    { id: 'e7b-w28', points: [{ x: 3700, y: -1700 }, { x: 4000, y: -1700 }] },
    { id: 'e7b-w29', points: [{ x: 3700, y: -1600 }, { x: 4000, y: -1600 }] },
    { id: 'e7b-w30', points: [{ x: 3700, y: -1400 }, { x: 4000, y: -1400 }] },
    { id: 'e7b-w31', points: [{ x: 3700, y: -1300 }, { x: 4000, y: -1300 }] },

    // Section B: Mod-12 (74106 UP, Q -> ~CLK)
    { id: 'e7m-w1', points: [{ x: -4600, y: 1400 }, { x: -4200, y: 1400 }] },
    { id: 'e7m-w2', points: [{ x: -3000, y: 1200 }, { x: -2900, y: 1200 }, { x: -2900, y: 1400 }, { x: -2600, y: 1400 }] },
    { id: 'e7m-w3', points: [{ x: -1400, y: 1200 }, { x: -1300, y: 1200 }, { x: -1300, y: 1400 }, { x: -1000, y: 1400 }] },
    { id: 'e7m-w4', points: [{ x: 200, y: 1200 }, { x: 300, y: 1200 }, { x: 300, y: 1400 }, { x: 600, y: 1400 }] },
    // Section B: VCC (+5V) rail at y=800 -> ~PR, J, K
    { id: 'e7m-w5', points: [{ x: -4400, y: 800 }, { x: 1200, y: 800 }] },
    { id: 'e7m-w6', points: [{ x: -4400, y: 800 }, { x: -4400, y: 1600 }, { x: -4200, y: 1600 }] },
    { id: 'e7m-w7', points: [{ x: -4400, y: 1200 }, { x: -4200, y: 1200 }] },
    { id: 'e7m-w8', points: [{ x: -2800, y: 800 }, { x: -2800, y: 1600 }, { x: -2600, y: 1600 }] },
    { id: 'e7m-w9', points: [{ x: -2800, y: 1200 }, { x: -2600, y: 1200 }] },
    { id: 'e7m-w10', points: [{ x: -1200, y: 800 }, { x: -1200, y: 1600 }, { x: -1000, y: 1600 }] },
    { id: 'e7m-w11', points: [{ x: -1200, y: 1200 }, { x: -1000, y: 1200 }] },
    { id: 'e7m-w12', points: [{ x: 400, y: 800 }, { x: 400, y: 1600 }, { x: 600, y: 1600 }] },
    { id: 'e7m-w13', points: [{ x: 400, y: 1200 }, { x: 600, y: 1200 }] },
    // Section B: Probes
    { id: 'e7m-w14', points: [{ x: -2900, y: 700 }, { x: -2900, y: 1200 }] },
    { id: 'e7m-w15', points: [{ x: -1300, y: 700 }, { x: -1300, y: 1200 }] },
    { id: 'e7m-w16', points: [{ x: 300, y: 700 }, { x: 300, y: 1200 }] },
    { id: 'e7m-w17', points: [{ x: 1800, y: 1200 }, { x: 1900, y: 1200 }, { x: 1900, y: 700 }] },
    // Section B: 7400 NAND reset (Q2 & Q3 -> ~CLR at N=12 = 1100)
    { id: 'e7m-w18', points: [{ x: 500, y: 2600 }, { x: 800, y: 2600 }] },
    { id: 'e7m-w19', points: [{ x: 500, y: 2800 }, { x: 800, y: 2800 }] },
    { id: 'e7m-w20', points: [{ x: 1600, y: 2700 }, { x: 1600, y: 2200 }, { x: -3600, y: 2200 }, { x: -3600, y: 2000 }] },
    { id: 'e7m-w21', points: [{ x: -2000, y: 2200 }, { x: -2000, y: 2000 }] },
    { id: 'e7m-w22', points: [{ x: -400, y: 2200 }, { x: -400, y: 2000 }] },
    { id: 'e7m-w23', points: [{ x: 1200, y: 2200 }, { x: 1200, y: 2000 }] },
    // Section B: DS2 stubs & LA1 stubs (all 5 signals: CLK, Q1..Q4)
    { id: 'e7m-w24', points: [{ x: 2200, y: 1100 }, { x: 2500, y: 1100 }] },
    { id: 'e7m-w25', points: [{ x: 2200, y: 1300 }, { x: 2500, y: 1300 }] },
    { id: 'e7m-w26', points: [{ x: 2200, y: 1500 }, { x: 2500, y: 1500 }] },
    { id: 'e7m-w27', points: [{ x: 2200, y: 1700 }, { x: 2500, y: 1700 }] },
    { id: 'e7m-w28', points: [{ x: 3700, y: 1200 }, { x: 4000, y: 1200 }] },
    { id: 'e7m-w29', points: [{ x: 3700, y: 1300 }, { x: 4000, y: 1300 }] },
    { id: 'e7m-w30', points: [{ x: 3700, y: 1400 }, { x: 4000, y: 1400 }] },
    { id: 'e7m-w31', points: [{ x: 3700, y: 1500 }, { x: 4000, y: 1500 }] },
    { id: 'e7m-w32', points: [{ x: 3700, y: 1600 }, { x: 4000, y: 1600 }] },
  ],
  junctions: [
    { id: 'e7b-j1', x: -4400, y: -2200 },
    { id: 'e7b-j2', x: -2800, y: -2200 },
    { id: 'e7b-j3', x: -1200, y: -2200 },
    { id: 'e7b-j4', x: -4400, y: -1800 },
    { id: 'e7b-j5', x: -2800, y: -1800 },
    { id: 'e7b-j6', x: -1200, y: -1800 },
    { id: 'e7b-j7', x: 400, y: -1800 },
    { id: 'e7b-j8', x: -2900, y: -1800 },
    { id: 'e7b-j9', x: -1300, y: -1800 },
    { id: 'e7b-j10', x: 300, y: -1800 },
    { id: 'e7b-j11', x: -2000, y: -800 },
    { id: 'e7b-j12', x: -400, y: -800 },
    { id: 'e7b-j13', x: 1200, y: -800 },

    { id: 'e7m-j1', x: -4400, y: 800 },
    { id: 'e7m-j2', x: -3600, y: 800 },
    { id: 'e7m-j3', x: -2800, y: 800 },
    { id: 'e7m-j4', x: -2000, y: 800 },
    { id: 'e7m-j5', x: -1200, y: 800 },
    { id: 'e7m-j6', x: -400, y: 800 },
    { id: 'e7m-j7', x: 400, y: 800 },
    { id: 'e7m-j8', x: -4400, y: 1200 },
    { id: 'e7m-j9', x: -2800, y: 1200 },
    { id: 'e7m-j10', x: -1200, y: 1200 },
    { id: 'e7m-j11', x: 400, y: 1200 },
    { id: 'e7m-j12', x: -2900, y: 1200 },
    { id: 'e7m-j13', x: -1300, y: 1200 },
    { id: 'e7m-j14', x: 300, y: 1200 },
    { id: 'e7m-j15', x: -2000, y: 2200 },
    { id: 'e7m-j16', x: -400, y: 2200 },
    { id: 'e7m-j17', x: 1200, y: 2200 },
  ],
  wireLabels: [
    // BCD wire labels
    { id: 'e7b-l1', x: -2900, y: -2050, text: 'BCD_Q0' },
    { id: 'e7b-l2', x: -1300, y: -2050, text: 'BCD_Q1' },
    { id: 'e7b-l3', x: 300, y: -2050, text: 'BCD_Q2' },
    { id: 'e7b-l4', x: 1900, y: -2050, text: 'BCD_Q3' },
    { id: 'e7b-l5', x: 600, y: -400, text: 'BCD_Q1' },
    { id: 'e7b-l6', x: 600, y: -200, text: 'BCD_Q3' },
    { id: 'e7b-l7', x: 2300, y: -1900, text: 'BCD_Q0' },
    { id: 'e7b-l8', x: 2300, y: -1700, text: 'BCD_Q1' },
    { id: 'e7b-l9', x: 2300, y: -1500, text: 'BCD_Q2' },
    { id: 'e7b-l10', x: 2300, y: -1300, text: 'BCD_Q3' },

    // Mod-12 wire labels (shared with OSC1 & LA1)
    { id: 'e7m-l1', x: -4300, y: 1400, text: 'M12_CLK' },
    { id: 'e7m-l2', x: -2900, y: 950, text: 'M12_Q0' },
    { id: 'e7m-l3', x: -1300, y: 950, text: 'M12_Q1' },
    { id: 'e7m-l4', x: 300, y: 950, text: 'M12_Q2' },
    { id: 'e7m-l5', x: 1900, y: 950, text: 'M12_Q3' },
    { id: 'e7m-l6', x: 600, y: 2600, text: 'M12_Q2' },
    { id: 'e7m-l7', x: 600, y: 2800, text: 'M12_Q3' },
    { id: 'e7m-l8', x: 2300, y: 1100, text: 'M12_Q0' },
    { id: 'e7m-l9', x: 2300, y: 1300, text: 'M12_Q1' },
    { id: 'e7m-l10', x: 2300, y: 1500, text: 'M12_Q2' },
    { id: 'e7m-l11', x: 2300, y: 1700, text: 'M12_Q3' },
    { id: 'e7m-l12', x: 3800, y: 1200, text: 'M12_CLK' },
    { id: 'e7m-l13', x: 3800, y: 1300, text: 'M12_Q0' },
    { id: 'e7m-l14', x: 3800, y: 1400, text: 'M12_Q1' },
    { id: 'e7m-l15', x: 3800, y: 1500, text: 'M12_Q2' },
    { id: 'e7m-l16', x: 3800, y: 1600, text: 'M12_Q3' },
    { id: 'e7m-l17', x: 3800, y: -1700, text: 'M12_CLK' },
    { id: 'e7m-l18', x: 3800, y: -1600, text: 'M12_Q0' },
    { id: 'e7m-l19', x: 3800, y: -1400, text: 'M12_Q1' },
    { id: 'e7m-l20', x: 3800, y: -1300, text: 'M12_Q3' },
  ],
  annotations: [
    { id: 'e7bm-t1', x: -4700, y: -3050, text: 'سؤال ۲ آزمایش ۷: شمارنده آسنکرون BCD (0 → 9) با حداقل گیت (4× 74107 در مد T-FF + یک گیت 7400 روی Q1 و Q3)', fontSize: 15, color: '#000080' },
    { id: 'e7bm-t2', x: -4500, y: -220, text: 'آزمایش (۲-۱ و ۲-۲): شمارنده پیمانه ۱۲ (N=12: 0→11→0) با 4× 74106 + گیت 7400 روی Q2 و Q3 + اسیلوسکوپ OSC1 و آنالایزر منطقی LA1', fontSize: 13, color: '#000080' },
    { id: 'e7bm-t3', x: -4700, y: 3050, text: 'پاسخ (۲-۲) با کلاک 100kHz: علاوه بر تقسیم بر 12 (Q3, Q4 = 8.33kHz)، مدار فرکانس را بر 2 (Q1 = 50kHz) و 4 (Q2 = 25kHz) نیز تقسیم می‌کند.', fontSize: 12, color: '#991b1b' },
  ],
};

export const SAMPLE_CIRCUITS: SampleCircuitEntry[] = [
  {
    id: 'exp7-3bit-down-up-74107-74109',
    name: 'آزمایش ۷ (۱-۱ تا ۱-۳): شمارنده ۳ بیتی نزولی/صعودی (74107 & 74109) + اسیلوسکوپ',
    subtitle: '3-Bit Async Down (7→0, 74107) & Up (0→7, 74109 Pos-Edge J-~K) + Dual Oscilloscopes (10kHz → ÷2, ÷4, ÷8)',
    project: EXP7_3BIT_DOWN_UP_74107_74109_SAMPLE,
  },
  {
    id: 'exp7-bcd-mod12-74106-74107',
    name: 'آزمایش ۷ (سؤال ۲ و آزمایش ۲): شمارنده BCD و پیمانه ۱۲ (74106/74107 + 7400)',
    subtitle: 'Min-Gate BCD (0–9, 74107+7400) & Mod-12 (N=12, 74106+7400) + Scope & Logic Analyser (100kHz → ÷2, ÷4, ÷12)',
    project: EXP7_BCD_AND_MOD12_74106_74107_SAMPLE,
  },
  {
    id: 'async-counter-up-down-7476-lab7',
    name: 'آزمایش ۷ (بخش ۱): شمارنده آسنکرون بالاشمار و پایین‌شمار ۴ بیتی با 7476',
    subtitle: '4-Bit Asynchronous Up Counter (Q → ~CLK, 0–15) & Down Counter (~Q → ~CLK, 15–0) using 7476 & 7SEG-BCD',
    project: ASYNC_COUNTER_UP_DOWN_7476_LAB7_SAMPLE,
  },
  {
    id: 'async-counter-mod10-mod6-7476-lab7',
    name: 'آزمایش ۷ (بخش ۲): شمارنده پیمانه ۱۰ (BCD) و پیمانه ۶ با 7476 و 7400',
    subtitle: 'Mod-10 Ripple Counter (4× 7476 + 7400 + 7447 → 0–9) & Mod-6 Counter (3× 7476 + 7400 → 0–5)',
    project: ASYNC_COUNTER_MOD10_MOD6_7476_LAB7_SAMPLE,
  },
  {
    id: 'async-counter-7493-7490-lab7',
    name: 'آزمایش ۷ (تراشه‌های 7493 و 7490): شمارنده پیمانه ۱۶ و ساعت دیجیتال 00–59',
    subtitle: '7493 Mod-16 Ripple Counter + 00–59 Digital Counter (7490 Units + 7493 Mod-6 Tens + 2× 7447 & 7SEG)',
    project: ASYNC_COUNTER_7493_7490_LAB7_SAMPLE,
  },
  {
    id: 'clocked-rs-proteus-demo',
    name: 'فلیپ‌فلاپ RS کلاک‌دار (مدار ویدیوی پروتئوس: U2:A/B 7400 + U1:A/B 7410 + CLOCK)',
    subtitle: 'Exact Proteus live schematic with CLOCK, 7400 (U2:A/U2:B), 7410 (U1:A/U1:B), ~PR/~CLR & diagonal latch feedback',
    project: CLOCKED_RS_PROTEUS_DEMO_SAMPLE,
  },
  {
    id: 'flipflop-rs-clocked-lab1',
    name: 'آزمایش ۱: فلیپ‌فلاپ RS کلاک‌دار (7400 + 7410 & R-S F.F.)',
    subtitle: 'Clocked RS Flip-Flop block (RSFF_CLK) + Gate-Level (2× 7400 + 2× 7410) with ~PR & ~CLR',
    project: FLIPFLOP_RS_CLOCKED_LAB1_SAMPLE,
  },
  {
    id: 'flipflop-d-clocked-shift-lab2',
    name: 'آزمایش ۲: فلیپ‌فلاپ D کلاک‌دار و شیفت رجیستر ۴ بیتی',
    subtitle: 'Clocked DFF (7400 + 7410 + 7404) & 4-Bit Left Shift Register (4× 74LS74)',
    project: FLIPFLOP_D_CLOCKED_SHIFT_LAB2_SAMPLE,
  },
  {
    id: 'flipflop-d-6nand-edge-lab2',
    name: 'آزمایش ۲ (سؤال ۳): فلیپ‌فلاپ D حساس به لبه با ۶ گیت NAND',
    subtitle: '6-NAND Positive-Edge-Triggered D Flip-Flop (5× 7400 + 1× 7410)',
    project: FLIPFLOP_D_6NAND_EDGE_LAB2_SAMPLE,
  },
  {
    id: 'flipflop-jk-7410-lab3',
    name: 'آزمایش ۳: فلیپ‌فلاپ JK با RSFF و گیت‌های 7410',
    subtitle: 'JKFF using RSFF_CLK + 2× 7408 AND gates & All-7410 4-Gate JKFF (Exp 3 Question)',
    project: FLIPFLOP_JK_7410_LAB3_SAMPLE,
  },
  {
    id: 'bcd-adder-lab5',
    name: 'آزمایش ۵ (شکل ۲-۵۴): جمع‌کننده BCD با 4008 و 7447',
    subtitle: '2× 4008 4-Bit Adders + Correction Logic (AND/OR_3) + 4× 7447 & 7SEG-COM-ANODE (6 + 7 = 13)',
    project: BCD_ADDER_LAB5_SAMPLE,
  },
  {
    id: 'bcd-7seg-cathode-blue',
    name: 'BCD to 7-Segment Decoder (Common Cathode - Blue)',
    subtitle: 'Discrete AND/OR/NOT BCD Decoder driving 7SEG-COM-CAT-BLUE + Ground',
    project: BCD_7SEG_CATHODE_BLUE_SAMPLE,
  },
  {
    id: 'bcd-7seg-anode-red',
    name: 'BCD to 7-Segment Decoder (Common Anode - Red)',
    subtitle: 'Discrete AND/OR/NOT BCD Decoder + Active-Low Inverters driving 7SEG-COM-ANODE (+5V)',
    project: BCD_7SEG_ANODE_RED_SAMPLE,
  },
  {
    id: 'encoder-74147-lab2',
    name: 'آزمایش ۲ (شکل ۲-۳۹): انکدر با تقدم ورودی 74147',
    subtitle: '74147 10-to-4 Priority Encoder with 9× 10k Pull-ups, Switches & 4× NOT Inverters',
    project: ENCODER_74147_LAB2_SAMPLE,
  },
  {
    id: 'full-adder-switches-lab1',
    name: 'آزمایش ۱ (شکل ۲-۲۹): تمام جمع کننده با گیت OR_3',
    subtitle: 'Full Adder with 3× 10k Pull-Up Resistors, Switches, XOR, AND & OR_3',
    project: FULL_ADDER_SWITCHES_SAMPLE,
  },
  {
    id: 'decoder-74138-74155',
    name: 'آزمایش دیکدر و دی‌مالتی‌پلکسر (74138 & 74155)',
    subtitle: '74138 3×8 Decoder Full Adder + 74155 Dual 2×4 wired as 3×8 Decoder',
    project: DECODER_74138_74155_SAMPLE,
  },
  {
    id: 'mux-74153-full-adder',
    name: 'آزمایش مالتی‌پلکسر 74153 (Full Adder)',
    subtitle: '74153 Dual 4×1 Multiplexer implementing 1-Bit Full Adder SUM & COUT',
    project: MUX_74153_FULL_ADDER_SAMPLE,
  },
  {
    id: 'comparator-7485-7486',
    name: 'آزمایش مقایسه‌کننده ۸ بیتی 7485 و ۲ بیتی 7486/7432',
    subtitle: 'Cascaded 8-Bit Magnitude Comparator (2× 7485) + 2-Bit Equality Comparator (7486 + 7432)',
    project: COMPARATOR_7485_7486_SAMPLE,
  },
  {
    id: 'rtl-npn-ttl-cmos',
    name: 'گیت‌های ترانزیستوری RTL (2N2222) و مقایسه 7400 با 4011',
    subtitle: 'NPN RTL NOT & NOR gates + 7404 LED VOH + 7400 (TTL) vs 4011 (CMOS) Meters',
    project: RTL_NPN_TTL_CMOS_SAMPLE,
  },
  {
    id: 'counter-7408-photo',
    name: 'Mod-10 Synchronous Counter (7408 + JKFF + 74LS47)',
    subtitle: '4× JKFF with 3× vertical 7408 carry gates, 10k pull-up + switch, 74LS47 & 7SEG-COM-ANODE',
    project: COUNTER_7408_PHOTO_SAMPLE,
  },
  {
    id: 'seven-gates-bench',
    name: '7-Gate Truth Table Lab (74LS08/32/86/00/02/04 & 4077)',
    subtitle: 'Side-by-side AND, OR, XOR, NAND, NOR, XNOR (4077), and NOT gates with LOGICSTATE & LOGICPROBE',
    project: SEVEN_GATES_LAB_SAMPLE,
  },
  {
    id: 'binary-counter-lab4',
    name: 'شمارنده دودویی (4-Bit Binary Counter - Lab 4)',
    subtitle: '4× JKFF synchronous Mod-10 counter (Fig 2-52), 10k pull-up + SW1, 74LS47 & 7SEG-COM-ANODE',
    project: BINARY_COUNTER_LAB4_SAMPLE,
  },
  {
    id: 'logic-gates-74ls',
    name: 'گیت‌های منطقی با آی‌سی 74LS (TTL ICs vs Discrete)',
    subtitle: 'Full 14-pin 74LS08N, 74LS32N, 74LS00N, 74LS86N, 74LS04N DIP ICs + lab comparison',
    project: LOGIC_GATES_74LS_SAMPLE,
  },
  {
    id: 'full-adder',
    name: '1-Bit Full Adder & Logic Lab',
    subtitle: 'Gate-level XOR/AND/OR Full Adder with animated LEDs and Logic Probes',
    project: FULL_ADDER_SAMPLE,
  },
  {
    id: 'counter-7seg',
    name: 'BCD Counter + 7-Segment Display',
    subtitle: '74LS90 Decade Counter driving 74LS48 BCD Decoder & 7SEG-GRN + Logic Analyser',
    project: COUNTER_7SEG_SAMPLE,
  },
  {
    id: 'logic-gates',
    name: 'Combinational Logic Gates Bench',
    subtitle: 'Side-by-side AND, OR, NAND, XOR truth table verification workbench',
    project: LOGIC_GATES_BENCH,
  },
  {
    id: 'flipflop-lab',
    name: '74LS74 D Flip-Flop & Oscilloscope',
    subtitle: 'Positive-edge triggered D Flip-Flop with 2Hz Clock & Oscilloscope',
    project: FLIPFLOP_LAB_SAMPLE,
  },
];
