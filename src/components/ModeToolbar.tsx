import React from 'react';
import {
  Activity,
  CircleDot,
  Cpu,
  Gauge,
  MousePointer,
  PlugZap,
  Tag,
  Type,
  Waves,
} from 'lucide-react';
import { ToolMode } from '../types/proteus';

interface ModeToolbarProps {
  activeMode: ToolMode;
  onModeChange: (mode: ToolMode) => void;
}

const MODES: { id: ToolMode; label: string; shortcut: string; icon: React.ReactNode }[] = [
  {
    id: 'selection',
    label: 'Selection Mode',
    shortcut: 'Esc',
    icon: <MousePointer className="w-4 h-4" />,
  },
  {
    id: 'component',
    label: 'Component Mode',
    shortcut: 'C',
    icon: <Cpu className="w-4 h-4" />,
  },
  {
    id: 'junction',
    label: 'Junction Dot Mode',
    shortcut: 'J',
    icon: <CircleDot className="w-4 h-4" />,
  },
  {
    id: 'wire_label',
    label: 'Wire Label Mode',
    shortcut: 'L',
    icon: <Tag className="w-4 h-4" />,
  },
  {
    id: 'terminal',
    label: 'Terminals Mode (VCC / GND / Ports)',
    shortcut: 'T',
    icon: <PlugZap className="w-4 h-4" />,
  },
  {
    id: 'generator',
    label: 'Generator Mode (Clock / DC / Pulse / Pattern)',
    shortcut: 'D',
    icon: <Waves className="w-4 h-4" />,
  },
  {
    id: 'probe',
    label: 'Probe Mode (Logic / Voltage)',
    shortcut: 'V',
    icon: <Gauge className="w-4 h-4" />,
  },
  {
    id: 'instrument',
    label: 'Virtual Instruments Mode',
    shortcut: 'I',
    icon: <Activity className="w-4 h-4" />,
  },
  {
    id: 'text',
    label: '2D Graphics Text Mode',
    shortcut: 'A',
    icon: <Type className="w-4 h-4" />,
  },
];

export const ModeToolbar: React.FC<ModeToolbarProps> = ({ activeMode, onModeChange }) => {
  return (
    <aside
      aria-label="Mode Selection Toolbar"
      className="w-9 shrink-0 bg-[var(--p-chrome)] border-r border-[var(--p-border)] flex flex-col items-center py-1.5 gap-1 z-20 overflow-y-auto proteus-no-scrollbar"
    >
      {MODES.map((m) => (
        <button
          key={m.id}
          type="button"
          onClick={() => onModeChange(m.id)}
          title={`${m.label} (${m.shortcut})`}
          aria-label={m.label}
          aria-pressed={activeMode === m.id}
          className={`proteus-tool-btn w-7 h-7 shrink-0 flex items-center justify-center rounded-xs ${
            activeMode === m.id ? 'active text-[var(--p-accent)]' : 'text-[var(--p-text-muted)] hover:text-[var(--p-text)]'
          }`}
        >
          {m.icon}
        </button>
      ))}
    </aside>
  );
};
