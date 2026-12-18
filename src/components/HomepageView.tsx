import React from 'react';
import { Check, Cpu, FilePlus2, FolderOpen, Layers, Moon, Palette, Sun } from 'lucide-react';
import { SAMPLE_CIRCUITS, SampleCircuitEntry } from '../data/sampleCircuits';
import { APP_THEMES } from '../data/themes';
import { useTheme } from '../context/ThemeContext';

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
  const { theme, themeId, setThemeId, toggleLightDark } = useTheme();
  const isDark = theme.mode === 'dark';

  return (
    <main className="flex-1 bg-[var(--p-workspace)] overflow-y-auto p-3 md:p-6">
      <div className="max-w-[960px] mx-auto space-y-4 md:space-y-5">
        {/* Authentic Proteus 8 Start Banner */}
        <div className="bg-[var(--p-panel)] border border-[var(--p-border)] p-3.5 md:p-5 flex flex-wrap items-center justify-between gap-3 md:gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center justify-center w-8 h-8 shrink-0 bg-[var(--p-accent)] text-white font-bold text-sm rounded-xs">
              P8
            </span>
            <div className="min-w-0">
              <h1 className="text-[17px] md:text-[20px] font-bold text-[var(--p-text)] leading-tight">
                Proteus 8 Professional
              </h1>
              <p className="text-[11.5px] md:text-[12px] text-[var(--p-text-muted)]">
                ISIS Schematic Capture &amp; Digital Logic Simulation Suite
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenSchematic}
            className="w-full sm:w-auto px-4 py-2 bg-[var(--p-accent)] text-white text-[12px] font-semibold rounded-xs hover:opacity-90 flex items-center justify-center gap-2 min-w-0"
          >
            <Layers className="w-4 h-4 shrink-0" />
            <span className="truncate">Return to Schematic ({currentTitle})</span>
          </button>
        </div>

        {/* Two-column Start + Sample Projects */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-4 space-y-4">
            <section className="bg-[var(--p-panel)] border border-[var(--p-border)] p-4 space-y-3">
              <h2 className="text-[13px] font-bold text-[var(--p-text)] border-b border-[var(--p-border-soft)] pb-1.5">
                Start
              </h2>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={onNewProject}
                  className="w-full px-3 py-2 text-left bg-[var(--p-panel-subtle)] border border-[var(--p-border-soft)] hover:bg-[var(--p-panel-hover)] hover:border-[var(--p-accent-border)] flex items-center gap-2.5 text-[12px] font-medium text-[var(--p-text)]"
                >
                  <FilePlus2 className="w-4 h-4 text-[var(--p-accent)]" />
                  New Project (Blank Sheet)
                </button>
                <button
                  type="button"
                  onClick={onOpenFile}
                  className="w-full px-3 py-2 text-left bg-[var(--p-panel-subtle)] border border-[var(--p-border-soft)] hover:bg-[var(--p-panel-hover)] hover:border-[var(--p-accent-border)] flex items-center gap-2.5 text-[12px] font-medium text-[var(--p-text)]"
                >
                  <FolderOpen className={`w-4 h-4 ${isDark ? 'text-amber-400' : 'text-[#b45309]'}`} />
                  Open Project (.pdsprj)
                </button>
                <button
                  type="button"
                  onClick={onOpenSchematic}
                  className="w-full px-3 py-2 text-left bg-[var(--p-panel-subtle)] border border-[var(--p-border-soft)] hover:bg-[var(--p-panel-hover)] hover:border-[var(--p-accent-border)] flex items-center gap-2.5 text-[12px] font-medium text-[var(--p-text)]"
                >
                  <Cpu className={`w-4 h-4 ${isDark ? 'text-emerald-400' : 'text-[#15803d]'}`} />
                  Open ISIS Schematic Capture
                </button>
              </div>
            </section>

            {/* Quick Appearance / Theme Switcher Card */}
            <section className="bg-[var(--p-panel)] border border-[var(--p-border)] p-4 space-y-2.5">
              <div className="flex items-center justify-between border-b border-[var(--p-border-soft)] pb-1.5">
                <h2 className="text-[13px] font-bold text-[var(--p-text)] flex items-center gap-1.5">
                  <Palette className="w-3.5 h-3.5 text-[var(--p-accent)]" />
                  Appearance
                </h2>
                <button
                  type="button"
                  onClick={toggleLightDark}
                  className="px-2 py-0.5 bg-[var(--p-panel-subtle)] border border-[var(--p-border)] hover:border-[var(--p-accent-border)] text-[10.5px] font-medium text-[var(--p-text)] flex items-center gap-1 rounded-xs"
                >
                  {isDark ? (
                    <>
                      <Sun className="w-3 h-3 text-amber-400" /> Light
                    </>
                  ) : (
                    <>
                      <Moon className="w-3 h-3 text-[var(--p-accent)]" /> Dark
                    </>
                  )}
                </button>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {APP_THEMES.map((item) => {
                  const active = themeId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setThemeId(item.id)}
                      className={`px-2 py-1.5 text-left border rounded-xs flex items-center gap-1.5 transition-colors ${
                        active
                          ? 'bg-[var(--p-accent-soft)] border-[var(--p-accent-border)] font-semibold'
                          : 'bg-[var(--p-panel-subtle)] border-[var(--p-border-soft)] hover:bg-[var(--p-panel-hover)]'
                      }`}
                    >
                      <span
                        className="w-4 h-4 shrink-0 rounded-xs border flex items-center justify-center"
                        style={{
                          backgroundColor: item.swatch.sheet,
                          borderColor: item.swatch.icStroke,
                        }}
                        aria-hidden="true"
                      >
                        <span
                          className="w-2 h-1.5 border"
                          style={{
                            backgroundColor: item.swatch.icFill,
                            borderColor: item.swatch.icStroke,
                          }}
                        />
                      </span>
                      <span className="text-[10.5px] text-[var(--p-text)] truncate flex-1">
                        {item.shortName}
                      </span>
                      {active && <Check className="w-3 h-3 shrink-0 text-[var(--p-accent)]" />}
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          <section className="md:col-span-8 bg-[var(--p-panel)] border border-[var(--p-border)] p-4 space-y-3">
            <h2 className="text-[13px] font-bold text-[var(--p-text)] border-b border-[var(--p-border-soft)] pb-1.5">
              Laboratory Sample Circuits
            </h2>
            <div className="divide-y divide-[var(--p-border-soft)]">
              {SAMPLE_CIRCUITS.map((sample) => {
                const isActive = currentTitle === sample.project.title;
                return (
                  <div key={sample.id} className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                    <div className="min-w-0">
                      <div className={`text-[12px] font-semibold ${isDark ? 'text-sky-400' : 'text-[#000080]'}`}>
                        {sample.name}
                      </div>
                      <div className="text-[11px] text-[var(--p-text-muted)]">{sample.subtitle}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onLoadSample(sample)}
                      className={`self-start sm:self-auto shrink-0 px-3 py-1 border text-[11px] font-medium whitespace-nowrap ${
                        isActive
                          ? 'bg-[var(--p-accent-soft)] border-[var(--p-accent-border)] text-[var(--p-text)]'
                          : 'bg-[var(--p-panel-subtle)] border-[var(--p-border)] hover:bg-[var(--p-accent-hover)] hover:border-[var(--p-accent-border)] text-[var(--p-text)]'
                      }`}
                    >
                      {isActive ? 'Reload Project' : 'Open Project'}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

