import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  GridStyle,
  Junction,
  LogicLevel,
  PlacedComponent,
  Point,
  Rotation,
  SchematicProject,
  SimulationSnapshot,
  SimulationStatus,
  ToolMode,
  Wire,
} from '../types/proteus';
import { DEVICE_MAP, getDeviceDef } from '../data/deviceLibrary';
import {
  buildOrthogonalPath,
  getComponentBounds,
  getComponentWorldPins,
  GRID_STEP,
  hitTestComponent,
  hitTestPin,
  hitTestWire,
  isPointOnSegment,
  SHEET_HALF_H,
  SHEET_HALF_W,
  simplifyWirePoints,
  snapPoint,
} from '../utils/geometry';
import { pinKey } from '../engine/logicSim';
import { useTheme } from '../context/ThemeContext';

export interface ViewportState {
  panX: number;
  panY: number;
  zoom: number;
  width: number;
  height: number;
}

interface SchematicCanvasProps {
  project: SchematicProject;
  simStatus: SimulationStatus;
  simSnapshot: SimulationSnapshot | null;
  activeMode: ToolMode;
  activeDeviceType: string | null;
  placementRotation: Rotation;
  placementMirrorX: boolean;
  placementMirrorY: boolean;
  selectedIds: string[];
  gridStyle: GridStyle;
  showPinLogic: boolean;
  showWireLogicColor: boolean;
  viewport: ViewportState;
  onViewportChange: (next: ViewportState) => void;
  onCursorMove: (coord: Point) => void;
  onSelectIds: (ids: string[]) => void;
  onPlaceComponent: (deviceType: string, x: number, y: number) => void;
  onMoveComponent: (id: string, newX: number, newY: number, oldX: number, oldY: number) => void;
  onAddWire: (points: Point[], startPinCoord?: Point, endPinCoord?: Point, endOnWire?: boolean) => void;
  onAddJunction: (x: number, y: number) => void;
  onAddWireLabel: (x: number, y: number, text: string) => void;
  onAddTextAnnotation: (x: number, y: number, text: string) => void;
  onToggleInteractive: (id: string, pressed?: boolean) => void;
  onEditComponent: (comp: PlacedComponent) => void;
  onOpenInstrument: (comp: PlacedComponent) => void;
  onDeleteById: (id: string) => void;
  onRotateComponent: (id: string, dir: 1 | -1) => void;
  onMirrorComponent: (id: string, axis: 'x' | 'y') => void;
  onSetStatusMessage: (msg: string) => void;
  onModeChange?: (mode: ToolMode) => void;
  onPointerCanvasPos?: (pt: Point | null) => void;
  canvasRefExternal?: React.RefObject<HTMLCanvasElement | null>;
}

const BASE_PX_PER_THOU = 0.2;
export const MIN_ZOOM = 0.15;
export const MAX_ZOOM = 5.0;

function clampPan(panX: number, panY: number) {
  return {
    panX: Math.max(-SHEET_HALF_W * 1.1, Math.min(SHEET_HALF_W * 1.1, panX)),
    panY: Math.max(-SHEET_HALF_H * 1.1, Math.min(SHEET_HALF_H * 1.1, panY)),
  };
}

function levelToColor(level: LogicLevel | undefined, defaultColor = '#007a00'): string {
  if (level === 1) return '#dc2626';
  if (level === 0) return '#2563eb';
  if (level === 'X') return '#d97706';
  if (level === 'Z') return '#64748b';
  return defaultColor;
}

