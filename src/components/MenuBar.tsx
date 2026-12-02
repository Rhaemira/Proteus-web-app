import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  Crosshair,
  Download,
  FilePlus2,
  FolderOpen,
  Grid3X3,
  Hand,
  HelpCircle,
  Layers,
  Maximize2,
  Pause,
  Play,
  Plus,
  Redo2,
  RotateCcw,
  RotateCw,
  Save,
  ScanSearch,
  Search,
  SkipForward,
  Square,
  Trash2,
  Undo2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { GridStyle, SimulationStatus, ToolMode } from '../types/proteus';

interface MenuBarProps {
  projectTitle: string;
  activeTab: 'homepage' | 'schematic';
  activeMode: ToolMode;
  onTabChange: (tab: 'homepage' | 'schematic') => void;
  canUndo: boolean;
  canRedo: boolean;
  hasSelection: boolean;
  gridStyle: GridStyle;
  showPinLogic: boolean;
  showWireLogicColor: boolean;
  simStatus: SimulationStatus;
  onNewProject: () => void;
  onOpenSamples: () => void;
  onImportFile: () => void;
  onSaveProject: () => void;
  onExportPng: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onCopy: () => void;
  onDeleteSelected: () => void;
  onRotateCW: () => void;
  onRotateCCW: () => void;
  onMirrorX: () => void;
  onMirrorY: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onZoomFit: () => void;
  onCenterAtCursor: () => void;
  onTogglePanMode: () => void;
  onToggleZoomAreaMode: () => void;
  onCycleGrid: () => void;
  onTogglePinLogic: () => void;
  onToggleWireLogicColor: () => void;
  onOpenPickDevices: () => void;
  onOpenDesignExplorer: () => void;
  onOpenDesignProps: () => void;
  onOpenShortcuts: () => void;
  onSimPlay: () => void;
  onSimStep: () => void;
  onSimPause: () => void;
  onSimStop: () => void;
}

interface MenuItemDef {
  label: string;
  shortcut?: string;
  checked?: boolean;
  disabled?: boolean;
  divider?: boolean;
  onClick?: () => void;
}

