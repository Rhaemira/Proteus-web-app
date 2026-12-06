import React from 'react';
import { X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SHORTCUTS = [
  ['P', 'Open Pick Devices dialog'],
  ['Esc', 'Cancel active wire / switch to Selection Mode'],
  ['+', 'Rotate component clockwise (+90°)'],
  ['-', 'Rotate component counter-clockwise (-90°)'],
  ['X / Y', 'Mirror active or selected component'],
  ['G', 'Cycle grid display (Lines / Dots / Off)'],
  ['F5', 'Center sheet at cursor position'],
  ['F6 / F7 / F8', 'Zoom In (at cursor) / Zoom Out / Zoom Entire Sheet'],
  ['Shift + Drag', 'Zoom to Area marquee box'],
  ['F12', 'Start or Pause Live Simulation'],
  ['Del / Backspace', 'Delete selected component, wire, or junction'],
  ['Double Right-Click', 'Quick-delete component or wire (Proteus classic)'],
  ['Trackpad / Wheel', 'Smooth zoom centered on cursor'],
  ['Space + Drag / Middle-Drag', 'Pan schematic sheet'],
  ['Ctrl+Z / Ctrl+Y', 'Undo / Redo schematic edit'],
  ['Ctrl+S', 'Download project (.pdsprj) file'],
];

export const ShortcutsModal: React.FC<ShortcutsModalProps> = ({ isOpen, onClose }) => {
  const { theme } = useTheme();
  const isDark = theme.mode === 'dark';
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/45 flex items-center justify-center z-50 p-4" role="dialog" aria-modal="true" aria-labelledby="shortcuts-title">
      <div className="w-full max-w-[480px] bg-[var(--p-chrome)] border border-[var(--p-border)] proteus-dialog-shadow text-[11px] text-[var(--p-text)]">
        <div className="px-3 py-1.5 bg-[var(--p-chrome-alt)] border-b border-[var(--p-border)] flex items-center justify-between">
          <h2 id="shortcuts-title" className="text-[12px] font-semibold text-[var(--p-text)]">
            Proteus ISIS Controls &amp; Keyboard Shortcuts
          </h2>
          <button type="button" onClick={onClose} aria-label="Close Shortcuts" className="p-0.5 text-[var(--p-text-muted)] hover:text-[var(--p-text)]">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3">
          <div className="bg-[var(--p-panel)] border border-[var(--p-border)] divide-y divide-[var(--p-border-soft)]">
            {SHORTCUTS.map(([key, desc]) => (
              <div key={key} className="px-2.5 py-1.5 flex items-center justify-between gap-4">
                <span className={`font-mono-tabular font-semibold whitespace-nowrap ${isDark ? 'text-sky-400' : 'text-[#1e3a8a]'}`}>
                  {key}
                </span>
                <span className="text-[var(--p-text-muted)] text-right">{desc}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="px-3 py-2 bg-[var(--p-chrome-alt)] border-t border-[var(--p-border)] flex justify-end">
          <button type="button" onClick={onClose} className="px-4 py-1 bg-[var(--p-panel-subtle)] border border-[var(--p-border)] hover:bg-[var(--p-panel-hover)] text-[var(--p-text)]">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

