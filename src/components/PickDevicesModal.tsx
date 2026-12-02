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

const CATEGORIES: ('(All Categories)' | DeviceCategory)[] = [
  '(All Categories)',
  'Logic Gates',
  '74LS Series TTL',
  '74LS DIP Packages',
  'Flip-Flops & Latches',
  'Counters & Decoders',
  'Multiplexers & Adders',
  'Resistors & Passives',
  'Transistors',
  'Debugging Tools',
  'Switches & Relays',
  'Optoelectronics',
  'Terminals & Sources',
  'Virtual Instruments',
];

function getManufacturer(d: DeviceDefinition): string {
  if (d.library === '74LS' || d.library === 'TTL') return 'Texas Instruments';
  if (d.library === 'CMOS') return 'NXP / Philips';
  if (d.library === 'BIPOLAR') return 'ON Semiconductor';
  return 'Labcenter Generic';
}

function getPcbPackageName(d: DeviceDefinition): string {
  if (d.shape === 'NPN') return 'TO-92';
  if (d.shape === 'RESISTOR') return 'RES40 (AXIAL0.4)';
  if (d.shape === 'LED') return 'LED-5MM';
  if (d.shape === 'SWITCH' || d.shape === 'BUTTON') return 'SW-PUSH/SPST';
  if (d.shape === '7SEG' || d.shape === '7SEG_BCD') return '7SEG-DIP10';
  if (d.pins.length > 14 || d.type === '74138' || d.type === '74155' || d.type === '74153' || d.type === '7485' || d.type === '74LS85' || d.type === '74147' || d.type === '74LS147' || d.type === '74LS47' || d.type === '74LS48' || d.type === '74LS161') {
    return 'DIL16 (DIP-16)';
  }
  if (d.library === '74LS' || d.library === 'TTL' || d.library === 'CMOS' || d.shape === 'IC_BOX') {
    return 'DIL14 (DIP-14)';
  }
  return '<Schematic Only>';
}

const PcbPreviewSvg: React.FC<{ device: DeviceDefinition }> = ({ device }) => {
  const pkg = getPcbPackageName(device);
  if (pkg === '<Schematic Only>') {
    return (
      <div className="w-full h-full flex items-center justify-center text-[10px] text-[#94a3b8] font-mono">
        No PCB Package Specified
      </div>
    );
  }
  if (pkg === 'TO-92') {
    return (
      <svg viewBox="0 0 180 110" className="w-full h-full">
        <rect width="180" height="110" fill="#041c0f" />
        <path d="M 62 32 A 28 28 0 1 1 118 32 L 118 68 L 62 68 Z" fill="none" stroke="#cbd5e1" strokeWidth="1.8" />
        {[72, 90, 108].map((cx, i) => (
          <g key={i}>
            <circle cx={cx} cy={52} r={6} fill="#b45309" stroke="#facc15" strokeWidth="1.2" />
            <circle cx={cx} cy={52} r={2.2} fill="#041c0f" />
          </g>
        ))}
        <text x="90" y="96" textAnchor="middle" fill="#4ade80" fontSize="9" fontFamily="monospace">
          TO-92 (E-B-C)
        </text>
      </svg>
    );
  }
  if (pkg.startsWith('RES40')) {
    return (
      <svg viewBox="0 0 180 110" className="w-full h-full">
        <rect width="180" height="110" fill="#041c0f" />
        <line x1="36" y1="52" x2="144" y2="52" stroke="#94a3b8" strokeWidth="1.5" />
        <rect x="58" y="39" width="64" height="26" rx="4" fill="#1e3a2f" stroke="#cbd5e1" strokeWidth="1.6" />
        <circle cx="36" cy="52" r={7} fill="#b45309" stroke="#facc15" strokeWidth="1.3" />
        <circle cx="36" cy="52" r={2.5} fill="#041c0f" />
        <circle cx="144" cy="52" r={7} fill="#b45309" stroke="#facc15" strokeWidth="1.3" />
        <circle cx="144" cy="52" r={2.5} fill="#041c0f" />
        <text x="90" y="96" textAnchor="middle" fill="#4ade80" fontSize="9" fontFamily="monospace">
          RES40 (0.4 in)
        </text>
      </svg>
    );
  }
  const pinPairs = pkg.includes('16') ? 8 : 7;
  const startX = 90 - ((pinPairs - 1) * 16) / 2;
  return (
    <svg viewBox="0 0 180 110" className="w-full h-full">
      <rect width="180" height="110" fill="#041c0f" />
      <rect
        x={startX - 10}
        y={28}
        width={(pinPairs - 1) * 16 + 20}
        height={46}
        fill="none"
        stroke="#cbd5e1"
        strokeWidth="1.6"
      />
      <path d={`M ${startX - 10} 44 A 7 7 0 0 1 ${startX - 10} 58`} fill="none" stroke="#cbd5e1" strokeWidth="1.6" />
      {Array.from({ length: pinPairs }).map((_, i) => {
        const x = startX + i * 16;
        return (
          <g key={i}>
            {i === 0 ? (
              <rect x={x - 5} y={64} width={10} height={10} fill="#b45309" stroke="#facc15" strokeWidth="1.2" />
            ) : (
              <circle cx={x} cy={69} r={5} fill="#b45309" stroke="#facc15" strokeWidth="1.2" />
            )}
            <circle cx={x} cy={69} r={2} fill="#041c0f" />
            <circle cx={x} cy={33} r={5} fill="#b45309" stroke="#facc15" strokeWidth="1.2" />
            <circle cx={x} cy={33} r={2} fill="#041c0f" />
          </g>
        );
      })}
      <text x="90" y="98" textAnchor="middle" fill="#4ade80" fontSize="9" fontFamily="monospace">
        {pkg}
      </text>
    </svg>
  );
};

