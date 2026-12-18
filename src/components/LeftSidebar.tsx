import React, { useEffect, useRef } from 'react';
import { FlipHorizontal2, FlipVertical2, RotateCcw, RotateCw, X } from 'lucide-react';
import { DEVICE_MAP } from '../data/deviceLibrary';
import { PlacedComponent, Rotation, ToolMode, Wire } from '../types/proteus';
import { getComponentBounds, SHEET_HALF_H, SHEET_HALF_W } from '../utils/geometry';
import { DeviceSymbolSvg } from './DeviceSymbolSvg';
import { useTheme } from '../context/ThemeContext';

interface LeftSidebarProps {
  activeMode: ToolMode;
  pickedDevices: string[];
  activeDeviceType: string | null;
  onSelectDeviceType: (type: string) => void;
  onOpenPickDevices: () => void;
  placementRotation: Rotation;
  placementMirrorX: boolean;
  placementMirrorY: boolean;
  onRotateCW: () => void;
  onRotateCCW: () => void;
  onMirrorX: () => void;
  onMirrorY: () => void;
  components: PlacedComponent[];
  wires: Wire[];
  viewport: { panX: number; panY: number; zoom: number; width: number; height: number };
  onPanTo: (worldX: number, worldY: number) => void;
  onZoomStepAtCenter?: (factor: number) => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const LeftSidebar: React.FC<LeftSidebarProps> = ({
  activeMode,
  pickedDevices,
  activeDeviceType,
  onSelectDeviceType,
  onOpenPickDevices,
  placementRotation,
  placementMirrorX,
  placementMirrorY,
  onRotateCW,
  onRotateCCW,
  onMirrorX,
  onMirrorY,
  components,
  wires,
  viewport,
  onPanTo,
  onZoomStepAtCenter,
  mobileOpen = false,
  onCloseMobile,
}) => {
  const { theme } = useTheme();
  const overviewRef = useRef<HTMLCanvasElement>(null);
  const overviewWheelRef = useRef<(e: WheelEvent) => void>(() => {});
  overviewWheelRef.current = (e: WheelEvent) => {
    if (!onZoomStepAtCenter) return;
    e.preventDefault();
    const norm = Math.max(-120, Math.min(120, e.deltaY));
    onZoomStepAtCenter(Math.exp(-norm * 0.0024));
  };

  useEffect(() => {
    const el = overviewRef.current;
    if (!el) return;
    const listener = (e: WheelEvent) => overviewWheelRef.current(e);
    el.addEventListener('wheel', listener, { passive: false });
    return () => el.removeEventListener('wheel', listener);
  }, []);

  const dragStateRef = useRef<{
    active: boolean;
    offsetX: number;
    offsetY: number;
  }>({ active: false, offsetX: 0, offsetY: 0 });

  const listTitle =
    activeMode === 'terminal'
      ? 'TERMINALS'
      : activeMode === 'generator'
      ? 'GENERATORS'
      : activeMode === 'instrument'
      ? 'INSTRUMENTS'
      : activeMode === 'probe'
      ? 'PROBES'
      : 'DEVICES';

  const displayedTypes =
    activeMode === 'terminal'
      ? ['POWER', 'GROUND', 'TERMINAL_DEFAULT', 'TERMINAL_INPUT', 'TERMINAL_OUTPUT', 'TERMINAL_BIDIR']
      : activeMode === 'generator'
      ? ['DCLOCK', 'CLOCK', 'GEN_DC', 'GEN_DPULSE', 'GEN_DPATTERN']
      : activeMode === 'instrument'
      ? [
          'OSCILLOSCOPE',
          'LOGIC_ANALYSER',
          'COUNTER_TIMER',
          'PATTERN_GENERATOR',
          'DC_VOLTMETER',
          'DC_AMMETER',
          'VIRTUAL_TERMINAL',
          'I2C_DEBUGGER',
        ]
      : activeMode === 'probe'
      ? ['LOGICPROBE', 'LOGICPROBE_BIG', 'VOLTAGE_PROBE']
      : pickedDevices;

  // Compute miniature map mapping preserving exact A4 sheet proportions inside overview canvas
  const getOverviewLayout = (cssW: number, cssH: number) => {
    const pad = 5;
    const availW = cssW - pad * 2;
    const availH = cssH - pad * 2;
    const sheetW = SHEET_HALF_W * 2;
    const sheetH = SHEET_HALF_H * 2;
    const mapScale = Math.min(availW / sheetW, availH / sheetH);
    const drawW = sheetW * mapScale;
    const drawH = sheetH * mapScale;
    const offX = (cssW - drawW) / 2;
    const offY = (cssH - drawH) / 2;
    return { mapScale, drawW, drawH, offX, offY };
  };

  // Render HiDPI authentic Proteus 8 Overview Window with bright green viewport box
  useEffect(() => {
    const canvas = overviewRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const cssW = canvas.clientWidth || 184;
    const cssH = canvas.clientHeight || 122;
    if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    // Classic Proteus Overview surround
    ctx.fillStyle = theme.canvas.overviewSurround;
    ctx.fillRect(0, 0, cssW, cssH);

    const { mapScale, drawW, drawH, offX, offY } = getOverviewLayout(cssW, cssH);
    const worldToMini = (wx: number, wy: number) => ({
      x: offX + (wx + SHEET_HALF_W) * mapScale,
      y: offY + (wy + SHEET_HALF_H) * mapScale,
    });

    // Schematic sheet background inside Overview Window
    ctx.fillStyle = theme.canvas.sheetBg;
    ctx.fillRect(offX, offY, drawW, drawH);

    // Subtle origin horizontal line like Proteus 8
    const origY = worldToMini(0, 0).y;
    ctx.strokeStyle = theme.canvas.originLine;
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.moveTo(offX, origY);
    ctx.lineTo(offX + drawW, origY);
    ctx.stroke();

    // Sheet border + miniature title block
    ctx.strokeStyle = theme.canvas.frameColor;
    ctx.lineWidth = 1;
    ctx.strokeRect(offX + 0.5, offY + 0.5, drawW - 1, drawH - 1);
    const tbW = 2400 * mapScale;
    const tbH = 560 * mapScale;
    ctx.strokeRect(offX + drawW - tbW - 2, offY + drawH - tbH - 2, tbW, tbH);

    // Wires
    ctx.strokeStyle = theme.canvas.wireDefault;
    ctx.lineWidth = 1;
    for (const wire of wires) {
      if (wire.points.length < 2) continue;
      ctx.beginPath();
      wire.points.forEach((pt, idx) => {
        const mp = worldToMini(pt.x, pt.y);
        if (idx === 0) ctx.moveTo(mp.x, mp.y);
        else ctx.lineTo(mp.x, mp.y);
      });
      ctx.stroke();
    }

    // Components
    for (const comp of components) {
      const b = getComponentBounds(comp);
      const p1 = worldToMini(b.minX, b.minY);
      const p2 = worldToMini(b.maxX, b.maxY);
      const bw = Math.max(2.5, p2.x - p1.x);
      const bh = Math.max(2.5, p2.y - p1.y);
      ctx.fillStyle = theme.canvas.compFill;
      ctx.strokeStyle = theme.canvas.compStroke;
      ctx.lineWidth = 0.85;
      ctx.fillRect(p1.x, p1.y, bw, bh);
      ctx.strokeRect(p1.x, p1.y, bw, bh);
    }

    // Authentic Proteus Bright Green Viewport Box
    if (viewport.width > 0 && viewport.height > 0) {
      const scalePxPerTh = 0.2 * viewport.zoom;
      const halfWorldW = viewport.width / 2 / scalePxPerTh;
      const halfWorldH = viewport.height / 2 / scalePxPerTh;
      const tl = worldToMini(viewport.panX - halfWorldW, viewport.panY - halfWorldH);
      const br = worldToMini(viewport.panX + halfWorldW, viewport.panY + halfWorldH);

      const rx = Math.max(1, tl.x);
      const ry = Math.max(1, tl.y);
      const rx2 = Math.min(cssW - 1, br.x);
      const ry2 = Math.min(cssH - 1, br.y);
      const rw = rx2 - rx;
      const rh = ry2 - ry;

      if (rw > 2 && rh > 2) {
        ctx.fillStyle = theme.canvas.overviewViewportFill;
        ctx.fillRect(rx, ry, rw, rh);
        ctx.strokeStyle = theme.canvas.overviewViewport;
        ctx.lineWidth = 1.6;
        ctx.strokeRect(rx, ry, rw, rh);
      }
    }

    ctx.restore();
  }, [components, theme, viewport, wires]);

  const clientToWorld = (clientX: number, clientY: number) => {
    const canvas = overviewRef.current;
    if (!canvas) return { wx: 0, wy: 0 };
    const rect = canvas.getBoundingClientRect();
    const { mapScale, offX, offY } = getOverviewLayout(rect.width, rect.height);
    const lx = clientX - rect.left;
    const ly = clientY - rect.top;
    const wx = (lx - offX) / mapScale - SHEET_HALF_W;
    const wy = (ly - offY) / mapScale - SHEET_HALF_H;
    return {
      wx: Math.max(-SHEET_HALF_W * 1.1, Math.min(SHEET_HALF_W * 1.1, wx)),
      wy: Math.max(-SHEET_HALF_H * 1.1, Math.min(SHEET_HALF_H * 1.1, wy)),
    };
  };

  const handleOverviewPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const { wx, wy } = clientToWorld(e.clientX, e.clientY);

    // Check if click landed inside the green viewport box -> smooth offset drag!
    const scalePxPerTh = 0.2 * viewport.zoom;
    const halfWorldW = viewport.width / 2 / scalePxPerTh;
    const halfWorldH = viewport.height / 2 / scalePxPerTh;
    const insideGreenBox =
      Math.abs(wx - viewport.panX) <= halfWorldW && Math.abs(wy - viewport.panY) <= halfWorldH;

    if (insideGreenBox) {
      dragStateRef.current = {
        active: true,
        offsetX: viewport.panX - wx,
        offsetY: viewport.panY - wy,
      };
    } else {
      dragStateRef.current = { active: true, offsetX: 0, offsetY: 0 };
      onPanTo(wx, wy);
    }
  };

