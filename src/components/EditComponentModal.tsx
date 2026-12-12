import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { PlacedComponent, Rotation } from '../types/proteus';
import { getDeviceDef } from '../data/deviceLibrary';

interface EditComponentModalProps {
  component: PlacedComponent | null;
  onClose: () => void;
  onSave: (updated: PlacedComponent) => void;
}

export const EditComponentModal: React.FC<EditComponentModalProps> = ({
  component,
  onClose,
  onSave,
}) => {
  const [reference, setReference] = useState('');
  const [value, setValue] = useState('');
  const [rotation, setRotation] = useState<Rotation>(0);
  const [frequencyHz, setFrequencyHz] = useState('1');
  const [logicValue, setLogicValue] = useState<0 | 1>(0);
  const [patternBits, setPatternBits] = useState('10110010');
  const [patternHex, setPatternHex] = useState('00');
  const [hideRef, setHideRef] = useState(false);
  const [hideVal, setHideVal] = useState(false);

  useEffect(() => {
    if (component) {
      setReference(component.reference);
      setValue(component.value);
      setRotation(component.rotation);
      setFrequencyHz(String(component.state?.frequencyHz ?? 1));
      setLogicValue(component.state?.logicValue ?? 0);
      setPatternBits(component.state?.patternBits ?? '10110010');
      setPatternHex((component.state?.patternOutputs ?? 0).toString(16).toUpperCase().padStart(2, '0'));
      setHideRef(Boolean(component.hideReference));
      setHideVal(Boolean(component.hideValue));
    }
  }, [component]);

  if (!component) return null;
  const def = getDeviceDef(component.deviceType);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedFreq = Math.max(0.1, Math.min(50, parseFloat(frequencyHz) || 1));
    const nextState = { ...(component.state ?? {}) };
    if (
      component.deviceType === 'DCLOCK' ||
      component.deviceType === 'CLOCK' ||
      component.deviceType === 'GEN_DPULSE' ||
      component.deviceType === 'GEN_DPATTERN'
    ) {
      nextState.frequencyHz = parsedFreq;
    }
    if (component.deviceType === 'GEN_DPATTERN') {
      const cleaned = patternBits.replace(/[^01]/g, '');
      nextState.patternBits = cleaned.length > 0 ? cleaned : '10110010';
    }
    if (component.deviceType === 'LOGICSTATE' || component.deviceType === 'GEN_DC') {
      nextState.logicValue = logicValue;
    }
    if (component.deviceType === 'PATTERN_GENERATOR') {
      const parsedHex = parseInt(patternHex, 16);
      nextState.patternOutputs = Number.isNaN(parsedHex) ? 0 : Math.max(0, Math.min(255, parsedHex));
    }
    onSave({
      ...component,
      reference: reference.trim() || component.reference,
      value:
        (component.deviceType === 'DCLOCK' ||
          component.deviceType === 'CLOCK' ||
          component.deviceType === 'GEN_DPULSE') &&
        value === component.value
          ? `${parsedFreq}Hz`
          : component.deviceType === 'GEN_DC' && value === component.value
          ? (logicValue === 1 ? 'HIGH (5V)' : 'LOW (0V)')
          : value.trim() || component.value,
      rotation,
      hideReference: hideRef,
      hideValue: hideVal,
      state: nextState,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black/45 flex items-center justify-center z-50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-comp-title"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[420px] bg-[var(--p-chrome)] border border-[var(--p-border)] proteus-dialog-shadow flex flex-col text-[11px] text-[var(--p-text)]"
      >
        <div className="px-3 py-1.5 bg-[var(--p-chrome-alt)] border-b border-[var(--p-border)] flex items-center justify-between">
          <h2 id="edit-comp-title" className="text-[12px] font-semibold text-[var(--p-text)]">
            Edit Component — {def?.name ?? component.deviceType}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Edit Component"
            className="p-0.5 text-[var(--p-text-muted)] hover:text-[var(--p-text)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3 space-y-2.5">
          <div className="grid grid-cols-3 items-center gap-2">
            <label htmlFor="comp-ref" className="font-medium text-[var(--p-text)]">
              Part Reference:
            </label>
            <input
              id="comp-ref"
              type="text"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              className="col-span-2 px-2 py-1 bg-[var(--p-panel)] border border-[var(--p-border)] text-[var(--p-text)] font-mono-tabular focus:border-[var(--p-accent-border)] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-3 items-center gap-2">
            <label htmlFor="comp-val" className="font-medium text-[var(--p-text)]">
              Part Value / Net:
            </label>
            <input
              id="comp-val"
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="col-span-2 px-2 py-1 bg-[var(--p-panel)] border border-[var(--p-border)] text-[var(--p-text)] font-mono-tabular focus:border-[var(--p-accent-border)] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-3 items-center gap-2">
            <label htmlFor="comp-rot" className="font-medium text-[var(--p-text)]">
              Orientation:
            </label>
            <select
              id="comp-rot"
              value={rotation}
              onChange={(e) => setRotation(Number(e.target.value) as Rotation)}
              className="col-span-2 px-2 py-1 bg-[var(--p-panel)] border border-[var(--p-border)] text-[var(--p-text)] focus:border-[var(--p-accent-border)] focus:outline-none"
            >
              <option value={0}>0° (Normal)</option>
              <option value={90}>90° Clockwise</option>
              <option value={180}>180°</option>
              <option value={270}>270° (90° CCW)</option>
            </select>
          </div>

          {(component.deviceType === 'DCLOCK' ||
            component.deviceType === 'CLOCK' ||
            component.deviceType === 'GEN_DPULSE' ||
            component.deviceType === 'GEN_DPATTERN') && (
            <div className="grid grid-cols-3 items-center gap-2">
              <label htmlFor="comp-freq" className="font-medium text-[var(--p-text)]">
                Frequency (Hz):
              </label>
              <input
                id="comp-freq"
                type="number"
                step="0.5"
                min="0.1"
                max="50"
                value={frequencyHz}
                onChange={(e) => setFrequencyHz(e.target.value)}
                className="col-span-2 px-2 py-1 bg-[var(--p-panel)] border border-[var(--p-border)] text-[var(--p-text)] font-mono-tabular focus:border-[var(--p-accent-border)] focus:outline-none"
              />
            </div>
          )}

          {component.deviceType === 'GEN_DPATTERN' && (
            <div className="grid grid-cols-3 items-center gap-2">
              <label htmlFor="comp-pattern" className="font-medium text-[var(--p-text)]">
                Bit Sequence:
              </label>
              <input
                id="comp-pattern"
                type="text"
                value={patternBits}
                onChange={(e) => setPatternBits(e.target.value.replace(/[^01]/g, ''))}
                placeholder="10110010"
                className="col-span-2 px-2 py-1 bg-[var(--p-panel)] border border-[var(--p-border)] text-[var(--p-text)] font-mono-tabular focus:border-[var(--p-accent-border)] focus:outline-none"
              />
            </div>
          )}

          {(component.deviceType === 'LOGICSTATE' || component.deviceType === 'GEN_DC') && (
            <div className="grid grid-cols-3 items-center gap-2">
              <span className="font-medium text-[var(--p-text)]">Initial Logic State:</span>
              <div className="col-span-2 flex items-center gap-3">
                <label className="flex items-center gap-1 cursor-pointer">
                  <input
                    type="radio"
                    name="logic-val"
                    checked={logicValue === 0}
                    onChange={() => setLogicValue(0)}
                  />
                  LOW (0)
                </label>
                <label className="flex items-center gap-1 cursor-pointer">
                  <input
                    type="radio"
                    name="logic-val"
                    checked={logicValue === 1}
                    onChange={() => setLogicValue(1)}
                  />
                  HIGH (1)
                </label>
              </div>
            </div>
          )}

          {component.deviceType === 'PATTERN_GENERATOR' && (
            <div className="grid grid-cols-3 items-center gap-2">
              <label htmlFor="comp-pathex" className="font-medium text-[var(--p-text)]">
                Output Byte (Hex):
              </label>
              <input
                id="comp-pathex"
                type="text"
                maxLength={2}
                value={patternHex}
                onChange={(e) => setPatternHex(e.target.value.replace(/[^0-9a-fA-F]/g, '').toUpperCase())}
                className="col-span-2 px-2 py-1 bg-[var(--p-panel)] border border-[var(--p-border)] text-[var(--p-text)] font-mono-tabular focus:border-[var(--p-accent-border)] focus:outline-none"
              />
            </div>
          )}

          <div className="pt-2 border-t border-[var(--p-border-soft)] flex items-center gap-4">
            <label className="flex items-center gap-1.5 cursor-pointer text-[var(--p-text)]">
              <input type="checkbox" checked={hideRef} onChange={(e) => setHideRef(e.target.checked)} />
              Hidden Reference
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer text-[var(--p-text)]">
              <input type="checkbox" checked={hideVal} onChange={(e) => setHideVal(e.target.checked)} />
              Hidden Value
            </label>
          </div>
        </div>

        <div className="px-3 py-2 bg-[var(--p-chrome-alt)] border-t border-[var(--p-border)] flex items-center justify-end gap-2">
          <button
            type="submit"
            className="px-5 py-1 bg-[var(--p-panel-subtle)] border border-[var(--p-border)] hover:bg-[var(--p-accent-hover)] hover:border-[var(--p-accent-border)] font-medium text-[var(--p-text)]"
          >
            OK
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1 bg-[var(--p-panel-subtle)] border border-[var(--p-border)] hover:bg-[var(--p-panel-hover)] text-[var(--p-text)]"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};