export const MenuBar: React.FC<MenuBarProps> = ({
  projectTitle,
  activeTab,
  activeMode,
  onTabChange,
  canUndo,
  canRedo,
  hasSelection,
  gridStyle,
  showPinLogic,
  showWireLogicColor,
  simStatus,
  onNewProject,
  onOpenSamples,
  onImportFile,
  onSaveProject,
  onExportPng,
  onUndo,
  onRedo,
  onCopy,
  onDeleteSelected,
  onRotateCW,
  onRotateCCW,
  onMirrorX,
  onMirrorY,
  onZoomIn,
  onZoomOut,
  onZoomFit,
  onCenterAtCursor,
  onTogglePanMode,
  onToggleZoomAreaMode,
  onCycleGrid,
  onTogglePinLogic,
  onToggleWireLogicColor,
  onOpenPickDevices,
  onOpenDesignExplorer,
  onOpenDesignProps,
  onOpenShortcuts,
  onSimPlay,
  onSimStep,
  onSimPause,
  onSimStop,
}) => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuContainerRef.current && !menuContainerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('mousedown', handleOutside);
    return () => window.removeEventListener('mousedown', handleOutside);
  }, []);

  const menus: Record<string, MenuItemDef[]> = {
    File: [
      { label: 'New Project', shortcut: 'Ctrl+N', onClick: onNewProject },
      { label: 'Open Sample Project...', onClick: onOpenSamples },
      { label: 'Open Project File (.pdsprj)...', shortcut: 'Ctrl+O', onClick: onImportFile },
      { label: '', divider: true },
      { label: 'Save Project (.pdsprj)', shortcut: 'Ctrl+S', onClick: onSaveProject },
      { label: 'Export Schematic Image (PNG)', onClick: onExportPng },
      { label: '', divider: true },
      { label: 'Project Homepage', onClick: () => onTabChange('homepage') },
    ],
    Edit: [
      { label: 'Undo', shortcut: 'Ctrl+Z', disabled: !canUndo, onClick: onUndo },
      { label: 'Redo', shortcut: 'Ctrl+Y', disabled: !canRedo, onClick: onRedo },
      { label: '', divider: true },
      { label: 'Duplicate Selected', shortcut: 'Ctrl+D', disabled: !hasSelection, onClick: onCopy },
      { label: 'Delete Selected', shortcut: 'Del', disabled: !hasSelection, onClick: onDeleteSelected },
      { label: '', divider: true },
      { label: 'Rotate Clockwise', shortcut: '+', onClick: onRotateCW },
      { label: 'Rotate Anti-Clockwise', shortcut: '-', onClick: onRotateCCW },
      { label: 'X-Mirror', onClick: onMirrorX },
      { label: 'Y-Mirror', onClick: onMirrorY },
    ],
    View: [
      { label: 'Grid: Cycle (Dots / Lines / Off)', shortcut: 'G', onClick: onCycleGrid },
      { label: '', divider: true },
      { label: 'Pan / Center at Cursor', shortcut: 'F5', onClick: onCenterAtCursor },
      { label: 'Zoom In', shortcut: 'F6', onClick: onZoomIn },
      { label: 'Zoom Out', shortcut: 'F7', onClick: onZoomOut },
      { label: 'Zoom to Entire Sheet', shortcut: 'F8', onClick: onZoomFit },
      { label: 'Zoom to Area', shortcut: 'Shift+Drag', checked: activeMode === 'zoom_area', onClick: onToggleZoomAreaMode },
      { label: 'Pan Sheet Tool', checked: activeMode === 'pan', onClick: onTogglePanMode },
      { label: '', divider: true },
      { label: 'Show Pin Logic State Squares', checked: showPinLogic, onClick: onTogglePinLogic },
      { label: 'Show Wire Logic State Colors', checked: showWireLogicColor, onClick: onToggleWireLogicColor },
      { label: '', divider: true },
      { label: 'Design Explorer (BOM & Netlist)...', shortcut: 'Ctrl+E', onClick: onOpenDesignExplorer },
    ],
    Tool: [
      { label: 'Pick Devices from Library...', shortcut: 'P', onClick: onOpenPickDevices },
      { label: 'Sample Lab Circuits...', onClick: onOpenSamples },
    ],
    Design: [
      { label: 'Design Explorer (BOM & Netlist)...', shortcut: 'Ctrl+E', onClick: onOpenDesignExplorer },
      { label: 'Edit Design Properties...', onClick: onOpenDesignProps },
    ],
    Debug: [
      { label: 'Run Simulation', shortcut: 'F12', disabled: simStatus === 'running', onClick: onSimPlay },
      { label: 'Step Simulation', onClick: onSimStep },
      { label: 'Pause Simulation', disabled: simStatus !== 'running', onClick: onSimPause },
      { label: 'Stop Simulation', disabled: simStatus === 'stopped', onClick: onSimStop },
    ],
    Library: [
      { label: 'Pick Devices / Symbols...', shortcut: 'P', onClick: onOpenPickDevices },
    ],
    System: [
      { label: 'Show Pin Logic Indicators', checked: showPinLogic, onClick: onTogglePinLogic },
      { label: 'Animate Wire Logic Colors', checked: showWireLogicColor, onClick: onToggleWireLogicColor },
    ],
    Help: [
      { label: 'Proteus ISIS Keyboard Shortcuts', shortcut: 'F1', onClick: onOpenShortcuts },
      { label: 'Browse Lab Sample Circuits', onClick: onOpenSamples },
    ],
  };

  return (
    <header ref={menuContainerRef} className="shrink-0 bg-[#eceef2] border-b border-[#9da3ae] select-none z-30">
      {/* Row 1: Classic Proteus 8 Menu Bar */}
      <div className="flex items-center justify-between px-1.5 py-0.5 bg-[#f2f3f5] border-b border-[#c9cdd6] text-[11px]">
        <div className="flex items-center">
          {Object.keys(menus).map((menuName) => (
            <div key={menuName} className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === menuName ? null : menuName)}
                onMouseEnter={() => {
                  if (openMenu) setOpenMenu(menuName);
                }}
                className={`px-2 py-0.5 rounded-xs text-[#1f2937] whitespace-nowrap ${
                  openMenu === menuName
                    ? 'bg-[#c5daf7] border border-[#4a7ec7]'
                    : 'border border-transparent hover:bg-[#dce7f7] hover:border-[#7ea6dc]'
                }`}
              >
                {menuName}
              </button>
              {openMenu === menuName && (
                <div
                  className="absolute left-0 top-full mt-0.5 min-w-[238px] bg-[#f8f9fa] border border-[#8c929d] shadow-lg py-1 z-50"
                  role="menu"
                >
                  {menus[menuName].map((item, idx) =>
                    item.divider ? (
                      <div key={`div-${idx}`} className="my-1 border-t border-[#d1d5db]" />
                    ) : (
                      <button
                        key={item.label}
                        type="button"
                        disabled={item.disabled}
                        onClick={() => {
                          setOpenMenu(null);
                          item.onClick?.();
                        }}
                        className={`w-full px-3 py-1 text-left text-[11px] flex items-center justify-between gap-4 ${
                          item.disabled
                            ? 'text-[#9ca3af] cursor-not-allowed'
                            : 'text-[#111827] hover:bg-[#2563eb] hover:text-white'
                        }`}
                        role="menuitem"
                      >
                        <span className="flex items-center gap-2 whitespace-nowrap">
                          <span className="w-3 inline-flex justify-center">
                            {item.checked ? <Check className="w-3 h-3" /> : null}
                          </span>
                          {item.label}
                        </span>
                        {item.shortcut && (
                          <span className="text-[10px] opacity-75 font-mono-tabular whitespace-nowrap">
                            {item.shortcut}
                          </span>
                        )}
                      </button>
                    )
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 pr-1">
          <span className="text-[11px] font-semibold text-[#334155] hidden sm:inline whitespace-nowrap">
            {projectTitle} — Proteus 8 Professional
          </span>
          <button
            type="button"
            onClick={onOpenSamples}
            className="px-2 py-0.5 text-[11px] font-medium bg-[#ffffff] border border-[#9da3ae] rounded-xs text-[#1e293b] hover:bg-[#e0ebff] hover:border-[#4a7ec7] whitespace-nowrap flex items-center gap-1"
          >
            <FolderOpen className="w-3 h-3 text-[#1d4ed8]" />
            Samples
            <ChevronDown className="w-3 h-3 text-[#64748b]" />
          </button>
        </div>
      </div>

      {/* Row 2: Proteus Main Schematic Icon Toolbar */}
      <div className="flex items-center flex-wrap gap-0.5 px-1.5 py-1 bg-[#eceef2] border-b border-[#b7bcc6]">
        {/* File group */}
        <button
          type="button"
          onClick={onNewProject}
          title="New Project (Ctrl+N)"
          aria-label="New Project"
          className="proteus-tool-btn p-1 rounded-xs"
        >
          <FilePlus2 className="w-4 h-4 text-[#1e3a8a]" />
        </button>
        <button
          type="button"
          onClick={onImportFile}
          title="Open Project File (.pdsprj)"
          aria-label="Open Project File"
          className="proteus-tool-btn p-1 rounded-xs"
        >
          <FolderOpen className="w-4 h-4 text-[#b45309]" />
        </button>
        <button
          type="button"
          onClick={onSaveProject}
          title="Save Project (.pdsprj)"
          aria-label="Save Project"
          className="proteus-tool-btn p-1 rounded-xs"
        >
          <Save className="w-4 h-4 text-[#1d4ed8]" />
        </button>
        <button
          type="button"
          onClick={onExportPng}
          title="Export Schematic PNG"
          aria-label="Export Schematic PNG"
          className="proteus-tool-btn p-1 rounded-xs"
        >
          <Download className="w-4 h-4 text-[#0f766e]" />
        </button>

        <div className="h-5 w-px bg-[#b8bec8] mx-1" aria-hidden="true" />

        {/* Edit group */}
        <button
          type="button"
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
          aria-label="Undo"
          className="proteus-tool-btn p-1 rounded-xs disabled:opacity-35"
        >
          <Undo2 className="w-4 h-4 text-[#1f2937]" />
        </button>
        <button
          type="button"
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo (Ctrl+Y)"
          aria-label="Redo"
          className="proteus-tool-btn p-1 rounded-xs disabled:opacity-35"
        >
          <Redo2 className="w-4 h-4 text-[#1f2937]" />
        </button>
        <button
          type="button"
          onClick={onCopy}
          disabled={!hasSelection}
          title="Duplicate Selected (Ctrl+D)"
          aria-label="Duplicate Selected"
          className="proteus-tool-btn p-1 rounded-xs disabled:opacity-35"
        >
          <Copy className="w-4 h-4 text-[#1f2937]" />
        </button>
        <button
          type="button"
          onClick={onDeleteSelected}
          disabled={!hasSelection}
          title="Delete Selected (Del)"
          aria-label="Delete Selected"
          className="proteus-tool-btn p-1 rounded-xs disabled:opacity-35"
        >
          <Trash2 className="w-4 h-4 text-[#b91c1c]" />
        </button>

        <div className="h-5 w-px bg-[#b8bec8] mx-1" aria-hidden="true" />

        {/* View / Zoom / Pan / Grid group */}
        <button
          type="button"
          onClick={onCycleGrid}
          title={`Toggle Grid (Current: ${gridStyle}) [G]`}
          aria-label="Toggle Grid"
          className={`proteus-tool-btn p-1 rounded-xs ${gridStyle !== 'none' ? 'active' : ''}`}
        >
          <Grid3X3 className="w-4 h-4 text-[#334155]" />
        </button>
        <button
          type="button"
          onClick={onTogglePanMode}
          title="Pan Sheet (Drag Sheet, or Space+Drag)"
          aria-label="Pan Sheet"
          className={`proteus-tool-btn p-1 rounded-xs ${activeMode === 'pan' ? 'active' : ''}`}
        >
          <Hand className="w-4 h-4 text-[#1e3a8a]" />
        </button>
        <button
          type="button"
          onClick={onCenterAtCursor}
          title="Center Sheet at Cursor / Reset Center (F5)"
          aria-label="Center Sheet"
          className="proteus-tool-btn p-1 rounded-xs"
        >
          <Crosshair className="w-4 h-4 text-[#1e3a8a]" />
        </button>
        <button
          type="button"
          onClick={onZoomIn}
          title="Zoom In (F6)"
          aria-label="Zoom In"
          className="proteus-tool-btn p-1 rounded-xs"
        >
          <ZoomIn className="w-4 h-4 text-[#1e3a8a]" />
        </button>
        <button
          type="button"
          onClick={onZoomOut}
          title="Zoom Out (F7)"
          aria-label="Zoom Out"
          className="proteus-tool-btn p-1 rounded-xs"
        >
          <ZoomOut className="w-4 h-4 text-[#1e3a8a]" />
        </button>
        <button
          type="button"
          onClick={onZoomFit}
          title="Zoom to Entire Sheet (F8)"
          aria-label="Zoom to Entire Sheet"
          className="proteus-tool-btn p-1 rounded-xs"
        >
          <Maximize2 className="w-4 h-4 text-[#1e3a8a]" />
        </button>
        <button
          type="button"
          onClick={onToggleZoomAreaMode}
          title="Zoom to Area (Drag Box or Shift+Drag)"
          aria-label="Zoom to Area"
          className={`proteus-tool-btn p-1 rounded-xs ${activeMode === 'zoom_area' ? 'active' : ''}`}
        >
          <ScanSearch className="w-4 h-4 text-[#1e3a8a]" />
        </button>

        <div className="h-5 w-px bg-[#b8bec8] mx-1" aria-hidden="true" />

        {/* Component Tools */}
        <button
          type="button"
          onClick={onOpenPickDevices}
          title="Pick Devices from Library (P)"
          aria-label="Pick Devices"
          className="proteus-tool-btn px-2 py-1 rounded-xs flex items-center gap-1 text-[11px] font-medium text-[#1e293b]"
        >
          <Search className="w-3.5 h-3.5 text-[#1d4ed8]" />
          <Plus className="w-3 h-3 text-[#15803d] -ml-1" />
          <span className="whitespace-nowrap">Pick Devices</span>
        </button>
        <button
          type="button"
          onClick={onOpenDesignExplorer}
          title="Design Explorer — Bill of Materials & Netlist (Ctrl+E)"
          aria-label="Design Explorer"
          className="proteus-tool-btn px-2 py-1 rounded-xs flex items-center gap-1 text-[11px] font-medium text-[#1e293b]"
        >
          <Layers className="w-3.5 h-3.5 text-[#0f766e]" />
          <span className="whitespace-nowrap">Explorer</span>
        </button>
        <button
          type="button"
          onClick={onRotateCW}
          title="Rotate Clockwise (+)"
          aria-label="Rotate Clockwise"
          className="proteus-tool-btn p-1 rounded-xs"
        >
          <RotateCw className="w-4 h-4 text-[#334155]" />
        </button>
        <button
          type="button"
          onClick={onRotateCCW}
          title="Rotate Anti-Clockwise (-)"
          aria-label="Rotate Anti-Clockwise"
          className="proteus-tool-btn p-1 rounded-xs"
        >
          <RotateCcw className="w-4 h-4 text-[#334155]" />
        </button>

        <div className="h-5 w-px bg-[#b8bec8] mx-1" aria-hidden="true" />

        {/* Logic Display Toggles */}
        <button
          type="button"
          onClick={onTogglePinLogic}
          title="Toggle Pin Logic State Squares (Red=1, Blue=0)"
          aria-label="Toggle Pin Logic Squares"
          className={`proteus-tool-btn px-1.5 py-0.5 rounded-xs text-[10px] font-semibold whitespace-nowrap flex items-center gap-1 ${
            showPinLogic ? 'active text-[#1e3a8a]' : 'text-[#475569]'
          }`}
        >
          <span className="inline-block w-2 h-2 bg-[#dc2626]" aria-hidden="true" />
          <span className="inline-block w-2 h-2 bg-[#2563eb]" aria-hidden="true" />
          Pin Logic
        </button>
        <button
          type="button"
          onClick={onToggleWireLogicColor}
          title="Toggle Animated Wire Logic Colors"
          aria-label="Toggle Wire Logic Colors"
          className={`proteus-tool-btn px-1.5 py-0.5 rounded-xs text-[10px] font-semibold whitespace-nowrap ${
            showWireLogicColor ? 'active text-[#1e3a8a]' : 'text-[#475569]'
          }`}
        >
          Wire Color
        </button>

        <div className="h-5 w-px bg-[#b8bec8] mx-1" aria-hidden="true" />

        {/* Top quick sim mirror for convenience */}
        <div className="flex items-center gap-0.5" aria-label="Simulation Quick Controls">
          <button
            type="button"
            onClick={onSimPlay}
            disabled={simStatus === 'running'}
            title="Run Simulation (F12)"
            aria-label="Run Simulation Toolbar"
            className={`proteus-tool-btn p-1 rounded-xs ${simStatus === 'running' ? 'active' : ''}`}
          >
            <Play className="w-3.5 h-3.5 text-[#15803d] fill-[#15803d]" />
          </button>
          <button
            type="button"
            onClick={onSimStep}
            title="Step Simulation"
            aria-label="Step Simulation Toolbar"
            className="proteus-tool-btn p-1 rounded-xs"
          >
            <SkipForward className="w-3.5 h-3.5 text-[#1d4ed8]" />
          </button>
          <button
            type="button"
            onClick={onSimPause}
            disabled={simStatus !== 'running'}
            title="Pause Simulation"
            aria-label="Pause Simulation Toolbar"
            className={`proteus-tool-btn p-1 rounded-xs disabled:opacity-35 ${simStatus === 'paused' ? 'active' : ''}`}
          >
            <Pause className="w-3.5 h-3.5 text-[#b45309]" />
          </button>
          <button
            type="button"
            onClick={onSimStop}
            disabled={simStatus === 'stopped'}
            title="Stop Simulation"
            aria-label="Stop Simulation Toolbar"
            className="proteus-tool-btn p-1 rounded-xs disabled:opacity-35"
          >
            <Square className="w-3.5 h-3.5 text-[#b91c1c] fill-[#b91c1c]" />
          </button>
        </div>

        <button
          type="button"
          onClick={onOpenShortcuts}
          title="Keyboard Shortcuts & Help (F1)"
          aria-label="Help and Shortcuts"
          className="proteus-tool-btn p-1 rounded-xs ml-auto"
        >
          <HelpCircle className="w-4 h-4 text-[#1d4ed8]" />
        </button>
      </div>

      {/* Row 3: Classic Proteus 8 MDI Document Tabs right above workspace */}
      <div className="flex items-end justify-between px-2 pt-1 bg-[#d8dce4]">
        <nav className="flex items-end gap-0.5" aria-label="Workspace Tabs">
          <button
            type="button"
            onClick={() => onTabChange('schematic')}
            className={`px-3 py-1 text-[11px] font-medium border border-b-0 rounded-t-xs whitespace-nowrap transition-colors flex items-center gap-1.5 ${
              activeTab === 'schematic'
                ? 'bg-[#f8f9fb] text-[#0f172a] border-[#9da3ae] relative top-[1px] pb-[5px]'
                : 'bg-[#cfd4de] text-[#334155] border-[#adb4c0] hover:bg-[#e2e5ec]'
            }`}
          >
            <span className="inline-block w-2.5 h-2.5 border border-[#1d4ed8] bg-[#dbeafe]" aria-hidden="true" />
            Schematic Capture
          </button>
          <button
            type="button"
            onClick={() => onTabChange('homepage')}
            className={`px-3 py-1 text-[11px] font-medium border border-b-0 rounded-t-xs whitespace-nowrap transition-colors ${
              activeTab === 'homepage'
                ? 'bg-white text-[#0f172a] border-[#9da3ae] relative top-[1px] pb-[5px]'
                : 'bg-[#cfd4de] text-[#334155] border-[#adb4c0] hover:bg-[#e2e5ec]'
            }`}
          >
            Homepage
          </button>
        </nav>

        <div className="flex items-center gap-1.5 pb-1 pr-1 text-[10px] font-mono-tabular text-[#475569]">
          <span
            className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-xs bg-[#1e3a8a] text-white text-[9px] font-bold"
            aria-hidden="true"
          >
            P8
          </span>
          <span className="hidden md:inline">ISIS Schematic Capture</span>
        </div>
      </div>
    </header>
  );
};
