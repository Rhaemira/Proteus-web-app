import React, { useEffect, useRef } from 'react';
import { FlipHorizontal2, FlipVertical2, RotateCcw, RotateCw } from 'lucide-react';
import { DEVICE_MAP } from '../data/deviceLibrary';
import { PlacedComponent, Rotation, ToolMode, Wire } from '../types/proteus';
import { getComponentBounds, SHEET_HALF_H, SHEET_HALF_W } from '../utils/geometry';
import { DeviceSymbolSvg } from './DeviceSymbolSvg';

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
}) => {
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
      ? ['DCLOCK', 'GEN_DC', 'GEN_DPULSE', 'GEN_DPATTERN']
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
    ctx.fillStyle = '#d4d6dc';
    ctx.fillRect(0, 0, cssW, cssH);

    const { mapScale, drawW, drawH, offX, offY } = getOverviewLayout(cssW, cssH);
    const worldToMini = (wx: number, wy: number) => ({
      x: offX + (wx + SHEET_HALF_W) * mapScale,
      y: offY + (wy + SHEET_HALF_H) * mapScale,
    });

    // Warm ISIS sheet background inside Overview Window
    ctx.fillStyle = '#e8e7d6';
    ctx.fillRect(offX, offY, drawW, drawH);

    // Subtle origin horizontal line like Proteus 8
    const origY = worldToMini(0, 0).y;
    ctx.strokeStyle = 'rgba(37, 99, 235, 0.28)';
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.moveTo(offX, origY);
    ctx.lineTo(offX + drawW, origY);
    ctx.stroke();

    // Sheet blue border + miniature title block
    ctx.strokeStyle = '#000090';
    ctx.lineWidth = 1;
    ctx.strokeRect(offX + 0.5, offY + 0.5, drawW - 1, drawH - 1);
    const tbW = 2400 * mapScale;
    const tbH = 560 * mapScale;
    ctx.strokeRect(offX + drawW - tbW - 2, offY + drawH - tbH - 2, tbW, tbH);

    // Wires
    ctx.strokeStyle = '#007000';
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
      ctx.fillStyle = '#ffffc0';
      ctx.strokeStyle = '#800000';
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
        ctx.fillStyle = 'rgba(0, 180, 0, 0.06)';
        ctx.fillRect(rx, ry, rw, rh);
        ctx.strokeStyle = '#00b400';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(rx, ry, rw, rh);
      }
    }

    ctx.restore();
  }, [components, wires, viewport]);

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
    <aside
      aria-label="Overview and Object Selector"
      className="w-[196px] shrink-0 bg-[#eceef2] border-r border-[#9da3ae] flex flex-col overflow-hidden z-10"
    >
      {/* Authentic Proteus 8 Sunken Overview Window (no bloated title bar) */}
      <div className="p-1 border-b border-[#b8bec8] bg-[#e4e6eb]">
        <div className="border border-[#8c929d] bg-[#e8e7d6] shadow-[inset_1px_1px_2px_rgba(0,0,0,0.12)]">
          <canvas
            ref={overviewRef}
            onPointerDown={handleOverviewPointerDown}
            onPointerMove={handleOverviewPointerMove}
            onPointerUp={() => {
              dragStateRef.current.active = false;
            }}
            className="w-full h-[124px] block cursor-move"
            title="Overview Window — Click or drag green box to pan, scroll to zoom"
            aria-label="Overview Window"
          />
        </div>
      </div>

      {/* Authentic Proteus [P] [L] DEVICES Bar (P/L buttons on left like Proteus 8) */}
      <div className="px-1.5 py-1 flex items-center gap-1.5 border-b border-[#b8bec8] bg-[#e4e6eb]">
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={onOpenPickDevices}
            title="Pick Devices from Library (P)"
            aria-label="Pick Devices P"
            className="w-5 h-5 bg-[#f8fafc] border border-[#8c929d] hover:bg-[#dce7f7] hover:border-[#4a7ec7] text-[10px] font-bold text-[#1e3a8a] flex items-center justify-center rounded-xs"
          >
            P
          </button>
          <button
            type="button"
            onClick={onOpenPickDevices}
            title="Browse Component Libraries"
            aria-label="Browse Libraries L"
            className="w-5 h-5 bg-[#f8fafc] border border-[#8c929d] hover:bg-[#dce7f7] hover:border-[#4a7ec7] text-[10px] font-bold text-[#334155] flex items-center justify-center rounded-xs"
          >
            L
          </button>
        </div>
        <span className="text-[11px] font-bold text-[#1e293b] tracking-tight">{listTitle}</span>
      </div>

      {/* Object Selector List */}
      <div
        className="flex-1 bg-white border-b border-[#9da3ae] overflow-y-auto p-0.5"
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
                  ? 'bg-[#0078d7] text-white font-semibold'
                  : 'text-[#111827] hover:bg-[#e5eefb]'
              }`}
            >
              <span className="truncate">{def.name}</span>
              <span className={`text-[9px] ml-1 shrink-0 ${isSelected ? 'text-blue-100' : 'text-[#64748b]'}`}>
                {def.library}
              </span>
            </button>
          );
        })}
      </div>

      {/* Compact Active Symbol Preview Strip */}
      <div className="h-[60px] bg-[#e8e7d6] border-b border-[#b8bec8] flex items-center justify-center px-2 relative">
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
            <span className="absolute bottom-0.5 right-1 text-[9px] font-mono-tabular text-[#475569]">
              {placementRotation}°{placementMirrorX ? ' MX' : ''}
              {placementMirrorY ? ' MY' : ''}
            </span>
          </>
        ) : (
          <span className="text-[10px] text-[#64748b]">No device selected</span>
        )}
      </div>

      {/* Bottom Orientation Controls (matching Proteus 8 bottom-left icons) */}
      <div className="px-1 py-1 bg-[#e4e6eb] flex items-center justify-between gap-1">
        <button
          type="button"
          onClick={onRotateCW}
          title="Rotate Clockwise (+)"
          aria-label="Rotate Clockwise 90"
          className="proteus-tool-btn flex-1 py-1 bg-[#f8fafc] border border-[#b8bec8] rounded-xs flex items-center justify-center"
        >
          <RotateCw className="w-3.5 h-3.5 text-[#1e3a8a]" />
        </button>
        <button
          type="button"
          onClick={onRotateCCW}
          title="Rotate Anti-Clockwise (-)"
          aria-label="Rotate Anti-Clockwise 90"
          className="proteus-tool-btn flex-1 py-1 bg-[#f8fafc] border border-[#b8bec8] rounded-xs flex items-center justify-center"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#1e3a8a]" />
        </button>
        <button
          type="button"
          onClick={onMirrorX}
          title="Mirror Horizontally (X)"
          aria-label="X-Mirror"
          className={`proteus-tool-btn flex-1 py-1 bg-[#f8fafc] border border-[#b8bec8] rounded-xs flex items-center justify-center ${
            placementMirrorX ? 'active' : ''
          }`}
        >
          <FlipHorizontal2 className="w-3.5 h-3.5 text-[#334155]" />
        </button>
        <button
          type="button"
          onClick={onMirrorY}
          title="Mirror Vertically (Y)"
          aria-label="Y-Mirror"
          className={`proteus-tool-btn flex-1 py-1 bg-[#f8fafc] border border-[#b8bec8] rounded-xs flex items-center justify-center ${
            placementMirrorY ? 'active' : ''
          }`}
        >
          <FlipVertical2 className="w-3.5 h-3.5 text-[#334155]" />
        </button>
      </div>
    </aside>
  );
};
