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
  Menu,
  Moon,
  Palette,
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
  SlidersHorizontal,
  Square,
  Sun,
  Trash2,
  Undo2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { GridStyle, SimulationStatus, ToolMode } from '../types/proteus';
import { useTheme } from '../context/ThemeContext';
import { ThemeSelectorPopover } from './ThemeSelectorPopover';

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
  onSetGridStyle?: (style: GridStyle) => void;
  onTogglePinLogic: () => void;
  onToggleWireLogicColor: () => void;
  onOpenPickDevices: () => void;
  onOpenDesignExplorer: () => void;
  onOpenDesignProps: () => void;
  onOpenGraph?: () => void;
  onOpenShortcuts: () => void;
  onSimPlay: () => void;
  onSimStep: () => void;
  onSimPause: () => void;
  onSimStop: () => void;
  isMobileDrawerOpen?: boolean;
  onToggleMobileDrawer?: () => void;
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
  onSetGridStyle,
  onTogglePinLogic,
  onToggleWireLogicColor,
  onOpenPickDevices,
  onOpenDesignExplorer,
  onOpenDesignProps,
  onOpenGraph,
  onOpenShortcuts,
  onSimPlay,
  onSimStep,
  onSimPause,
  onSimStop,
  isMobileDrawerOpen = false,
  onToggleMobileDrawer,
}) => {
  const { theme, toggleLightDark } = useTheme();
  const isDark = theme.mode === 'dark';
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileSection, setExpandedMobileSection] = useState<string>('File');
  const [isThemePickerOpen, setIsThemePickerOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuContainerRef.current && !menuContainerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setMobileMenuOpen(false);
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
      { label: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode', onClick: toggleLightDark },
      { label: 'Choose Color Theme...', onClick: () => setIsThemePickerOpen(true) },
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
    Graph: [
      {
        label: 'Digital / Logic Analyser View...',
        onClick: () => (onOpenGraph ? onOpenGraph() : onOpenPickDevices()),
      },
      {
        label: 'Reset Graph & Simulation State',
        disabled: simStatus === 'stopped',
        onClick: onSimStop,
      },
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
    Template: [
      {
        label: 'Grid Style: Lines',
        checked: gridStyle === 'lines',
        onClick: () => (onSetGridStyle ? onSetGridStyle('lines') : onCycleGrid()),
      },
      {
        label: 'Grid Style: Dots',
        checked: gridStyle === 'dots',
        onClick: () => (onSetGridStyle ? onSetGridStyle('dots') : onCycleGrid()),
      },
      {
        label: 'Grid Style: Off',
        checked: gridStyle === 'none',
        onClick: () => (onSetGridStyle ? onSetGridStyle('none') : onCycleGrid()),
      },
      { label: '', divider: true },
      { label: 'Sheet & UI Themes...', onClick: () => setIsThemePickerOpen(true) },
      { label: 'Set Design & Sheet Properties...', onClick: onOpenDesignProps },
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

  const primaryIcon = isDark ? 'text-sky-400' : 'text-[#1e3a8a]';
  const neutralIcon = 'text-[var(--p-text)]';
  const mutedIcon = 'text-[var(--p-text-muted)]';

  return (
    <header ref={menuContainerRef} className="shrink-0 bg-[var(--p-chrome)] border-b border-[var(--p-border)] select-none z-30">
      {/* Row 1: Classic Proteus 8 Menu Bar + Theme Switcher & Samples */}
      <div className="flex items-center justify-between gap-1 px-1.5 py-0.5 bg-[var(--p-chrome-alt)] border-b border-[var(--p-border-soft)] text-[11px]">
        {/* Mobile Menu Trigger (< md) */}
        <div className="relative md:hidden">
          <button
            type="button"
            onClick={() => {
              setIsThemePickerOpen(false);
              setMobileMenuOpen((o) => !o);
            }}
            aria-label="Open Menu"
            aria-expanded={mobileMenuOpen}
            className={`px-2 py-1 rounded-xs text-[var(--p-text)] whitespace-nowrap flex items-center gap-1 border ${
              mobileMenuOpen
                ? 'bg-[var(--p-accent-soft)] border-[var(--p-accent-border)]'
                : 'bg-[var(--p-panel)] border-[var(--p-border)]'
            }`}
          >
            <Menu className="w-3.5 h-3.5" />
            <span className="font-medium">Menu</span>
          </button>

          {mobileMenuOpen && (
            <div
              className="fixed left-1.5 top-9 w-[280px] max-w-[calc(100vw-12px)] max-h-[72vh] overflow-y-auto bg-[var(--p-chrome)] border border-[var(--p-border)] proteus-dialog-shadow py-1 z-50"
              role="menu"
              aria-label="Mobile Main Menu"
            >
              {Object.keys(menus).map((menuName) => {
                const expanded = expandedMobileSection === menuName;
                return (
                  <div key={menuName} className="border-b border-[var(--p-border-soft)] last:border-b-0">
                    <button
                      type="button"
                      onClick={() => setExpandedMobileSection(expanded ? '' : menuName)}
                      className="w-full px-3 py-2 text-left text-[12px] font-semibold text-[var(--p-text)] bg-[var(--p-chrome-alt)] flex items-center justify-between"
                    >
                      <span>{menuName}</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                    </button>
                    {expanded && (
                      <div className="bg-[var(--p-panel)] py-0.5">
                        {menus[menuName].map((item, idx) =>
                          item.divider ? (
                            <div key={`mdiv-${idx}`} className="my-0.5 border-t border-[var(--p-border-soft)]" />
                          ) : (
                            <button
                              key={item.label}
                              type="button"
                              disabled={item.disabled}
                              onClick={() => {
                                setMobileMenuOpen(false);
                                item.onClick?.();
                              }}
                              className={`w-full px-3 py-2 text-left text-[11.5px] flex items-center justify-between gap-2 ${
                                item.disabled
                                  ? 'text-[var(--p-text-muted)] opacity-50'
                                  : 'text-[var(--p-text)] active:bg-[var(--p-accent)] active:text-white'
                              }`}
                            >
                              <span className="flex items-center gap-2 truncate">
                                <span className="w-3 inline-flex justify-center shrink-0">
                                  {item.checked ? <Check className="w-3 h-3 text-[var(--p-accent)]" /> : null}
                                </span>
                                <span className="truncate">{item.label}</span>
                              </span>
                            </button>
                          )
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Desktop Classic Horizontal Menu Bar (unchanged on md+) */}
        <div className="hidden md:flex items-center">
          {Object.keys(menus).map((menuName) => (
            <div key={menuName} className="relative">
              <button
                type="button"
                onClick={() => {
                  setIsThemePickerOpen(false);
                  setOpenMenu(openMenu === menuName ? null : menuName);
                }}
                onMouseEnter={() => {
                  if (openMenu) setOpenMenu(menuName);
                }}
                className={`px-2 py-0.5 rounded-xs text-[var(--p-text)] whitespace-nowrap ${
                  openMenu === menuName
                    ? 'bg-[var(--p-accent-soft)] border border-[var(--p-accent-border)]'
                    : 'border border-transparent hover:bg-[var(--p-accent-hover)] hover:border-[var(--p-accent-border)]'
                }`}
              >
                {menuName}
              </button>
              {openMenu === menuName && (
                <div
                  className="absolute left-0 top-full mt-0.5 min-w-[244px] bg-[var(--p-chrome)] border border-[var(--p-border)] proteus-dialog-shadow py-1 z-50"
                  role="menu"
                >
                  {menus[menuName].map((item, idx) =>
                    item.divider ? (
                      <div key={`div-${idx}`} className="my-1 border-t border-[var(--p-border-soft)]" />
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
                            ? 'text-[var(--p-text-muted)] opacity-50 cursor-not-allowed'
                            : 'text-[var(--p-text)] hover:bg-[var(--p-accent)] hover:text-white'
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

        <div className="flex items-center gap-1 md:gap-1.5 pr-0.5 md:pr-1 shrink-0">
          <span className="text-[11px] font-semibold text-[var(--p-text-muted)] hidden lg:inline whitespace-nowrap mr-1">
            {projectTitle} — Proteus 8 Professional
          </span>

          {/* Quick Light / Dark Mode Toggle */}
          <button
            type="button"
            onClick={toggleLightDark}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="px-2 py-1 md:py-0.5 text-[11px] font-medium bg-[var(--p-panel)] border border-[var(--p-border)] rounded-xs text-[var(--p-text)] hover:bg-[var(--p-accent-hover)] hover:border-[var(--p-accent-border)] whitespace-nowrap flex items-center gap-1 shrink-0"
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5 md:w-3 md:h-3 text-amber-400" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 md:w-3 md:h-3 text-[#1d4ed8]" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          {/* Theme Selector Button + Popover */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => {
                setOpenMenu(null);
                setMobileMenuOpen(false);
                setIsThemePickerOpen((o) => !o);
              }}
              title="Choose Schematic & UI Theme"
              aria-label={`Themes (${theme.shortName})`}
              aria-expanded={isThemePickerOpen}
              className={`px-2 py-1 md:py-0.5 text-[11px] font-medium border rounded-xs whitespace-nowrap flex items-center gap-1.5 ${
                isThemePickerOpen
                  ? 'bg-[var(--p-accent-soft)] border-[var(--p-accent-border)] text-[var(--p-text)]'
                  : 'bg-[var(--p-panel)] border-[var(--p-border)] text-[var(--p-text)] hover:bg-[var(--p-accent-hover)] hover:border-[var(--p-accent-border)]'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-full border shrink-0"
                style={{
                  backgroundColor: theme.swatch.sheet,
                  borderColor: theme.swatch.icStroke,
                }}
                aria-hidden="true"
              />
              <Palette className={`w-3.5 h-3.5 md:w-3 md:h-3 ${isDark ? 'text-sky-400' : 'text-[#1d4ed8]'}`} />
              <span className="hidden md:inline">{theme.shortName}</span>
              <ChevronDown className="w-3 h-3 text-[var(--p-text-muted)]" />
            </button>
            <ThemeSelectorPopover
              isOpen={isThemePickerOpen}
              onClose={() => setIsThemePickerOpen(false)}
            />
          </div>

          <button
            type="button"
            onClick={onOpenSamples}
            className="px-2 py-1 md:py-0.5 text-[11px] font-medium bg-[var(--p-panel)] border border-[var(--p-border)] rounded-xs text-[var(--p-text)] hover:bg-[var(--p-accent-hover)] hover:border-[var(--p-accent-border)] whitespace-nowrap flex items-center gap-1 shrink-0"
          >
            <FolderOpen className={`w-3.5 h-3.5 md:w-3 md:h-3 ${isDark ? 'text-sky-400' : 'text-[#1d4ed8]'}`} />
            <span>Samples</span>
            <ChevronDown className="w-3 h-3 text-[var(--p-text-muted)]" />
          </button>
        </div>
      </div>

      {/* Row 2: Proteus Main Schematic Icon Toolbar (single-row scroll on mobile, wrapped on md+) */}
      <div className="flex items-center flex-nowrap overflow-x-auto proteus-no-scrollbar md:flex-wrap md:overflow-visible gap-0.5 px-1.5 py-0.5 md:py-1 bg-[var(--p-chrome)] border-b border-[var(--p-border)]">
        {/* File group */}
        <button
          type="button"
          onClick={onNewProject}
          title="New Project (Ctrl+N)"
          aria-label="New Project"
          className="proteus-tool-btn p-1 rounded-xs shrink-0"
        >
          <FilePlus2 className={`w-4 h-4 ${primaryIcon}`} />
        </button>
        <button
          type="button"
          onClick={onImportFile}
          title="Open Project File (.pdsprj)"
          aria-label="Open Project File"
          className="proteus-tool-btn shrink-0 p-1 rounded-xs"
        >
          <FolderOpen className={`w-4 h-4 ${isDark ? 'text-amber-400' : 'text-[#b45309]'}`} />
        </button>
        <button
          type="button"
          onClick={onSaveProject}
          title="Save Project (.pdsprj)"
          aria-label="Save Project"
          className="proteus-tool-btn shrink-0 p-1 rounded-xs"
        >
          <Save className={`w-4 h-4 ${isDark ? 'text-sky-400' : 'text-[#1d4ed8]'}`} />
        </button>
        <button
          type="button"
          onClick={onExportPng}
          title="Export Schematic PNG"
          aria-label="Export Schematic PNG"
          className="proteus-tool-btn shrink-0 p-1 rounded-xs"
        >
          <Download className={`w-4 h-4 ${isDark ? 'text-teal-400' : 'text-[#0f766e]'}`} />
        </button>

        <div className="h-5 w-px bg-[var(--p-border)] mx-1 shrink-0" aria-hidden="true" />

        {/* Edit group */}
        <button
          type="button"
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
          aria-label="Undo"
          className="proteus-tool-btn shrink-0 p-1 rounded-xs disabled:opacity-35"
        >
          <Undo2 className={`w-4 h-4 ${neutralIcon}`} />
        </button>
        <button
          type="button"
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo (Ctrl+Y)"
          aria-label="Redo"
          className="proteus-tool-btn shrink-0 p-1 rounded-xs disabled:opacity-35"
        >
          <Redo2 className={`w-4 h-4 ${neutralIcon}`} />
        </button>
        <button
          type="button"
          onClick={onCopy}
          disabled={!hasSelection}
          title="Duplicate Selected (Ctrl+D)"
          aria-label="Duplicate Selected"
          className="proteus-tool-btn shrink-0 p-1 rounded-xs disabled:opacity-35"
        >
          <Copy className={`w-4 h-4 ${neutralIcon}`} />
        </button>
        <button
          type="button"
          onClick={onDeleteSelected}
          disabled={!hasSelection}
          title="Delete Selected (Del)"
          aria-label="Delete Selected"
          className="proteus-tool-btn shrink-0 p-1 rounded-xs disabled:opacity-35"
        >
          <Trash2 className={`w-4 h-4 ${isDark ? 'text-rose-400' : 'text-[#b91c1c]'}`} />
        </button>

        <div className="h-5 w-px bg-[var(--p-border)] mx-1 shrink-0" aria-hidden="true" />

        {/* View / Zoom / Pan / Grid group */}
        <button
          type="button"
          onClick={onCycleGrid}
          title={`Toggle Grid (Current: ${gridStyle}) [G]`}
          aria-label="Toggle Grid"
          className={`proteus-tool-btn p-1 rounded-xs ${gridStyle !== 'none' ? 'active' : ''}`}
        >
          <Grid3X3 className={`w-4 h-4 ${mutedIcon}`} />
        </button>
        <button
          type="button"
          onClick={onTogglePanMode}
          title="Pan Sheet (Drag Sheet, or Space+Drag)"
          aria-label="Pan Sheet"
          className={`proteus-tool-btn p-1 rounded-xs ${activeMode === 'pan' ? 'active' : ''}`}
        >
          <Hand className={`w-4 h-4 ${primaryIcon}`} />
        </button>
        <button
          type="button"
          onClick={onCenterAtCursor}
          title="Center Sheet at Cursor / Reset Center (F5)"
          aria-label="Center Sheet"
          className="proteus-tool-btn shrink-0 p-1 rounded-xs"
        >
          <Crosshair className={`w-4 h-4 ${primaryIcon}`} />
        </button>
        <button
          type="button"
          onClick={onZoomIn}
          title="Zoom In (F6)"
          aria-label="Zoom In"
          className="proteus-tool-btn shrink-0 p-1 rounded-xs"
        >
          <ZoomIn className={`w-4 h-4 ${primaryIcon}`} />
        </button>
        <button
          type="button"
          onClick={onZoomOut}
          title="Zoom Out (F7)"
          aria-label="Zoom Out"
          className="proteus-tool-btn shrink-0 p-1 rounded-xs"
        >
          <ZoomOut className={`w-4 h-4 ${primaryIcon}`} />
        </button>
        <button
          type="button"
          onClick={onZoomFit}
          title="Zoom to Entire Sheet (F8)"
          aria-label="Zoom to Entire Sheet"
          className="proteus-tool-btn shrink-0 p-1 rounded-xs"
        >
          <Maximize2 className={`w-4 h-4 ${primaryIcon}`} />
        </button>
        <button
          type="button"
          onClick={onToggleZoomAreaMode}
          title="Zoom to Area (Drag Box or Shift+Drag)"
          aria-label="Zoom to Area"
          className={`proteus-tool-btn p-1 rounded-xs ${activeMode === 'zoom_area' ? 'active' : ''}`}
        >
          <ScanSearch className={`w-4 h-4 ${primaryIcon}`} />
        </button>

        <div className="h-5 w-px bg-[var(--p-border)] mx-1 shrink-0" aria-hidden="true" />

        {/* Component Tools */}
        <button
          type="button"
          onClick={onOpenPickDevices}
          title="Pick Devices from Library (P)"
          aria-label="Pick Devices"
          className="proteus-tool-btn shrink-0 px-2 py-1 rounded-xs flex items-center gap-1 text-[11px] font-medium text-[var(--p-text)]"
        >
          <Search className={`w-3.5 h-3.5 ${isDark ? 'text-sky-400' : 'text-[#1d4ed8]'}`} />
          <Plus className={`w-3 h-3 -ml-1 ${isDark ? 'text-emerald-400' : 'text-[#15803d]'}`} />
          <span className="whitespace-nowrap">Pick Devices</span>
        </button>
        <button
          type="button"
          onClick={onOpenDesignExplorer}
          title="Design Explorer — Bill of Materials & Netlist (Ctrl+E)"
          aria-label="Design Explorer"
          className="proteus-tool-btn shrink-0 px-2 py-1 rounded-xs flex items-center gap-1 text-[11px] font-medium text-[var(--p-text)]"
        >
          <Layers className={`w-3.5 h-3.5 ${isDark ? 'text-teal-400' : 'text-[#0f766e]'}`} />
          <span className="whitespace-nowrap">Explorer</span>
        </button>
        <button
          type="button"
          onClick={onRotateCW}
          title="Rotate Clockwise (+)"
          aria-label="Rotate Clockwise"
          className="proteus-tool-btn shrink-0 p-1 rounded-xs"
        >
          <RotateCw className={`w-4 h-4 ${mutedIcon}`} />
        </button>
        <button
          type="button"
          onClick={onRotateCCW}
          title="Rotate Anti-Clockwise (-)"
          aria-label="Rotate Anti-Clockwise"
          className="proteus-tool-btn shrink-0 p-1 rounded-xs"
        >
          <RotateCcw className={`w-4 h-4 ${mutedIcon}`} />
        </button>

        <div className="h-5 w-px bg-[var(--p-border)] mx-1 shrink-0" aria-hidden="true" />

        {/* Logic Display Toggles */}
        <button
          type="button"
          onClick={onTogglePinLogic}
          title="Toggle Pin Logic State Squares (Red=1, Blue=0)"
          aria-label="Toggle Pin Logic Squares"
          className={`proteus-tool-btn px-1.5 py-0.5 rounded-xs text-[10px] font-semibold whitespace-nowrap flex items-center gap-1 ${
            showPinLogic ? 'active text-[var(--p-text)]' : 'text-[var(--p-text-muted)]'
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
            showWireLogicColor ? 'active text-[var(--p-text)]' : 'text-[var(--p-text-muted)]'
          }`}
        >
          Wire Color
        </button>

        <div className="h-5 w-px bg-[var(--p-border)] mx-1 shrink-0" aria-hidden="true" />

        {/* Top quick sim mirror for convenience */}
        <div className="flex items-center gap-0.5 shrink-0" aria-label="Simulation Quick Controls">
          <button
            type="button"
            onClick={onSimPlay}
            disabled={simStatus === 'running'}
            title="Run Simulation (F12)"
            aria-label="Run Simulation Toolbar"
            className={`proteus-tool-btn p-1 rounded-xs ${simStatus === 'running' ? 'active' : ''}`}
          >
            <Play className={`w-3.5 h-3.5 ${isDark ? 'text-emerald-400 fill-emerald-400' : 'text-[#15803d] fill-[#15803d]'}`} />
          </button>
          <button
            type="button"
            onClick={onSimStep}
            title="Step Simulation"
            aria-label="Step Simulation Toolbar"
            className="proteus-tool-btn shrink-0 p-1 rounded-xs"
          >
            <SkipForward className={`w-3.5 h-3.5 ${isDark ? 'text-sky-400' : 'text-[#1d4ed8]'}`} />
          </button>
          <button
            type="button"
            onClick={onSimPause}
            disabled={simStatus !== 'running'}
            title="Pause Simulation"
            aria-label="Pause Simulation Toolbar"
            className={`proteus-tool-btn p-1 rounded-xs disabled:opacity-35 ${simStatus === 'paused' ? 'active' : ''}`}
          >
            <Pause className={`w-3.5 h-3.5 ${isDark ? 'text-amber-400' : 'text-[#b45309]'}`} />
          </button>
          <button
            type="button"
            onClick={onSimStop}
            disabled={simStatus === 'stopped'}
            title="Stop Simulation"
            aria-label="Stop Simulation Toolbar"
            className="proteus-tool-btn shrink-0 p-1 rounded-xs disabled:opacity-35"
          >
            <Square className={`w-3.5 h-3.5 ${isDark ? 'text-rose-400 fill-rose-400' : 'text-[#b91c1c] fill-[#b91c1c]'}`} />
          </button>
        </div>

        <button
          type="button"
          onClick={onOpenShortcuts}
          title="Keyboard Shortcuts & Help (F1)"
          aria-label="Help and Shortcuts"
          className="proteus-tool-btn shrink-0 p-1 rounded-xs ml-auto shrink-0"
        >
          <HelpCircle className={`w-4 h-4 ${isDark ? 'text-sky-400' : 'text-[#1d4ed8]'}`} />
        </button>
      </div>

      {/* Row 3: Classic Proteus 8 MDI Document Tabs right above workspace */}
      <div className="flex items-end justify-between px-2 pt-1 bg-[var(--p-chrome-deep)]">
        <nav className="flex items-end gap-0.5" aria-label="Workspace Tabs">
          <button
            type="button"
            onClick={() => onTabChange('schematic')}
            className={`px-3 py-1 text-[11px] font-medium border border-b-0 rounded-t-xs whitespace-nowrap transition-colors flex items-center gap-1.5 ${
              activeTab === 'schematic'
                ? 'bg-[var(--p-panel)] text-[var(--p-text)] border-[var(--p-border)] relative top-[1px] pb-[5px]'
                : 'bg-[var(--p-tab-inactive)] text-[var(--p-text-muted)] border-[var(--p-border)] hover:bg-[var(--p-accent-hover)]'
            }`}
          >
            <span className="inline-block w-2.5 h-2.5 border border-[var(--p-accent)] bg-[var(--p-accent-soft)]" aria-hidden="true" />
            Schematic Capture
          </button>
          <button
            type="button"
            onClick={() => onTabChange('homepage')}
            className={`px-3 py-1 text-[11px] font-medium border border-b-0 rounded-t-xs whitespace-nowrap transition-colors ${
              activeTab === 'homepage'
                ? 'bg-[var(--p-panel)] text-[var(--p-text)] border-[var(--p-border)] relative top-[1px] pb-[5px]'
                : 'bg-[var(--p-tab-inactive)] text-[var(--p-text-muted)] border-[var(--p-border)] hover:bg-[var(--p-accent-hover)]'
            }`}
          >
            Homepage
          </button>
        </nav>

        <div className="flex items-center gap-1.5 pb-1 pr-0.5 md:pr-1 text-[10px] font-mono-tabular text-[var(--p-text-muted)]">
          {onToggleMobileDrawer && activeTab === 'schematic' && (
            <button
              type="button"
              onClick={onToggleMobileDrawer}
              aria-label={isMobileDrawerOpen ? 'Hide Devices Panel' : 'Show Devices Panel'}
              aria-expanded={isMobileDrawerOpen}
              className={`md:hidden px-2 py-0.5 text-[10.5px] font-sans font-semibold border rounded-xs flex items-center gap-1 ${
                isMobileDrawerOpen
                  ? 'bg-[var(--p-accent)] text-white border-[var(--p-accent-border)]'
                  : 'bg-[var(--p-panel)] text-[var(--p-text)] border-[var(--p-border)]'
              }`}
            >
              <SlidersHorizontal className="w-3 h-3" />
              <span>Devices</span>
            </button>
          )}
          <span
            className="hidden md:inline-flex items-center justify-center w-3.5 h-3.5 rounded-xs bg-[var(--p-accent)] text-white text-[9px] font-bold"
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