export const SchematicCanvas: React.FC<SchematicCanvasProps> = ({
  project,
  simStatus,
  simSnapshot,
  activeMode,
  activeDeviceType,
  placementRotation,
  placementMirrorX,
  placementMirrorY,
  selectedIds,
  gridStyle,
  showPinLogic,
  showWireLogicColor,
  viewport,
  onViewportChange,
  onCursorMove,
  onSelectIds,
  onPlaceComponent,
  onMoveComponent,
  onAddWire,
  onAddJunction,
  onAddWireLabel,
  onAddTextAnnotation,
  onToggleInteractive,
  onEditComponent,
  onOpenInstrument,
  onDeleteById,
  onRotateComponent,
  onMirrorComponent,
  onSetStatusMessage,
  onModeChange,
  onPointerCanvasPos,
  canvasRefExternal,
}) => {
  const { theme } = useTheme();
  const cTheme = theme.canvas;
  const internalCanvasRef = useRef<HTMLCanvasElement>(null);
  const canvasRef = canvasRefExternal ?? internalCanvasRef;
  const containerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef(viewport);
  viewportRef.current = viewport;

  const [mouseWorld, setMouseWorld] = useState<Point>({ x: 0, y: 0 });
  const [hoveredPin, setHoveredPin] = useState<{ x: number; y: number; name: string } | null>(null);
  const [hoveredInteractive, setHoveredInteractive] = useState<{ label: string; kind: 'toggle' | 'instrument' } | null>(null);
  const [wireDraft, setWireDraft] = useState<Point[] | null>(null);
  const [horizontalFirst, setHorizontalFirst] = useState(true);
  const [zoomBox, setZoomBox] = useState<{ start: Point; current: Point } | null>(null);
  const scrollbarDragRef = useRef<{
    axis: 'x' | 'y';
    startClient: number;
    startPan: number;
  } | null>(null);

  const [inlinePrompt, setInlinePrompt] = useState<{
    kind: 'wire_label' | 'text';
    x: number;
    y: number;
    screenX: number;
    screenY: number;
    value: string;
  } | null>(null);

  const [contextMenu, setContextMenu] = useState<{
    screenX: number;
    screenY: number;
    component?: PlacedComponent;
    wireId?: string;
  } | null>(null);

  const panDragRef = useRef<{
    active: boolean;
    pendingEmptyTouch?: boolean;
    startClientX: number;
    startClientY: number;
    startPanX: number;
    startPanY: number;
  } | null>(null);

  const activePointersRef = useRef<Map<number, { clientX: number; clientY: number }>>(new Map());
  const pinchRef = useRef<{
    startDist: number;
    startZoom: number;
    midWorldX: number;
    midWorldY: number;
  } | null>(null);
  const mobileAutoFittedRef = useRef(false);

  const compDragRef = useRef<{
    id: string;
    origX: number;
    origY: number;
    offsetX: number;
    offsetY: number;
    moved: boolean;
  } | null>(null);

  const buttonHeldRef = useRef<string | null>(null);
  const spaceHeldRef = useRef(false);
  const lastRightClickRef = useRef<{ time: number; x: number; y: number }>({ time: 0, x: 0, y: 0 });

  const projectRef = useRef(project);
  projectRef.current = project;

  // Measure container size without resetting pan/zoom on desktop; auto-fit schematic once on mobile initial load
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      const v = viewportRef.current;
      const w = Math.max(200, Math.round(rect.width - 13));
      const h = Math.max(200, Math.round(rect.height - 13));
      if (window.innerWidth < 768 && !mobileAutoFittedRef.current && rect.width > 100 && rect.height > 100) {
        mobileAutoFittedRef.current = true;
        const proj = projectRef.current;
        if (proj.components.length > 0) {
          let minX = Infinity;
          let minY = Infinity;
          let maxX = -Infinity;
          let maxY = -Infinity;
          for (const comp of proj.components) {
            const b = getComponentBounds(comp);
            minX = Math.min(minX, b.minX);
            minY = Math.min(minY, b.minY);
            maxX = Math.max(maxX, b.maxX);
            maxY = Math.max(maxY, b.maxY);
          }
          for (const wire of proj.wires) {
            for (const pt of wire.points) {
              minX = Math.min(minX, pt.x);
              minY = Math.min(minY, pt.y);
              maxX = Math.max(maxX, pt.x);
              maxY = Math.max(maxY, pt.y);
            }
          }
          const spanW = Math.max(1200, maxX - minX + 600);
          const spanH = Math.max(900, maxY - minY + 600);
          const fitZoom = Math.max(
            MIN_ZOOM,
            Math.min(
              (w - 20) / (spanW * BASE_PX_PER_THOU),
              (h - 20) / (spanH * BASE_PX_PER_THOU),
              0.78
            )
          );
          const clamped = clampPan((minX + maxX) / 2, (minY + maxY) / 2);
          const next = {
            ...v,
            width: w,
            height: h,
            panX: clamped.panX,
            panY: clamped.panY,
            zoom: fitZoom,
          };
          viewportRef.current = next;
          onViewportChange(next);
          return;
        }
        const sheetFit = Math.max(
          MIN_ZOOM,
          Math.min(
            (w - 20) / (SHEET_HALF_W * 2 * BASE_PX_PER_THOU),
            (h - 20) / (SHEET_HALF_H * 2 * BASE_PX_PER_THOU),
            0.78
          )
        );
        const next = {
          ...v,
          width: w,
          height: h,
          panX: 0,
          panY: 0,
          zoom: sheetFit,
        };
        viewportRef.current = next;
        onViewportChange(next);
        return;
      }
      if (v.width !== w || v.height !== h) {
        const next = {
          ...v,
          width: w,
          height: h,
        };
        viewportRef.current = next;
        onViewportChange(next);
      }
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, [onViewportChange]);

  // Track Space key for panning and Esc to cancel wire
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        spaceHeldRef.current = true;
      }
      if (e.key === 'Escape') {
        setWireDraft(null);
        setZoomBox(null);
        setContextMenu(null);
        setInlinePrompt(null);
      }
      if (e.key === 'Tab' && wireDraft) {
        e.preventDefault();
        setHorizontalFirst((h) => !h);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') spaceHeldRef.current = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [wireDraft]);

  const screenToWorld = useCallback(
    (clientX: number, clientY: number): Point => {
      const canvas = canvasRef.current;
      if (!canvas) return { x: 0, y: 0 };
      const rect = canvas.getBoundingClientRect();
      const sx = clientX - rect.left;
      const sy = clientY - rect.top;
      const scale = BASE_PX_PER_THOU * viewport.zoom;
      return {
        x: (sx - rect.width / 2) / scale + viewport.panX,
        y: (sy - rect.height / 2) / scale + viewport.panY,
      };
    },
    [canvasRef, viewport]
  );

  // Draw a single component (used for placed components and ghost preview)
  const drawComponent = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      comp: PlacedComponent,
      isSelected: boolean,
      isGhost: boolean
    ) => {
      const def = getDeviceDef(comp.deviceType);
      if (!def) return;

      const simActive = simStatus !== 'stopped' && simSnapshot !== null;
      const readPin = (pid: string): LogicLevel | undefined =>
        simActive ? simSnapshot?.pinLevels[pinKey(comp.id, pid)] : undefined;

      ctx.save();
      if (isGhost) {
        ctx.globalAlpha = 0.6;
      }

      const stroke = isSelected ? cTheme.compSelected : cTheme.compStroke;
      const fill = cTheme.compFill;

      // Draw pins first in world coordinates so rotation/mirror aligns cleanly, OR inside transformed context
      ctx.save();
      ctx.translate(comp.x, comp.y);
      ctx.rotate((comp.rotation * Math.PI) / 180);
      ctx.scale(comp.mirrorX ? -1 : 1, comp.mirrorY ? -1 : 1);

      // Pin leads (flush to component body edge)
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 10;
      const isInstrumentShape =
        def.shape === 'INSTRUMENT_SCOPE' ||
        def.shape === 'INSTRUMENT_LA' ||
        def.shape === 'INSTRUMENT_METER' ||
        def.shape === 'INSTRUMENT_COUNTER' ||
        def.shape === 'INSTRUMENT_PATGEN' ||
        def.shape === 'INSTRUMENT_TERM';
      const boxHw =
        def.shape === 'IC_BOX'
          ? def.width / 2 - 150
          : def.shape === '7SEG' || def.shape === '7SEG_BCD'
          ? def.width / 2 - 140
          : isInstrumentShape
          ? def.width / 2 - 40
          : def.shape === 'LOGICPROBE' || def.shape === 'LOGICPROBE_BIG'
          ? def.width / 2 - 40
          : null;
      const boxHh =
        def.shape === 'IC_BOX' || def.shape === '7SEG' || def.shape === '7SEG_BCD'
          ? def.height / 2 - 120
          : isInstrumentShape
          ? def.height / 2 - 40
          : def.shape === 'LOGICPROBE' || def.shape === 'LOGICPROBE_BIG'
          ? def.height / 2 - 40
          : null;

      for (const pin of def.pins) {
        if (def.shape === 'NPN') continue;
        let x2 = pin.dx;
        let y2 = pin.dy;
        if (def.shape === 'POWER' || def.shape === 'GROUND') {
          x2 = 0;
          y2 = 0;
        } else if (def.shape === 'LOGICSTATE') {
          x2 = 152;
          y2 = 0;
        } else if (def.shape === 'RESISTOR') {
          x2 = pin.side === 'left' ? -150 : 150;
        } else if (def.shape === 'VOLTAGE_PROBE') {
          x2 = -150;
        } else if (def.shape === 'GENERATOR_BOX') {
          x2 = 145;
        } else if (def.shape === 'LED') {
          x2 = pin.side === 'left' ? -135 : 135;
        } else if (def.shape === 'CLOCK') {
          x2 = 145;
        } else if (def.shape === 'SWITCH' || def.shape === 'BUTTON') {
          x2 = pin.side === 'left' ? -146 : 146;
        } else if (boxHw !== null && boxHh !== null) {
          if (pin.side === 'left') x2 = -boxHw;
          else if (pin.side === 'right') x2 = boxHw;
          else if (pin.side === 'top') y2 = -boxHh;
          else y2 = boxHh;
        } else {
          const len = 185;
          if (pin.side === 'left') x2 = pin.dx + len;
          else if (pin.side === 'right') x2 = pin.dx - len;
          else if (pin.side === 'top') y2 = pin.dy + len;
          else if (pin.side === 'bottom') y2 = pin.dy - len;
        }

        ctx.beginPath();
        ctx.moveTo(pin.dx, pin.dy);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // Inversion bubble on input/output pin if specified on IC box
        if (pin.inverted && def.shape === 'IC_BOX') {
          const bx = pin.side === 'left' ? x2 - 28 : pin.side === 'right' ? x2 + 28 : x2;
          const by = pin.side === 'top' ? y2 - 28 : pin.side === 'bottom' ? y2 + 28 : y2;
          ctx.fillStyle = cTheme.pinBubbleFill;
          ctx.beginPath();
          ctx.arc(bx, by, 26, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }

        // Authentic Proteus pin numbers along 74xx / 40xx gate leads
        if (
          def.library !== 'ACTIVE' &&
          ['AND', 'NAND', 'OR', 'NOR', 'XOR', 'XNOR', 'NOT', 'BUFFER'].includes(def.shape) &&
          pin.number
        ) {
          ctx.save();
          const midX = (pin.dx + x2) / 2;
          const midY = (pin.dy + y2) / 2;
          const nx = pin.side === 'left' ? midX + 30 : pin.side === 'right' ? midX - 30 : midX;
          const ny = pin.side === 'left' || pin.side === 'right' ? midY - 38 : midY;
          ctx.translate(nx, ny);
          ctx.scale(comp.mirrorX ? -1 : 1, comp.mirrorY ? -1 : 1);
          ctx.rotate((-comp.rotation * Math.PI) / 180);
          ctx.fillStyle = cTheme.pinNumber;
          ctx.font = '44px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(comp.pinNumbers?.[pin.id] ?? pin.number, 0, 0);
          ctx.restore();
        }
      }

      // Component Symbol Body
      ctx.strokeStyle = stroke;
      ctx.fillStyle = fill;
      ctx.lineWidth = 14;

      switch (def.shape) {
        case 'AND':
        case 'NAND': {
          ctx.beginPath();
          ctx.moveTo(-220, -180);
          ctx.lineTo(0, -180);
          ctx.arc(0, 0, 180, -Math.PI / 2, Math.PI / 2);
          ctx.lineTo(-220, 180);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          if (def.shape === 'NAND') {
            ctx.fillStyle = cTheme.pinBubbleFill;
            ctx.beginPath();
            ctx.arc(218, 0, 38, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
          break;
        }
        case 'OR':
        case 'NOR':
        case 'XOR':
        case 'XNOR': {
          ctx.beginPath();
          ctx.moveTo(-220, -180);
          ctx.quadraticCurveTo(-110, 0, -220, 180);
          ctx.quadraticCurveTo(30, 180, 195, 0);
          ctx.quadraticCurveTo(30, -180, -220, -180);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          if (def.shape === 'XOR' || def.shape === 'XNOR') {
            ctx.beginPath();
            ctx.moveTo(-275, -180);
            ctx.quadraticCurveTo(-165, 0, -275, 180);
            ctx.stroke();
          }
          if (def.shape === 'NOR' || def.shape === 'XNOR') {
            ctx.fillStyle = cTheme.pinBubbleFill;
            ctx.beginPath();
            ctx.arc(232, 0, 38, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
          break;
        }
        case 'NOT':
        case 'BUFFER': {
          ctx.beginPath();
          ctx.moveTo(-220, -140);
          ctx.lineTo(155, 0);
          ctx.lineTo(-220, 140);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          if (def.shape === 'NOT') {
            ctx.fillStyle = cTheme.pinBubbleFill;
            ctx.beginPath();
            ctx.arc(195, 0, 38, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
          break;
        }
        case 'NPN': {
          // Outer cream circle
          ctx.fillStyle = fill;
          ctx.strokeStyle = stroke;
          ctx.lineWidth = 14;
          ctx.beginPath();
          ctx.arc(-10, 0, 175, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Leads to B(-300,0), C(0,-300), E(0,300)
          ctx.lineWidth = 12;
          ctx.beginPath();
          ctx.moveTo(-300, 0);
          ctx.lineTo(-75, 0);
          ctx.moveTo(0, -300);
          ctx.lineTo(0, -145);
          ctx.lineTo(-75, -55);
          ctx.moveTo(0, 300);
          ctx.lineTo(0, 145);
          ctx.lineTo(-75, 55);
          ctx.stroke();

          // Thick vertical base bar
          ctx.lineWidth = 22;
          ctx.beginPath();
          ctx.moveTo(-75, -105);
          ctx.lineTo(-75, 105);
          ctx.stroke();

          // NPN outward emitter arrow pointing toward (0, 145)
          ctx.fillStyle = stroke;
          ctx.beginPath();
          ctx.moveTo(0, 145);
          ctx.lineTo(-42, 128);
          ctx.lineTo(-14, 92);
          ctx.closePath();
          ctx.fill();
          break;
        }
        case 'RESISTOR': {
          ctx.strokeStyle = stroke;
          ctx.lineWidth = 14;
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(-150, 0);
          ctx.lineTo(-120, -65);
          ctx.lineTo(-70, 65);
          ctx.lineTo(-20, -65);
          ctx.lineTo(30, 65);
          ctx.lineTo(80, -65);
          ctx.lineTo(125, 65);
          ctx.lineTo(150, 0);
          ctx.stroke();
          break;
        }
        case 'VOLTAGE_PROBE': {
          const level = readPin('IN');
          ctx.fillStyle =
            level === 1 ? '#fee2e2' : level === 0 ? '#dbeafe' : level === 'X' ? '#fef3c7' : fill;
          ctx.strokeStyle = stroke;
          ctx.beginPath();
          ctx.roundRect(-150, -95, 340, 190, 40);
          ctx.fill();
          ctx.stroke();
          const vLabel =
            !simActive
              ? 'V=?'
              : level === 1
              ? '+5.00V'
              : level === 0
              ? '0.00V'
              : level === 'X'
              ? 'ERR'
              : 'FLT';
          ctx.fillStyle =
            level === 1 ? '#b91c1c' : level === 0 ? '#1d4ed8' : level === 'X' ? '#b45309' : '#000080';
          ctx.font = 'bold 74px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(vLabel, 20, 4);
          break;
        }
        case 'LOGICSTATE': {
          const val = comp.state?.logicValue === 1 ? 1 : 0;
          // Authentic Proteus 8 pentagonal logic flag (royal blue #0000cc / red #c81010)
          ctx.fillStyle = val === 1 ? '#c81010' : '#0000cc';
          ctx.strokeStyle = isSelected ? '#dc2626' : val === 1 ? '#7f1d1d' : '#000080';
          ctx.lineWidth = 10;
          ctx.beginPath();
          ctx.moveTo(-165, -120);
          ctx.lineTo(65, -120);
          ctx.lineTo(155, 0);
          ctx.lineTo(65, 120);
          ctx.lineTo(-165, 120);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 170px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.save();
          ctx.scale(comp.mirrorX ? -1 : 1, comp.mirrorY ? -1 : 1);
          ctx.fillText(String(val), comp.mirrorX ? 28 : -28, 8);
          ctx.restore();
          break;
        }
        case 'LOGICPROBE':
        case 'LOGICPROBE_BIG': {
          const level = readPin('IN');
          const hw = def.width / 2 - 40;
          const hh = def.height / 2 - 40;
          const isBig = def.shape === 'LOGICPROBE_BIG';
          ctx.fillStyle =
            level === 1
              ? '#e00000'
              : level === 0
              ? '#0000cc'
              : level === 'X'
              ? '#d97706'
              : '#64748b';
          ctx.strokeStyle = isSelected ? '#ef4444' : '#0f172a';
          ctx.lineWidth = isBig ? 12 : 9;
          ctx.fillRect(-hw, -hh, hw * 2, hh * 2);
          ctx.strokeRect(-hw, -hh, hw * 2, hh * 2);
          const disp = level === 1 ? '1' : level === 0 ? '0' : level === 'X' ? 'X' : '?';
          ctx.fillStyle = '#ffffff';
          ctx.font = `bold ${isBig ? 215 : 155}px "JetBrains Mono", monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.save();
          ctx.scale(comp.mirrorX ? -1 : 1, comp.mirrorY ? -1 : 1);
          ctx.fillText(disp, 0, 8);
          ctx.restore();
          break;
        }
        case 'LED': {
          const a = readPin('A');
          const k = readPin('K');
          const lit = simActive && a === 1 && k === 0;
          const baseCol = def.color || '#ef4444';
          if (lit) {
            ctx.save();
            ctx.shadowColor = baseCol;
            ctx.shadowBlur = 18;
            ctx.fillStyle = baseCol;
            ctx.beginPath();
            ctx.arc(0, 0, 145, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          } else {
            ctx.fillStyle = '#e5e7eb';
            ctx.beginPath();
            ctx.arc(0, 0, 130, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.strokeStyle = stroke;
          ctx.beginPath();
          ctx.arc(0, 0, 135, 0, Math.PI * 2);
          ctx.stroke();

          // Diode triangle
          ctx.fillStyle = lit ? '#ffffff' : baseCol;
          ctx.beginPath();
          ctx.moveTo(-65, -65);
          ctx.lineTo(65, 0);
          ctx.lineTo(-65, 65);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(65, -65);
          ctx.lineTo(65, 65);
          ctx.stroke();
          break;
        }
        case '7SEG':
        case '7SEG_BCD': {
          const hw = def.width / 2 - 140;
          const hh = def.height / 2 - 120;
          ctx.fillStyle = cTheme.sevenSegBody;
          ctx.fillRect(-hw, -hh, hw * 2, hh * 2);
          ctx.strokeRect(-hw, -hh, hw * 2, hh * 2);

          // Determine active segments [A,B,C,D,E,F,G]
          let segs = [false, false, false, false, false, false, false];
          if (simActive) {
            if (def.shape === '7SEG') {
              const com = readPin('COM');
              const isCommonAnode = comp.deviceType === '7SEG-COM-ANODE';
              if (isCommonAnode && com === 1) {
                segs = ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map((s) => readPin(s) === 0);
              } else if (!isCommonAnode && com === 0) {
                segs = ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map((s) => readPin(s) === 1);
              }
            } else {
              const b0 = readPin('D0') === 1 ? 1 : 0;
              const b1 = readPin('D1') === 1 ? 2 : 0;
              const b2 = readPin('D2') === 1 ? 4 : 0;
              const b3 = readPin('D3') === 1 ? 8 : 0;
              const val = b0 | b1 | b2 | b3;
              const hexTable: Record<number, number[]> = {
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
                10: [1, 1, 1, 0, 1, 1, 1],
                11: [0, 0, 1, 1, 1, 1, 1],
                12: [1, 0, 0, 1, 1, 1, 0],
                13: [0, 1, 1, 1, 1, 0, 1],
                14: [1, 0, 0, 1, 1, 1, 1],
                15: [1, 0, 0, 0, 1, 1, 1],
              };
              segs = (hexTable[val] ?? hexTable[0]).map((v) => v === 1);
            }
          }

          const baseColor = def.color || '#22c55e';
          const onColor =
            baseColor === '#3b82f6'
              ? '#3b9eff'
              : baseColor === '#ef4444'
              ? '#ef1e1e'
              : '#22c55e';
          const offColor =
            baseColor === '#3b82f6'
              ? '#241429'
              : baseColor === '#ef4444'
              ? '#4b1115'
              : '#163423';
          const ht = 24;
          const ch = 22;
          const drawHSeg = (x1: number, x2: number, y: number, active: boolean) => {
            ctx.save();
            ctx.fillStyle = active ? onColor : offColor;
            if (active) {
              ctx.shadowColor = onColor;
              ctx.shadowBlur = 8;
            }
            ctx.beginPath();
            ctx.moveTo(x1, y);
            ctx.lineTo(x1 + ch, y - ht);
            ctx.lineTo(x2 - ch, y - ht);
            ctx.lineTo(x2, y);
            ctx.lineTo(x2 - ch, y + ht);
            ctx.lineTo(x1 + ch, y + ht);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          };
          const drawVSeg = (x: number, y1: number, y2: number, active: boolean) => {
            ctx.save();
            ctx.fillStyle = active ? onColor : offColor;
            if (active) {
              ctx.shadowColor = onColor;
              ctx.shadowBlur = 8;
            }
            ctx.beginPath();
            ctx.moveTo(x, y1);
            ctx.lineTo(x + ht, y1 + ch);
            ctx.lineTo(x + ht, y2 - ch);
            ctx.lineTo(x, y2);
            ctx.lineTo(x - ht, y2 - ch);
            ctx.lineTo(x - ht, y1 + ch);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          };
          const sw = hw - 92;
          const sh = hh - 98;
          const gap = 14;
          drawHSeg(-sw + gap, sw - gap, -sh, segs[0]); // A
          drawVSeg(sw, -sh + gap, -gap / 2, segs[1]); // B
          drawVSeg(sw, gap / 2, sh - gap, segs[2]); // C
          drawHSeg(-sw + gap, sw - gap, sh, segs[3]); // D
          drawVSeg(-sw, gap / 2, sh - gap, segs[4]); // E
          drawVSeg(-sw, -sh + gap, -gap / 2, segs[5]); // F
          drawHSeg(-sw + gap, sw - gap, 0, segs[6]); // G
          break;
        }
        case 'CLOCK':
        case 'GENERATOR_BOX': {
          const outLevel = readPin('OUT');
          const isSquareClock = comp.deviceType === 'CLOCK';
          ctx.fillStyle = outLevel === 1 ? (theme.mode === 'dark' ? '#7f1d1d' : '#fee2e2') : fill;
          if (isSquareClock) {
            ctx.strokeStyle = isSelected ? cTheme.compSelected : '#991b1b';
            ctx.fillRect(-145, -145, 290, 290);
            ctx.strokeRect(-145, -145, 290, 290);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, 145, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
          ctx.strokeStyle = isSquareClock ? '#991b1b' : cTheme.pinText;
          ctx.fillStyle = isSquareClock ? '#991b1b' : cTheme.pinText;
          ctx.lineWidth = 14;
          if (comp.deviceType === 'GEN_DC') {
            ctx.font = 'bold 90px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('DC', 0, 4);
          } else if (comp.deviceType === 'GEN_DPULSE') {
            ctx.beginPath();
            ctx.moveTo(-85, 45);
            ctx.lineTo(-35, 45);
            ctx.lineTo(-35, -45);
            ctx.lineTo(35, -45);
            ctx.lineTo(35, 45);
            ctx.lineTo(85, 45);
            ctx.stroke();
          } else if (comp.deviceType === 'GEN_DPATTERN') {
            ctx.font = 'bold 74px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('101', 0, 4);
          } else {
            ctx.beginPath();
            ctx.moveTo(-95, 50);
            ctx.lineTo(-65, 50);
            ctx.lineTo(-65, -50);
            ctx.lineTo(0, -50);
            ctx.lineTo(0, 50);
            ctx.lineTo(65, 50);
            ctx.lineTo(65, -50);
            ctx.lineTo(95, -50);
            ctx.stroke();
          }
          break;
        }
        case 'SWITCH': {
          const closed = Boolean(comp.state?.closed);
          ctx.fillStyle = cTheme.pinBubbleFill;
          ctx.beginPath();
          ctx.arc(-120, 0, 26, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(120, 0, 26, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.lineWidth = 18;
          ctx.beginPath();
          ctx.moveTo(-98, 0);
          ctx.lineTo(108, closed ? 0 : -85);
          ctx.stroke();
          break;
        }
        case 'BUTTON': {
          const pressed = Boolean(comp.state?.pressed);
          ctx.fillStyle = cTheme.pinBubbleFill;
          ctx.beginPath();
          ctx.arc(-120, 0, 26, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(120, 0, 26, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.lineWidth = 18;
          const barY = pressed ? 0 : -65;
          ctx.beginPath();
          ctx.moveTo(-110, barY);
          ctx.lineTo(110, barY);
          ctx.moveTo(0, barY);
          ctx.lineTo(0, barY - 60);
          ctx.moveTo(-50, barY - 60);
          ctx.lineTo(50, barY - 60);
          ctx.stroke();
          break;
        }
        case 'POWER': {
          ctx.fillStyle = cTheme.powerFill;
          ctx.strokeStyle = cTheme.powerStroke;
          ctx.lineWidth = 15;
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(-72, 0);
          ctx.lineTo(72, 0);
          ctx.lineTo(0, -112);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          break;
        }
        case 'GROUND': {
          ctx.strokeStyle = cTheme.powerStroke;
          ctx.lineWidth = 18;
          ctx.beginPath();
          ctx.moveTo(-120, 0);
          ctx.lineTo(120, 0);
          ctx.moveTo(-80, 55);
          ctx.lineTo(80, 55);
          ctx.moveTo(-40, 110);
          ctx.lineTo(40, 110);
          ctx.stroke();
          break;
        }
        case 'TERMINAL_PORT': {
          ctx.fillStyle = '#e0f2fe';
          ctx.strokeStyle = '#000080';
          ctx.beginPath();
          ctx.moveTo(-150, 0);
          ctx.lineTo(-80, -70);
          ctx.lineTo(140, -70);
          ctx.lineTo(140, 70);
          ctx.lineTo(-80, 70);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          break;
        }
        case 'TERMINAL_INPUT': {
          ctx.fillStyle = '#dcfce7';
          ctx.strokeStyle = '#000080';
          ctx.beginPath();
          ctx.moveTo(-150, -70);
          ctx.lineTo(70, -70);
          ctx.lineTo(150, 0);
          ctx.lineTo(70, 70);
          ctx.lineTo(-150, 70);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          break;
        }
        case 'TERMINAL_OUTPUT': {
          ctx.fillStyle = '#fef3c7';
          ctx.strokeStyle = '#000080';
          ctx.beginPath();
          ctx.moveTo(-140, -70);
          ctx.lineTo(70, -70);
          ctx.lineTo(150, 0);
          ctx.lineTo(70, 70);
          ctx.lineTo(-140, 70);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          break;
        }
        case 'TERMINAL_BIDIR': {
          ctx.fillStyle = '#ede9fe';
          ctx.strokeStyle = '#000080';
          ctx.beginPath();
          ctx.moveTo(-150, 0);
          ctx.lineTo(-80, -70);
          ctx.lineTo(80, -70);
          ctx.lineTo(150, 0);
          ctx.lineTo(80, 70);
          ctx.lineTo(-80, 70);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          break;
        }
        case 'INSTRUMENT_SCOPE':
        case 'INSTRUMENT_LA': {
          const hw = def.width / 2 - 40;
          const hh = def.height / 2 - 40;
          ctx.fillStyle = '#1e293b';
          ctx.strokeStyle = isSelected ? '#dc2626' : '#0f172a';
          ctx.fillRect(-hw, -hh, hw * 2, hh * 2);
          ctx.strokeRect(-hw, -hh, hw * 2, hh * 2);
          ctx.fillStyle = '#38bdf8';
          ctx.font = 'bold 54px "Public Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(def.shape === 'INSTRUMENT_SCOPE' ? 'SCOPE' : 'LOGIC', 48, -32);
          ctx.fillText(def.shape === 'INSTRUMENT_SCOPE' ? '4-CH' : 'ANALYSER', 48, 38);
          ctx.fillStyle = '#e2e8f0';
          ctx.font = '48px "JetBrains Mono", monospace';
          ctx.textAlign = 'left';
          for (const pin of def.pins) {
            ctx.fillText(pin.name, -hw + 20, pin.dy);
          }
          break;
        }
        case 'INSTRUMENT_COUNTER': {
          const hw = def.width / 2 - 40;
          const hh = def.height / 2 - 40;
          ctx.fillStyle = '#1e293b';
          ctx.strokeStyle = isSelected ? '#dc2626' : '#0f172a';
          ctx.fillRect(-hw, -hh, hw * 2, hh * 2);
          ctx.strokeRect(-hw, -hh, hw * 2, hh * 2);
          // Mini LCD readout inside component
          ctx.fillStyle = '#071b14';
          ctx.fillRect(-50, -hh + 35, hw + 25, hh * 2 - 70);
          const mem = simActive ? simSnapshot?.componentMemory[comp.id] : undefined;
          const cntVal = mem?.count ?? 0;
          const hzVal = ((mem?.hz10 ?? 0) / 10).toFixed(1);
          ctx.fillStyle = '#4ade80';
          ctx.font = 'bold 62px "JetBrains Mono", monospace';
          ctx.textAlign = 'right';
          ctx.textBaseline = 'middle';
          ctx.fillText(String(cntVal).padStart(4, '0'), hw - 35, -35);
          ctx.font = '46px "JetBrains Mono", monospace';
          ctx.fillText(`${hzVal}Hz`, hw - 35, 55);
          ctx.fillStyle = '#e2e8f0';
          ctx.font = '44px "JetBrains Mono", monospace';
          ctx.textAlign = 'left';
          for (const pin of def.pins) {
            ctx.fillText(pin.name, -hw + 18, pin.dy);
          }
          break;
        }
        case 'INSTRUMENT_METER': {
          const hw = def.width / 2 - 40;
          const hh = def.height / 2 - 40;
          ctx.fillStyle = '#1e293b';
          ctx.strokeStyle = isSelected ? '#dc2626' : '#0f172a';
          ctx.fillRect(-hw, -hh, hw * 2, hh * 2);
          ctx.strokeRect(-hw, -hh, hw * 2, hh * 2);
          ctx.fillStyle = '#062018';
          ctx.fillRect(-hw + 30, -hh + 30, hw * 2 - 60, hh * 2 - 60);
          const mem = simActive ? simSnapshot?.componentMemory[comp.id] : undefined;
          let readout = comp.deviceType === 'DC_VOLTMETER' ? '+0.00V' : '+0.0mA';
          if (simActive && mem) {
            if (comp.deviceType === 'DC_VOLTMETER') {
              const v = (mem.mv ?? 0) / 1000;
              readout = `${v >= 0 ? '+' : ''}${v.toFixed(2)}V`;
            } else {
              const ma = (mem.ua ?? 0) / 1000;
              readout = `+${ma.toFixed(1)}mA`;
            }
          }
          ctx.fillStyle = '#facc15';
          ctx.font = 'bold 74px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(readout, 15, 0);
          ctx.fillStyle = '#e2e8f0';
          ctx.font = '44px "JetBrains Mono", monospace';
          ctx.textAlign = 'left';
          for (const pin of def.pins) {
            if (pin.side === 'left') ctx.fillText(pin.name, -hw + 12, pin.dy);
          }
          break;
        }
        case 'INSTRUMENT_PATGEN': {
          const hw = def.width / 2 - 40;
          const hh = def.height / 2 - 40;
          ctx.fillStyle = '#1e293b';
          ctx.strokeStyle = isSelected ? '#dc2626' : '#0f172a';
          ctx.fillRect(-hw, -hh, hw * 2, hh * 2);
          ctx.strokeRect(-hw, -hh, hw * 2, hh * 2);
          const word = comp.state?.patternOutputs ?? 0;
          ctx.fillStyle = '#38bdf8';
          ctx.font = 'bold 52px "Public Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('PAT', -55, -50);
          ctx.fillText(`0x${word.toString(16).toUpperCase().padStart(2, '0')}`, -55, 40);
          ctx.fillStyle = '#e2e8f0';
          ctx.font = '46px "JetBrains Mono", monospace';
          ctx.textAlign = 'right';
          for (const pin of def.pins) {
            ctx.fillText(pin.name, hw - 18, pin.dy);
          }
          break;
        }
        case 'INSTRUMENT_TERM': {
          const hw = def.width / 2 - 40;
          const hh = def.height / 2 - 40;
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = isSelected ? '#dc2626' : '#334155';
          ctx.fillRect(-hw, -hh, hw * 2, hh * 2);
          ctx.strokeRect(-hw, -hh, hw * 2, hh * 2);
          ctx.fillStyle = '#042f2e';
          ctx.fillRect(-hw + 85, -hh + 30, hw * 2 - 110, hh * 2 - 60);
          ctx.fillStyle = '#2dd4bf';
          ctx.font = 'bold 48px "Public Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(comp.deviceType === 'I2C_DEBUGGER' ? 'I2C' : 'TERM', 45, -26);
          ctx.fillText(comp.deviceType === 'I2C_DEBUGGER' ? 'DEBUG' : 'RX/TX', 45, 34);
          ctx.fillStyle = '#e2e8f0';
          ctx.font = '40px "JetBrains Mono", monospace';
          ctx.textAlign = 'left';
          for (const pin of def.pins) {
            ctx.fillText(pin.name, -hw + 12, pin.dy);
          }
          break;
        }
        default: {
          // IC_BOX
          const hw = def.width / 2 - 150;
          const hh = def.height / 2 - 120;
          ctx.fillStyle = fill;
          ctx.fillRect(-hw, -hh, hw * 2, hh * 2);
          ctx.strokeRect(-hw, -hh, hw * 2, hh * 2);

          // Pin names inside box & pin numbers outside
          ctx.font = '56px "JetBrains Mono", monospace';
          for (const pin of def.pins) {
            ctx.fillStyle = cTheme.pinText;
            if (pin.side === 'left') {
              ctx.textAlign = 'left';
              ctx.textBaseline = 'middle';
              if (pin.isClock) {
                ctx.beginPath();
                ctx.moveTo(-hw, pin.dy - 35);
                ctx.lineTo(-hw + 45, pin.dy);
                ctx.lineTo(-hw, pin.dy + 35);
                ctx.stroke();
                ctx.fillText(pin.name, -hw + 55, pin.dy);
              } else {
                ctx.fillText(pin.name, -hw + 25, pin.dy);
              }
              ctx.fillStyle = cTheme.pinNumber;
              ctx.font = '44px "JetBrains Mono", monospace';
              ctx.textAlign = 'right';
              ctx.fillText(comp.pinNumbers?.[pin.id] ?? pin.number, -hw - 35, pin.dy - 28);
              ctx.font = '56px "JetBrains Mono", monospace';
            } else if (pin.side === 'right') {
              ctx.textAlign = 'right';
              ctx.textBaseline = 'middle';
              ctx.fillText(pin.name, hw - 25, pin.dy);
              ctx.fillStyle = cTheme.pinNumber;
              ctx.font = '44px "JetBrains Mono", monospace';
              ctx.textAlign = 'left';
              ctx.fillText(comp.pinNumbers?.[pin.id] ?? pin.number, hw + 35, pin.dy - 28);
              ctx.font = '56px "JetBrains Mono", monospace';
            } else if (pin.side === 'top') {
              ctx.textAlign = 'center';
              ctx.textBaseline = 'top';
              ctx.fillText(pin.name, pin.dx, -hh + 20);
            } else {
              ctx.textAlign = 'center';
              ctx.textBaseline = 'bottom';
              ctx.fillText(pin.name, pin.dx, hh - 20);
            }
          }
          if (comp.deviceType === 'RSFF_CLK') {
            ctx.fillStyle = cTheme.pinText;
            ctx.font = 'bold 58px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('R-S', 18, -50);
            ctx.fillText('F.F.', 18, 35);
          }
          break;
        }
      }
      ctx.restore();

      // Draw Reference and Value upright in world coordinates
      const bounds = getComponentBounds(comp, def);
      const isTerminal =
        def.shape === 'TERMINAL_PORT' ||
        def.shape === 'TERMINAL_INPUT' ||
        def.shape === 'TERMINAL_OUTPUT' ||
        def.shape === 'TERMINAL_BIDIR';
      const isVerticalResistor =
        def.shape === 'RESISTOR' && (comp.rotation === 90 || comp.rotation === 270);
      if (isVerticalResistor) {
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        if (!comp.hideReference && comp.reference) {
          ctx.fillStyle = cTheme.refText;
          ctx.font = 'bold 62px "JetBrains Mono", monospace';
          ctx.fillText(comp.reference, comp.x + 115, comp.y - 36);
        }
        if (!comp.hideValue && comp.value) {
          ctx.fillStyle = cTheme.valueText;
          ctx.font = '58px "JetBrains Mono", monospace';
          ctx.fillText(comp.value, comp.x + 115, comp.y + 38);
        }
      } else {
        const isSevenSeg = def.shape === '7SEG' || def.shape === '7SEG_BCD';
        const hasCenterTopPin =
          def.shape === 'IC_BOX' &&
          comp.rotation === 0 &&
          def.pins.some((p) => p.side === 'top' && Math.abs(p.dx) < 120);
        const hasCenterBottomPin =
          def.shape === 'IC_BOX' &&
          comp.rotation === 0 &&
          def.pins.some((p) => p.side === 'bottom' && Math.abs(p.dx) < 120);
        const labelX = isSevenSeg ? comp.x - 65 : comp.x;
        ctx.font = 'bold 64px "JetBrains Mono", monospace';
        if (
          !comp.hideReference &&
          comp.reference &&
          def.shape !== 'GROUND' &&
          def.shape !== 'POWER' &&
          !isTerminal
        ) {
          ctx.fillStyle = cTheme.refText;
          ctx.textAlign = isSevenSeg ? 'right' : hasCenterTopPin ? 'left' : 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(
            comp.reference,
            hasCenterTopPin ? comp.x + 85 : labelX,
            bounds.minY - 25
          );
        }
        if (
          !comp.hideValue &&
          comp.value &&
          def.shape !== 'GROUND' &&
          def.shape !== 'LOGICSTATE' &&
          !(def.shape === 'POWER' && comp.value === '+5V')
        ) {
          ctx.fillStyle = isTerminal ? '#000099' : cTheme.valueText;
          ctx.textAlign = isSevenSeg ? 'right' : hasCenterBottomPin ? 'left' : 'center';
          ctx.textBaseline = def.shape === 'POWER' ? 'bottom' : isTerminal ? 'middle' : 'top';
          ctx.font = isTerminal ? 'bold 56px "JetBrains Mono", monospace' : '60px "JetBrains Mono", monospace';
          const valY =
            def.shape === 'POWER' ? bounds.minY - 32 : isTerminal ? comp.y + 4 : bounds.maxY + 25;
          ctx.fillText(
            comp.value,
            hasCenterBottomPin ? comp.x + 85 : labelX,
            valY
          );
        }
      }

      // Selection bounding box
      if (isSelected && !isGhost) {
        ctx.strokeStyle = cTheme.compSelected;
        ctx.lineWidth = 8;
        ctx.setLineDash([28, 22]);
        ctx.strokeRect(
          bounds.minX - 45,
          bounds.minY - 45,
          bounds.maxX - bounds.minX + 90,
          bounds.maxY - bounds.minY + 90
        );
        ctx.setLineDash([]);
      }

      // Pin logic state squares (Iconic Proteus Red=1, Blue=0, Gray=Z, Yellow=X)
      if (!isGhost && showPinLogic && simActive) {
        const worldPins = getComponentWorldPins(comp);
        for (const wp of worldPins) {
          const lvl = readPin(wp.pin.id);
          ctx.fillStyle =
            lvl === 1
              ? cTheme.wireHigh
              : lvl === 0
              ? cTheme.wireLow
              : lvl === 'X'
              ? cTheme.wireConflict
              : cTheme.wireFloat;
          ctx.fillRect(wp.x - 24, wp.y - 24, 48, 48);
          ctx.strokeStyle = theme.mode === 'dark' ? '#0f172a' : '#1e293b';
          ctx.lineWidth = 4;
          ctx.strokeRect(wp.x - 24, wp.y - 24, 48, 48);
        }
      }

      ctx.restore();
    },
    [cTheme, showPinLogic, simSnapshot, simStatus, theme.mode]
  );

  // Main render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const cssW = viewport.width || canvas.clientWidth;
    const cssH = viewport.height || canvas.clientHeight;
    if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    // Workspace outer background
    ctx.fillStyle = cTheme.workspaceBg;
    ctx.fillRect(0, 0, cssW, cssH);

    // Apply World Transform
    const scale = BASE_PX_PER_THOU * viewport.zoom;
    ctx.translate(cssW / 2, cssH / 2);
    ctx.scale(scale, scale);
    ctx.translate(-viewport.panX, -viewport.panY);

    // Sheet drop shadow & themed schematic sheet background
    ctx.fillStyle = cTheme.sheetShadow;
    ctx.fillRect(-SHEET_HALF_W + 60, -SHEET_HALF_H + 60, SHEET_HALF_W * 2, SHEET_HALF_H * 2);

    ctx.fillStyle = cTheme.sheetBg;
    ctx.fillRect(-SHEET_HALF_W, -SHEET_HALF_H, SHEET_HALF_W * 2, SHEET_HALF_H * 2);

    // Grid inside sheet
    if (gridStyle !== 'none') {
      const startX = -SHEET_HALF_W + 200;
      const endX = SHEET_HALF_W - 200;
      const startY = -SHEET_HALF_H + 200;
      const endY = SHEET_HALF_H - 200;

      if (gridStyle === 'lines') {
        // Minor grid (100th) when zoomed in enough
        if (viewport.zoom >= 0.42) {
          ctx.strokeStyle = cTheme.gridMinor;
          ctx.lineWidth = Math.max(2.5, 0.7 / scale);
          ctx.beginPath();
          for (let gx = startX; gx <= endX; gx += GRID_STEP) {
            if (gx % 500 === 0) continue;
            ctx.moveTo(gx, startY);
            ctx.lineTo(gx, endY);
          }
          for (let gy = startY; gy <= endY; gy += GRID_STEP) {
            if (gy % 500 === 0) continue;
            ctx.moveTo(startX, gy);
            ctx.lineTo(endX, gy);
          }
          ctx.stroke();
        }
        // Major grid (500th)
        ctx.strokeStyle = cTheme.gridMajor;
        ctx.lineWidth = Math.max(4, 1.0 / scale);
        ctx.beginPath();
        for (let gx = -5000; gx <= 5000; gx += 500) {
          ctx.moveTo(gx, startY);
          ctx.lineTo(gx, endY);
        }
        for (let gy = -3000; gy <= 3000; gy += 500) {
          ctx.moveTo(startX, gy);
          ctx.lineTo(endX, gy);
        }
        ctx.stroke();
      } else {
        const step = viewport.zoom < 0.45 ? 500 : GRID_STEP;
        ctx.fillStyle = cTheme.gridDots;
        const dotSize = Math.max(8, 1.4 / scale);
        for (let gx = startX; gx <= endX; gx += step) {
          for (let gy = startY; gy <= endY; gy += step) {
            ctx.fillRect(gx - dotSize / 2, gy - dotSize / 2, dotSize, dotSize);
          }
        }
      }
    }

    // Authentic Proteus 8 origin axis line & crosshair target at (0, 0)
    ctx.save();
    ctx.strokeStyle = cTheme.originLine;
    ctx.lineWidth = Math.max(4, 1.0 / scale);
    ctx.beginPath();
    ctx.moveTo(-SHEET_HALF_W + 160, 0);
    ctx.lineTo(SHEET_HALF_W - 160, 0);
    ctx.stroke();
    ctx.strokeStyle = cTheme.originCrosshair;
    ctx.lineWidth = Math.max(6, 1.2 / scale);
    ctx.beginPath();
    ctx.arc(0, 0, 42, 0, Math.PI * 2);
    ctx.moveTo(-68, 0);
    ctx.lineTo(68, 0);
    ctx.moveTo(0, -68);
    ctx.lineTo(0, 68);
    ctx.stroke();
    ctx.restore();

    // Authentic Proteus Sheet Frame & Zone Markers
    ctx.strokeStyle = cTheme.frameColor;
    ctx.lineWidth = 14;
    ctx.strokeRect(-SHEET_HALF_W, -SHEET_HALF_H, SHEET_HALF_W * 2, SHEET_HALF_H * 2);
    ctx.lineWidth = 8;
    ctx.strokeRect(-SHEET_HALF_W + 140, -SHEET_HALF_H + 140, SHEET_HALF_W * 2 - 280, SHEET_HALF_H * 2 - 280);

    // Zone ticks & numbers 1..4 / A..D
    ctx.fillStyle = cTheme.frameColor;
    ctx.font = 'bold 90px "Public Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const cols = ['1', '2', '3', '4'];
    const colW = (SHEET_HALF_W * 2 - 280) / 4;
    cols.forEach((lbl, idx) => {
      const cx = -SHEET_HALF_W + 140 + colW * (idx + 0.5);
      ctx.fillText(lbl, cx, -SHEET_HALF_H + 72);
      ctx.fillText(lbl, cx, SHEET_HALF_H - 72);
      if (idx > 0) {
        const tx = -SHEET_HALF_W + 140 + colW * idx;
        ctx.beginPath();
        ctx.moveTo(tx, -SHEET_HALF_H);
        ctx.lineTo(tx, -SHEET_HALF_H + 140);
        ctx.moveTo(tx, SHEET_HALF_H - 140);
        ctx.lineTo(tx, SHEET_HALF_H);
        ctx.stroke();
      }
    });

    const rows = ['A', 'B', 'C', 'D'];
    const rowH = (SHEET_HALF_H * 2 - 280) / 4;
    rows.forEach((lbl, idx) => {
      const cy = -SHEET_HALF_H + 140 + rowH * (idx + 0.5);
      ctx.fillText(lbl, -SHEET_HALF_W + 72, cy);
      ctx.fillText(lbl, SHEET_HALF_W - 72, cy);
      if (idx > 0) {
        const ty = -SHEET_HALF_H + 140 + rowH * idx;
        ctx.beginPath();
        ctx.moveTo(-SHEET_HALF_W, ty);
        ctx.lineTo(-SHEET_HALF_W + 140, ty);
        ctx.moveTo(SHEET_HALF_W - 140, ty);
        ctx.lineTo(SHEET_HALF_W, ty);
        ctx.stroke();
      }
    });

    // Classic ISIS Title Block in Bottom-Right
    const tbW = 2400;
    const tbH = 560;
    const tbX = SHEET_HALF_W - 140 - tbW;
    const tbY = SHEET_HALF_H - 140 - tbH;
    ctx.fillStyle = cTheme.titleBlockBg;
    ctx.fillRect(tbX, tbY, tbW, tbH);
    ctx.strokeStyle = cTheme.frameColor;
    ctx.lineWidth = 10;
    ctx.strokeRect(tbX, tbY, tbW, tbH);
    ctx.beginPath();
    ctx.moveTo(tbX, tbY + 210);
    ctx.lineTo(tbX + tbW, tbY + 210);
    ctx.moveTo(tbX, tbY + 385);
    ctx.lineTo(tbX + tbW, tbY + 385);
    ctx.moveTo(tbX + 1650, tbY + 210);
    ctx.lineTo(tbX + 1650, tbY + tbH);
    ctx.stroke();

    ctx.fillStyle = cTheme.frameColor;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 88px "Public Sans", sans-serif';
    ctx.fillText(project.title.slice(0, 40), tbX + 60, tbY + 110, tbW - 120);
    ctx.font = '68px "Public Sans", sans-serif';
    ctx.fillText(`AUTHOR: ${project.author}`, tbX + 60, tbY + 298, 1520);
    const rawFile = `${project.title.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'schematic'}.pdsprj`;
    const shortFile = rawFile.length > 26 ? `${rawFile.slice(0, 23)}...pdsprj` : rawFile;
    ctx.fillText(`PATH: ${shortFile}`, tbX + 60, tbY + 472, 1520);
    ctx.font = '66px "JetBrains Mono", monospace';
    ctx.fillText(`REV: ${project.revision}`, tbX + 1700, tbY + 298, 640);
    ctx.fillText(`SHEET: 1 OF 1`, tbX + 1700, tbY + 472, 640);

    // Draw Text Annotations (auto-adapt dark ink annotations for Dark Mode readability)
    for (const ann of project.annotations) {
      const hasRtl = /[\u0600-\u06FF]/.test(ann.text);
      const isDarkInk =
        !ann.color ||
        ann.color.toLowerCase() === '#000080' ||
        ann.color.toLowerCase() === '#000000' ||
        ann.color.toLowerCase() === '#1e293b';
      ctx.save();
      ctx.fillStyle =
        theme.mode === 'dark' && isDarkInk
          ? cTheme.annotationDefault
          : ann.color || cTheme.annotationDefault;
      ctx.font = `bold ${(ann.fontSize ?? 14) * 5.2}px "Public Sans", sans-serif`;
      ctx.direction = hasRtl ? 'rtl' : 'ltr';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(ann.text, ann.x, ann.y);
      ctx.restore();
    }

    // Draw Wires
    const simActive = simStatus !== 'stopped' && simSnapshot !== null;
    for (const wire of project.wires) {
      if (wire.points.length < 2) continue;
      const isSelected = simStatus === 'stopped' && selectedIds.includes(wire.id);
      const wireLevel = simActive ? simSnapshot?.wireLevels[wire.id] : undefined;
      ctx.strokeStyle = isSelected
        ? cTheme.compSelected
        : showWireLogicColor && simActive
        ? wireLevel === 1
          ? cTheme.wireHigh
          : wireLevel === 0
          ? cTheme.wireLow
          : wireLevel === 'X'
          ? cTheme.wireConflict
          : wireLevel === 'Z'
          ? cTheme.wireFloat
          : cTheme.wireDefault
        : cTheme.wireDefault;
      ctx.lineWidth = isSelected ? 18 : 12;
      ctx.lineCap = 'square';
      ctx.lineJoin = 'miter';
      ctx.beginPath();
      wire.points.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.stroke();
    }

    // Draw Wire Draft Rubberband
    if (wireDraft && wireDraft.length > 0) {
      const last = wireDraft[wireDraft.length - 1];
      const snappedMouse = snapPoint(mouseWorld);
      const seg = buildOrthogonalPath(last, snappedMouse, horizontalFirst);
      const fullPreview = [...wireDraft, ...seg.slice(1)];
      ctx.strokeStyle = cTheme.wireDefault;
      ctx.lineWidth = 12;
      ctx.setLineDash([32, 20]);
      ctx.beginPath();
      fullPreview.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Draw Junction Dots
    for (const j of project.junctions) {
      const isSel = simStatus === 'stopped' && selectedIds.includes(j.id);
      ctx.fillStyle = isSel ? cTheme.compSelected : cTheme.wireDefault;
      ctx.beginPath();
      ctx.arc(j.x, j.y, 30, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw Wire Labels
    for (const lbl of project.wireLabels) {
      ctx.fillStyle = cTheme.wireLabelText;
      ctx.font = 'bold 64px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'bottom';
      ctx.fillText(lbl.text, lbl.x + 15, lbl.y - 18);
      ctx.fillStyle = cTheme.wireLabelNode;
      ctx.fillRect(lbl.x - 16, lbl.y - 16, 32, 32);
    }

    // Draw Placed Components
    for (const comp of project.components) {
      drawComponent(ctx, comp, simStatus === 'stopped' && selectedIds.includes(comp.id), false);
    }

    // Draw Ghost Component Preview if placing
    const canPlaceGhost =
      (activeMode === 'component' ||
        activeMode === 'terminal' ||
        activeMode === 'generator' ||
        activeMode === 'probe' ||
        activeMode === 'instrument') &&
      activeDeviceType &&
      DEVICE_MAP[activeDeviceType] &&
      !wireDraft;

    if (canPlaceGhost && activeDeviceType) {
      const snapped = snapPoint(mouseWorld);
      const def = DEVICE_MAP[activeDeviceType];
      const ghost: PlacedComponent = {
        id: '__ghost__',
        deviceType: activeDeviceType,
        reference: def.defaultPrefix + '?',
        value: def.defaultValue,
        x: snapped.x,
        y: snapped.y,
        rotation: placementRotation,
        mirrorX: placementMirrorX,
        mirrorY: placementMirrorY,
      };
      drawComponent(ctx, ghost, false, true);
    }

    // Draw Hovered Pin Snap Square
    if (hoveredPin) {
      ctx.strokeStyle = wireDraft ? cTheme.wireHigh : cTheme.wireDefault;
      ctx.lineWidth = 10;
      ctx.strokeRect(hoveredPin.x - 42, hoveredPin.y - 42, 84, 84);
    }

    // Draw Junction cursor preview
    if (activeMode === 'junction') {
      const sp = snapPoint(mouseWorld);
      ctx.fillStyle = cTheme.wireDefault;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, 32, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    ctx.restore();
  }, [
    activeDeviceType,
    activeMode,
    cTheme,
    canvasRef,
    drawComponent,
    gridStyle,
    horizontalFirst,
    hoveredPin,
    mouseWorld,
    placementMirrorX,
    placementMirrorY,
    placementRotation,
    project,
    selectedIds,
    showWireLogicColor,
    simSnapshot,
    simStatus,
    theme.mode,
    viewport,
    wireDraft,
  ]);

  const wheelHandlerRef = useRef<(e: WheelEvent) => void>(() => {});
  wheelHandlerRef.current = (e: WheelEvent) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;

    // Normalize line/page wheel modes (Linux/Windows vs Mac trackpad pixels & pinch ctrlKey)
    const rawDelta =
      e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * 120 : e.deltaY;
    const normDelta = Math.max(-140, Math.min(140, rawDelta));
    const sensitivity = e.ctrlKey ? 0.011 : 0.0024;
    const factor = Math.exp(-normDelta * sensitivity);

    const v = viewportRef.current;
    const nextZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, v.zoom * factor));
    const oldScale = BASE_PX_PER_THOU * v.zoom;
    const newScale = BASE_PX_PER_THOU * nextZoom;

    const worldX = (sx - rect.width / 2) / oldScale + v.panX;
    const worldY = (sy - rect.height / 2) / oldScale + v.panY;

    const clamped = clampPan(
      worldX - (sx - rect.width / 2) / newScale,
      worldY - (sy - rect.height / 2) / newScale
    );

    onViewportChange({
      ...v,
      zoom: nextZoom,
      panX: clamped.panX,
      panY: clamped.panY,
    });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const listener = (e: WheelEvent) => wheelHandlerRef.current(e);
    canvas.addEventListener('wheel', listener, { passive: false });
    return () => canvas.removeEventListener('wheel', listener);
  }, [canvasRef]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (activePointersRef.current.has(e.pointerId)) {
      activePointersRef.current.set(e.pointerId, { clientX: e.clientX, clientY: e.clientY });
    }

    if (pinchRef.current && activePointersRef.current.size >= 2 && canvas) {
      const pts = Array.from(activePointersRef.current.values());
      const dist = Math.max(10, Math.hypot(pts[1].clientX - pts[0].clientX, pts[1].clientY - pts[0].clientY));
      const rect = canvas.getBoundingClientRect();
      const midX = (pts[0].clientX + pts[1].clientX) / 2 - rect.left;
      const midY = (pts[0].clientY + pts[1].clientY) / 2 - rect.top;
      const nextZoom = Math.max(
        MIN_ZOOM,
        Math.min(MAX_ZOOM, pinchRef.current.startZoom * (dist / pinchRef.current.startDist))
      );
      const newScale = BASE_PX_PER_THOU * nextZoom;
      const clamped = clampPan(
        pinchRef.current.midWorldX - (midX - rect.width / 2) / newScale,
        pinchRef.current.midWorldY - (midY - rect.height / 2) / newScale
      );
      onViewportChange({
        ...viewportRef.current,
        zoom: nextZoom,
        panX: clamped.panX,
        panY: clamped.panY,
      });
      return;
    }

    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      onPointerCanvasPos?.({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    }

    if (zoomBox && canvas) {
      const rect = canvas.getBoundingClientRect();
      setZoomBox({
        ...zoomBox,
        current: { x: e.clientX - rect.left, y: e.clientY - rect.top },
      });
      return;
    }

    if (panDragRef.current?.pendingEmptyTouch && !panDragRef.current.active) {
      const movedPx = Math.hypot(
        e.clientX - panDragRef.current.startClientX,
        e.clientY - panDragRef.current.startClientY
      );
      if (movedPx >= 5) {
        panDragRef.current.active = true;
      }
    }

    if (panDragRef.current?.active) {
      const v = viewportRef.current;
      const scale = BASE_PX_PER_THOU * v.zoom;
      const dx = (e.clientX - panDragRef.current.startClientX) / scale;
      const dy = (e.clientY - panDragRef.current.startClientY) / scale;
      const clamped = clampPan(panDragRef.current.startPanX - dx, panDragRef.current.startPanY - dy);
      onViewportChange({
        ...v,
        panX: clamped.panX,
        panY: clamped.panY,
      });
      return;
    }

    const wPos = screenToWorld(e.clientX, e.clientY);
    const snapped = snapPoint(wPos);
    setMouseWorld(wPos);
    onCursorMove(snapped);

    if (compDragRef.current) {
      const nx = snapToGridCoord(wPos.x - compDragRef.current.offsetX);
      const ny = snapToGridCoord(wPos.y - compDragRef.current.offsetY);
      const prev = project.components.find((c) => c.id === compDragRef.current?.id);
      if (prev && (prev.x !== nx || prev.y !== ny)) {
        compDragRef.current.moved = true;
        onMoveComponent(prev.id, nx, ny, prev.x, prev.y);
      }
      return;
    }

    if (e.pointerType === 'touch') {
      setHoveredPin(null);
      setHoveredInteractive(null);
      return;
    }

    const pHit = hitTestPin(wPos, project.components, 55);
    if (pHit) {
      setHoveredPin({ x: pHit.worldPin.x, y: pHit.worldPin.y, name: `${pHit.component.reference}.${pHit.worldPin.pin.name}` });
      setHoveredInteractive(null);
    } else {
      setHoveredPin(null);
      const cHit = hitTestComponent(wPos, project.components);
      if (cHit && (cHit.deviceType === 'LOGICSTATE' || cHit.deviceType === 'SWITCH' || cHit.deviceType === 'BUTTON')) {
        setHoveredInteractive({ label: `Click to toggle ${cHit.reference}`, kind: 'toggle' });
      } else if (cHit && getDeviceDef(cHit.deviceType)?.placementMode === 'instrument') {
        setHoveredInteractive({ label: `Double-click to open ${cHit.reference}`, kind: 'instrument' });
      } else {
        setHoveredInteractive(null);
      }
    }
  };

  function snapToGridCoord(v: number): number {
    return Math.round(v / GRID_STEP) * GRID_STEP;
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    setContextMenu(null);
    activePointersRef.current.set(e.pointerId, { clientX: e.clientX, clientY: e.clientY });

    // 2-finger pinch-to-zoom & pan on touchscreens
    if (activePointersRef.current.size === 2 && canvasRef.current) {
      const pts = Array.from(activePointersRef.current.values());
      const rect = canvasRef.current.getBoundingClientRect();
      const midX = (pts[0].clientX + pts[1].clientX) / 2 - rect.left;
      const midY = (pts[0].clientY + pts[1].clientY) / 2 - rect.top;
      const v = viewportRef.current;
      const scale = BASE_PX_PER_THOU * v.zoom;
      pinchRef.current = {
        startDist: Math.max(10, Math.hypot(pts[1].clientX - pts[0].clientX, pts[1].clientY - pts[0].clientY)),
        startZoom: v.zoom,
        midWorldX: (midX - rect.width / 2) / scale + v.panX,
        midWorldY: (midY - rect.height / 2) / scale + v.panY,
      };
      panDragRef.current = null;
      compDragRef.current = null;
      buttonHeldRef.current = null;
      setZoomBox(null);
      return;
    }

    // Middle click, Space+Left click, or Pan tool -> Pan sheet
    if (e.button === 1 || (e.button === 0 && (spaceHeldRef.current || activeMode === 'pan'))) {
      e.preventDefault();
      panDragRef.current = {
        active: true,
        startClientX: e.clientX,
        startClientY: e.clientY,
        startPanX: viewport.panX,
        startPanY: viewport.panY,
      };
      e.currentTarget.setPointerCapture(e.pointerId);
      return;
    }

    const wPos = screenToWorld(e.clientX, e.clientY);
    const snapped = snapPoint(wPos);

    // Zoom to Area mode OR Shift + Left-Drag on sheet
    if (
      e.button === 0 &&
      !wireDraft &&
      (activeMode === 'zoom_area' || (e.shiftKey && activeMode === 'selection'))
    ) {
      const canvas = canvasRef.current;
      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        const pt = { x: e.clientX - rect.left, y: e.clientY - rect.top };
        setZoomBox({ start: pt, current: pt });
        e.currentTarget.setPointerCapture(e.pointerId);
        return;
      }
    }

    // Right click: cancel wire draft, or double-right-click delete, or context menu
    if (e.button === 2) {
      e.preventDefault();
      if (wireDraft) {
        setWireDraft(null);
        onSetStatusMessage('Wire placement cancelled');
        return;
      }

      const now = Date.now();
      const isDoubleRight =
        now - lastRightClickRef.current.time < 320 &&
        Math.hypot(e.clientX - lastRightClickRef.current.x, e.clientY - lastRightClickRef.current.y) < 12;
      lastRightClickRef.current = { time: now, x: e.clientX, y: e.clientY };

      const compHit = hitTestComponent(wPos, project.components);
      const wireHit = !compHit ? hitTestWire(wPos, project.wires, 45) : undefined;

      if (isDoubleRight) {
        if (compHit) {
          onDeleteById(compHit.id);
          return;
        }
        if (wireHit) {
          onDeleteById(wireHit.id);
          return;
        }
      }

      if (compHit || wireHit) {
        if (compHit) onSelectIds([compHit.id]);
        else if (wireHit) onSelectIds([wireHit.id]);

        const rect = containerRef.current?.getBoundingClientRect();
        setContextMenu({
          screenX: e.clientX - (rect?.left ?? 0),
          screenY: e.clientY - (rect?.top ?? 0),
          component: compHit,
          wireId: wireHit?.id,
        });
      }
      return;
    }

    if (e.button !== 0) return;

    // 1. Active wire drawing takes precedence
    if (wireDraft) {
      const pHit = hitTestPin(wPos, project.components, 55);
      const target = pHit ? { x: pHit.worldPin.x, y: pHit.worldPin.y } : snapped;
      const last = wireDraft[wireDraft.length - 1];
      const seg = buildOrthogonalPath(last, target, horizontalFirst);
      const merged = simplifyWirePoints([...wireDraft, ...seg.slice(1)]);

      // Check if landing on a pin or an existing wire
      const wireHit = !pHit ? hitTestWire(target, project.wires, 25) : undefined;

      if (pHit || wireHit) {
        onAddWire(merged, merged[0], target, Boolean(wireHit));
        setWireDraft(null);
        onSetStatusMessage(pHit ? `Connected wire to ${pHit.component.reference}.${pHit.worldPin.pin.name}` : 'Connected wire with junction');
      } else {
        setWireDraft(merged);
      }
      return;
    }

    // 1b. During active simulation, interactive controls (LOGICSTATE / SWITCH / BUTTON) toggle immediately without starting wires or showing edit selection boxes
    if (simStatus !== 'stopped') {
      const interactiveHit = hitTestComponent(wPos, project.components);
      if (
        interactiveHit &&
        (interactiveHit.deviceType === 'LOGICSTATE' || interactiveHit.deviceType === 'SWITCH')
      ) {
        onSelectIds([]);
        onToggleInteractive(interactiveHit.id);
        return;
      }
      if (interactiveHit && interactiveHit.deviceType === 'BUTTON') {
        onSelectIds([]);
        buttonHeldRef.current = interactiveHit.id;
        onToggleInteractive(interactiveHit.id, true);
        return;
      }
    }

    // 2. Check Pin Click FIRST (Proteus allows starting a wire from any pin in Selection or Component mode!)
    const pinHit = hitTestPin(wPos, project.components, 55);
    if (pinHit && (activeMode === 'selection' || activeMode === 'component')) {
      setWireDraft([{ x: pinHit.worldPin.x, y: pinHit.worldPin.y }]);
      onSetStatusMessage(`Routing wire from ${pinHit.component.reference}.${pinHit.worldPin.pin.name} (Tab to flip corner, Esc to cancel)`);
      return;
    }

    // 3. Mode-specific placement
    if (
      activeMode === 'component' ||
      activeMode === 'terminal' ||
      activeMode === 'generator' ||
      activeMode === 'probe' ||
      activeMode === 'instrument'
    ) {
      const compHit = hitTestComponent(wPos, project.components);
      // Allow clicking interactive LOGICSTATE/SWITCH even in component mode if already placed? No, only if in selection mode, or let placement happen on empty space!
      if (!compHit && activeDeviceType) {
        onPlaceComponent(activeDeviceType, snapped.x, snapped.y);
        return;
      }
    }

    if (activeMode === 'junction') {
      onAddJunction(snapped.x, snapped.y);
      return;
    }

    if (activeMode === 'wire_label' || activeMode === 'text') {
      const rect = containerRef.current?.getBoundingClientRect();
      setInlinePrompt({
        kind: activeMode === 'wire_label' ? 'wire_label' : 'text',
        x: snapped.x,
        y: snapped.y,
        screenX: e.clientX - (rect?.left ?? 0),
        screenY: e.clientY - (rect?.top ?? 0),
        value: '',
      });
      return;
    }

    // 4. Selection / Interactive click
    const compHit = hitTestComponent(wPos, project.components);
    if (compHit) {
      onSelectIds([compHit.id]);

      // Interactive components: LOGICSTATE, SWITCH, BUTTON
      if (compHit.deviceType === 'LOGICSTATE' || compHit.deviceType === 'SWITCH') {
        onToggleInteractive(compHit.id);
        return;
      }
      if (compHit.deviceType === 'BUTTON') {
        buttonHeldRef.current = compHit.id;
        onToggleInteractive(compHit.id, true);
        return;
      }

      // Start dragging component
      compDragRef.current = {
        id: compHit.id,
        origX: compHit.x,
        origY: compHit.y,
        offsetX: wPos.x - compHit.x,
        offsetY: wPos.y - compHit.y,
        moved: false,
      };
      e.currentTarget.setPointerCapture(e.pointerId);
      return;
    }

    const wireHit = hitTestWire(wPos, project.wires, 45);
    if (wireHit) {
      onSelectIds([wireHit.id]);
      return;
    }

    const jHit = project.junctions.find((j) => Math.hypot(j.x - wPos.x, j.y - wPos.y) <= 45);
    if (jHit) {
      onSelectIds([jHit.id]);
      return;
    }

    onSelectIds([]);

    // On touchscreens, dragging empty canvas in Selection mode pans the schematic smoothly
    if (e.pointerType === 'touch' && activeMode === 'selection') {
      panDragRef.current = {
        active: false,
        pendingEmptyTouch: true,
        startClientX: e.clientX,
        startClientY: e.clientY,
        startPanX: viewport.panX,
        startPanY: viewport.panY,
      };
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    activePointersRef.current.delete(e.pointerId);
    if (activePointersRef.current.size < 2) {
      pinchRef.current = null;
    }
    if (e.pointerType === 'touch') {
      setHoveredPin(null);
      setHoveredInteractive(null);
    }
    if (zoomBox) {
      const canvas = canvasRef.current;
      const dx = Math.abs(zoomBox.current.x - zoomBox.start.x);
      const dy = Math.abs(zoomBox.current.y - zoomBox.start.y);
      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        const scale = BASE_PX_PER_THOU * viewport.zoom;
        const toW = (sx: number, sy: number) => ({
          x: (sx - rect.width / 2) / scale + viewport.panX,
          y: (sy - rect.height / 2) / scale + viewport.panY,
        });
        if (dx > 16 && dy > 16) {
          const w1 = toW(zoomBox.start.x, zoomBox.start.y);
          const w2 = toW(zoomBox.current.x, zoomBox.current.y);
          const worldW = Math.max(200, Math.abs(w2.x - w1.x));
          const worldH = Math.max(200, Math.abs(w2.y - w1.y));
          const fitZoom = Math.min(
            (rect.width - 24) / (worldW * BASE_PX_PER_THOU),
            (rect.height - 24) / (worldH * BASE_PX_PER_THOU)
          );
          const nextZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, fitZoom));
          const clamped = clampPan((w1.x + w2.x) / 2, (w1.y + w2.y) / 2);
          onViewportChange({
            ...viewport,
            panX: clamped.panX,
            panY: clamped.panY,
            zoom: nextZoom,
          });
          onSetStatusMessage(`Zoomed to area (${Math.round(nextZoom * 100)}%)`);
        } else if (activeMode === 'zoom_area') {
          const wClick = toW(zoomBox.current.x, zoomBox.current.y);
          const nextZoom = Math.min(MAX_ZOOM, viewport.zoom * 1.35);
          const newScale = BASE_PX_PER_THOU * nextZoom;
          const clamped = clampPan(
            wClick.x - (zoomBox.current.x - rect.width / 2) / newScale,
            wClick.y - (zoomBox.current.y - rect.height / 2) / newScale
          );
          onViewportChange({
            ...viewport,
            panX: clamped.panX,
            panY: clamped.panY,
            zoom: nextZoom,
          });
        }
      }
      setZoomBox(null);
      if (activeMode === 'zoom_area') {
        onModeChange?.('selection');
      }
    }
    if (panDragRef.current) {
      panDragRef.current = null;
    }
    if (compDragRef.current) {
      compDragRef.current = null;
    }
    if (buttonHeldRef.current) {
      onToggleInteractive(buttonHeldRef.current, false);
      buttonHeldRef.current = null;
    }
  };

  const handleDoubleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const wPos = screenToWorld(e.clientX, e.clientY);
    const compHit = hitTestComponent(wPos, project.components);
    if (!compHit) return;
    const def = getDeviceDef(compHit.deviceType);
    if (def?.placementMode === 'instrument') {
      onOpenInstrument(compHit);
    } else if (compHit.deviceType !== 'LOGICSTATE' && compHit.deviceType !== 'SWITCH') {
      onEditComponent(compHit);
    }
  };

  const cursorClass =
    panDragRef.current?.active
      ? 'cursor-grabbing'
      : spaceHeldRef.current || activeMode === 'pan'
      ? 'cursor-grab'
      : activeMode === 'zoom_area'
      ? 'cursor-zoom-in'
      : hoveredPin && (activeMode === 'selection' || activeMode === 'component' || wireDraft)
      ? 'cursor-crosshair'
      : hoveredInteractive
      ? 'cursor-pointer'
      : wireDraft || activeMode !== 'selection'
      ? 'cursor-crosshair'
      : 'cursor-default';

  // Classic Proteus thin scrollbar geometry
  const scaleNow = BASE_PX_PER_THOU * viewport.zoom;
  const totalWorldW = SHEET_HALF_W * 2.2;
  const totalWorldH = SHEET_HALF_H * 2.2;
  const visibleWorldW = (viewport.width || 800) / scaleNow;
  const visibleWorldH = (viewport.height || 600) / scaleNow;
  const hRatio = Math.min(1, Math.max(0.08, visibleWorldW / totalWorldW));
  const vRatio = Math.min(1, Math.max(0.08, visibleWorldH / totalWorldH));
  const hCenterPct = (viewport.panX + SHEET_HALF_W * 1.1) / totalWorldW;
  const vCenterPct = (viewport.panY + SHEET_HALF_H * 1.1) / totalWorldH;
  const hLeftPct = Math.max(0, Math.min(1 - hRatio, hCenterPct - hRatio / 2));
  const vTopPct = Math.max(0, Math.min(1 - vRatio, vCenterPct - vRatio / 2));

  const hoverHint = hoveredPin
    ? wireDraft
      ? `${hoveredPin.name} — Click to finish wire (Esc to cancel)`
      : activeMode === 'selection' || activeMode === 'component'
      ? `${hoveredPin.name} — Click pin to start wire`
      : hoveredPin.name
    : hoveredInteractive
    ? hoveredInteractive.label
    : null;

  return (
    <div ref={containerRef} className="relative flex-1 overflow-hidden bg-[var(--p-workspace)]">
      <canvas
        ref={canvasRef}
        data-testid="schematic-canvas"
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={() => {
          onPointerCanvasPos?.(null);
          setHoveredPin(null);
          setHoveredInteractive(null);
        }}
        onDoubleClick={handleDoubleClick}
        onContextMenu={(e) => e.preventDefault()}
        className={`block touch-none ${cursorClass}`}
        style={{ width: 'calc(100% - 13px)', height: 'calc(100% - 13px)' }}
      />

      {/* Subtle contextual hover pill for discoverability */}
      {hoverHint && !contextMenu && !inlinePrompt && (
        <div className="hidden md:block absolute top-2 left-2 px-2 py-0.5 bg-[var(--p-chrome)]/95 border border-[var(--p-border)] text-[10.5px] font-mono-tabular text-[var(--p-text)] shadow-sm pointer-events-none z-20 rounded-xs">
          {hoverHint}
        </div>
      )}

      {/* Zoom-to-Area Marquee Box */}
      {zoomBox && (
        <div
          className="absolute border-2 border-dashed border-[var(--p-accent)] bg-[#3b82f6]/15 pointer-events-none z-20"
          style={{
            left: Math.min(zoomBox.start.x, zoomBox.current.x),
            top: Math.min(zoomBox.start.y, zoomBox.current.y),
            width: Math.abs(zoomBox.current.x - zoomBox.start.x),
            height: Math.abs(zoomBox.current.y - zoomBox.start.y),
          }}
        />
      )}

      {/* Classic Proteus Bottom Horizontal Scrollbar */}
      <div
        className="absolute left-0 right-[13px] bottom-0 h-[13px] bg-[var(--p-scrollbar-track)] border-t border-[var(--p-border)] select-none touch-none z-10"
        onPointerDown={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const rel = (e.clientX - rect.left) / rect.width;
          const clamped = clampPan((rel - 0.5) * totalWorldW, viewport.panY);
          onViewportChange({ ...viewport, panX: clamped.panX });
        }}
      >
        <div
          className="absolute top-[1px] bottom-[1px] bg-[var(--p-scrollbar-thumb)] border border-[var(--p-border)] cursor-pointer"
          style={{ left: `${hLeftPct * 100}%`, width: `${hRatio * 100}%` }}
          onPointerDown={(e) => {
            e.stopPropagation();
            e.currentTarget.setPointerCapture(e.pointerId);
            scrollbarDragRef.current = { axis: 'x', startClient: e.clientX, startPan: viewport.panX };
          }}
          onPointerMove={(e) => {
            if (scrollbarDragRef.current?.axis !== 'x') return;
            const trackW = e.currentTarget.parentElement?.clientWidth || 800;
            const dx = e.clientX - scrollbarDragRef.current.startClient;
            const worldShift = (dx / trackW) * totalWorldW;
            const clamped = clampPan(scrollbarDragRef.current.startPan + worldShift, viewport.panY);
            onViewportChange({ ...viewport, panX: clamped.panX });
          }}
          onPointerUp={() => {
            scrollbarDragRef.current = null;
          }}
        />
      </div>

      {/* Classic Proteus Right Vertical Scrollbar */}
      <div
        className="absolute top-0 bottom-[13px] right-0 w-[13px] bg-[var(--p-scrollbar-track)] border-l border-[var(--p-border)] select-none touch-none z-10"
        onPointerDown={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const rel = (e.clientY - rect.top) / rect.height;
          const clamped = clampPan(viewport.panX, (rel - 0.5) * totalWorldH);
          onViewportChange({ ...viewport, panY: clamped.panY });
        }}
      >
        <div
          className="absolute left-[1px] right-[1px] bg-[var(--p-scrollbar-thumb)] border border-[var(--p-border)] cursor-pointer"
          style={{ top: `${vTopPct * 100}%`, height: `${vRatio * 100}%` }}
          onPointerDown={(e) => {
            e.stopPropagation();
            e.currentTarget.setPointerCapture(e.pointerId);
            scrollbarDragRef.current = { axis: 'y', startClient: e.clientY, startPan: viewport.panY };
          }}
          onPointerMove={(e) => {
            if (scrollbarDragRef.current?.axis !== 'y') return;
            const trackH = e.currentTarget.parentElement?.clientHeight || 600;
            const dy = e.clientY - scrollbarDragRef.current.startClient;
            const worldShift = (dy / trackH) * totalWorldH;
            const clamped = clampPan(viewport.panX, scrollbarDragRef.current.startPan + worldShift);
            onViewportChange({ ...viewport, panY: clamped.panY });
          }}
          onPointerUp={() => {
            scrollbarDragRef.current = null;
          }}
        />
      </div>

      {/* Bottom-right scrollbar corner box */}
      <div className="absolute right-0 bottom-0 w-[13px] h-[13px] bg-[var(--p-chrome-alt)] border-t border-l border-[var(--p-border)] z-10" />

      {/* Inline Wire Label / 2D Text Prompt */}
      {inlinePrompt && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (inlinePrompt.value.trim()) {
              if (inlinePrompt.kind === 'wire_label') {
                onAddWireLabel(inlinePrompt.x, inlinePrompt.y, inlinePrompt.value.trim());
              } else {
                onAddTextAnnotation(inlinePrompt.x, inlinePrompt.y, inlinePrompt.value.trim());
              }
            }
            setInlinePrompt(null);
          }}
          style={{
            left: Math.min(inlinePrompt.screenX, Math.max(20, viewport.width - 230)),
            top: Math.min(inlinePrompt.screenY, Math.max(20, viewport.height - 90)),
          }}
          className="absolute bg-[var(--p-chrome)] border border-[var(--p-border)] proteus-dialog-shadow p-2 z-40 w-[210px] text-[11px] text-[var(--p-text)]"
        >
          <div className="font-semibold text-[var(--p-text)] mb-1">
            {inlinePrompt.kind === 'wire_label' ? 'Place Wire Label' : 'Place 2D Text'}
          </div>
          <input
            autoFocus
            type="text"
            value={inlinePrompt.value}
            onChange={(e) => setInlinePrompt({ ...inlinePrompt, value: e.target.value })}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setInlinePrompt(null);
            }}
            placeholder={inlinePrompt.kind === 'wire_label' ? 'e.g. CLK, DATA0' : 'Label text...'}
            className="w-full px-2 py-1 bg-[var(--p-panel)] text-[var(--p-text)] border border-[var(--p-border)] mb-1.5 font-mono-tabular"
          />
          <div className="flex justify-end gap-1">
            <button type="submit" className="px-2.5 py-0.5 bg-[var(--p-panel)] border border-[var(--p-border)] hover:bg-[var(--p-accent-hover)]">
              OK
            </button>
            <button type="button" onClick={() => setInlinePrompt(null)} className="px-2 py-0.5 bg-[var(--p-panel)] border border-[var(--p-border)] hover:bg-[var(--p-panel-hover)]">
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Authentic Proteus Right-Click Context Menu */}
      {contextMenu && (
        <div
          style={{
            left: Math.min(contextMenu.screenX, Math.max(20, viewport.width - 190)),
            top: Math.min(contextMenu.screenY, Math.max(20, viewport.height - 220)),
          }}
          className="absolute bg-[var(--p-chrome)] border border-[var(--p-border)] proteus-dialog-shadow py-1 min-w-[178px] z-40 text-[11px]"
          role="menu"
        >
          {contextMenu.component && (
            <>
              {getDeviceDef(contextMenu.component.deviceType)?.placementMode === 'instrument' && (
                <button
                  type="button"
                  onClick={() => {
                    onOpenInstrument(contextMenu.component!);
                    setContextMenu(null);
                  }}
                  className="w-full px-3 py-1 text-left font-semibold text-[var(--p-accent)] hover:bg-[var(--p-accent)] hover:text-white"
                >
                  Open Instrument Window
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  onEditComponent(contextMenu.component!);
                  setContextMenu(null);
                }}
                className="w-full px-3 py-1 text-left text-[var(--p-text)] hover:bg-[var(--p-accent)] hover:text-white"
              >
                Edit Properties...
              </button>
              <div className="my-1 border-t border-[var(--p-border-soft)]" />
              <button
                type="button"
                onClick={() => {
                  onRotateComponent(contextMenu.component!.id, 1);
                  setContextMenu(null);
                }}
                className="w-full px-3 py-1 text-left text-[var(--p-text)] hover:bg-[var(--p-accent)] hover:text-white"
              >
                Rotate Clockwise (+90°)
              </button>
              <button
                type="button"
                onClick={() => {
                  onRotateComponent(contextMenu.component!.id, -1);
                  setContextMenu(null);
                }}
                className="w-full px-3 py-1 text-left text-[var(--p-text)] hover:bg-[var(--p-accent)] hover:text-white"
              >
                Rotate Anti-Clockwise (-90°)
              </button>
              <button
                type="button"
                onClick={() => {
                  onMirrorComponent(contextMenu.component!.id, 'x');
                  setContextMenu(null);
                }}
                className="w-full px-3 py-1 text-left text-[var(--p-text)] hover:bg-[var(--p-accent)] hover:text-white"
              >
                X-Mirror
              </button>
              <button
                type="button"
                onClick={() => {
                  onMirrorComponent(contextMenu.component!.id, 'y');
                  setContextMenu(null);
                }}
                className="w-full px-3 py-1 text-left text-[var(--p-text)] hover:bg-[var(--p-accent)] hover:text-white"
              >
                Y-Mirror
              </button>
              <div className="my-1 border-t border-[var(--p-border-soft)]" />
              <button
                type="button"
                onClick={() => {
                  onDeleteById(contextMenu.component!.id);
                  setContextMenu(null);
                }}
                className="w-full px-3 py-1 text-left text-rose-500 hover:bg-[#dc2626] hover:text-white"
              >
                Delete Object
              </button>
            </>
          )}
          {contextMenu.wireId && (
            <button
              type="button"
              onClick={() => {
                onDeleteById(contextMenu.wireId!);
                setContextMenu(null);
              }}
              className="w-full px-3 py-1 text-left text-rose-500 hover:bg-[#dc2626] hover:text-white"
            >
              Delete Wire
            </button>
          )}
        </div>
      )}
    </div>
  );
};
