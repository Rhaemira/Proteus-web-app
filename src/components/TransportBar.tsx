import React from 'react';
import { Pause, Play, SkipForward, Square } from 'lucide-react';
import { SimulationStatus, ToolMode } from '../types/proteus';
import { formatProteusCoord } from '../utils/geometry';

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
}

function formatSimTime(ms: number): string {
  const totalSec = Math.floor(ms / 1000);
  const hours = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const centis = Math.floor((ms % 1000) / 10);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(hours)}:${pad(mins)}:${pad(secs)}.${pad(centis)}`;
}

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
}) => {
  return (
    <footer className="h-8 shrink-0 bg-[#e6e8ed] border-t border-[#9da3ae] flex items-center justify-between px-1.5 text-[11px] select-none z-20">
      {/* Iconic Proteus Bottom-Left VCR Simulation Controls */}
      <div className="flex items-center gap-2">
        <div className="flex items-center bg-[#dfe2e8] border border-[#adb4c0] p-0.5 gap-0.5 rounded-xs" role="group" aria-label="Simulation Transport Controls">
          <button
            type="button"
            onClick={onPlay}
            disabled={simStatus === 'running'}
            title="Run Simulation (F12)"
            aria-label="Play Simulation"
            className={`w-6 h-5 flex items-center justify-center border rounded-xs transition-colors ${
              simStatus === 'running'
                ? 'bg-[#bbf7d0] border-[#16a34a]'
                : 'bg-[#f8fafc] border-[#cbd5e1] hover:bg-[#dce7f7] hover:border-[#4a7ec7]'
            }`}
          >
            <Play className="w-3.5 h-3.5 text-[#15803d] fill-[#15803d]" />
          </button>
          <button
            type="button"
            onClick={onStep}
            title="Step Simulation Frame"
            aria-label="Step Simulation"
            className="w-6 h-5 flex items-center justify-center bg-[#f8fafc] border border-[#cbd5e1] hover:bg-[#dce7f7] hover:border-[#4a7ec7] rounded-xs"
          >
            <SkipForward className="w-3.5 h-3.5 text-[#1d4ed8]" />
          </button>
          <button
            type="button"
            onClick={onPause}
            disabled={simStatus !== 'running'}
            title="Pause Simulation"
            aria-label="Pause Simulation"
            className={`w-6 h-5 flex items-center justify-center border rounded-xs disabled:opacity-40 ${
              simStatus === 'paused'
                ? 'bg-[#fef08a] border-[#ca8a04]'
                : 'bg-[#f8fafc] border-[#cbd5e1] hover:bg-[#dce7f7] hover:border-[#4a7ec7]'
            }`}
          >
            <Pause className="w-3.5 h-3.5 text-[#b45309]" />
          </button>
          <button
            type="button"
            onClick={onStop}
            disabled={simStatus === 'stopped'}
            title="Stop Simulation"
            aria-label="Stop Simulation"
            className="w-6 h-5 flex items-center justify-center bg-[#f8fafc] border border-[#cbd5e1] hover:bg-[#fee2e2] hover:border-[#dc2626] rounded-xs disabled:opacity-40"
          >
            <Square className="w-3 h-3 text-[#b91c1c] fill-[#b91c1c]" />
          </button>
        </div>

        {/* Simulation Clock Readout */}
        <div
          data-testid="sim-status-readout"
          className="px-2 py-0.5 bg-[#f4f5f7] border border-[#cbd5e1] font-mono-tabular text-[11px] flex items-center gap-1.5 min-w-[195px]"
        >
          <span
            className={`font-semibold ${
              simStatus === 'running'
                ? 'text-[#15803d]'
                : simStatus === 'paused'
                ? 'text-[#b45309]'
                : 'text-[#475569]'
            }`}
          >
            {simStatus === 'running' ? 'ANIMATING:' : simStatus === 'paused' ? 'PAUSED:' : 'STOPPED:'}
          </span>
          <span className="text-[#0f172a]">{formatSimTime(simTimeMs)}</span>
        </div>

        {/* Contextual Hint */}
        <span className="text-[#334155] truncate max-w-[440px] hidden md:inline">
          {statusMessage}
        </span>
      </div>

      {/* Right Status Cells: Counts, Active Mode, Zoom %, Coordinates in Proteus thou */}
      <div className="flex items-center gap-1.5 font-mono-tabular text-[11px]">
        {typeof partCount === 'number' && typeof wireCount === 'number' && (
          <span className="px-2 py-0.5 bg-[#f4f5f7] border border-[#cbd5e1] text-[#334155] text-[10px] hidden lg:inline">
            Parts: {partCount} | Wires: {wireCount}
          </span>
        )}
        <span className="px-2 py-0.5 bg-[#f4f5f7] border border-[#cbd5e1] text-[#334155] uppercase text-[10px]">
          {activeMode.replace('_', ' ')}
        </span>
        <span className="px-2 py-0.5 bg-[#f4f5f7] border border-[#cbd5e1] text-[#1e293b] min-w-[54px] text-center">
          {Math.round(zoom * 100)}%
        </span>
        <span
          data-testid="coord-readout"
          className="px-2 py-0.5 bg-[#f4f5f7] border border-[#cbd5e1] text-[#0f172a] min-w-[148px] text-right"
        >
          {formatProteusCoord(cursorCoord.x)}, {formatProteusCoord(cursorCoord.y)}
        </span>
      </div>
    </footer>
  );
};
