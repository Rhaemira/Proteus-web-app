export type ThemeMode = 'light' | 'dark';

export type AppThemeId =
  | 'classic-cream'
  | 'modern-light'
  | 'blueprint-day'
  | 'proteus-dark'
  | 'midnight-ares'
  | 'high-contrast-dark';

export interface AppThemeDefinition {
  id: AppThemeId;
  name: string;
  shortName: string;
  mode: ThemeMode;
  description: string;
  swatch: {
    sheet: string;
    icFill: string;
    icStroke: string;
    wire: string;
    chrome: string;
    accent: string;
  };
  ui: {
    chrome: string;
    chromeAlt: string;
    chromeDeep: string;
    panel: string;
    panelSubtle: string;
    panelHover: string;
    border: string;
    borderSoft: string;
    text: string;
    textMuted: string;
    accent: string;
    accentText: string;
    accentSoft: string;
    accentHover: string;
    accentBorder: string;
    workspace: string;
    scrollbarTrack: string;
    scrollbarThumb: string;
    scrollbarThumbHover: string;
    tabActive: string;
    tabInactive: string;
  };
  canvas: {
    workspaceBg: string;
    sheetBg: string;
    sheetShadow: string;
    gridMinor: string;
    gridMajor: string;
    gridDots: string;
    originLine: string;
    originCrosshair: string;
    frameColor: string;
    titleBlockBg: string;
    annotationDefault: string;
    compStroke: string;
    compFill: string;
    compSelected: string;
    pinBubbleFill: string;
    pinText: string;
    pinNumber: string;
    refText: string;
    valueText: string;
    powerStroke: string;
    powerFill: string;
    wireDefault: string;
    wireHigh: string;
    wireLow: string;
    wireConflict: string;
    wireFloat: string;
    wireLabelText: string;
    wireLabelNode: string;
    overviewSurround: string;
    overviewViewport: string;
    overviewViewportFill: string;
    sevenSegBody: string;
  };
}

