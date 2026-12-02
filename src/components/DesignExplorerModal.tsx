import React, { useMemo, useState } from 'react';
import { Layers, ListChecks, X } from 'lucide-react';
import { SchematicProject } from '../types/proteus';
import { getDeviceDef } from '../data/deviceLibrary';
import { buildNetlist } from '../engine/logicSim';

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
      className="fixed inset-0 bg-black/35 flex items-center justify-center z-50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="design-explorer-title"
    >
      <div className="w-full max-w-[740px] h-[490px] bg-[#eceef2] border border-[#64748b] proteus-dialog-shadow flex flex-col text-[11px]">
        <div className="px-3 py-1.5 bg-[#dfe2e8] border-b border-[#9da3ae] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#1e3a8a]" />
            <h2 id="design-explorer-title" className="text-[12px] font-semibold text-[#0f172a]">
              Design Explorer — {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Design Explorer"
            className="p-0.5 text-[#475569] hover:text-[#0f172a]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Sub-tabs */}
        <div className="px-2 pt-1.5 bg-[#e6e8ed] border-b border-[#9da3ae] flex items-center gap-1">
          <button
            type="button"
            onClick={() => setTab('parts')}
            className={`px-3 py-1 border border-b-0 rounded-t-xs flex items-center gap-1.5 font-medium ${
              tab === 'parts'
                ? 'bg-white text-[#0f172a] border-[#9da3ae]'
                : 'bg-[#d5d9e2] text-[#334155] border-[#adb4c0]'
            }`}
          >
            <ListChecks className="w-3.5 h-3.5 text-[#1d4ed8]" />
            Bill of Materials ({project.components.length} Parts)
          </button>
          <button
            type="button"
            onClick={() => setTab('nets')}
            className={`px-3 py-1 border border-b-0 rounded-t-xs flex items-center gap-1.5 font-medium ${
              tab === 'nets'
                ? 'bg-white text-[#0f172a] border-[#9da3ae]'
                : 'bg-[#d5d9e2] text-[#334155] border-[#adb4c0]'
            }`}
          >
            Electrical Netlist ({netRows.length} Active Nets)
          </button>
        </div>

        <div className="flex-1 bg-white overflow-y-auto p-2">
          {tab === 'parts' ? (
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[#eef1f5] text-[#334155] border-b border-[#cbd5e1] text-[10px]">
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
                      className="border-b border-[#f1f5f9] hover:bg-[#e5eefb] cursor-pointer"
                    >
                      <td className="py-1 px-2 font-mono-tabular font-bold text-[#991b1b]">
                        {c.reference}
                      </td>
                      <td className="py-1 px-2 font-mono-tabular text-[#0f172a]">
                        {def?.name ?? c.deviceType}
                      </td>
                      <td className="py-1 px-2 font-mono-tabular text-[#1e3a8a]">{c.value}</td>
                      <td className="py-1 px-2 text-[#475569]">{def?.library ?? 'USER'}</td>
                      <td className="py-1 px-2 font-mono-tabular text-[#475569]">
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
                <tr className="bg-[#eef1f5] text-[#334155] border-b border-[#cbd5e1] text-[10px]">
                  <th className="py-1.5 px-2 w-[90px]">Net ID</th>
                  <th className="py-1.5 px-2 w-[80px]">Nodes</th>
                  <th className="py-1.5 px-2">Connected Component Pins</th>
                </tr>
              </thead>
              <tbody>
                {netRows.map((row, idx) => (
                  <tr key={row.netId} className="border-b border-[#f1f5f9]">
                    <td className="py-1 px-2 font-mono-tabular font-semibold text-[#000080]">
                      N${String(idx + 1).padStart(4, '0')}
                    </td>
                    <td className="py-1 px-2 font-mono-tabular text-[#475569]">
                      {row.pins.length}
                    </td>
                    <td className="py-1 px-2 font-mono-tabular text-[#1f2937]">
                      {row.pins.join(', ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="px-3 py-2 bg-[#dfe2e8] border-t border-[#9da3ae] flex items-center justify-between">
          <span className="text-[#475569]">Click any part row to select and locate it on the schematic.</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1 bg-[#f8fafc] border border-[#64748b] hover:bg-[#dce7f7] font-medium text-[#0f172a]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
