import React, { useCallback, useEffect, useRef, useState } from 'react';
import { DEVICE_MAP, getDeviceDef } from './data/deviceLibrary';
import {
  BLANK_PROJECT,
  FULL_ADDER_SAMPLE,
  SampleCircuitEntry,
} from './data/sampleCircuits';
import { stepSimulation } from './engine/logicSim';
import {
  GridStyle,
  PlacedComponent,
  Point,
  Rotation,
  SchematicProject,
  SimulationSnapshot,
  SimulationStatus,
  ToolMode,
} from './types/proteus';
import { buildOrthogonalPath, getComponentBounds, hitTestWire, snapPoint } from './utils/geometry';
import { MenuBar } from './components/MenuBar';
import { ModeToolbar } from './components/ModeToolbar';
import { LeftSidebar } from './components/LeftSidebar';
import { SchematicCanvas, MAX_ZOOM, MIN_ZOOM, ViewportState } from './components/SchematicCanvas';
import { TransportBar } from './components/TransportBar';
import { PickDevicesModal } from './components/PickDevicesModal';
import { EditComponentModal } from './components/EditComponentModal';
import { DesignPropertiesModal } from './components/DesignPropertiesModal';
import { SamplesModal } from './components/SamplesModal';
import { ShortcutsModal } from './components/ShortcutsModal';
import { InstrumentWindow } from './components/InstrumentWindow';
import { HomepageView } from './components/HomepageView';
import { DesignExplorerModal } from './components/DesignExplorerModal';

const STORAGE_KEY = 'proteus_isis_active_project_v1';

const DEFAULT_PICKED_DEVICES = [
  'AND',
  'OR',
  'OR_3',
  'NOT',
  'NAND',
  'NOR',
  'XOR',
  'JKFF',
  'RSFF_CLK',
  'RES',
  '2N2222',
  'NPN',
  '7400',
  '7404',
  '7408',
  '7410',
  '7432',
  '7485',
  '7486',
  '74138',
  '74147',
  '74153',
  '74155',
  '4008',
  '4011',
  '4077',
  '7447',
  '74LS00',
  '74LS02',
  '74LS04',
  '74LS08',
  '74LS11',
  '74LS32',
  '74LS85',
  '74LS86',
  '74LS147',
  '74LS266',
  '74LS74',
  '74LS76',
  '7476',
  '7473',
  '74106',
  '74107',
  '74109',
  '7490',
  '7492',
  '7493',
  '74LS90',
  '74LS93',
  '74LS161',
  '74LS47',
  '74LS48',
  '74LS00N',
  '74LS04N',
  '74LS08N',
  '74LS32N',
  '74LS86N',
  'CLOCK',
  'LOGICSTATE',
  'LOGICPROBE',
  'LOGICPROBE_BIG',
  'LED-RED',
  'LED-GREEN',
  '7SEG-COM-ANODE',
  '7SEG-COM-CAT-BLUE',
  '7SEG-COM-CAT-GRN',
  '7SEG-COM-CAT-RED',
  '7SEG-BCD',
  'SWITCH',
  'BUTTON',
];

function cloneProject(p: SchematicProject): SchematicProject {
  return JSON.parse(JSON.stringify(p));
}

function loadInitialProject(): SchematicProject {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as SchematicProject;
      if (parsed && Array.isArray(parsed.components) && Array.isArray(parsed.wires)) {
        return parsed;
      }
    }
  } catch {
    // ignore invalid storage
  }
  return cloneProject(FULL_ADDER_SAMPLE);
}

