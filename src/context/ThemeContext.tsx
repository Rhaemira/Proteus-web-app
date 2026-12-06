import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  AppThemeDefinition,
  AppThemeId,
  DEFAULT_DARK_THEME_ID,
  DEFAULT_LIGHT_THEME_ID,
  DEFAULT_THEME_ID,
  getNextModeTheme,
  getThemeById,
} from '../data/themes';

const THEME_STORAGE_KEY = 'proteus_isis_theme_v1';
const LAST_LIGHT_KEY = 'proteus_isis_last_light_v1';
const LAST_DARK_KEY = 'proteus_isis_last_dark_v1';

interface ThemeContextValue {
  theme: AppThemeDefinition;
  themeId: AppThemeId;
  setThemeId: (id: AppThemeId) => void;
  toggleLightDark: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: getThemeById(DEFAULT_THEME_ID),
  themeId: DEFAULT_THEME_ID,
  setThemeId: () => {},
  toggleLightDark: () => {},
});

function readStoredThemeId(key: string, fallback: AppThemeId): AppThemeId {
  try {
    const val = localStorage.getItem(key);
    if (val) return getThemeById(val).id;
  } catch {
    // ignore storage errors
  }
  return fallback;
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeId, setThemeIdState] = useState<AppThemeId>(() =>
    readStoredThemeId(THEME_STORAGE_KEY, DEFAULT_THEME_ID)
  );
  const [lastLightId, setLastLightId] = useState<AppThemeId>(() =>
    readStoredThemeId(LAST_LIGHT_KEY, DEFAULT_LIGHT_THEME_ID)
  );
  const [lastDarkId, setLastDarkId] = useState<AppThemeId>(() =>
    readStoredThemeId(LAST_DARK_KEY, DEFAULT_DARK_THEME_ID)
  );

  const theme = getThemeById(themeId);

  const setThemeId = useCallback((id: AppThemeId) => {
    const resolved = getThemeById(id);
    setThemeIdState(resolved.id);
    if (resolved.mode === 'light') setLastLightId(resolved.id);
    else setLastDarkId(resolved.id);
  }, []);

  const toggleLightDark = useCallback(() => {
    const next = getNextModeTheme(themeId, lastLightId, lastDarkId);
    setThemeIdState(next.id);
  }, [lastDarkId, lastLightId, themeId]);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme.id);
      localStorage.setItem(LAST_LIGHT_KEY, lastLightId);
      localStorage.setItem(LAST_DARK_KEY, lastDarkId);
    } catch {
      // ignore storage errors
    }

    const root = document.documentElement;
    root.setAttribute('data-theme-mode', theme.mode);
    root.setAttribute('data-theme-id', theme.id);
    const { ui } = theme;
    root.style.setProperty('--p-chrome', ui.chrome);
    root.style.setProperty('--p-chrome-alt', ui.chromeAlt);
    root.style.setProperty('--p-chrome-deep', ui.chromeDeep);
    root.style.setProperty('--p-panel', ui.panel);
    root.style.setProperty('--p-panel-subtle', ui.panelSubtle);
    root.style.setProperty('--p-panel-hover', ui.panelHover);
    root.style.setProperty('--p-border', ui.border);
    root.style.setProperty('--p-border-soft', ui.borderSoft);
    root.style.setProperty('--p-text', ui.text);
    root.style.setProperty('--p-text-muted', ui.textMuted);
    root.style.setProperty('--p-accent', ui.accent);
    root.style.setProperty('--p-accent-text', ui.accentText);
    root.style.setProperty('--p-accent-soft', ui.accentSoft);
    root.style.setProperty('--p-accent-hover', ui.accentHover);
    root.style.setProperty('--p-accent-border', ui.accentBorder);
    root.style.setProperty('--p-workspace', ui.workspace);
    root.style.setProperty('--p-scrollbar-track', ui.scrollbarTrack);
    root.style.setProperty('--p-scrollbar-thumb', ui.scrollbarThumb);
    root.style.setProperty('--p-scrollbar-thumb-hover', ui.scrollbarThumbHover);
    root.style.setProperty('--p-tab-active', ui.tabActive);
    root.style.setProperty('--p-tab-inactive', ui.tabInactive);
  }, [lastDarkId, lastLightId, theme]);

  return (
    <ThemeContext.Provider value={{ theme, themeId: theme.id, setThemeId, toggleLightDark }}>
      {children}
    </ThemeContext.Provider>
  );
};

export function useTheme() {
  return useContext(ThemeContext);
}
