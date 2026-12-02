import React from 'react';
import { Cpu, FilePlus2, FolderOpen, Layers } from 'lucide-react';
import { SAMPLE_CIRCUITS, SampleCircuitEntry } from '../data/sampleCircuits';

interface HomepageViewProps {
  currentTitle: string;
  onNewProject: () => void;
  onOpenFile: () => void;
  onOpenSchematic: () => void;
  onLoadSample: (sample: SampleCircuitEntry) => void;
}

export const HomepageView: React.FC<HomepageViewProps> = ({
  currentTitle,
  onNewProject,
  onOpenFile,
  onOpenSchematic,
  onLoadSample,
}) => {
  return (
    <main className="flex-1 bg-[#f1f3f6] overflow-y-auto p-6">
      <div className="max-w-[960px] mx-auto space-y-5">
        {/* Authentic Proteus 8 Start Banner */}
        <div className="bg-white border border-[#b8bec8] p-5 flex items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-8 h-8 bg-[#1e3a8a] text-white font-bold text-sm rounded-xs">
                P8
              </span>
              <div>
                <h1 className="text-[20px] font-bold text-[#0f172a] leading-tight">
                  Proteus 8 Professional
                </h1>
                <p className="text-[12px] text-[#475569]">
                  ISIS Schematic Capture &amp; Digital Logic Simulation Suite
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenSchematic}
            className="px-4 py-2 bg-[#1d4ed8] text-white text-[12px] font-semibold rounded-xs hover:bg-[#1e40af] flex items-center gap-2 whitespace-nowrap"
          >
            <Layers className="w-4 h-4" />
            Return to Schematic ({currentTitle})
          </button>
        </div>

        {/* Two-column Start + Sample Projects */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <section className="md:col-span-4 bg-white border border-[#b8bec8] p-4 space-y-3">
            <h2 className="text-[13px] font-bold text-[#1e293b] border-b border-[#e2e8f0] pb-1.5">
              Start
            </h2>
            <div className="space-y-2">
              <button
                type="button"
                onClick={onNewProject}
                className="w-full px-3 py-2 text-left bg-[#f8fafc] border border-[#cbd5e1] hover:bg-[#eff6ff] hover:border-[#3b82f6] flex items-center gap-2.5 text-[12px] font-medium text-[#0f172a]"
              >
                <FilePlus2 className="w-4 h-4 text-[#1d4ed8]" />
                New Project (Blank Sheet)
              </button>
              <button
                type="button"
                onClick={onOpenFile}
                className="w-full px-3 py-2 text-left bg-[#f8fafc] border border-[#cbd5e1] hover:bg-[#eff6ff] hover:border-[#3b82f6] flex items-center gap-2.5 text-[12px] font-medium text-[#0f172a]"
              >
                <FolderOpen className="w-4 h-4 text-[#b45309]" />
                Open Project (.pdsprj)
              </button>
              <button
                type="button"
                onClick={onOpenSchematic}
                className="w-full px-3 py-2 text-left bg-[#f8fafc] border border-[#cbd5e1] hover:bg-[#eff6ff] hover:border-[#3b82f6] flex items-center gap-2.5 text-[12px] font-medium text-[#0f172a]"
              >
                <Cpu className="w-4 h-4 text-[#15803d]" />
                Open ISIS Schematic Capture
              </button>
            </div>
          </section>

          <section className="md:col-span-8 bg-white border border-[#b8bec8] p-4 space-y-3">
            <h2 className="text-[13px] font-bold text-[#1e293b] border-b border-[#e2e8f0] pb-1.5">
              Laboratory Sample Circuits
            </h2>
            <div className="divide-y divide-[#e2e8f0]">
              {SAMPLE_CIRCUITS.map((sample) => (
                <div key={sample.id} className="py-2.5 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[12px] font-semibold text-[#000080]">{sample.name}</div>
                    <div className="text-[11px] text-[#475569]">{sample.subtitle}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onLoadSample(sample)}
                    className="px-3 py-1 bg-[#f8fafc] border border-[#8c929d] hover:bg-[#dce7f7] hover:border-[#2563eb] text-[11px] font-medium text-[#0f172a] whitespace-nowrap"
                  >
                    Open Project
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};
