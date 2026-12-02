import React from 'react';
import { FolderOpen, X } from 'lucide-react';
import { SAMPLE_CIRCUITS, SampleCircuitEntry } from '../data/sampleCircuits';

interface SamplesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoadSample: (entry: SampleCircuitEntry) => void;
}

export const SamplesModal: React.FC<SamplesModalProps> = ({ isOpen, onClose, onLoadSample }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/35 flex items-center justify-center z-50 p-4" role="dialog" aria-modal="true" aria-labelledby="samples-title">
      <div className="w-full max-w-[600px] max-h-[85vh] flex flex-col bg-[#eceef2] border border-[#64748b] proteus-dialog-shadow text-[11px]">
        <div className="px-3 py-1.5 bg-[#dfe2e8] border-b border-[#9da3ae] flex items-center justify-between shrink-0">
          <h2 id="samples-title" className="text-[12px] font-semibold text-[#0f172a]">
            Open Sample Schematic Project
          </h2>
          <button type="button" onClick={onClose} aria-label="Close Samples" className="p-0.5 text-[#475569] hover:text-[#0f172a]">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3 space-y-2 overflow-y-auto flex-1">
          <p className="text-[#334155]">
            Select a pre-wired digital logic laboratory schematic to open in ISIS Schematic Capture:
          </p>
          <div className="bg-white border border-[#8c929d] divide-y divide-[#e2e8f0]">
            {SAMPLE_CIRCUITS.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => {
                  onLoadSample(sample);
                  onClose();
                }}
                className="w-full text-left px-3 py-2.5 hover:bg-[#eff6ff] flex items-start justify-between gap-3 transition-colors"
              >
                <div>
                  <div className="font-semibold text-[#000080] text-[12px]">{sample.name}</div>
                  <div className="text-[11px] text-[#475569] mt-0.5">{sample.subtitle}</div>
                </div>
                <span className="shrink-0 px-2 py-0.5 bg-[#f1f5f9] border border-[#cbd5e1] text-[10px] font-medium text-[#1e3a8a] flex items-center gap-1">
                  <FolderOpen className="w-3 h-3" />
                  Open
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="px-3 py-2 bg-[#dfe2e8] border-t border-[#9da3ae] flex justify-end shrink-0">
          <button type="button" onClick={onClose} className="px-4 py-1 bg-[#f8fafc] border border-[#8c929d] hover:bg-[#e2e8f0]">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