export default function App() {
  const [project, setProject] = useState<SchematicProject>(() => loadInitialProject());
  const [history, setHistory] = useState<SchematicProject[]>([]);
  const [future, setFuture] = useState<SchematicProject[]>([]);

  const [activeTab, setActiveTab] = useState<'homepage' | 'schematic'>('schematic');
  const [activeMode, setActiveMode] = useState<ToolMode>('selection');
  const [pickedDevices, setPickedDevices] = useState<string[]>(DEFAULT_PICKED_DEVICES);
  const [activeDeviceType, setActiveDeviceType] = useState<string | null>('AND');

  const [placementRotation, setPlacementRotation] = useState<Rotation>(0);
  const [placementMirrorX, setPlacementMirrorX] = useState(false);
  const [placementMirrorY, setPlacementMirrorY] = useState(false);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [gridStyle, setGridStyle] = useState<GridStyle>('lines');
  const [showPinLogic, setShowPinLogic] = useState(true);
  const [showWireLogicColor, setShowWireLogicColor] = useState(true);

  const [simStatus, setSimStatus] = useState<SimulationStatus>('stopped');
  const [simSnapshot, setSimSnapshot] = useState<SimulationSnapshot | null>(null);

  const [viewport, setViewport] = useState<ViewportState>({
    panX: 0,
    panY: 0,
    zoom: 0.78,
    width: 1000,
    height: 700,
  });
  const [cursorCoord, setCursorCoord] = useState<Point>({ x: 0, y: 0 });
  const [statusMessage, setStatusMessage] = useState(
    'Click Play (F12) to simulate, click pins to wire, or press P to Pick Devices'
  );

  // Modals & Virtual Instruments
  const [isPickOpen, setIsPickOpen] = useState(false);
  const [isDesignExplorerOpen, setIsDesignExplorerOpen] = useState(false);
  const [editingComponent, setEditingComponent] = useState<PlacedComponent | null>(null);
  const [isDesignPropsOpen, setIsDesignPropsOpen] = useState(false);
  const [isSamplesOpen, setIsSamplesOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [openInstrumentIds, setOpenInstrumentIds] = useState<string[]>([]);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerCanvasPosRef = useRef<Point | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Persist project automatically
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
    } catch {
      // ignore storage quota errors
    }
  }, [project]);

  // Commit project edit with undo stack
  const commitProject = useCallback((updater: (prev: SchematicProject) => SchematicProject) => {
    setProject((prev) => {
      const next = updater(prev);
      setHistory((h) => [...h.slice(-39), prev]);
      setFuture([]);
      return next;
    });
  }, []);

  // Simulation loop (60ms tick)
  const projectRef = useRef(project);
  projectRef.current = project;

  useEffect(() => {
    if (simStatus !== 'running') return;
    const interval = window.setInterval(() => {
      const p = projectRef.current;
      setSimSnapshot((prev) =>
        stepSimulation(p.components, p.wires, p.junctions, p.wireLabels, prev, 60)
      );
    }, 60);
    return () => window.clearInterval(interval);
  }, [simStatus]);

  // Re-evaluate combinational state immediately when interactive inputs change while running/paused
  useEffect(() => {
    if (simStatus === 'stopped') return;
    setSimSnapshot((prev) =>
      stepSimulation(
        project.components,
        project.wires,
        project.junctions,
        project.wireLabels,
        prev,
        0
      )
    );
  }, [project.components, project.wires, project.junctions, project.wireLabels, simStatus]);

  const handleSimPlay = useCallback(() => {
    setSelectedIds([]);
    setSimStatus('running');
    setSimSnapshot((prev) =>
      prev ??
      stepSimulation(
        projectRef.current.components,
        projectRef.current.wires,
        projectRef.current.junctions,
        projectRef.current.wireLabels,
        null,
        0
      )
    );
    setStatusMessage('Simulation running — click LOGICSTATE / SWITCH / BUTTON to interact');
  }, []);

  const handleSimStep = useCallback(() => {
    setSimStatus('paused');
    setSimSnapshot((prev) =>
      stepSimulation(
        projectRef.current.components,
        projectRef.current.wires,
        projectRef.current.junctions,
        projectRef.current.wireLabels,
        prev,
        100
      )
    );
    setStatusMessage('Stepped simulation by 100ms');
  }, []);

  const handleSimPause = useCallback(() => {
    setSimStatus('paused');
    setStatusMessage('Simulation paused');
  }, []);

  const handleSimStop = useCallback(() => {
    setSimStatus('stopped');
    setSimSnapshot(null);
    setStatusMessage('Simulation stopped');
  }, []);

  const handleUndo = useCallback(() => {
    setHistory((h) => {
      if (h.length === 0) return h;
      const previous = h[h.length - 1];
      setFuture((f) => [projectRef.current, ...f]);
      setProject(previous);
      return h.slice(0, -1);
    });
  }, []);

  const handleRedo = useCallback(() => {
    setFuture((f) => {
      if (f.length === 0) return f;
      const next = f[0];
      setHistory((h) => [...h, projectRef.current]);
      setProject(next);
      return f.slice(1);
    });
  }, []);

  const nextReferenceFor = (deviceType: string, existing: PlacedComponent[]): string => {
    const def = getDeviceDef(deviceType);
    const prefix = def?.defaultPrefix ?? 'U';
    let idx = 1;
    const used = new Set(existing.map((c) => c.reference));
    while (used.has(`${prefix}${idx}`)) idx++;
    return `${prefix}${idx}`;
  };

  const handlePlaceComponent = useCallback(
    (deviceType: string, x: number, y: number) => {
      const def = DEVICE_MAP[deviceType];
      if (!def) return;
      const newComp: PlacedComponent = {
        id: `comp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        deviceType,
        reference: nextReferenceFor(deviceType, projectRef.current.components),
        value: def.defaultValue,
        x,
        y,
        rotation: placementRotation,
        mirrorX: placementMirrorX,
        mirrorY: placementMirrorY,
        state:
          deviceType === 'LOGICSTATE'
            ? { logicValue: 0 }
            : deviceType === 'GEN_DC'
            ? { logicValue: 1 }
            : deviceType === 'DCLOCK' || deviceType === 'CLOCK' || deviceType === 'GEN_DPULSE'
            ? { frequencyHz: def.defaultFrequencyHz ?? 1 }
            : deviceType === 'GEN_DPATTERN'
            ? { frequencyHz: def.defaultFrequencyHz ?? 2, patternBits: '10110010' }
            : deviceType === 'PATTERN_GENERATOR'
            ? { patternOutputs: 0 }
            : undefined,
      };
      commitProject((prev) => ({
        ...prev,
        components: [...prev.components, newComp],
      }));
      setSelectedIds([newComp.id]);
      setStatusMessage(`Placed ${newComp.reference} (${def.name})`);
    },
    [commitProject, placementMirrorX, placementMirrorY, placementRotation]
  );

  const handleMoveComponent = useCallback(
    (id: string, newX: number, newY: number) => {
      setProject((prev) => ({
        ...prev,
        components: prev.components.map((c) => (c.id === id ? { ...c, x: newX, y: newY } : c)),
      }));
    },
    []
  );

  const handleAddWire = useCallback(
    (points: Point[], _startPinCoord?: Point, endPinCoord?: Point, endOnWire?: boolean) => {
      if (points.length < 2) return;
      const newWire = {
        id: `wire-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        points,
      };
      commitProject((prev) => {
        const nextJunctions = [...prev.junctions];
        // Add junction at start if start point lies mid-wire on an existing wire
        const startPt = points[0];
        const startHitsExisting = hitTestWire(startPt, prev.wires, 15);
        if (
          startHitsExisting &&
          !nextJunctions.some((j) => j.x === startPt.x && j.y === startPt.y)
        ) {
          nextJunctions.push({
            id: `junc-${Date.now()}-s`,
            x: startPt.x,
            y: startPt.y,
          });
        }
        if (
          endOnWire &&
          endPinCoord &&
          !nextJunctions.some((j) => j.x === endPinCoord.x && j.y === endPinCoord.y)
        ) {
          nextJunctions.push({
            id: `junc-${Date.now()}-e`,
            x: endPinCoord.x,
            y: endPinCoord.y,
          });
        }
        return {
          ...prev,
          wires: [...prev.wires, newWire],
          junctions: nextJunctions,
        };
      });
    },
    [commitProject]
  );

  const handleAddJunction = useCallback(
    (x: number, y: number) => {
      commitProject((prev) => {
        if (prev.junctions.some((j) => j.x === x && j.y === y)) return prev;
        return {
          ...prev,
          junctions: [...prev.junctions, { id: `junc-${Date.now()}`, x, y }],
        };
      });
      setStatusMessage(`Placed junction at ${x}th, ${y}th`);
    },
    [commitProject]
  );

  const handleAddWireLabel = useCallback(
    (x: number, y: number, text: string) => {
      commitProject((prev) => ({
        ...prev,
        wireLabels: [...prev.wireLabels, { id: `lbl-${Date.now()}`, x, y, text }],
      }));
      setStatusMessage(`Added wire label "${text}"`);
    },
    [commitProject]
  );

  const handleAddTextAnnotation = useCallback(
    (x: number, y: number, text: string) => {
      commitProject((prev) => ({
        ...prev,
        annotations: [...prev.annotations, { id: `txt-${Date.now()}`, x, y, text, fontSize: 13, color: '#000080' }],
      }));
    },
    [commitProject]
  );

  const handleToggleInteractive = useCallback((id: string, pressed?: boolean) => {
    setProject((prev) => ({
      ...prev,
      components: prev.components.map((c) => {
        if (c.id !== id) return c;
        if (c.deviceType === 'LOGICSTATE') {
          const nextVal: 0 | 1 = c.state?.logicValue === 1 ? 0 : 1;
          return { ...c, state: { ...c.state, logicValue: nextVal } };
        }
        if (c.deviceType === 'SWITCH') {
          return { ...c, state: { ...c.state, closed: !c.state?.closed } };
        }
        if (c.deviceType === 'BUTTON') {
          return { ...c, state: { ...c.state, pressed: pressed ?? !c.state?.pressed } };
        }
        return c;
      }),
    }));
  }, []);

  const handleDeleteIds = useCallback(
    (ids: string[]) => {
      if (ids.length === 0) return;
      const idSet = new Set(ids);
      commitProject((prev) => ({
        ...prev,
        components: prev.components.filter((c) => !idSet.has(c.id)),
        wires: prev.wires.filter((w) => !idSet.has(w.id)),
        junctions: prev.junctions.filter((j) => !idSet.has(j.id)),
        wireLabels: prev.wireLabels.filter((l) => !idSet.has(l.id)),
        annotations: prev.annotations.filter((a) => !idSet.has(a.id)),
      }));
      setSelectedIds([]);
      setStatusMessage('Deleted selected object(s)');
    },
    [commitProject]
  );

  const handleRotate = useCallback(
    (dir: 1 | -1, targetId?: string) => {
      const idsToRotate = targetId
        ? [targetId]
        : selectedIds.filter((id) => projectRef.current.components.some((c) => c.id === id));
      if (idsToRotate.length > 0) {
        commitProject((prev) => ({
          ...prev,
          components: prev.components.map((c) => {
            if (!idsToRotate.includes(c.id)) return c;
            const nextRot = (((c.rotation + dir * 90) % 360) + 360) % 360;
            return { ...c, rotation: nextRot as Rotation };
          }),
        }));
      } else {
        setPlacementRotation((r) => ((((r + dir * 90) % 360) + 360) % 360) as Rotation);
      }
    },
    [commitProject, selectedIds]
  );

  const handleMirror = useCallback(
    (axis: 'x' | 'y', targetId?: string) => {
      const idsToMirror = targetId
        ? [targetId]
        : selectedIds.filter((id) => projectRef.current.components.some((c) => c.id === id));
      if (idsToMirror.length > 0) {
        commitProject((prev) => ({
          ...prev,
          components: prev.components.map((c) => {
            if (!idsToMirror.includes(c.id)) return c;
            return axis === 'x' ? { ...c, mirrorX: !c.mirrorX } : { ...c, mirrorY: !c.mirrorY };
          }),
        }));
      } else {
        if (axis === 'x') setPlacementMirrorX((m) => !m);
        else setPlacementMirrorY((m) => !m);
      }
    },
    [commitProject, selectedIds]
  );

  const handleCopySelected = useCallback(() => {
    const selComps = projectRef.current.components.filter((c) => selectedIds.includes(c.id));
    if (selComps.length === 0) return;
    commitProject((prev) => {
      const cloned = selComps.map((c) => ({
        ...c,
        id: `comp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        reference: nextReferenceFor(c.deviceType, prev.components),
        x: snapPoint({ x: c.x + 300, y: c.y + 300 }).x,
        y: snapPoint({ x: c.x + 300, y: c.y + 300 }).y,
      }));
      return {
        ...prev,
        components: [...prev.components, ...cloned],
      };
    });
  }, [commitProject, selectedIds]);

  const zoomAtPoint = useCallback((factor: number, canvasPt?: Point | null) => {
    setViewport((v) => {
      const nextZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, v.zoom * factor));
      if (!canvasPt) {
        return { ...v, zoom: nextZoom };
      }
      const oldScale = 0.2 * v.zoom;
      const newScale = 0.2 * nextZoom;
      const worldX = (canvasPt.x - v.width / 2) / oldScale + v.panX;
      const worldY = (canvasPt.y - v.height / 2) / oldScale + v.panY;
      const nextPanX = worldX - (canvasPt.x - v.width / 2) / newScale;
      const nextPanY = worldY - (canvasPt.y - v.height / 2) / newScale;
      return { ...v, zoom: nextZoom, panX: nextPanX, panY: nextPanY };
    });
  }, []);

  const handleCenterAtCursor = useCallback(() => {
    const pt = pointerCanvasPosRef.current;
    if (pt) {
      setViewport((v) => {
        const scale = 0.2 * v.zoom;
        const wx = (pt.x - v.width / 2) / scale + v.panX;
        const wy = (pt.y - v.height / 2) / scale + v.panY;
        return { ...v, panX: wx, panY: wy };
      });
      setStatusMessage('Centered sheet at cursor (F5)');
    } else {
      setViewport((v) => ({ ...v, panX: 0, panY: 0 }));
      setStatusMessage('Centered sheet at origin (0, 0)');
    }
  }, []);

  const handleZoomFit = useCallback(() => {
    setViewport((v) => {
      const fitZoom = Math.min(
        (v.width - 40) / (10400 * 0.2),
        (v.height - 40) / (7200 * 0.2),
        1.25
      );
      return { ...v, panX: 0, panY: 0, zoom: Math.max(MIN_ZOOM, fitZoom) };
    });
  }, []);

  const handleSaveProject = useCallback(() => {
    const blob = new Blob([JSON.stringify(project, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.title.toLowerCase().replace(/[^a-z0-9]+/g, '_') || 'schematic'}.pdsprj`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage('Saved project (.pdsprj)');
  }, [project]);

  const handleExportPng = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.title.toLowerCase().replace(/[^a-z0-9]+/g, '_') || 'schematic'}.png`;
    a.click();
    setStatusMessage('Exported schematic image (.png)');
  }, [project.title]);

  const handleLoadSample = useCallback((sample: SampleCircuitEntry) => {
    setSimStatus('stopped');
    setSimSnapshot(null);
    setHistory([]);
    setFuture([]);
    setSelectedIds([]);
    setOpenInstrumentIds([]);
    setProject(cloneProject(sample.project));
    setActiveTab('schematic');
    setViewport((v) => {
      if (window.innerWidth < 768 && sample.project.components.length > 0) {
        let minX = Infinity;
        let minY = Infinity;
        let maxX = -Infinity;
        let maxY = -Infinity;
        for (const comp of sample.project.components) {
          const b = getComponentBounds(comp);
          minX = Math.min(minX, b.minX);
          minY = Math.min(minY, b.minY);
          maxX = Math.max(maxX, b.maxX);
          maxY = Math.max(maxY, b.maxY);
        }
        for (const wire of sample.project.wires) {
          for (const pt of wire.points) {
            minX = Math.min(minX, pt.x);
            minY = Math.min(minY, pt.y);
            maxX = Math.max(maxX, pt.x);
            maxY = Math.max(maxY, pt.y);
          }
        }
        const spanW = Math.max(1200, maxX - minX + 600);
        const spanH = Math.max(900, maxY - minY + 600);
        const fitZoom = Math.min(
          (v.width - 20) / (spanW * 0.2),
          (v.height - 20) / (spanH * 0.2),
          0.78
        );
        return {
          ...v,
          panX: (minX + maxX) / 2,
          panY: (minY + maxY) / 2,
          zoom: Math.max(MIN_ZOOM, fitZoom),
        };
      }
      const fitZoom = Math.min(
        (v.width - 40) / (10400 * 0.2),
        (v.height - 40) / (7200 * 0.2),
        0.78
      );
      return { ...v, panX: 0, panY: 0, zoom: Math.max(MIN_ZOOM, fitZoom) };
    });
    setStatusMessage(`Loaded sample project: ${sample.name}`);
  }, []);

  const handleNewProject = useCallback(() => {
    setSimStatus('stopped');
    setSimSnapshot(null);
    setHistory([]);
    setFuture([]);
    setSelectedIds([]);
    setOpenInstrumentIds([]);
    setProject(cloneProject(BLANK_PROJECT));
    setActiveTab('schematic');
    setViewport((v) => ({ ...v, panX: 0, panY: 0, zoom: 0.85 }));
    setStatusMessage('Created new blank schematic');
  }, []);

  // Global keyboard shortcuts (Proteus ISIS authentic bindings)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        handleUndo();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        handleRedo();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        handleSaveProject();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        handleCopySelected();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        setIsDesignExplorerOpen((prev) => !prev);
        return;
      }

      if (e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        setIsPickOpen(true);
      } else if (e.key === 'g' || e.key === 'G') {
        setGridStyle((s) => (s === 'dots' ? 'lines' : s === 'lines' ? 'none' : 'dots'));
      } else if (e.key === 'Escape') {
        setActiveMode('selection');
        setSelectedIds([]);
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        handleDeleteIds(selectedIds);
      } else if (e.key === '+' || e.key === '=') {
        handleRotate(1);
      } else if (e.key === '-' || e.key === '_') {
        handleRotate(-1);
      } else if (e.key === 'x' || e.key === 'X') {
        handleMirror('x');
      } else if (e.key === 'y' || e.key === 'Y') {
        handleMirror('y');
      } else if (e.key === 'F5') {
        e.preventDefault();
        handleCenterAtCursor();
      } else if (e.key === 'F6') {
        e.preventDefault();
        zoomAtPoint(1.25, pointerCanvasPosRef.current);
      } else if (e.key === 'F7') {
        e.preventDefault();
        zoomAtPoint(1 / 1.25, pointerCanvasPosRef.current);
      } else if (e.key === 'F8') {
        e.preventDefault();
        handleZoomFit();
      } else if (e.key === 'F12') {
        e.preventDefault();
        if (simStatus === 'running') handleSimPause();
        else handleSimPlay();
      } else if (e.key === 'F1') {
        e.preventDefault();
        setIsShortcutsOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    handleCenterAtCursor,
    handleCopySelected,
    handleDeleteIds,
    handleMirror,
    handleRedo,
    handleRotate,
    handleSaveProject,
    handleSimPause,
    handleSimPlay,
    handleUndo,
    handleZoomFit,
    selectedIds,
    simStatus,
    zoomAtPoint,
  ]);

  const handleModeChange = (mode: ToolMode) => {
    setActiveMode(mode);
    if (mode === 'terminal') setActiveDeviceType('POWER');
    else if (mode === 'generator') setActiveDeviceType('DCLOCK');
    else if (mode === 'instrument') setActiveDeviceType('OSCILLOSCOPE');
    else if (mode === 'probe') setActiveDeviceType('LOGICPROBE');
    else if (mode === 'component' && (!activeDeviceType || DEVICE_MAP[activeDeviceType]?.placementMode)) {
      setActiveDeviceType(pickedDevices[0] ?? 'AND');
    }
    if (window.innerWidth < 768) {
      if (mode === 'component' || mode === 'terminal' || mode === 'generator' || mode === 'probe' || mode === 'instrument') {
        setIsMobileDrawerOpen(true);
      } else {
        setIsMobileDrawerOpen(false);
      }
    }
  };

  // Used to suppress unused buildOrthogonalPath lint if needed, or we use it in quick-wire helpers
  void buildOrthogonalPath;

  return (
    <div className="h-dvh w-screen flex flex-col bg-[var(--p-workspace)] text-[var(--p-text)] overflow-hidden">
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdsprj,.json"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            try {
              const parsed = JSON.parse(String(reader.result)) as SchematicProject;
              if (parsed && Array.isArray(parsed.components) && Array.isArray(parsed.wires)) {
                setSimStatus('stopped');
                setSimSnapshot(null);
                setProject(parsed);
                setActiveTab('schematic');
                setStatusMessage(`Opened ${file.name}`);
              }
            } catch {
              setStatusMessage('Invalid project file format');
            }
          };
          reader.readAsText(file);
          e.target.value = '';
        }}
      />

      <MenuBar
        projectTitle={project.title}
        activeTab={activeTab}
        activeMode={activeMode}
        onTabChange={setActiveTab}
        canUndo={history.length > 0}
        canRedo={future.length > 0}
        hasSelection={selectedIds.length > 0}
        gridStyle={gridStyle}
        showPinLogic={showPinLogic}
        showWireLogicColor={showWireLogicColor}
        simStatus={simStatus}
        onNewProject={handleNewProject}
        onOpenSamples={() => setIsSamplesOpen(true)}
        onImportFile={() => fileInputRef.current?.click()}
        onSaveProject={handleSaveProject}
        onExportPng={handleExportPng}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onCopy={handleCopySelected}
        onDeleteSelected={() => handleDeleteIds(selectedIds)}
        onRotateCW={() => handleRotate(1)}
        onRotateCCW={() => handleRotate(-1)}
        onMirrorX={() => handleMirror('x')}
        onMirrorY={() => handleMirror('y')}
        onZoomIn={() => zoomAtPoint(1.25)}
        onZoomOut={() => zoomAtPoint(1 / 1.25)}
        onZoomFit={handleZoomFit}
        onCenterAtCursor={handleCenterAtCursor}
        onTogglePanMode={() => {
          setActiveMode((m) => (m === 'pan' ? 'selection' : 'pan'));
          setStatusMessage('Pan Mode — drag sheet to move view (Esc to exit)');
        }}
        onToggleZoomAreaMode={() => {
          setActiveMode((m) => (m === 'zoom_area' ? 'selection' : 'zoom_area'));
          setStatusMessage('Zoom to Area — drag a box around the region to zoom in');
        }}
        onCycleGrid={() => setGridStyle((s) => (s === 'lines' ? 'dots' : s === 'dots' ? 'none' : 'lines'))}
        onSetGridStyle={(style) => setGridStyle(style)}
        onTogglePinLogic={() => setShowPinLogic((p) => !p)}
        onToggleWireLogicColor={() => setShowWireLogicColor((w) => !w)}
        onOpenPickDevices={() => setIsPickOpen(true)}
        onOpenDesignExplorer={() => setIsDesignExplorerOpen(true)}
        onOpenDesignProps={() => setIsDesignPropsOpen(true)}
        onOpenGraph={() => {
          const inst = project.components.find(
            (c) => c.deviceType === 'LOGIC_ANALYSER' || c.deviceType === 'OSCILLOSCOPE'
          );
          if (inst) {
            setOpenInstrumentIds((ids) => (ids.includes(inst.id) ? ids : [...ids, inst.id]));
            setStatusMessage(`Opened ${inst.reference} trace view`);
          } else {
            handleModeChange('instrument');
            setStatusMessage('Select Logic Analyser or Oscilloscope in left sidebar and place on sheet');
          }
        }}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        onSimPlay={handleSimPlay}
        onSimStep={handleSimStep}
        onSimPause={handleSimPause}
        onSimStop={handleSimStop}
        isMobileDrawerOpen={isMobileDrawerOpen}
        onToggleMobileDrawer={() => setIsMobileDrawerOpen((o) => !o)}
      />

      {activeTab === 'homepage' ? (
        <HomepageView
          currentTitle={project.title}
          onNewProject={handleNewProject}
          onOpenFile={() => fileInputRef.current?.click()}
          onOpenSchematic={() => setActiveTab('schematic')}
          onLoadSample={handleLoadSample}
        />
      ) : (
        <div className="flex-1 flex min-h-0 overflow-hidden">
          <ModeToolbar activeMode={activeMode} onModeChange={handleModeChange} />

          <LeftSidebar
            activeMode={activeMode}
            pickedDevices={pickedDevices}
            activeDeviceType={activeDeviceType}
            onSelectDeviceType={(type) => {
              setActiveDeviceType(type);
              const def = DEVICE_MAP[type];
              if (def?.placementMode === 'terminal') setActiveMode('terminal');
              else if (def?.placementMode === 'generator') setActiveMode('generator');
              else if (def?.placementMode === 'instrument') setActiveMode('instrument');
              else if (def?.placementMode === 'probe') setActiveMode('probe');
              else setActiveMode('component');
              if (window.innerWidth < 768) {
                setIsMobileDrawerOpen(false);
              }
              setStatusMessage(`Selected ${def?.name ?? type} — click on schematic sheet to place`);
            }}
            onOpenPickDevices={() => setIsPickOpen(true)}
            placementRotation={placementRotation}
            placementMirrorX={placementMirrorX}
            placementMirrorY={placementMirrorY}
            onRotateCW={() => handleRotate(1)}
            onRotateCCW={() => handleRotate(-1)}
            onMirrorX={() => handleMirror('x')}
            onMirrorY={() => handleMirror('y')}
            components={project.components}
            wires={project.wires}
            viewport={viewport}
            onPanTo={(wx, wy) => setViewport((v) => ({ ...v, panX: wx, panY: wy }))}
            onZoomStepAtCenter={(factor) => zoomAtPoint(factor)}
            mobileOpen={isMobileDrawerOpen}
            onCloseMobile={() => setIsMobileDrawerOpen(false)}
          />

          <SchematicCanvas
            project={project}
            simStatus={simStatus}
            simSnapshot={simSnapshot}
            activeMode={activeMode}
            activeDeviceType={activeDeviceType}
            placementRotation={placementRotation}
            placementMirrorX={placementMirrorX}
            placementMirrorY={placementMirrorY}
            selectedIds={selectedIds}
            gridStyle={gridStyle}
            showPinLogic={showPinLogic}
            showWireLogicColor={showWireLogicColor}
            viewport={viewport}
            onViewportChange={setViewport}
            onCursorMove={setCursorCoord}
            onSelectIds={setSelectedIds}
            onPlaceComponent={handlePlaceComponent}
            onMoveComponent={(id, nx, ny) => handleMoveComponent(id, nx, ny)}
            onAddWire={handleAddWire}
            onAddJunction={handleAddJunction}
            onAddWireLabel={handleAddWireLabel}
            onAddTextAnnotation={handleAddTextAnnotation}
            onToggleInteractive={handleToggleInteractive}
            onEditComponent={setEditingComponent}
            onOpenInstrument={(comp) =>
              setOpenInstrumentIds((ids) => (ids.includes(comp.id) ? ids : [...ids, comp.id]))
            }
            onDeleteById={(id) => handleDeleteIds([id])}
            onRotateComponent={(id, dir) => handleRotate(dir, id)}
            onMirrorComponent={(id, axis) => handleMirror(axis, id)}
            onSetStatusMessage={setStatusMessage}
            onModeChange={setActiveMode}
            onPointerCanvasPos={(pt) => {
              pointerCanvasPosRef.current = pt;
            }}
            canvasRefExternal={canvasRef}
          />
        </div>
      )}

      <TransportBar
        simStatus={simStatus}
        simTimeMs={simSnapshot?.simTimeMs ?? 0}
        cursorCoord={cursorCoord}
        zoom={viewport.zoom}
        activeMode={activeMode}
        statusMessage={statusMessage}
        partCount={project.components.length}
        wireCount={project.wires.length}
        onPlay={handleSimPlay}
        onStep={handleSimStep}
        onPause={handleSimPause}
        onStop={handleSimStop}
        onSetZoom={(z) => setViewport((v) => ({ ...v, zoom: z }))}
        onZoomFit={handleZoomFit}
      />

      {/* Modals */}
      <PickDevicesModal
        isOpen={isPickOpen}
        onClose={() => setIsPickOpen(false)}
        onPickDevice={(deviceType) => {
          setPickedDevices((prev) =>
            prev.includes(deviceType) ? prev : [deviceType, ...prev]
          );
          setActiveDeviceType(deviceType);
          const pm = DEVICE_MAP[deviceType]?.placementMode;
          handleModeChange(
            pm === 'terminal'
              ? 'terminal'
              : pm === 'generator'
              ? 'generator'
              : pm === 'instrument'
              ? 'instrument'
              : pm === 'probe'
              ? 'probe'
              : 'component'
          );
          setStatusMessage(`Added ${DEVICE_MAP[deviceType]?.name ?? deviceType} to Object Selector`);
        }}
      />

      <DesignExplorerModal
        isOpen={isDesignExplorerOpen}
        project={project}
        onSelectComponent={(compId) => {
          const comp = project.components.find((c) => c.id === compId);
          setSelectedIds([compId]);
          setActiveTab('schematic');
          if (comp) {
            setViewport((v) => ({ ...v, panX: comp.x, panY: comp.y }));
            setStatusMessage(`Located ${comp.reference} (${comp.value})`);
          }
        }}
        onClose={() => setIsDesignExplorerOpen(false)}
      />

      <EditComponentModal
        component={editingComponent}
        onClose={() => setEditingComponent(null)}
        onSave={(updated) => {
          commitProject((prev) => ({
            ...prev,
            components: prev.components.map((c) => (c.id === updated.id ? updated : c)),
          }));
        }}
      />

      <DesignPropertiesModal
        isOpen={isDesignPropsOpen}
        project={project}
        onClose={() => setIsDesignPropsOpen(false)}
        onSave={(updates) => {
          commitProject((prev) => ({ ...prev, ...updates }));
        }}
      />

      <SamplesModal
        isOpen={isSamplesOpen}
        currentTitle={project.title}
        onClose={() => setIsSamplesOpen(false)}
        onLoadSample={handleLoadSample}
      />

      <ShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />

      {/* Floating Virtual Instruments */}
      {openInstrumentIds.map((instId) => {
        const comp = project.components.find((c) => c.id === instId);
        if (!comp) return null;
        return (
          <InstrumentWindow
            key={instId}
            instrument={comp}
            simSnapshot={simSnapshot}
            onUpdateComponentState={(cid, statePatch) => {
              setProject((prev) => ({
                ...prev,
                components: prev.components.map((c) =>
                  c.id === cid ? { ...c, state: { ...(c.state ?? {}), ...statePatch } } : c
                ),
              }));
            }}
            onClearInstrumentLogs={(cid) => {
              setSimSnapshot((prev) => {
                if (!prev) return prev;
                const nextLogs = { ...(prev.terminalLogs ?? {}) };
                delete nextLogs[cid];
                return { ...prev, terminalLogs: nextLogs };
              });
            }}
            onClose={() => setOpenInstrumentIds((ids) => ids.filter((i) => i !== instId))}
          />
        );
      })}
    </div>
  );
}
