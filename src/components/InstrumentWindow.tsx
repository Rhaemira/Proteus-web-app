import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { PlacedComponent, SimulationSnapshot } from '../types/proteus';
import { getDeviceDef } from '../data/deviceLibrary';
import { pinKey } from '../engine/logicSim';

interface InstrumentWindowProps {
  instrument: PlacedComponent;
  simSnapshot: SimulationSnapshot | null;
  onUpdateComponentState?: (componentId: string, statePatch: NonNullable<PlacedComponent['state']>) => void;
  onClearInstrumentLogs?: (componentId: string) => void;
  onClose: () => void;
}

const CHANNEL_COLORS = ['#facc15', '#38bdf8', '#f472b6', '#4ade80', '#fb923c', '#a78bfa', '#2dd4bf', '#f87171'];

export const InstrumentWindow: React.FC<InstrumentWindowProps> = ({
  instrument,
  simSnapshot,
  onUpdateComponentState,
  onClearInstrumentLogs,
  onClose,
}) => {
  const isWaveform =
    instrument.deviceType === 'OSCILLOSCOPE' || instrument.deviceType === 'LOGIC_ANALYSER';
  const isScope = instrument.deviceType === 'OSCILLOSCOPE';
  const def = getDeviceDef(instrument.deviceType);
  const pins = def?.pins ?? [];

  const [pos, setPos] = useState(() => {
    const isSmall = typeof window !== 'undefined' && window.innerWidth < 768;
    if (isSmall) {
      return { x: 8, y: 96 };
    }
    return {
      x: 280 + Math.floor(Math.random() * 60),
      y: 120 + Math.floor(Math.random() * 40),
    };
  });
  const [enabledChannels, setEnabledChannels] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(pins.map((p) => [p.id, true]))
  );
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragRef = useRef<{ dx: number; dy: number } | null>(null);

  useEffect(() => {
    if (!isWaveform) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = isScope ? '#071b14' : '#0b1120';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = isScope ? 'rgba(52, 211, 153, 0.2)' : 'rgba(148, 163, 184, 0.16)';
    ctx.lineWidth = 1;
    const cols = 10;
    const rows = isScope ? 8 : Math.max(1, pins.length);
    for (let i = 1; i < cols; i++) {
      const gx = (w / cols) * i;
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, h);
      ctx.stroke();
    }
    for (let j = 1; j < rows; j++) {
      const gy = (h / rows) * j;
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(w, gy);
      ctx.stroke();
    }

    const history = simSnapshot?.traceHistory ?? [];
    if (history.length < 2) {
      ctx.fillStyle = '#94a3b8';
      ctx.font = '12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Run simulation to capture live digital waveforms', w / 2, h / 2);
      return;
    }

    const activePins = pins.filter((p) => enabledChannels[p.id]);
    const slotH = h / Math.max(1, activePins.length);

    activePins.forEach((pin, idx) => {
      const color = CHANNEL_COLORS[idx % CHANNEL_COLORS.length];
      const baseLow = slotH * (idx + 0.78);
      const baseHigh = slotH * (idx + 0.22);

      ctx.fillStyle = color;
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(pin.name, 6, baseHigh + 2);

      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();

      const maxSamples = Math.min(history.length, 100);
      const startIdx = history.length - maxSamples;
      let prevY = baseLow;

      for (let i = 0; i < maxSamples; i++) {
        const sample = history[startIdx + i];
        const lvl = sample.pinLevels[pinKey(instrument.id, pin.id)];
        const x = 36 + ((w - 44) * i) / Math.max(1, maxSamples - 1);
        const y = lvl === 1 ? baseHigh : lvl === 0 ? baseLow : (baseLow + baseHigh) / 2;
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, prevY);
          ctx.lineTo(x, y);
        }
        prevY = y;
      }
      ctx.stroke();
    });
  }, [enabledChannels, instrument.id, isScope, isWaveform, pins, simSnapshot]);

  const mem = simSnapshot?.componentMemory[instrument.id] ?? {};
  const patternWord = instrument.state?.patternOutputs ?? 0;

  const titleLabel = (() => {
    switch (instrument.deviceType) {
      case 'OSCILLOSCOPE':
        return 'Digital Oscilloscope';
      case 'LOGIC_ANALYSER':
        return 'Digital Logic Analyser';
      case 'COUNTER_TIMER':
        return 'Counter Timer';
      case 'PATTERN_GENERATOR':
        return '8-Bit Pattern Generator';
      case 'DC_VOLTMETER':
        return 'DC Voltmeter';
      case 'DC_AMMETER':
        return 'DC Ammeter';
      case 'VIRTUAL_TERMINAL':
        return 'Virtual Terminal';
      case 'I2C_DEBUGGER':
        return 'I2C Protocol Debugger';
      default:
        return def?.name ?? 'Virtual Instrument';
    }
  })();

  return (
    <div
      style={{ left: pos.x, top: pos.y }}
      className={`fixed ${
        isWaveform ? 'w-[540px]' : 'w-[360px]'
      } max-w-[calc(100vw-16px)] bg-[#2a2f3a] border border-[#64748b] proteus-dialog-shadow text-white z-40 select-none`}
      role="dialog"
      aria-label={`${instrument.reference} ${titleLabel}`}
    >
      {/* Draggable Title Bar */}
      <div
        onPointerDown={(e) => {
          dragRef.current = { dx: e.clientX - pos.x, dy: e.clientY - pos.y };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (dragRef.current) {
            setPos({
              x: Math.max(8, Math.min((window.innerWidth || 1000) - 80, e.clientX - dragRef.current.dx)),
              y: Math.max(40, Math.min((window.innerHeight || 800) - 60, e.clientY - dragRef.current.dy)),
            });
          }
        }}
        onPointerUp={() => {
          dragRef.current = null;
        }}
        className="px-3 py-1.5 bg-[#1e2430] border-b border-[#475569] flex items-center justify-between cursor-move text-[11px] touch-none"
      >
        <span className="font-semibold tracking-wide">
          {titleLabel} — {instrument.reference}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${instrument.reference}`}
          className="p-0.5 text-slate-300 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Body by Instrument Type */}
      {isWaveform && (
        <div className="p-2.5 space-y-2">
          <canvas
            ref={canvasRef}
            width={516}
            height={isScope ? 250 : 280}
            className="w-full block border border-[#475569]"
          />

          <div className="flex items-center justify-between gap-2 text-[10px] font-mono-tabular">
            <div className="flex flex-wrap items-center gap-1">
              {pins.map((pin, idx) => {
                const active = enabledChannels[pin.id];
                const col = CHANNEL_COLORS[idx % CHANNEL_COLORS.length];
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() =>
                      setEnabledChannels((prev) => ({ ...prev, [pin.id]: !prev[pin.id] }))
                    }
                    style={{ borderColor: active ? col : '#475569', color: active ? col : '#94a3b8' }}
                    className="px-2 py-0.5 bg-[#1e2430] border rounded-xs"
                  >
                    {pin.name}
                  </button>
                );
              })}
            </div>
            <span className="text-slate-300 whitespace-nowrap">
              {simSnapshot ? `${(simSnapshot.simTimeMs / 1000).toFixed(2)}s` : '0.00s'}
            </span>
          </div>
        </div>
      )}

      {instrument.deviceType === 'COUNTER_TIMER' && (
        <div className="p-3 space-y-2.5">
          <div className="bg-[#071b14] border border-[#334155] p-3 font-mono-tabular">
            <div className="text-[10px] text-emerald-400/75 uppercase tracking-wider">
              Pulse Count (Rising Edge CLK)
            </div>
            <div className="text-2xl font-bold text-[#4ade80] tracking-widest mt-0.5">
              {String(mem.count ?? 0).padStart(6, '0')}
            </div>
            <div className="mt-2 pt-2 border-t border-emerald-900/60 flex items-center justify-between text-[11px]">
              <span className="text-emerald-300/80">Measured Frequency</span>
              <span className="font-bold text-amber-300">
                {((mem.hz10 ?? 0) / 10).toFixed(2)} Hz
              </span>
            </div>
          </div>
          <div className="text-[10px] text-slate-300 flex items-center justify-between font-mono-tabular">
            <span>
              CE: {simSnapshot?.pinLevels[pinKey(instrument.id, 'CE')] ?? '?'} | RST:{' '}
              {simSnapshot?.pinLevels[pinKey(instrument.id, 'RST')] ?? '?'}
            </span>
            <span>{simSnapshot ? `${(simSnapshot.simTimeMs / 1000).toFixed(2)}s` : '0.00s'}</span>
          </div>
        </div>
      )}

      {instrument.deviceType === 'PATTERN_GENERATOR' && (
        <div className="p-3 space-y-2.5">
          <div className="bg-[#0b1120] border border-[#475569] p-2.5 font-mono-tabular flex items-center justify-between">
            <div>
              <div className="text-[10px] text-slate-400">OUTPUT WORD</div>
              <div className="text-xl font-bold text-[#38bdf8]">
                0x{patternWord.toString(16).toUpperCase().padStart(2, '0')}
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] text-slate-400">DEC: {patternWord}</div>
              <div className="text-[12px] text-emerald-400">
                {patternWord.toString(2).padStart(8, '0')}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-8 gap-1">
            {[7, 6, 5, 4, 3, 2, 1, 0].map((bit) => {
              const isOn = (patternWord & (1 << bit)) !== 0;
              return (
                <button
                  key={bit}
                  type="button"
                  onClick={() =>
                    onUpdateComponentState?.(instrument.id, {
                      ...(instrument.state ?? {}),
                      patternOutputs: patternWord ^ (1 << bit),
                    })
                  }
                  className={`py-1.5 text-[10px] font-mono-tabular border rounded-xs flex flex-col items-center ${
                    isOn
                      ? 'bg-[#dc2626] border-[#fca5a5] text-white font-bold'
                      : 'bg-[#1e293b] border-[#475569] text-slate-300 hover:bg-[#334155]'
                  }`}
                >
                  <span>Q{bit}</span>
                  <span>{isOn ? '1' : '0'}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-2 text-[11px]">
            <button
              type="button"
              onClick={() =>
                onUpdateComponentState?.(instrument.id, {
                  ...(instrument.state ?? {}),
                  patternOutputs: (patternWord + 1) & 0xff,
                })
              }
              className="flex-1 py-1 bg-[#1e2430] border border-[#475569] hover:border-[#38bdf8] rounded-xs"
            >
              Step +1
            </button>
            <button
              type="button"
              onClick={() =>
                onUpdateComponentState?.(instrument.id, {
                  ...(instrument.state ?? {}),
                  patternOutputs: 0,
                })
              }
              className="px-3 py-1 bg-[#1e2430] border border-[#475569] hover:border-[#ef4444] rounded-xs flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" /> Clear
            </button>
          </div>
        </div>
      )}

      {(instrument.deviceType === 'DC_VOLTMETER' || instrument.deviceType === 'DC_AMMETER') && (
        <div className="p-3 space-y-2">
          <div className="bg-[#062018] border border-[#475569] p-4 font-mono-tabular text-center">
            <div className="text-[10px] text-emerald-300/80 uppercase tracking-wider mb-1">
              {instrument.deviceType === 'DC_VOLTMETER' ? 'DC Voltage (+ to -)' : 'DC Series Current'}
            </div>
            <div className="text-3xl font-bold text-[#facc15]">
              {instrument.deviceType === 'DC_VOLTMETER'
                ? `${((mem.mv ?? 0) / 1000) >= 0 ? '+' : ''}${((mem.mv ?? 0) / 1000).toFixed(2)} V`
                : `+${((mem.ua ?? 0) / 1000).toFixed(1)} mA`}
            </div>
          </div>
          <div className="text-[10px] text-slate-300 flex justify-between font-mono-tabular">
            <span>
              + : {simSnapshot?.pinLevels[pinKey(instrument.id, 'POS')] ?? '?'} | - :{' '}
              {simSnapshot?.pinLevels[pinKey(instrument.id, 'NEG')] ?? '?'}
            </span>
            <span>{simSnapshot ? 'LIVE' : 'STOPPED'}</span>
          </div>
        </div>
      )}

      {(instrument.deviceType === 'VIRTUAL_TERMINAL' ||
        instrument.deviceType === 'I2C_DEBUGGER') && (
        <div className="p-2.5 space-y-2">
          <div className="h-[190px] bg-[#041d1a] border border-[#334155] p-2 overflow-y-auto font-mono-tabular text-[11px] text-[#5eead4] space-y-0.5">
            {(simSnapshot?.terminalLogs?.[instrument.id] ?? []).length === 0 ? (
              <div className="text-slate-400 italic">
                Waiting for signal transitions on {instrument.reference}...
              </div>
            ) : (
              (simSnapshot?.terminalLogs?.[instrument.id] ?? []).map((line, i) => (
                <div key={i}>{line}</div>
              ))
            )}
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-300">
            <span>
              {(simSnapshot?.terminalLogs?.[instrument.id] ?? []).length} captured event(s)
            </span>
            <button
              type="button"
              onClick={() => onClearInstrumentLogs?.(instrument.id)}
              className="px-2 py-0.5 bg-[#1e2430] border border-[#475569] hover:border-white rounded-xs"
            >
              Clear Console
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
