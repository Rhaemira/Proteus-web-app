import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FolderOpen, Search, X } from 'lucide-react';
import { SAMPLE_CIRCUITS, SampleCircuitEntry } from '../data/sampleCircuits';
import { useTheme } from '../context/ThemeContext';

interface SamplesModalProps {
  isOpen: boolean;
  currentTitle?: string;
  onClose: () => void;
  onLoadSample: (entry: SampleCircuitEntry) => void;
}

export const SamplesModal: React.FC<SamplesModalProps> = ({
  isOpen,
  currentTitle,
  onClose,
  onLoadSample,
}) => {
  const { theme } = useTheme();
  const isDark = theme.mode === 'dark';
  const [query, setQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => searchRef.current?.focus(), 40);
    }
  }, [isOpen]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SAMPLE_CIRCUITS;
    return SAMPLE_CIRCUITS.filter((s) =>
      `${s.name} ${s.subtitle} ${s.project.title}`.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/45 flex items-center justify-center z-50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="samples-title"
    >
      <div className="w-full max-w-[620px] max-h-[85vh] flex flex-col bg-[var(--p-chrome)] border border-[var(--p-border)] proteus-dialog-shadow text-[11px] text-[var(--p-text)]">
        <div className="px-3 py-1.5 bg-[var(--p-chrome-alt)] border-b border-[var(--p-border)] flex items-center justify-between shrink-0">
          <h2 id="samples-title" className="text-[12px] font-semibold text-[var(--p-text)]">
            Open Sample Schematic Project
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Samples"
            className="p-0.5 text-[var(--p-text-muted)] hover:text-[var(--p-text)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3 space-y-2.5 overflow-y-auto flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="text-[var(--p-text-muted)]">
              Select a pre-wired digital logic laboratory schematic to open:
            </p>
            <div className="relative w-full sm:w-[220px]">
              <Search className="w-3.5 h-3.5 text-[var(--p-text-muted)] absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') onClose();
                }}
                placeholder="Filter samples (e.g. BCD, Lab 5, 7447)..."
                aria-label="Filter sample projects"
                className="w-full pl-7 pr-2 py-1 bg-[var(--p-panel)] border border-[var(--p-border)] focus:border-[var(--p-accent-border)] focus:outline-none text-[11px] text-[var(--p-text)]"
              />
            </div>
          </div>

          <div className="bg-[var(--p-panel)] border border-[var(--p-border)] divide-y divide-[var(--p-border-soft)]">
            {filtered.length === 0 ? (
              <div className="px-3 py-6 text-center text-[var(--p-text-muted)]">
                No sample projects match &ldquo;{query}&rdquo;.
              </div>
            ) : (
              filtered.map((sample) => {
                const isActive = currentTitle === sample.project.title;
                return (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => {
                      onLoadSample(sample);
                      onClose();
                    }}
                    className={`w-full text-left px-3 py-2.5 hover:bg-[var(--p-panel-hover)] flex items-start justify-between gap-3 transition-colors ${
                      isActive ? 'bg-[var(--p-accent-soft)]/50' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`font-semibold text-[12px] ${isDark ? 'text-sky-400' : 'text-[#000080]'}`}>
                          {sample.name}
                        </span>
                        {isActive && (
                          <span className="px-1.5 py-0.2 bg-[var(--p-accent-soft)] border border-[var(--p-accent-border)] text-[9.5px] font-semibold text-[var(--p-text)] rounded-xs">
                            Active
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-[var(--p-text-muted)] mt-0.5">{sample.subtitle}</div>
                    </div>
                    <span className="shrink-0 px-2 py-0.5 bg-[var(--p-panel-subtle)] border border-[var(--p-border-soft)] text-[10px] font-medium text-[var(--p-text)] flex items-center gap-1">
                      <FolderOpen className="w-3 h-3 text-[var(--p-accent)]" />
                      Open
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>

        <div className="px-3 py-2 bg-[var(--p-chrome-alt)] border-t border-[var(--p-border)] flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1 bg-[var(--p-panel-subtle)] border border-[var(--p-border)] hover:bg-[var(--p-panel-hover)] text-[var(--p-text)]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

