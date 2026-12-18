import React, { useEffect, useRef, useState } from 'react';
import { ChevronUp, Pause, Play, SkipForward, Square } from 'lucide-react';
import { SimulationStatus, ToolMode } from '../types/proteus';
import { formatProteusCoord } from '../utils/geometry';
import { useTheme } from '../context/ThemeContext';

interface TransportBarProps {
  simStatus: SimulationStatus;
  simTimeMs: number;
  cursorCoord: { x: number; y: number };
  zoom: number;
  activeMode: ToolMode;
  statusMessage: string;
  partCount?: number;
  wireCount?: number;
  onPlay: () => void;
  onStep: () => void;
  onPause: () => void;
  onStop: () => void;
  onSetZoom?: (zoom: number) => void;
  onZoomFit?: () => void;
}

function formatSimTime(ms: number): string {
  const totalSec = Math.floor(ms / 1000);
  const hours = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const micros = Math.floor((ms % 1000) * 1000);
  const pad2 = (n: number) => String(n).padStart(2, '0');
  const pad6 = (n: number) => String(n).padStart(6, '0');
  return `${pad2(hours)}:${pad2(mins)}:${pad2(secs)}.${pad6(micros)}`;
}

const ZOOM_PRESETS = [0.25, 0.5, 0.75, 1.0, 1.5, 2.0];

