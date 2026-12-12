export type LogicLevel = 0 | 1 | 'Z' | 'X';

export type Rotation = 0 | 90 | 180 | 270;

export type PinDirection = 'input' | 'output' | 'bidirectional' | 'power' | 'passive';

export type DeviceCategory =
  | 'Logic Gates'
  | '74LS Series TTL'
  | '74LS DIP Packages'
  | 'Flip-Flops & Latches'
  | 'Counters & Decoders'
  | 'Multiplexers & Adders'
  | 'Resistors & Passives'
  | 'Debugging Tools'
  | 'Switches & Relays'
  | 'Optoelectronics'
  | 'Transistors'
  | 'Terminals & Sources'
  | 'Virtual Instruments';

export type SymbolShape =
  | 'AND'
  | 'OR'
  | 'NOT'
  | 'BUFFER'
  | 'NAND'
  | 'NOR'
  | 'XOR'
  | 'XNOR'
  | 'NPN'
  | 'IC_BOX'
  | 'RESISTOR'
  | 'LOGICSTATE'
  | 'LOGICPROBE'
  | 'LOGICPROBE_BIG'
  | 'VOLTAGE_PROBE'
  | 'LED'
  | '7SEG'
  | '7SEG_BCD'
  | 'CLOCK'
  | 'GENERATOR_BOX'
  | 'SWITCH'
  | 'BUTTON'
  | 'POWER'
  | 'GROUND'
  | 'TERMINAL_PORT'
  | 'TERMINAL_INPUT'
  | 'TERMINAL_OUTPUT'
  | 'TERMINAL_BIDIR'
  | 'INSTRUMENT_SCOPE'
  | 'INSTRUMENT_LA'
  | 'INSTRUMENT_METER'
  | 'INSTRUMENT_COUNTER'
  | 'INSTRUMENT_PATGEN'
  | 'INSTRUMENT_TERM';

export interface PinDefinition {
  id: string;
  name: string;
  number: string;
  /** Offset from component center in Proteus thou (100th = 1 grid unit) */
  dx: number;
  dy: number;
  direction: PinDirection;
  /** Edge the pin enters from in local coordinates (before rotation) */
  side: 'left' | 'right' | 'top' | 'bottom';
  inverted?: boolean;
  isClock?: boolean;
}

export interface DeviceDefinition {
  type: string;
  name: string;
  library: string;
  category: DeviceCategory;
  description: string;
  defaultPrefix: string;
  defaultValue: string;
  shape: SymbolShape;
  /** Bounding width and height in Proteus thou (e.g., 600 = 6 grid units) */
  width: number;
  height: number;
  pins: PinDefinition[];
  /** Optional accent color for LEDs / 7-Segs */
  color?: string;
  /** Placement mode category in Proteus Object Selector */
  placementMode?: 'component' | 'terminal' | 'generator' | 'probe' | 'instrument';
  /** Default simulation frequency for clocks */
  defaultFrequencyHz?: number;
}

export interface PlacedComponent {
  id: string;
  deviceType: string;
  reference: string;
  value: string;
  /** World X in Proteus thou (snapped to 100th) */
  x: number;
  /** World Y in Proteus thou (snapped to 100th) */
  y: number;
  rotation: Rotation;
  mirrorX: boolean;
  mirrorY: boolean;
  /** Interactive runtime state */
  state?: {
    logicValue?: 0 | 1;
    closed?: boolean;
    pressed?: boolean;
    frequencyHz?: number;
    patternBits?: string;
    patternOutputs?: number;
    /** Internal memory for sequential ICs (flip-flops, counters) */
    memory?: Record<string, number>;
  };
  hideReference?: boolean;
  hideValue?: boolean;
  pinNumbers?: Record<string, string>;
}

export interface Point {
  x: number;
  y: number;
}

export interface Wire {
  id: string;
  /** Ordered orthogonal polyline points in Proteus thou */
  points: Point[];
  netLabel?: string;
}

export interface Junction {
  id: string;
  x: number;
  y: number;
}

export interface WireLabel {
  id: string;
  x: number;
  y: number;
  text: string;
}

export interface TextAnnotation {
  id: string;
  x: number;
  y: number;
  text: string;
  fontSize?: number;
  color?: string;
}

export interface SchematicProject {
  version: string;
  title: string;
  author: string;
  revision: string;
  sheetSize: 'A4' | 'A3' | 'DEFAULT';
  components: PlacedComponent[];
  wires: Wire[];
  junctions: Junction[];
  wireLabels: WireLabel[];
  annotations: TextAnnotation[];
}

export type ToolMode =
  | 'selection'
  | 'component'
  | 'junction'
  | 'wire_label'
  | 'bus'
  | 'terminal'
  | 'generator'
  | 'probe'
  | 'instrument'
  | 'text'
  | 'pan'
  | 'zoom_area';

export type GridStyle = 'dots' | 'lines' | 'none';

export type SimulationStatus = 'stopped' | 'running' | 'paused';

export interface PinKey {
  componentId: string;
  pinId: string;
}

export interface SimulationSnapshot {
  /** Keyed by `${componentId}:${pinId}` */
  pinLevels: Record<string, LogicLevel>;
  /** Keyed by wire id */
  wireLevels: Record<string, LogicLevel>;
  /** Keyed by component id for sequential state / display outputs / meter readings */
  componentMemory: Record<string, Record<string, number>>;
  /** Time in milliseconds since simulation start */
  simTimeMs: number;
  /** Ring buffer history for virtual instruments */
  traceHistory: {
    timeMs: number;
    pinLevels: Record<string, LogicLevel>;
  }[];
  /** Virtual terminal / debugger log lines */
  terminalLogs?: Record<string, string[]>;
}