  const handleOverviewPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragStateRef.current.active) return;
    const { wx, wy } = clientToWorld(e.clientX, e.clientY);
    onPanTo(wx + dragStateRef.current.offsetX, wy + dragStateRef.current.offsetY);
  };

  const activeDef = activeDeviceType ? DEVICE_MAP[activeDeviceType] : null;

  return (
    <>
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          aria-hidden="true"
          className="md:hidden fixed inset-0 bg-black/35 z-30"
        />
      )}
      <aside
        aria-label="Overview and Object Selector"
        className={`${
          mobileOpen
            ? 'fixed top-[92px] bottom-10 left-9 z-40 flex w-[228px] shadow-2xl'
            : 'hidden'
        } md:static md:top-auto md:bottom-auto md:left-auto md:flex md:w-[196px] md:shadow-none md:z-10 shrink-0 bg-[var(--p-chrome)] border-r border-[var(--p-border)] flex-col overflow-hidden`}
      >
        {/* Authentic Proteus 8 Sunken Overview Window */}
        <div className="p-1 border-b border-[var(--p-border)] bg-[var(--p-chrome-alt)]">
          <div
            className="border border-[var(--p-border)] shadow-[inset_1px_1px_2px_rgba(0,0,0,0.18)]"
            style={{ backgroundColor: theme.canvas.sheetBg }}
          >
            <canvas
              ref={overviewRef}
              onPointerDown={handleOverviewPointerDown}
              onPointerMove={handleOverviewPointerMove}
              onPointerUp={() => {
                dragStateRef.current.active = false;
              }}
              className="w-full h-[112px] md:h-[124px] block cursor-move touch-none"
              title="Overview Window — Click or drag green box to pan, scroll to zoom"
              aria-label="Overview Window"
            />
          </div>
        </div>

        {/* Authentic Proteus [P] [L] DEVICES Bar */}
        <div className="px-1.5 py-1 flex items-center gap-1.5 border-b border-[var(--p-border)] bg-[var(--p-chrome-alt)]">
          <div className="flex items-center gap-0.5">
            <button
              type="button"
              onClick={onOpenPickDevices}
              title="Pick Devices from Library (P)"
              aria-label="Pick Devices P"
              className="w-6 h-6 md:w-5 md:h-5 bg-[var(--p-panel)] border border-[var(--p-border)] hover:bg-[var(--p-accent-hover)] hover:border-[var(--p-accent-border)] text-[10px] font-bold text-[var(--p-accent)] flex items-center justify-center rounded-xs"
            >
              P
            </button>
            <button
              type="button"
              onClick={onOpenPickDevices}
              title="Browse Component Libraries"
              aria-label="Browse Libraries L"
              className="w-6 h-6 md:w-5 md:h-5 bg-[var(--p-panel)] border border-[var(--p-border)] hover:bg-[var(--p-accent-hover)] hover:border-[var(--p-accent-border)] text-[10px] font-bold text-[var(--p-text)] flex items-center justify-center rounded-xs"
            >
              L
            </button>
          </div>
          <span className="text-[11px] font-bold text-[var(--p-text)] tracking-tight flex-1 truncate">{listTitle}</span>
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close Devices Drawer"
              className="md:hidden p-1 text-[var(--p-text-muted)] hover:text-[var(--p-text)]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

      {/* Object Selector List */}
      <div
        className="flex-1 bg-[var(--p-panel)] border-b border-[var(--p-border)] overflow-y-auto p-0.5"
        role="listbox"
        aria-label="Object Selector"
      >
        {displayedTypes.map((type) => {
          const def = DEVICE_MAP[type];
          if (!def) return null;
          const isSelected = activeDeviceType === type;
          return (
            <button
              key={type}
              type="button"
              role="option"
              aria-selected={isSelected}
              onClick={() => onSelectDeviceType(type)}
              className={`w-full text-left px-1.5 py-0.5 text-[11px] font-mono-tabular flex items-center justify-between border border-transparent ${
                isSelected
                  ? 'bg-[var(--p-accent)] text-white font-semibold'
                  : 'text-[var(--p-text)] hover:bg-[var(--p-panel-hover)]'
              }`}
            >
              <span className="truncate">{def.name}</span>
              <span className={`text-[9px] ml-1 shrink-0 ${isSelected ? 'text-white/80' : 'text-[var(--p-text-muted)]'}`}>
                {def.library}
              </span>
            </button>
          );
        })}
      </div>

      {/* Compact Active Symbol Preview Strip */}
      <div
        className="h-[60px] border-b border-[var(--p-border)] flex items-center justify-center px-2 relative"
        style={{ backgroundColor: theme.canvas.sheetBg }}
      >
        {activeDef ? (
          <>
            <div
              className="w-16 h-12 flex items-center justify-center"
              style={{
                transform: `rotate(${placementRotation}deg) scaleX(${placementMirrorX ? -1 : 1}) scaleY(${placementMirrorY ? -1 : 1})`,
                transition: 'transform 100ms ease',
              }}
            >
              <DeviceSymbolSvg device={activeDef} />
            </div>
            <span className="absolute bottom-0.5 right-1 text-[9px] font-mono-tabular text-[var(--p-text-muted)]">
              {placementRotation}°{placementMirrorX ? ' MX' : ''}
              {placementMirrorY ? ' MY' : ''}
            </span>
          </>
        ) : (
          <span className="text-[10px] text-[var(--p-text-muted)]">No device selected</span>
        )}
      </div>

      {/* Bottom Orientation Controls */}
      <div className="px-1 py-1 bg-[var(--p-chrome-alt)] flex items-center justify-between gap-1">
        <button
          type="button"
          onClick={onRotateCW}
          title="Rotate Clockwise (+)"
          aria-label="Rotate Clockwise 90"
          className="proteus-tool-btn flex-1 py-1 bg-[var(--p-panel)] border border-[var(--p-border)] rounded-xs flex items-center justify-center text-[var(--p-accent)]"
        >
          <RotateCw className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={onRotateCCW}
          title="Rotate Anti-Clockwise (-)"
          aria-label="Rotate Anti-Clockwise 90"
          className="proteus-tool-btn flex-1 py-1 bg-[var(--p-panel)] border border-[var(--p-border)] rounded-xs flex items-center justify-center text-[var(--p-accent)]"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={onMirrorX}
          title="Mirror Horizontally (X)"
          aria-label="X-Mirror"
          className={`proteus-tool-btn flex-1 py-1 bg-[var(--p-panel)] border border-[var(--p-border)] rounded-xs flex items-center justify-center text-[var(--p-text)] ${
            placementMirrorX ? 'active' : ''
          }`}
        >
          <FlipHorizontal2 className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={onMirrorY}
          title="Mirror Vertically (Y)"
          aria-label="Y-Mirror"
          className={`proteus-tool-btn flex-1 py-1 bg-[var(--p-panel)] border border-[var(--p-border)] rounded-xs flex items-center justify-center text-[var(--p-text)] ${
            placementMirrorY ? 'active' : ''
          }`}
        >
          <FlipVertical2 className="w-3.5 h-3.5" />
        </button>
      </div>
      </aside>
    </>
  );
};