export const TransportBar: React.FC<TransportBarProps> = ({
  simStatus,
  simTimeMs,
  cursorCoord,
  zoom,
  activeMode,
  statusMessage,
  partCount,
  wireCount,
  onPlay,
  onStep,
  onPause,
  onStop,
  onSetZoom,
  onZoomFit,
}) => {
  const { theme } = useTheme();
  const isDark = theme.mode === 'dark';
  const [zoomMenuOpen, setZoomMenuOpen] = useState(false);
  const zoomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!zoomMenuOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (zoomRef.current && !zoomRef.current.contains(e.target as Node)) {
        setZoomMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', onOutside);
    return () => window.removeEventListener('mousedown', onOutside);
  }, [zoomMenuOpen]);

  return (
    <footer className="h-10 md:h-8 shrink-0 bg-[var(--p-chrome)] border-t border-[var(--p-border)] flex items-center justify-between gap-1.5 px-1.5 text-[11px] select-none z-20 overflow-hidden">
      {/* Iconic Proteus Bottom-Left VCR Simulation Controls */}
      <div className="flex items-center gap-1.5 md:gap-2 min-w-0 flex-1">
        <div
          className="flex items-center bg-[var(--p-chrome-alt)] border border-[var(--p-border)] p-0.5 gap-0.5 rounded-xs shrink-0"
          role="group"
          aria-label="Simulation Transport Controls"
        >
          <button
            type="button"
            onClick={onPlay}
            disabled={simStatus === 'running'}
            title="Run Simulation (F12)"
            aria-label="Play Simulation"
            className={`w-7 h-7 md:w-6 md:h-5 flex items-center justify-center border rounded-xs transition-colors ${
              simStatus === 'running'
                ? 'bg-emerald-500/25 border-emerald-500'
                : 'bg-[var(--p-panel)] border-[var(--p-border-soft)] hover:bg-[var(--p-accent-hover)] hover:border-[var(--p-accent-border)]'
            }`}
          >
            <Play className={`w-3.5 h-3.5 ${isDark ? 'text-emerald-400 fill-emerald-400' : 'text-[#15803d] fill-[#15803d]'}`} />
          </button>
          <button
            type="button"
            onClick={onStep}
            title="Step Simulation Frame"
            aria-label="Step Simulation"
            className="w-7 h-7 md:w-6 md:h-5 flex items-center justify-center bg-[var(--p-panel)] border border-[var(--p-border-soft)] hover:bg-[var(--p-accent-hover)] hover:border-[var(--p-accent-border)] rounded-xs"
          >
            <SkipForward className={`w-3.5 h-3.5 ${isDark ? 'text-sky-400' : 'text-[#1d4ed8]'}`} />
          </button>
          <button
            type="button"
            onClick={onPause}
            disabled={simStatus !== 'running'}
            title="Pause Simulation"
            aria-label="Pause Simulation"
            className={`w-7 h-7 md:w-6 md:h-5 flex items-center justify-center border rounded-xs disabled:opacity-40 ${
              simStatus === 'paused'
                ? 'bg-amber-400/25 border-amber-500'
                : 'bg-[var(--p-panel)] border-[var(--p-border-soft)] hover:bg-[var(--p-accent-hover)] hover:border-[var(--p-accent-border)]'
            }`}
          >
            <Pause className={`w-3.5 h-3.5 ${isDark ? 'text-amber-400' : 'text-[#b45309]'}`} />
          </button>
          <button
            type="button"
            onClick={onStop}
            disabled={simStatus === 'stopped'}
            title="Stop Simulation"
            aria-label="Stop Simulation"
            className="w-7 h-7 md:w-6 md:h-5 flex items-center justify-center bg-[var(--p-panel)] border border-[var(--p-border-soft)] hover:bg-rose-500/20 hover:border-rose-500 rounded-xs disabled:opacity-40"
          >
            <Square className={`w-3 h-3 ${isDark ? 'text-rose-400 fill-rose-400' : 'text-[#b91c1c] fill-[#b91c1c]'}`} />
          </button>
        </div>

        {/* Simulation Clock Readout */}
        <div
          data-testid="sim-status-readout"
          className="px-1.5 md:px-2 py-0.5 bg-[var(--p-panel-subtle)] border border-[var(--p-border-soft)] font-mono-tabular text-[10px] md:text-[11px] flex items-center gap-1 md:gap-1.5 min-w-0 md:min-w-[195px] md:shrink-0 truncate"
        >
          <span
            className={`font-semibold shrink-0 ${
              simStatus === 'running'
                ? isDark ? 'text-emerald-400' : 'text-[#15803d]'
                : simStatus === 'paused'
                ? isDark ? 'text-amber-400' : 'text-[#b45309]'
                : 'text-[var(--p-text-muted)]'
            }`}
          >
            {simStatus === 'running' ? 'ANIMATING:' : simStatus === 'paused' ? 'PAUSED:' : 'STOPPED:'}
          </span>
          <span className="text-[var(--p-text)] truncate">
            {formatSimTime(simTimeMs)}
            {simStatus === 'running' ? <span className="hidden md:inline"> (CPU load 1%)</span> : ''}
          </span>
        </div>

        {/* Contextual Hint */}
        <span className="text-[var(--p-text-muted)] truncate max-w-[440px] hidden lg:inline">
          {statusMessage}
        </span>
      </div>

      {/* Right Status Cells: Counts, Active Mode, Zoom % Presets, Coordinates in Proteus thou */}
      <div className="flex items-center gap-1.5 font-mono-tabular text-[11px] shrink-0">
        {typeof partCount === 'number' && typeof wireCount === 'number' && (
          <span className="px-2 py-0.5 bg-[var(--p-panel-subtle)] border border-[var(--p-border-soft)] text-[var(--p-text-muted)] text-[10px] hidden lg:inline">
            Parts: {partCount} | Wires: {wireCount}
          </span>
        )}
        <span className="hidden sm:inline px-2 py-0.5 bg-[var(--p-panel-subtle)] border border-[var(--p-border-soft)] text-[var(--p-text-muted)] uppercase text-[10px]">
          {activeMode.replace('_', ' ')}
        </span>

        {/* Interactive Zoom Preset Dropdown */}
        <div ref={zoomRef} className="relative">
          <button
            type="button"
            onClick={() => setZoomMenuOpen((o) => !o)}
            title="Click to choose zoom level or Fit Sheet"
            aria-label={`Zoom ${Math.round(zoom * 100)}%`}
            aria-expanded={zoomMenuOpen}
            className="px-1.5 md:px-2 py-1 md:py-0.5 bg-[var(--p-panel-subtle)] border border-[var(--p-border-soft)] hover:border-[var(--p-accent-border)] text-[var(--p-text)] min-w-[54px] md:min-w-[62px] flex items-center justify-center gap-0.5"
          >
            <span>{Math.round(zoom * 100)}%</span>
            <ChevronUp className="w-3 h-3 opacity-60" />
          </button>
          {zoomMenuOpen && (
            <div
              role="menu"
              aria-label="Zoom Presets"
              className="absolute right-0 bottom-full mb-1 w-[138px] bg-[var(--p-chrome)] border border-[var(--p-border)] proteus-dialog-shadow py-1 z-50"
            >
              {onZoomFit && (
                <>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      onZoomFit();
                      setZoomMenuOpen(false);
                    }}
                    className="w-full px-2.5 py-1.5 md:py-1 text-left text-[11px] text-[var(--p-text)] hover:bg-[var(--p-accent)] hover:text-white flex items-center justify-between"
                  >
                    <span>Fit Sheet</span>
                    <span className="text-[10px] opacity-75">F8</span>
                  </button>
                  <div className="my-1 border-t border-[var(--p-border-soft)]" />
                </>
              )}
              {ZOOM_PRESETS.map((z) => (
                <button
                  key={z}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onSetZoom?.(z);
                    setZoomMenuOpen(false);
                  }}
                  className={`w-full px-2.5 py-1.5 md:py-1 text-left text-[11px] hover:bg-[var(--p-accent)] hover:text-white ${
                    Math.abs(zoom - z) < 0.04 ? 'font-bold text-[var(--p-accent)]' : 'text-[var(--p-text)]'
                  }`}
                >
                  {Math.round(z * 100)}%
                </button>
              ))}
            </div>
          )}
        </div>

        <span
          data-testid="coord-readout"
          className="hidden md:inline-block px-2 py-0.5 bg-[var(--p-panel-subtle)] border border-[var(--p-border-soft)] text-[var(--p-text)] min-w-[148px] text-right"
        >
          {formatProteusCoord(cursorCoord.x)}, {formatProteusCoord(cursorCoord.y)}
        </span>
      </div>
    </footer>
  );
};