export const APP_THEMES: AppThemeDefinition[] = [
  {
    id: 'classic-cream',
    name: 'Proteus Classic Yellowish',
    shortName: 'Classic Yellow',
    mode: 'light',
    description: 'Warm cream-yellow schematic sheet with classic ISIS yellow IC bodies and maroon pins.',
    swatch: {
      sheet: '#f8f6df',
      icFill: '#ffffc0',
      icStroke: '#800000',
      wire: '#008000',
      chrome: '#e9ebef',
      accent: '#1d4ed8',
    },
    ui: {
      chrome: '#eaecf0',
      chromeAlt: '#e2e5ea',
      chromeDeep: '#d5d9e2',
      panel: '#ffffff',
      panelSubtle: '#f7f8fa',
      panelHover: '#e5eefb',
      border: '#9da3ae',
      borderSoft: '#cbd5e1',
      text: '#0f172a',
      textMuted: '#475569',
      accent: '#1d4ed8',
      accentText: '#ffffff',
      accentSoft: '#c5daf7',
      accentHover: '#dce7f7',
      accentBorder: '#4a7ec7',
      workspace: '#c6cad2',
      scrollbarTrack: '#dfe2e8',
      scrollbarThumb: '#b8bec9',
      scrollbarThumbHover: '#9ca3af',
      tabActive: '#f8f6df',
      tabInactive: '#cfd4de',
    },
    canvas: {
      workspaceBg: '#c6cad2',
      sheetBg: '#f8f6df',
      sheetShadow: 'rgba(15, 23, 42, 0.22)',
      gridMinor: '#e3e5d2',
      gridMajor: '#c7ccb8',
      gridDots: '#7f8f7a',
      originLine: 'rgba(37, 99, 235, 0.24)',
      originCrosshair: '#1d4ed8',
      frameColor: '#000080',
      titleBlockBg: '#f8f6df',
      annotationDefault: '#000080',
      compStroke: '#800000',
      compFill: '#ffffc0',
      compSelected: '#dc2626',
      pinBubbleFill: '#ffffff',
      pinText: '#000080',
      pinNumber: '#800000',
      refText: '#cc0000',
      valueText: '#000099',
      powerStroke: '#000080',
      powerFill: '#f8f6df',
      wireDefault: '#007a00',
      wireHigh: '#dc2626',
      wireLow: '#2563eb',
      wireConflict: '#d97706',
      wireFloat: '#64748b',
      wireLabelText: '#000080',
      wireLabelNode: '#2563eb',
      overviewSurround: '#d4d6dc',
      overviewViewport: '#00b400',
      overviewViewportFill: 'rgba(0, 180, 0, 0.06)',
      sevenSegBody: '#2d0609',
    },
  },
  {
    id: 'modern-light',
    name: 'Proteus 8.13 Crisp Light',
    shortName: '8.13 Light',
    mode: 'light',
    description: 'Clean cool paper-white canvas with muted sand IC bodies and crisp gridlines.',
    swatch: {
      sheet: '#f4f6f8',
      icFill: '#f4f2d8',
      icStroke: '#800000',
      wire: '#007a00',
      chrome: '#eceef2',
      accent: '#1d4ed8',
    },
    ui: {
      chrome: '#eceef2',
      chromeAlt: '#e4e6eb',
      chromeDeep: '#d8dce4',
      panel: '#ffffff',
      panelSubtle: '#f8fafc',
      panelHover: '#e5eefb',
      border: '#9da3ae',
      borderSoft: '#cbd5e1',
      text: '#0f172a',
      textMuted: '#475569',
      accent: '#1d4ed8',
      accentText: '#ffffff',
      accentSoft: '#c5daf7',
      accentHover: '#dce7f7',
      accentBorder: '#4a7ec7',
      workspace: '#c5cad4',
      scrollbarTrack: '#dfe2e8',
      scrollbarThumb: '#b8bec9',
      scrollbarThumbHover: '#9ca3af',
      tabActive: '#f8f9fb',
      tabInactive: '#cfd4de',
    },
    canvas: {
      workspaceBg: '#c5cad4',
      sheetBg: '#f4f6f8',
      sheetShadow: 'rgba(15, 23, 42, 0.22)',
      gridMinor: '#d8e3ee',
      gridMajor: '#b7c9dd',
      gridDots: '#7e96b0',
      originLine: 'rgba(37, 99, 235, 0.28)',
      originCrosshair: '#1d4ed8',
      frameColor: '#000080',
      titleBlockBg: '#f4f6f8',
      annotationDefault: '#000080',
      compStroke: '#800000',
      compFill: '#f4f2d8',
      compSelected: '#dc2626',
      pinBubbleFill: '#ffffff',
      pinText: '#000080',
      pinNumber: '#800000',
      refText: '#cc0000',
      valueText: '#000099',
      powerStroke: '#000080',
      powerFill: '#f4f6f8',
      wireDefault: '#007a00',
      wireHigh: '#dc2626',
      wireLow: '#2563eb',
      wireConflict: '#d97706',
      wireFloat: '#64748b',
      wireLabelText: '#000080',
      wireLabelNode: '#2563eb',
      overviewSurround: '#d4d6dc',
      overviewViewport: '#00b400',
      overviewViewportFill: 'rgba(0, 180, 0, 0.06)',
      sevenSegBody: '#2d0609',
    },
  },
  {
    id: 'blueprint-day',
    name: 'Drafting Blueprint Light',
    shortName: 'Day Blueprint',
    mode: 'light',
    description: 'Soft ice-blue engineering paper with cobalt framing and crisp white device blocks.',
    swatch: {
      sheet: '#eef5fc',
      icFill: '#ffffff',
      icStroke: '#1e3a8a',
      wire: '#0f766e',
      chrome: '#e5ebf3',
      accent: '#0369a1',
    },
    ui: {
      chrome: '#e6ecf4',
      chromeAlt: '#dce4ef',
      chromeDeep: '#cfd9e8',
      panel: '#ffffff',
      panelSubtle: '#f5f8fc',
      panelHover: '#e0effe',
      border: '#93a3b8',
      borderSoft: '#c5d2e2',
      text: '#0f172a',
      textMuted: '#475569',
      accent: '#0284c7',
      accentText: '#ffffff',
      accentSoft: '#bae6fd',
      accentHover: '#e0f2fe',
      accentBorder: '#0284c7',
      workspace: '#bdc9d9',
      scrollbarTrack: '#d8e1ed',
      scrollbarThumb: '#a6b6cc',
      scrollbarThumbHover: '#8a9db8',
      tabActive: '#eef5fc',
      tabInactive: '#cad4e3',
    },
    canvas: {
      workspaceBg: '#bdc9d9',
      sheetBg: '#eef5fc',
      sheetShadow: 'rgba(15, 23, 42, 0.24)',
      gridMinor: '#d3e4f5',
      gridMajor: '#adcbe8',
      gridDots: '#5f87b0',
      originLine: 'rgba(2, 132, 199, 0.28)',
      originCrosshair: '#0369a1',
      frameColor: '#0c3c78',
      titleBlockBg: '#eef5fc',
      annotationDefault: '#0c3c78',
      compStroke: '#1e3a8a',
      compFill: '#ffffff',
      compSelected: '#e11d48',
      pinBubbleFill: '#eef5fc',
      pinText: '#0f172a',
      pinNumber: '#1e3a8a',
      refText: '#be123c',
      valueText: '#0369a1',
      powerStroke: '#0c3c78',
      powerFill: '#eef5fc',
      wireDefault: '#0f766e',
      wireHigh: '#e11d48',
      wireLow: '#2563eb',
      wireConflict: '#d97706',
      wireFloat: '#64748b',
      wireLabelText: '#0c3c78',
      wireLabelNode: '#0284c7',
      overviewSurround: '#cbd6e4',
      overviewViewport: '#059669',
      overviewViewportFill: 'rgba(5, 150, 105, 0.08)',
      sevenSegBody: '#171c26',
    },
  },
  {
    id: 'proteus-dark',
    name: 'Proteus Dark Studio',
    shortName: 'Dark Studio',
    mode: 'dark',
    description: 'Low-glare dark workspace and charcoal schematic sheet with warm amber components.',
    swatch: {
      sheet: '#151a23',
      icFill: '#212836',
      icStroke: '#f59e0b',
      wire: '#4ade80',
      chrome: '#222731',
      accent: '#3b82f6',
    },
    ui: {
      chrome: '#222731',
      chromeAlt: '#1c2029',
      chromeDeep: '#151921',
      panel: '#1a1f28',
      panelSubtle: '#262c38',
      panelHover: '#2d3748',
      border: '#3b4454',
      borderSoft: '#2e3644',
      text: '#e5e7eb',
      textMuted: '#94a3b8',
      accent: '#3b82f6',
      accentText: '#ffffff',
      accentSoft: '#1e3a5f',
      accentHover: '#283548',
      accentBorder: '#60a5fa',
      workspace: '#0e1117',
      scrollbarTrack: '#191e27',
      scrollbarThumb: '#394354',
      scrollbarThumbHover: '#4f5d75',
      tabActive: '#151a23',
      tabInactive: '#232934',
    },
    canvas: {
      workspaceBg: '#0e1117',
      sheetBg: '#151a23',
      sheetShadow: 'rgba(0, 0, 0, 0.55)',
      gridMinor: '#1e2633',
      gridMajor: '#2a3547',
      gridDots: '#475569',
      originLine: 'rgba(96, 165, 250, 0.25)',
      originCrosshair: '#60a5fa',
      frameColor: '#60a5fa',
      titleBlockBg: '#181e29',
      annotationDefault: '#bae6fd',
      compStroke: '#f59e0b',
      compFill: '#212836',
      compSelected: '#fb7185',
      pinBubbleFill: '#151a23',
      pinText: '#e2e8f0',
      pinNumber: '#fbbf24',
      refText: '#fca5a5',
      valueText: '#93c5fd',
      powerStroke: '#7dd3fc',
      powerFill: '#151a23',
      wireDefault: '#4ade80',
      wireHigh: '#f87171',
      wireLow: '#60a5fa',
      wireConflict: '#fbbf24',
      wireFloat: '#94a3b8',
      wireLabelText: '#93c5fd',
      wireLabelNode: '#38bdf8',
      overviewSurround: '#141820',
      overviewViewport: '#4ade80',
      overviewViewportFill: 'rgba(74, 222, 128, 0.1)',
      sevenSegBody: '#1e0508',
    },
  },
  {
    id: 'midnight-ares',
    name: 'Midnight ARES Blueprint',
    shortName: 'Midnight ARES',
    mode: 'dark',
    description: 'Deep sapphire CAD canvas inspired by Proteus ARES dark layout with cyan traces.',
    swatch: {
      sheet: '#0b1526',
      icFill: '#12223d',
      icStroke: '#38bdf8',
      wire: '#34d399',
      chrome: '#151d2b',
      accent: '#0ea5e9',
    },
    ui: {
      chrome: '#161e2c',
      chromeAlt: '#111824',
      chromeDeep: '#0c121c',
      panel: '#121a27',
      panelSubtle: '#1a2538',
      panelHover: '#223149',
      border: '#2c3d59',
      borderSoft: '#223047',
      text: '#e2e8f0',
      textMuted: '#8ba1c0',
      accent: '#0ea5e9',
      accentText: '#ffffff',
      accentSoft: '#0c4a6e',
      accentHover: '#19324d',
      accentBorder: '#38bdf8',
      workspace: '#070c16',
      scrollbarTrack: '#0f1623',
      scrollbarThumb: '#2a3c59',
      scrollbarThumbHover: '#3d557d',
      tabActive: '#0b1526',
      tabInactive: '#172133',
    },
    canvas: {
      workspaceBg: '#070c16',
      sheetBg: '#0b1526',
      sheetShadow: 'rgba(0, 0, 0, 0.65)',
      gridMinor: '#12223a',
      gridMajor: '#1c3457',
      gridDots: '#3b5c8a',
      originLine: 'rgba(56, 189, 248, 0.24)',
      originCrosshair: '#38bdf8',
      frameColor: '#38bdf8',
      titleBlockBg: '#0e1b30',
      annotationDefault: '#e0f2fe',
      compStroke: '#38bdf8',
      compFill: '#12223d',
      compSelected: '#f43f5e',
      pinBubbleFill: '#0b1526',
      pinText: '#e0f2fe',
      pinNumber: '#7dd3fc',
      refText: '#fda4af',
      valueText: '#7dd3fc',
      powerStroke: '#7dd3fc',
      powerFill: '#0b1526',
      wireDefault: '#34d399',
      wireHigh: '#fb7185',
      wireLow: '#60a5fa',
      wireConflict: '#fbbf24',
      wireFloat: '#94a3b8',
      wireLabelText: '#7dd3fc',
      wireLabelNode: '#38bdf8',
      overviewSurround: '#0d1420',
      overviewViewport: '#34d399',
      overviewViewportFill: 'rgba(52, 211, 153, 0.1)',
      sevenSegBody: '#160407',
    },
  },
  {
    id: 'high-contrast-dark',
    name: 'High Contrast Lab Dark',
    shortName: 'Contrast Dark',
    mode: 'dark',
    description: 'Maximum legibility obsidian sheet with vivid yellow symbols for projectors and dim labs.',
    swatch: {
      sheet: '#090b10',
      icFill: '#171b24',
      icStroke: '#fde047',
      wire: '#22c55e',
      chrome: '#181a20',
      accent: '#eab308',
    },
    ui: {
      chrome: '#181a20',
      chromeAlt: '#13151a',
      chromeDeep: '#0d0f13',
      panel: '#14171d',
      panelSubtle: '#1f232c',
      panelHover: '#292f3b',
      border: '#3f4654',
      borderSoft: '#2b303b',
      text: '#f8fafc',
      textMuted: '#a1a1aa',
      accent: '#2563eb',
      accentText: '#ffffff',
      accentSoft: '#1e3a8a',
      accentHover: '#263044',
      accentBorder: '#60a5fa',
      workspace: '#050608',
      scrollbarTrack: '#13151a',
      scrollbarThumb: '#3d4350',
      scrollbarThumbHover: '#525b6e',
      tabActive: '#090b10',
      tabInactive: '#1f232c',
    },
    canvas: {
      workspaceBg: '#050608',
      sheetBg: '#090b10',
      sheetShadow: 'rgba(0, 0, 0, 0.75)',
      gridMinor: '#171b24',
      gridMajor: '#272e3d',
      gridDots: '#525b70',
      originLine: 'rgba(250, 204, 21, 0.25)',
      originCrosshair: '#fde047',
      frameColor: '#93c5fd',
      titleBlockBg: '#10131a',
      annotationDefault: '#f8fafc',
      compStroke: '#fde047',
      compFill: '#171b24',
      compSelected: '#f43f5e',
      pinBubbleFill: '#090b10',
      pinText: '#ffffff',
      pinNumber: '#fde047',
      refText: '#ff8080',
      valueText: '#93c5fd',
      powerStroke: '#93c5fd',
      powerFill: '#090b10',
      wireDefault: '#22c55e',
      wireHigh: '#ff4d4d',
      wireLow: '#4da6ff',
      wireConflict: '#facc15',
      wireFloat: '#a1a1aa',
      wireLabelText: '#fde047',
      wireLabelNode: '#38bdf8',
      overviewSurround: '#101218',
      overviewViewport: '#22c55e',
      overviewViewportFill: 'rgba(34, 197, 94, 0.12)',
      sevenSegBody: '#160306',
    },
  },
];

