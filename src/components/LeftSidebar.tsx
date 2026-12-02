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
}) => {
  const overviewRef = useRef<HTMLCanvasElement>(null);
  const draggingOverview = useRef(false);

  // Determine Object Selector list depending on active Mode (authentic Proteus behavior!)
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

  // Render Overview Window live miniature map
  useEffect(() => {
    const canvas = overviewRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Sheet background
    ctx.fillStyle = '#f8f7eb';
    ctx.fillRect(0, 0, w, h);

    // Sheet blue border
    ctx.strokeStyle = '#000080';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    const worldToMini = (wx: number, wy: number) => ({
      x: ((wx + SHEET_HALF_W) / (SHEET_HALF_W * 2)) * (w - 12) + 6,
      y: ((wy + SHEET_HALF_H) / (SHEET_HALF_H * 2)) * (h - 12) + 6,
    });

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
      ctx.fillStyle = '#ffffb0';
      ctx.strokeStyle = '#800000';
      ctx.lineWidth = 1;
      ctx.fillRect(p1.x, p1.y, Math.max(3, p2.x - p1.x), Math.max(3, p2.y - p1.y));
      ctx.strokeRect(p1.x, p1.y, Math.max(3, p2.x - p1.x), Math.max(3, p2.y - p1.y));
    }

    // Viewport rectangle
    if (viewport.width > 0 && viewport.height > 0) {
      const scalePxPerTh = 0.2 * viewport.zoom;
      const halfWorldW = viewport.width / 2 / scalePxPerTh;
      const halfWorldH = viewport.height / 2 / scalePxPerTh;
      const tl = worldToMini(viewport.panX - halfWorldW, viewport.panY - halfWorldH);
      const br = worldToMini(viewport.panX + halfWorldW, viewport.panY + halfWorldH);

      ctx.strokeStyle = '#1d4ed8';
      ctx.lineWidth = 1.5;
      ctx.fillStyle = 'rgba(37, 99, 235, 0.12)';
      const rx = Math.max(2, tl.x);
      const ry = Math.max(2, tl.y);
      const rw = Math.min(w - 4, br.x) - rx;
      const rh = Math.min(h - 4, br.y) - ry;
      if (rw > 2 && rh > 2) {
        ctx.fillRect(rx, ry, rw, rh);
        ctx.strokeRect(rx, ry, rw, rh);
      }
    }
  }, [components, wires, viewport]);

  const handleOverviewPointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = overviewRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const nx = (e.clientX - rect.left - 6) / (rect.width - 12);
    const ny = (e.clientY - rect.top - 6) / (rect.height - 12);
    const wx = (Math.max(0, Math.min(1, nx)) - 0.5) * SHEET_HALF_W * 2;
    const wy = (Math.max(0, Math.min(1, ny)) - 0.5) * SHEET_HALF_H * 2;
    onPanTo(wx, wy);
  };

  const activeDef = activeDeviceType ? DEVICE_MAP[activeDeviceType] : null;

  return (
    <aside
      aria-label="Overview and Object Selector"
      className="w-[218px] shrink-0 bg-[#eceef2] border-r border-[#9da3ae] flex flex-col overflow-hidden z-10"
    >
      {/* Overview Window */}
      <div className="p-1.5 border-b border-[#b8bec8]">
        <div className="text-[10px] font-semibold text-[#334155] mb-1 px-0.5 flex items-center justify-between">
          <span>Overview Window</span>
          <span className="font-mono-tabular text-[9px] text-[#64748b]">A4 Sheet</span>
        </div>
        <div className="bg-white border border-[#8c929d] p-0.5">
          <canvas
            ref={overviewRef}
            width={200}
            height={138}
            onPointerDown={(e) => {
              draggingOverview.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              handleOverviewPointer(e);
            }}
            onPointerMove={(e) => {
              if (draggingOverview.current) handleOverviewPointer(e);
            }}
            onPointerUp={() => {
              draggingOverview.current = false;
            }}
            className="w-full h-[138px] block cursor-crosshair"
            title="Click or drag to pan schematic sheet"
          />
        </div>
      </div>

      {/* Object Selector Header + P/L Buttons */}
      <div className="px-1.5 pt-1.5 pb-1 flex items-center justify-between border-b border-[#cbd5e1] bg-[#e2e5eb]">
        <span className="text-[11px] font-bold text-[#1e293b] tracking-tight">{listTitle}</span>
        <div className="flex items-center gap-1">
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
      </div>

      {/* Object Selector List */}
      <div className="flex-1 bg-white border-b border-[#9da3ae] overflow-y-auto p-0.5" role="listbox" aria-label="Object Selector">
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
              className={`w-full text-left px-2 py-1 text-[11px] font-mono-tabular flex items-center justify-between border border-transparent ${
                isSelected
                  ? 'bg-[#2563eb] text-white font-semibold'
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

      {/* Active Object Preview Box */}
      <div className="h-[92px] bg-[#f8f7eb] border-b border-[#b8bec8] flex items-center justify-center p-2 relative">
        {activeDef ? (
          <>
            <div className="w-20 h-16 flex items-center justify-center" style={{
              transform: `rotate(${placementRotation}deg) scaleX(${placementMirrorX ? -1 : 1}) scaleY(${placementMirrorY ? -1 : 1})`,
              transition: 'transform 120ms ease',
            }}>
              <DeviceSymbolSvg device={activeDef} />
            </div>
            <span className="absolute bottom-1 right-1.5 text-[9px] font-mono-tabular text-[#475569]">
              {placementRotation}°{placementMirrorX ? ' MX' : ''}{placementMirrorY ? ' MY' : ''}
            </span>
          </>
        ) : (
          <span className="text-[10px] text-[#64748b]">Select a device to place</span>
        )}
      </div>

      {/* Orientation Toolbar */}
      <div className="px-1.5 py-1.5 bg-[#e6e8ed] flex items-center justify-between gap-1">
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
