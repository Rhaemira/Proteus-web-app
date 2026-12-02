import React from 'react';
import { X } from 'lucide-react';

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
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/35 flex items-center justify-center z-50 p-4" role="dialog" aria-modal="true" aria-labelledby="shortcuts-title">
      <div className="w-full max-w-[480px] bg-[#eceef2] border border-[#64748b] proteus-dialog-shadow text-[11px]">
        <div className="px-3 py-1.5 bg-[#dfe2e8] border-b border-[#9da3ae] flex items-center justify-between">
          <h2 id="shortcuts-title" className="text-[12px] font-semibold text-[#0f172a]">
            Proteus ISIS Controls & Keyboard Shortcuts
          </h2>
          <button type="button" onClick={onClose} aria-label="Close Shortcuts" className="p-0.5 text-[#475569] hover:text-[#0f172a]">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3">
          <div className="bg-white border border-[#8c929d] divide-y divide-[#e2e8f0]">
            {SHORTCUTS.map(([key, desc]) => (
              <div key={key} className="px-2.5 py-1.5 flex items-center justify-between gap-4">
                <span className="font-mono-tabular font-semibold text-[#1e3a8a] whitespace-nowrap">{key}</span>
                <span className="text-[#334155] text-right">{desc}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="px-3 py-2 bg-[#dfe2e8] border-t border-[#9da3ae] flex justify-end">
          <button type="button" onClick={onClose} className="px-4 py-1 bg-[#f8fafc] border border-[#8c929d] hover:bg-[#e2e8f0]">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