export const DEFAULT_THEME_ID: AppThemeId = 'classic-cream';
export const DEFAULT_LIGHT_THEME_ID: AppThemeId = 'classic-cream';
export const DEFAULT_DARK_THEME_ID: AppThemeId = 'proteus-dark';

export const THEME_MAP: Record<AppThemeId, AppThemeDefinition> = Object.fromEntries(
  APP_THEMES.map((t) => [t.id, t])
) as Record<AppThemeId, AppThemeDefinition>;

export function getThemeById(id: string | null | undefined): AppThemeDefinition {
  if (id && id in THEME_MAP) {
    return THEME_MAP[id as AppThemeId];
  }
  return THEME_MAP[DEFAULT_THEME_ID];
}

export function getNextModeTheme(
  currentThemeId: AppThemeId,
  lastLightThemeId: AppThemeId = DEFAULT_LIGHT_THEME_ID,
  lastDarkThemeId: AppThemeId = DEFAULT_DARK_THEME_ID
): AppThemeDefinition {
  const current = getThemeById(currentThemeId);
  if (current.mode === 'light') {
    const dark = getThemeById(lastDarkThemeId);
    return dark.mode === 'dark' ? dark : THEME_MAP[DEFAULT_DARK_THEME_ID];
  }
  const light = getThemeById(lastLightThemeId);
  return light.mode === 'light' ? light : THEME_MAP[DEFAULT_LIGHT_THEME_ID];
}
