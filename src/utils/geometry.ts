import {
  DeviceDefinition,
  PinDefinition,
  PlacedComponent,
  Point,
  Rotation,
  Wire,
} from '../types/proteus';
import { getDeviceDef } from '../data/deviceLibrary';

export const GRID_STEP = 100; // 100 thou (0.1 inch)
export const SHEET_HALF_W = 5200; // 10,400 thou wide
export const SHEET_HALF_H = 3600; // 7,200 thou high

export function snapToGrid(val: number, step: number = GRID_STEP): number {
  return Math.round(val / step) * step;
}

export function snapPoint(p: Point, step: number = GRID_STEP): Point {
  return { x: snapToGrid(p.x, step), y: snapToGrid(p.y, step) };
}

export function transformLocalPoint(
  dx: number,
  dy: number,
  rotation: Rotation,
  mirrorX: boolean,
  mirrorY: boolean
): Point {
  let lx = mirrorX ? -dx : dx;
  let ly = mirrorY ? -dy : dy;
  let rx = lx;
  let ry = ly;

  switch (rotation) {
    case 90:
      rx = -ly;
      ry = lx;
      break;
    case 180:
      rx = -lx;
      ry = -ly;
      break;
    case 270:
      rx = ly;
      ry = -lx;
      break;
    default:
      break;
  }

  return { x: rx, y: ry };
}

export interface WorldPin {
  pin: PinDefinition;
  x: number;
  y: number;
  /** Direction vector pointing outward from component body to wire connection point */
  outDx: number;
  outDy: number;
}

export function getComponentWorldPins(comp: PlacedComponent): WorldPin[] {
  const def = getDeviceDef(comp.deviceType);
  if (!def) return [];
  return def.pins.map((pin) => {
    const offset = transformLocalPoint(
      pin.dx,
      pin.dy,
      comp.rotation,
      comp.mirrorX,
      comp.mirrorY
    );
    const sideVec =
      pin.side === 'left'
        ? { x: -1, y: 0 }
        : pin.side === 'right'
        ? { x: 1, y: 0 }
        : pin.side === 'top'
        ? { x: 0, y: -1 }
        : { x: 0, y: 1 };
    const rotVec = transformLocalPoint(
      sideVec.x,
      sideVec.y,
      comp.rotation,
      comp.mirrorX,
      comp.mirrorY
    );
    return {
      pin,
      x: snapToGrid(comp.x + offset.x),
      y: snapToGrid(comp.y + offset.y),
      outDx: rotVec.x,
      outDy: rotVec.y,
    };
  });
}

export function getComponentBounds(
  comp: PlacedComponent,
  def?: DeviceDefinition
): { minX: number; minY: number; maxX: number; maxY: number } {
  const d = def ?? getDeviceDef(comp.deviceType);
  if (!d) {
    return { minX: comp.x - 200, minY: comp.y - 200, maxX: comp.x + 200, maxY: comp.y + 200 };
  }
  const rotated = comp.rotation === 90 || comp.rotation === 270;
  const hw = (rotated ? d.height : d.width) / 2;
  const hh = (rotated ? d.width : d.height) / 2;
  return {
    minX: comp.x - hw,
    minY: comp.y - hh,
    maxX: comp.x + hw,
    maxY: comp.y + hh,
  };
}

/**
 * Generates an orthogonal L-shaped Manhattan path between two points.
 */
export function buildOrthogonalPath(start: Point, end: Point, horizontalFirst = true): Point[] {
  const s = snapPoint(start);
  const e = snapPoint(end);
  if (s.x === e.x && s.y === e.y) return [s];
  if (s.x === e.x || s.y === e.y) return [s, e];
  const corner = horizontalFirst ? { x: e.x, y: s.y } : { x: s.x, y: e.y };
  return [s, corner, e];
}

/**
 * Removes collinear redundant vertices from a wire polyline.
 */
export function simplifyWirePoints(points: Point[]): Point[] {
  if (points.length <= 2) return points;
  const out: Point[] = [points[0]];
  for (let i = 1; i < points.length - 1; i++) {
    const prev = out[out.length - 1];
    const curr = points[i];
    const next = points[i + 1];
    if (prev.x === curr.x && curr.x === next.x) continue;
    if (prev.y === curr.y && curr.y === next.y) continue;
    if (prev.x === curr.x && prev.y === curr.y) continue;
    out.push(curr);
  }
  const last = points[points.length - 1];
  const prev = out[out.length - 1];
  if (last.x !== prev.x || last.y !== prev.y) {
    out.push(last);
  }
  return out;
}

export function pointToSegmentDistance(p: Point, a: Point, b: Point): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(p.x - a.x, p.y - a.y);
  let t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  const projX = a.x + t * dx;
  const projY = a.y + t * dy;
  return Math.hypot(p.x - projX, p.y - projY);
}

export function isPointOnSegment(p: Point, a: Point, b: Point, tolerance = 25): boolean {
  return pointToSegmentDistance(p, a, b) <= tolerance;
}

export function hitTestWire(p: Point, wires: Wire[], tolerance = 45): Wire | undefined {
  for (const w of wires) {
    for (let i = 0; i < w.points.length - 1; i++) {
      if (isPointOnSegment(p, w.points[i], w.points[i + 1], tolerance)) {
        return w;
      }
    }
  }
  return undefined;
}

export function hitTestComponent(p: Point, components: PlacedComponent[]): PlacedComponent | undefined {
  // Check top-most (last placed) first
  for (let i = components.length - 1; i >= 0; i--) {
    const c = components[i];
    const b = getComponentBounds(c);
    if (p.x >= b.minX - 40 && p.x <= b.maxX + 40 && p.y >= b.minY - 40 && p.y <= b.maxY + 40) {
      return c;
    }
  }
  return undefined;
}

export function hitTestPin(
  p: Point,
  components: PlacedComponent[],
  tolerance = 55
): { component: PlacedComponent; worldPin: WorldPin } | undefined {
  for (let i = components.length - 1; i >= 0; i--) {
    const comp = components[i];
    const pins = getComponentWorldPins(comp);
    for (const wp of pins) {
      if (Math.hypot(p.x - wp.x, p.y - wp.y) <= tolerance) {
        return { component: comp, worldPin: wp };
      }
    }
  }
  return undefined;
}

export function formatProteusCoord(thou: number): string {
  const rounded = Math.round(thou);
  const sign = rounded >= 0 ? '+' : '';
  return `${sign}${rounded}th`;
}