export const PickDevicesModal: React.FC<PickDevicesModalProps> = ({
  isOpen,
  onClose,
  onPickDevice,
}) => {
  const [keywords, setKeywords] = useState('');
  const [matchWholeWords, setMatchWholeWords] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'(All Categories)' | DeviceCategory>('(All Categories)');
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('(All)');
  const [selectedManufacturer, setSelectedManufacturer] = useState<string>('(All)');
  const [selectedType, setSelectedType] = useState<string>(DEVICE_LIBRARY[0].type);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  const subCategories = useMemo(() => {
    const libs = new Set<string>();
    for (const d of DEVICE_LIBRARY) {
      if (selectedCategory === '(All Categories)' || d.category === selectedCategory) {
        libs.add(d.library);
      }
    }
    return ['(All)', ...Array.from(libs).sort()];
  }, [selectedCategory]);

  const manufacturers = useMemo(() => {
    const mfs = new Set<string>();
    for (const d of DEVICE_LIBRARY) {
      if (selectedCategory === '(All Categories)' || d.category === selectedCategory) {
        mfs.add(getManufacturer(d));
      }
    }
    return ['(All)', ...Array.from(mfs).sort()];
  }, [selectedCategory]);

  const filteredDevices = useMemo(() => {
    const raw = keywords.trim().toLowerCase();
    const escaped = raw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const wholeWordRe = raw ? new RegExp(`(^|[^a-z0-9_])${escaped}([^a-z0-9_]|$)`, 'i') : null;

    return DEVICE_LIBRARY.filter((d) => {
      if (selectedCategory !== '(All Categories)' && d.category !== selectedCategory) return false;
      if (selectedSubCategory !== '(All)' && d.library !== selectedSubCategory) return false;
      if (selectedManufacturer !== '(All)' && getManufacturer(d) !== selectedManufacturer) return false;
      if (!raw) return true;
      const haystack = `${d.name} ${d.type} ${d.library} ${d.description} ${d.category}`;
      if (matchWholeWords && wholeWordRe) {
        return wholeWordRe.test(d.name) || wholeWordRe.test(d.type) || wholeWordRe.test(d.description);
      }
      return haystack.toLowerCase().includes(raw);
    });
  }, [keywords, matchWholeWords, selectedCategory, selectedSubCategory, selectedManufacturer]);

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
      <div className="w-full max-w-[960px] max-h-[92vh] overflow-y-auto bg-[#eceef2] border border-[#64748b] proteus-dialog-shadow flex flex-col">
        {/* Title Bar */}
        <div className="px-3 py-1.5 bg-[#dfe2e8] border-b border-[#9da3ae] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block px-1 py-0.5 bg-[#000080] text-white font-bold text-[9px] leading-none">
              ISIS
            </span>
            <h2 id="pick-devices-title" className="text-[12px] font-semibold text-[#0f172a]">
              Pick Devices
            </h2>
          </div>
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
          {/* Left Column: Keywords + Match Whole Words + Category + Sub-category + Manufacturer */}
          <div className="col-span-3 flex flex-col gap-2">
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
                placeholder="e.g. 74147, 74153, 2N2222..."
                className="w-full px-2 py-1 bg-white border border-[#8c929d] focus:border-[#2563eb] focus:outline-none text-[11px]"
              />
              <label className="mt-1 flex items-center gap-1.5 text-[10.5px] text-[#1e293b] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={matchWholeWords}
                  onChange={(e) => setMatchWholeWords(e.target.checked)}
                  className="accent-[#2563eb]"
                />
                <span>Match Whole Words?</span>
              </label>
            </div>

            <div className="flex flex-col">
              <div className="font-semibold text-[#334155] mb-0.5">Category:</div>
              <div
                className="bg-white border border-[#8c929d] h-[168px] overflow-y-auto p-0.5"
                role="listbox"
                aria-label="Device Categories"
              >
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="option"
                    aria-selected={selectedCategory === cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setSelectedSubCategory('(All)');
                      setSelectedManufacturer('(All)');
                    }}
                    className={`w-full text-left px-1.5 py-0.5 text-[11px] truncate ${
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

            <div className="flex flex-col">
              <div className="font-semibold text-[#334155] mb-0.5">Sub-category:</div>
              <div
                className="bg-white border border-[#8c929d] h-[72px] overflow-y-auto p-0.5"
                role="listbox"
                aria-label="Device Sub-categories"
              >
                {subCategories.map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    role="option"
                    aria-selected={selectedSubCategory === sub}
                    onClick={() => setSelectedSubCategory(sub)}
                    className={`w-full text-left px-1.5 py-0.5 text-[10.5px] truncate ${
                      selectedSubCategory === sub
                        ? 'bg-[#2563eb] text-white font-medium'
                        : 'text-[#111827] hover:bg-[#e5eefb]'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col">
              <div className="font-semibold text-[#334155] mb-0.5">Manufacturer:</div>
              <div
                className="bg-white border border-[#8c929d] h-[64px] overflow-y-auto p-0.5"
                role="listbox"
                aria-label="Manufacturers"
              >
                {manufacturers.map((mf) => (
                  <button
                    key={mf}
                    type="button"
                    role="option"
                    aria-selected={selectedManufacturer === mf}
                    onClick={() => setSelectedManufacturer(mf)}
                    className={`w-full text-left px-1.5 py-0.5 text-[10.5px] truncate ${
                      selectedManufacturer === mf
                        ? 'bg-[#2563eb] text-white font-medium'
                        : 'text-[#111827] hover:bg-[#e5eefb]'
                    }`}
                  >
                    {mf}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Middle Column: Results Table */}
          <div className="col-span-5 flex flex-col">
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-[#334155]">Results ({filteredDevices.length}):</span>
              <span className="text-[10px] text-[#64748b]">Double-click to add</span>
            </div>
            <div className="bg-white border border-[#8c929d] h-[396px] overflow-y-auto">
              <table className="w-full table-fixed border-collapse text-[11px]">
                <thead className="bg-[#e2e5eb] sticky top-0 border-b border-[#9da3ae] text-[#1e293b]">
                  <tr>
                    <th className="w-[105px] text-left px-2 py-1 font-semibold border-r border-[#cbd5e1]">Device</th>
                    <th className="w-[64px] text-left px-2 py-1 font-semibold border-r border-[#cbd5e1]">Lib</th>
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

          {/* Right Column: Schematic Model & PCB Preview */}
          <div className="col-span-4 flex flex-col gap-2">
            <div>
              <div className="font-semibold text-[#334155] mb-1">
                {selectedDevice ? `${selectedDevice.name} Preview:` : 'Schematic Preview:'}
              </div>
              <div className="bg-[#f8f7eb] border border-[#8c929d] h-[196px] flex flex-col overflow-hidden">
                {selectedDevice ? (
                  <>
                    <div className="px-2 py-0.5 bg-[#e6e5d5] border-b border-[#c5c4b0] text-[10px] font-mono text-[#1e293b] truncate">
                      Schematic Model [{selectedDevice.type}.MDF]
                    </div>
                    <div className="flex-1 p-2 flex items-center justify-center min-h-0">
                      <DeviceSymbolSvg device={selectedDevice} />
                    </div>
                  </>
                ) : (
                  <div className="flex-1 flex items-center justify-center text-[#64748b]">
                    No device selected
                  </div>
                )}
              </div>
            </div>

            <div>
              <div className="font-semibold text-[#334155] mb-1">PCB Preview:</div>
              <div className="bg-[#041c0f] border border-[#8c929d] h-[112px] overflow-hidden">
                {selectedDevice ? (
                  <PcbPreviewSvg device={selectedDevice} />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[10px] text-[#64748b]">
                    None
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white border border-[#8c929d] px-2 py-1.5 flex-1 flex flex-col justify-between">
              {selectedDevice ? (
                <div className="space-y-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular font-bold text-[#000080] truncate">{selectedDevice.name}</span>
                    <span className="text-[10px] font-mono text-[#475569] shrink-0">
                      {getPcbPackageName(selectedDevice)}
                    </span>
                  </div>
                  <div className="text-[10px] text-[#334155] leading-snug line-clamp-2">
                    {selectedDevice.description}
                  </div>
                  <div className="text-[10px] text-[#64748b] pt-0.5 border-t border-[#e2e8f0]">
                    {getManufacturer(selectedDevice)} · Pins:{' '}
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

