import React, { useMemo, useState } from 'react';
import { Layers, ListChecks, X } from 'lucide-react';
import { SchematicProject } from '../types/proteus';
import { getDeviceDef } from '../data/deviceLibrary';
import { buildNetlist } from '../engine/logicSim';
import { useTheme } from '../context/ThemeContext';

interface DesignExplorerModalProps {
  isOpen: boolean;
  project: SchematicProject;
  onSelectComponent: (componentId: string) => void;
  onClose: () => void;
}

export const DesignExplorerModal: React.FC<DesignExplorerModalProps> = ({
  isOpen,
  project,
  onSelectComponent,
  onClose,
}) => {
  const { theme } = useTheme();
  const isDark = theme.mode === 'dark';
  const [tab, setTab] = useState<'parts' | 'nets'>('parts');

  const netRows = useMemo(() => {
    if (!isOpen) return [];
    const graph = buildNetlist(
      project.components,
      project.wires,
      project.junctions,
      project.wireLabels
    );
    const compRefMap = new Map(project.components.map((c) => [c.id, c.reference]));
    return Array.from(graph.netPins.entries())
      .map(([netId, pins]) => ({
        netId,
        pins: pins.map((pk) => {
          const [cid, pid] = pk.split(':');
          return `${compRefMap.get(cid) ?? cid}.${pid}`;
        }),
      }))
      .filter((row) => row.pins.length > 1)
      .sort((a, b) => b.pins.length - a.pins.length);
  }, [isOpen, project]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/45 flex items-center justify-center z-50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="design-explorer-title"
    >
      <div className="w-full max-w-[740px] max-h-[88vh] h-[490px] bg-[var(--p-chrome)] border border-[var(--p-border)] proteus-dialog-shadow flex flex-col text-[11px] text-[var(--p-text)]">
        <div className="px-3 py-1.5 bg-[var(--p-chrome-alt)] border-b border-[var(--p-border)] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Layers className="w-4 h-4 text-[var(--p-accent)] shrink-0" />
            <h2 id="design-explorer-title" className="text-[12px] font-semibold text-[var(--p-text)] truncate">
              Design Explorer — {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Design Explorer"
            className="p-0.5 text-[var(--p-text-muted)] hover:text-[var(--p-text)] shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Sub-tabs */}
        <div className="px-2 pt-1.5 bg-[var(--p-chrome-alt)] border-b border-[var(--p-border)] flex items-center gap-1 overflow-x-auto proteus-no-scrollbar">
          <button
            type="button"
            onClick={() => setTab('parts')}
            className={`px-3 py-1 border border-b-0 rounded-t-xs flex items-center gap-1.5 font-medium whitespace-nowrap ${
              tab === 'parts'
                ? 'bg-[var(--p-panel)] text-[var(--p-text)] border-[var(--p-border)]'
                : 'bg-[var(--p-chrome-deep)] text-[var(--p-text-muted)] border-[var(--p-border)]'
            }`}
          >
            <ListChecks className="w-3.5 h-3.5 text-[var(--p-accent)]" />
            Bill of Materials ({project.components.length} Parts)
          </button>
          <button
            type="button"
            onClick={() => setTab('nets')}
            className={`px-3 py-1 border border-b-0 rounded-t-xs flex items-center gap-1.5 font-medium whitespace-nowrap ${
              tab === 'nets'
                ? 'bg-[var(--p-panel)] text-[var(--p-text)] border-[var(--p-border)]'
                : 'bg-[var(--p-chrome-deep)] text-[var(--p-text-muted)] border-[var(--p-border)]'
            }`}
          >
            Electrical Netlist ({netRows.length} Active Nets)
          </button>
        </div>

        <div className="flex-1 bg-[var(--p-panel)] overflow-auto p-2">
          {tab === 'parts' ? (
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[var(--p-panel-subtle)] text-[var(--p-text-muted)] border-b border-[var(--p-border-soft)] text-[10px]">
                  <th className="py-1.5 px-2 w-[85px]">Reference</th>
                  <th className="py-1.5 px-2 w-[140px]">Device</th>
                  <th className="py-1.5 px-2 w-[140px]">Value</th>
                  <th className="py-1.5 px-2 w-[90px]">Library</th>
                  <th className="py-1.5 px-2">Sheet Location (th)</th>
                </tr>
              </thead>
              <tbody>
                {project.components.map((c) => {
                  const def = getDeviceDef(c.deviceType);
                  return (
                    <tr
                      key={c.id}
                      onClick={() => {
                        onSelectComponent(c.id);
                        onClose();
                      }}
                      className="border-b border-[var(--p-border-soft)] hover:bg-[var(--p-panel-hover)] cursor-pointer"
                    >
                      <td className={`py-1 px-2 font-mono-tabular font-bold ${isDark ? 'text-rose-400' : 'text-[#991b1b]'}`}>
                        {c.reference}
                      </td>
                      <td className="py-1 px-2 font-mono-tabular text-[var(--p-text)]">
                        {def?.name ?? c.deviceType}
                      </td>
                      <td className={`py-1 px-2 font-mono-tabular ${isDark ? 'text-sky-400' : 'text-[#1e3a8a]'}`}>
                        {c.value}
                      </td>
                      <td className="py-1 px-2 text-[var(--p-text-muted)]">{def?.library ?? 'USER'}</td>
                      <td className="py-1 px-2 font-mono-tabular text-[var(--p-text-muted)]">
                        {c.x}th, {c.y}th
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[var(--p-panel-subtle)] text-[var(--p-text-muted)] border-b border-[var(--p-border-soft)] text-[10px]">
                  <th className="py-1.5 px-2 w-[90px]">Net ID</th>
                  <th className="py-1.5 px-2 w-[80px]">Nodes</th>
                  <th className="py-1.5 px-2">Connected Component Pins</th>
                </tr>
              </thead>
              <tbody>
                {netRows.map((row, idx) => (
                  <tr key={row.netId} className="border-b border-[var(--p-border-soft)]">
                    <td className={`py-1 px-2 font-mono-tabular font-semibold ${isDark ? 'text-sky-400' : 'text-[#000080]'}`}>
                      N${String(idx + 1).padStart(4, '0')}
                    </td>
                    <td className="py-1 px-2 font-mono-tabular text-[var(--p-text-muted)]">
                      {row.pins.length}
                    </td>
                    <td className="py-1 px-2 font-mono-tabular text-[var(--p-text)]">
                      {row.pins.join(', ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="px-3 py-2 bg-[var(--p-chrome-alt)] border-t border-[var(--p-border)] flex items-center justify-between">
          <span className="text-[var(--p-text-muted)]">Click any part row to select and locate it on the schematic.</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1 bg-[var(--p-panel-subtle)] border border-[var(--p-border)] hover:bg-[var(--p-accent-hover)] font-medium text-[var(--p-text)]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

