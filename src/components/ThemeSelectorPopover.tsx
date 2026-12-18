import React, { useEffect, useRef } from 'react';
import { Check, Moon, Palette, Sun } from 'lucide-react';
import { APP_THEMES, AppThemeDefinition, AppThemeId } from '../data/themes';
import { useTheme } from '../context/ThemeContext';

interface ThemeSelectorPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  anchorClassName?: string;
}

const ThemeOptionRow: React.FC<{
  item: AppThemeDefinition;
  selected: boolean;
  onSelect: (id: AppThemeId) => void;
}> = ({ item, selected, onSelect }) => (
  <button
    type="button"
    role="menuitemradio"
    aria-checked={selected}
    onClick={() => onSelect(item.id)}
    className={`w-full text-left px-2.5 py-1.5 flex items-center gap-2.5 border rounded-xs transition-colors ${
      selected
        ? 'bg-[var(--p-accent-soft)] border-[var(--p-accent-border)]'
        : 'bg-transparent border-transparent hover:bg-[var(--p-panel-hover)]'
    }`}
  >
    {/* Mini schematic swatch preview */}
    <span
      className="w-10 h-7 shrink-0 rounded-xs border relative overflow-hidden flex items-center justify-center"
      style={{
        backgroundColor: item.swatch.sheet,
        borderColor: item.swatch.icStroke,
      }}
      aria-hidden="true"
    >
      <span
        className="w-4 h-3.5 border"
        style={{
          backgroundColor: item.swatch.icFill,
          borderColor: item.swatch.icStroke,
        }}
      />
      <span
        className="absolute right-1 top-1.5 w-2 h-0.5"
        style={{ backgroundColor: item.swatch.wire }}
      />
      <span
        className="absolute left-0.5 bottom-1.5 w-2 h-0.5"
        style={{ backgroundColor: item.swatch.wire }}
      />
    </span>

    <span className="flex-1 min-w-0">
      <span className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold text-[var(--p-text)] truncate">
          {item.name}
        </span>
        {selected && <Check className="w-3.5 h-3.5 shrink-0 text-[var(--p-accent)]" />}
      </span>
      <span className="block text-[10px] text-[var(--p-text-muted)] leading-snug line-clamp-1">
        {item.description}
      </span>
    </span>
  </button>
);

export const ThemeSelectorPopover: React.FC<ThemeSelectorPopoverProps> = ({
  isOpen,
  onClose,
}) => {
  const { theme, themeId, setThemeId, toggleLightDark } = useTheme();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const onOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const lightThemes = APP_THEMES.filter((t) => t.mode === 'light');
  const darkThemes = APP_THEMES.filter((t) => t.mode === 'dark');

  return (
    <div
      ref={ref}
      role="menu"
      aria-label="Theme and Appearance Selector"
      className="fixed sm:absolute right-2 sm:right-0 top-9 sm:top-full sm:mt-1 w-[340px] max-w-[calc(100vw-16px)] bg-[var(--p-chrome)] border border-[var(--p-border)] proteus-dialog-shadow z-50 rounded-xs overflow-hidden"
    >
      {/* Header + Quick Light/Dark Toggle */}
      <div className="px-3 py-2 bg-[var(--p-chrome-alt)] border-b border-[var(--p-border-soft)] flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[var(--p-text)]">
          <Palette className="w-3.5 h-3.5 text-[var(--p-accent)]" />
          <span>Sheet &amp; Interface Themes</span>
        </div>
        <button
          type="button"
          onClick={toggleLightDark}
          className="px-2 py-0.5 bg-[var(--p-panel)] border border-[var(--p-border)] hover:border-[var(--p-accent-border)] rounded-xs text-[10.5px] font-medium text-[var(--p-text)] flex items-center gap-1"
        >
          {theme.mode === 'light' ? (
            <>
              <Moon className="w-3 h-3 text-[var(--p-accent)]" />
              Switch to Dark
            </>
          ) : (
            <>
              <Sun className="w-3 h-3 text-amber-400" />
              Switch to Light
            </>
          )}
        </button>
      </div>

      {/* Grouped Theme List */}
      <div className="p-2 space-y-2 max-h-[560px] overflow-y-auto bg-[var(--p-panel)]">
        <div>
          <div className="px-1 pb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[var(--p-text-muted)]">
            <Sun className="w-3 h-3 text-amber-500" />
            <span>Light Mode Themes</span>
          </div>
          <div className="space-y-1">
            {lightThemes.map((item) => (
              <ThemeOptionRow
                key={item.id}
                item={item}
                selected={themeId === item.id}
                onSelect={(id) => {
                  setThemeId(id);
                  onClose();
                }}
              />
            ))}
          </div>
        </div>

        <div className="border-t border-[var(--p-border-soft)] pt-2">
          <div className="px-1 pb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[var(--p-text-muted)]">
            <Moon className="w-3 h-3 text-sky-400" />
            <span>Dark Mode Themes</span>
          </div>
          <div className="space-y-1">
            {darkThemes.map((item) => (
              <ThemeOptionRow
                key={item.id}
                item={item}
                selected={themeId === item.id}
                onSelect={(id) => {
                  setThemeId(id);
                  onClose();
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
