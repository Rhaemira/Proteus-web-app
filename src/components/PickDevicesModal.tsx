import React, { useEffect, useMemo, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { DEVICE_LIBRARY } from '../data/deviceLibrary';
import { DeviceCategory, DeviceDefinition } from '../types/proteus';
import { DeviceSymbolSvg } from './DeviceSymbolSvg';

interface PickDevicesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPickDevice: (deviceType: string) => void;
}

const CATEGORIES: ('All' | DeviceCategory)[] = [
  'All',
  'Logic Gates',
  '74LS Series TTL',
  'Flip-Flops & Latches',
  'Counters & Decoders',
  'Multiplexers & Adders',
  'Debugging Tools',
  'Optoelectronics',
  'Switches & Relays',
  'Terminals & Sources',
  'Virtual Instruments',
];

export const PickDevicesModal: React.FC<PickDevicesModalProps> = ({
  isOpen,
  onClose,
  onPickDevice,
}) => {
  const [keywords, setKeywords] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | DeviceCategory>('All');
  const [selectedType, setSelectedType] = useState<string>(DEVICE_LIBRARY[0].type);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  const filteredDevices = useMemo(() => {
    const q = keywords.trim().toLowerCase();
    return DEVICE_LIBRARY.filter((d) => {
      if (selectedCategory !== 'All' && d.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.library.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q)
      );
    });
  }, [keywords, selectedCategory]);

  const selectedDevice: DeviceDefinition | undefined =
    filteredDevices.find((d) => d.type === selectedType) ?? filteredDevices[0];

  if (!isOpen) return null;

  const handleConfirm = (type?: string) => {
    const target = type ?? selectedDevice?.type;
    if (!target) return;
    onPickDevice(target);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black/35 flex items-center justify-center z-50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pick-devices-title"
    >
      <div className="w-full max-w-[920px] bg-[#eceef2] border border-[#64748b] proteus-dialog-shadow flex flex-col">
        {/* Title Bar */}
        <div className="px-3 py-1.5 bg-[#dfe2e8] border-b border-[#9da3ae] flex items-center justify-between">
          <h2 id="pick-devices-title" className="text-[12px] font-semibold text-[#0f172a]">
            Pick Devices
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Pick Devices"
            className="p-0.5 text-[#475569] hover:text-[#0f172a] hover:bg-[#cbd5e1] rounded-xs"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-3 grid grid-cols-12 gap-3 text-[11px]">
          {/* Left Column: Keywords + Category */}
          <div className="col-span-3 flex flex-col gap-2.5">
            <div>
              <label htmlFor="pick-keywords" className="block font-semibold text-[#334155] mb-1">
                Keywords:
              </label>
              <input
                ref={inputRef}
                id="pick-keywords"
                type="text"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && selectedDevice) {
                    handleConfirm(selectedDevice.type);
                  } else if (e.key === 'Escape') {
                    onClose();
                  }
                }}
                placeholder="e.g. 74LS08, AND, 7SEG..."
                className="w-full px-2 py-1 bg-white border border-[#8c929d] focus:border-[#2563eb] focus:outline-none text-[11px]"
              />
            </div>

            <div className="flex-1 flex flex-col">
              <div className="font-semibold text-[#334155] mb-1">Category:</div>
              <div className="bg-white border border-[#8c929d] h-[250px] overflow-y-auto p-0.5" role="listbox" aria-label="Device Categories">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="option"
                    aria-selected={selectedCategory === cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full text-left px-2 py-1 text-[11px] truncate ${
                      selectedCategory === cat
                        ? 'bg-[#2563eb] text-white font-medium'
                        : 'text-[#111827] hover:bg-[#e5eefb]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Middle Column: Results Table */}
          <div className="col-span-6 flex flex-col">
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-[#334155]">Results ({filteredDevices.length}):</span>
              <span className="text-[10px] text-[#64748b]">Double-click to add</span>
            </div>
            <div className="bg-white border border-[#8c929d] h-[304px] overflow-y-auto">
              <table className="w-full table-fixed border-collapse text-[11px]">
                <thead className="bg-[#e2e5eb] sticky top-0 border-b border-[#9da3ae] text-[#1e293b]">
                  <tr>
                    <th className="w-[125px] text-left px-2 py-1 font-semibold border-r border-[#cbd5e1]">Device</th>
                    <th className="w-[74px] text-left px-2 py-1 font-semibold border-r border-[#cbd5e1]">Library</th>
                    <th className="text-left px-2 py-1 font-semibold">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDevices.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="px-3 py-6 text-center text-[#64748b]">
                        No matching devices found for &ldquo;{keywords}&rdquo;.
                      </td>
                    </tr>
                  ) : (
                    filteredDevices.map((d) => {
                      const active = selectedDevice?.type === d.type;
                      return (
                        <tr
                          key={d.type}
                          onClick={() => setSelectedType(d.type)}
                          onDoubleClick={() => handleConfirm(d.type)}
                          className={`cursor-pointer border-b border-[#f1f5f9] ${
                            active ? 'bg-[#2563eb] text-white' : 'hover:bg-[#eff6ff] text-[#111827]'
                          }`}
                        >
                          <td className="px-2 py-1 font-mono-tabular font-semibold truncate">
                            {d.name}
                          </td>
                          <td className="px-2 py-1 truncate opacity-85">{d.library}</td>
                          <td className="px-2 py-1 truncate">{d.description}</td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Column: Schematic & Pinout Preview */}
          <div className="col-span-3 flex flex-col gap-2">
            <div>
              <div className="font-semibold text-[#334155] mb-1">Schematic Preview:</div>
              <div className="bg-[#f8f7eb] border border-[#8c929d] h-[160px] p-2 flex items-center justify-center">
                {selectedDevice ? (
                  <DeviceSymbolSvg device={selectedDevice} />
                ) : (
                  <span className="text-[#64748b]">No device selected</span>
                )}
              </div>
            </div>

            <div className="bg-white border border-[#8c929d] p-2 flex-1 flex flex-col justify-between">
              {selectedDevice ? (
                <div className="space-y-1">
                  <div className="font-mono-tabular font-bold text-[#000080]">{selectedDevice.name}</div>
                  <div className="text-[10px] text-[#334155] leading-snug">{selectedDevice.description}</div>
                  <div className="text-[10px] text-[#64748b] pt-1 border-t border-[#e2e8f0]">
                    Library: <span className="font-medium text-[#0f172a]">{selectedDevice.library}</span> · Pins:{' '}
                    <span className="font-mono-tabular font-medium text-[#0f172a]">{selectedDevice.pins.length}</span>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-3 py-2 bg-[#dfe2e8] border-t border-[#9da3ae] flex items-center justify-end gap-2">
          <button
            type="button"
            disabled={!selectedDevice}
            onClick={() => handleConfirm()}
            className="px-5 py-1 bg-[#f8fafc] border border-[#64748b] hover:bg-[#dce7f7] hover:border-[#2563eb] text-[11px] font-medium text-[#0f172a] disabled:opacity-50"
          >
            OK
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1 bg-[#f8fafc] border border-[#8c929d] hover:bg-[#e2e8f0] text-[11px] text-[#1e293b]"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
