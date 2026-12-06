import test from 'node:test';
import assert from 'node:assert/strict';
import {
  APP_THEMES,
  DEFAULT_DARK_THEME_ID,
  DEFAULT_LIGHT_THEME_ID,
  DEFAULT_THEME_ID,
  getNextModeTheme,
  getThemeById,
} from './themes';

test('APP_THEMES contains classic yellowish theme and multiple light & dark themes', () => {
  const lightThemes = APP_THEMES.filter((t) => t.mode === 'light');
  const darkThemes = APP_THEMES.filter((t) => t.mode === 'dark');

  assert.ok(lightThemes.length >= 3, 'Expected at least 3 light themes');
  assert.ok(darkThemes.length >= 3, 'Expected at least 3 dark themes');

  const classic = getThemeById('classic-cream');
  assert.equal(classic.id, DEFAULT_THEME_ID);
  assert.equal(classic.mode, 'light');
  assert.equal(classic.canvas.sheetBg, '#f8f6df');
  assert.equal(classic.canvas.compFill, '#ffffc0');
});

test('getThemeById falls back cleanly on unknown theme ID', () => {
  const fallback = getThemeById('non-existent-theme');
  assert.equal(fallback.id, DEFAULT_THEME_ID);
});

test('getNextModeTheme toggles cleanly between light and dark modes while preserving last choice', () => {
  const toDark = getNextModeTheme('classic-cream', 'classic-cream', 'midnight-ares');
  assert.equal(toDark.id, 'midnight-ares');
  assert.equal(toDark.mode, 'dark');

  const backToLight = getNextModeTheme('midnight-ares', 'modern-light', 'midnight-ares');
  assert.equal(backToLight.id, 'modern-light');
  assert.equal(backToLight.mode, 'light');

  const defaultDark = getNextModeTheme(DEFAULT_LIGHT_THEME_ID);
  assert.equal(defaultDark.id, DEFAULT_DARK_THEME_ID);
});
