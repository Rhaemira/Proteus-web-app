import React from 'react';
import { DeviceDefinition } from '../types/proteus';
import { useTheme } from '../context/ThemeContext';

interface Props {
  device: DeviceDefinition;
  className?: string;
}

/**
 * Renders a crisp authentic Proteus ISIS schematic symbol preview in SVG
 * for the Pick Devices dialog and Object Selector.
 */
export const DeviceSymbolSvg: React.FC<Props> = ({ device, className = 'w-full h-full' }) => {
  const { theme } = useTheme();
  const stroke = theme.canvas.compStroke;
  const fill = theme.canvas.compFill;
  const pinColor = theme.canvas.compStroke;
  const bubbleFill = theme.canvas.pinBubbleFill;
  const labelColor = theme.canvas.pinText;
  const powerStroke = theme.canvas.powerStroke;
  const pinDotColor = theme.canvas.wireDefault;

  const pad = 420;
  const maxExt = Math.max(device.width / 2, device.height / 2, 500) + pad;
  const vb = `${-maxExt} ${-maxExt} ${maxExt * 2} ${maxExt * 2}`;

  const renderShape = () => {
    switch (device.shape) {
      case 'AND':
      case 'NAND': {
        const hasBubble = device.shape === 'NAND';
        const bodyRight = hasBubble ? 160 : 200;
        return (
          <g>
            <path
              d={`M -200 -200 L 20 -200 A 180 200 0 0 1 20 200 L -200 200 Z`}
              fill={fill}
              stroke={stroke}
              strokeWidth={18}
            />
            {hasBubble && (
              <circle cx={245} cy={0} r={45} fill={bubbleFill} stroke={stroke} strokeWidth={18} />
            )}
            <line x1={bodyRight + (hasBubble ? 130 : 0)} y1={0} x2={400} y2={0} stroke={pinColor} strokeWidth={16} />
          </g>
        );
      }
      case 'OR':
      case 'NOR':
      case 'XOR':
      case 'XNOR': {
        const hasBubble = device.shape === 'NOR' || device.shape === 'XNOR';
        const isXor = device.shape === 'XOR' || device.shape === 'XNOR';
        return (
          <g>
            <path
              d="M -200 -200 Q -90 0 -200 200 Q 50 200 200 0 Q 50 -200 -200 -200 Z"
              fill={fill}
              stroke={stroke}
              strokeWidth={18}
            />
            {isXor && (
              <path
                d="M -265 -200 Q -155 0 -265 200"
                fill="none"
                stroke={stroke}
                strokeWidth={18}
              />
            )}
            {hasBubble && (
              <circle cx={245} cy={0} r={45} fill={bubbleFill} stroke={stroke} strokeWidth={18} />
            )}
          </g>
        );
      }
      case 'NOT':
      case 'BUFFER': {
        const hasBubble = device.shape === 'NOT';
        return (
          <g>
            <polygon points="-200,-150 180,0 -200,150" fill={fill} stroke={stroke} strokeWidth={18} />
            {hasBubble && (
              <circle cx={225} cy={0} r={45} fill={bubbleFill} stroke={stroke} strokeWidth={18} />
            )}
          </g>
        );
      }
      case 'NPN':
        return (
          <g>
            <circle cx={-10} cy={0} r={175} fill={fill} stroke={stroke} strokeWidth={18} />
            <line x1={-300} y1={0} x2={-75} y2={0} stroke={pinColor} strokeWidth={16} />
            <polyline points="0,-300 0,-145 -75,-55" fill="none" stroke={pinColor} strokeWidth={16} />
            <polyline points="0,300 0,145 -75,55" fill="none" stroke={pinColor} strokeWidth={16} />
            <line x1={-75} y1={-105} x2={-75} y2={105} stroke={stroke} strokeWidth={28} />
            <polygon points="0,145 -44,128 -14,90" fill={stroke} />
          </g>
        );
      case 'RESISTOR':
        return (
          <polyline
            points="-150,0 -115,-65 -65,65 -15,-65 35,65 85,-65 130,65 150,0"
            fill="none"
            stroke={stroke}
            strokeWidth={20}
            strokeLinejoin="round"
          />
        );
      case 'VOLTAGE_PROBE':
        return (
          <g>
            <rect x={-140} y={-95} width={320} height={190} rx={45} fill={fill} stroke={stroke} strokeWidth={18} />
            <text x={20} y={40} textAnchor="middle" fontSize={110} fontWeight="bold" fill={labelColor} fontFamily="monospace">
              +5V
            </text>
          </g>
        );
      case 'LOGICSTATE':
        return (
          <g>
            <polygon
              points="-160,-130 60,-130 160,0 60,130 -160,130"
              fill="#0000cc"
              stroke="#000080"
              strokeWidth={18}
            />
            <text x={-15} y={48} textAnchor="middle" fontSize={155} fontWeight="bold" fill="#ffffff" fontFamily="monospace">
              0
            </text>
          </g>
        );
      case 'LOGICPROBE':
      case 'LOGICPROBE_BIG':
        return (
          <g>
            <rect
              x={-device.width / 2 + 40}
              y={-device.height / 2 + 40}
              width={device.width - 80}
              height={device.height - 80}
              fill="#0000cc"
              stroke="#000080"
              strokeWidth={18}
            />
            <text x={0} y={50} textAnchor="middle" fontSize={150} fontWeight="bold" fill="#ffffff" fontFamily="monospace">
              0
            </text>
          </g>
        );
      case 'LED':
        return (
          <g>
            <circle cx={0} cy={0} r={140} fill={device.color || '#ef4444'} fillOpacity={0.25} stroke={stroke} strokeWidth={18} />
            <polygon points="-80,-80 80,0 -80,80" fill={device.color || '#ef4444'} stroke={stroke} strokeWidth={14} />
            <line x1={80} y1={-80} x2={80} y2={80} stroke={stroke} strokeWidth={18} />
          </g>
        );
      case '7SEG':
      case '7SEG_BCD':
        return (
          <g>
            <rect
              x={-device.width / 2 + 40}
              y={-device.height / 2 + 40}
              width={device.width - 80}
              height={device.height - 80}
              fill={theme.canvas.sevenSegBody}
              stroke={stroke}
              strokeWidth={22}
            />
            <text x={0} y={110} textAnchor="middle" fontSize={420} fontWeight="bold" fill={device.color || '#22c55e'} fontFamily="monospace">
              8
            </text>
          </g>
        );
      case 'CLOCK':
      case 'GENERATOR_BOX':
        return (
          <g>
            <circle cx={0} cy={0} r={150} fill={fill} stroke={stroke} strokeWidth={18} />
            {device.type === 'GEN_DC' ? (
              <text x={0} y={40} textAnchor="middle" fontSize={120} fontWeight="bold" fill={labelColor} fontFamily="monospace">
                DC
              </text>
            ) : device.type === 'GEN_DPATTERN' ? (
              <text x={0} y={35} textAnchor="middle" fontSize={96} fontWeight="bold" fill={labelColor} fontFamily="monospace">
                101
              </text>
            ) : (
              <polyline points="-90,40 -90,-40 0,-40 0,40 90,40 90,-40" fill="none" stroke={labelColor} strokeWidth={18} />
            )}
          </g>
        );
      case 'POWER':
        return (
          <g>
            <polygon points="-75,0 75,0 0,-120" fill={theme.canvas.powerFill} stroke={powerStroke} strokeWidth={20} strokeLinejoin="round" />
          </g>
        );
      case 'GROUND':
        return (
          <g>
            <line x1={-130} y1={0} x2={130} y2={0} stroke={powerStroke} strokeWidth={22} />
            <line x1={-85} y1={65} x2={85} y2={65} stroke={powerStroke} strokeWidth={22} />
            <line x1={-40} y1={130} x2={40} y2={130} stroke={powerStroke} strokeWidth={22} />
          </g>
        );
      case 'TERMINAL_PORT':
      case 'TERMINAL_INPUT':
      case 'TERMINAL_OUTPUT':
      case 'TERMINAL_BIDIR':
        return (
          <g>
            <polygon
              points="-150,-75 75,-75 150,0 75,75 -150,75"
              fill={device.shape === 'TERMINAL_INPUT' ? '#dcfce7' : device.shape === 'TERMINAL_OUTPUT' ? '#fef3c7' : '#e0f2fe'}
              stroke="#000080"
              strokeWidth={18}
            />
            <text x={-10} y={32} textAnchor="middle" fontSize={84} fontWeight="bold" fill="#000080" fontFamily="monospace">
              {device.name.slice(0, 4)}
            </text>
          </g>
        );
      case 'SWITCH':
      case 'BUTTON':
        return (
          <g>
            <circle cx={-120} cy={0} r={28} fill={bubbleFill} stroke={stroke} strokeWidth={16} />
            <circle cx={120} cy={0} r={28} fill={bubbleFill} stroke={stroke} strokeWidth={16} />
            <line x1={-100} y1={-10} x2={100} y2={-90} stroke={stroke} strokeWidth={20} />
          </g>
        );
      case 'INSTRUMENT_SCOPE':
      case 'INSTRUMENT_LA':
      case 'INSTRUMENT_COUNTER':
      case 'INSTRUMENT_METER':
      case 'INSTRUMENT_PATGEN':
      case 'INSTRUMENT_TERM':
        return (
          <g>
            <rect
              x={-device.width / 2 + 40}
              y={-device.height / 2 + 40}
              width={device.width - 80}
              height={device.height - 80}
              fill="#1e293b"
              stroke="#0f172a"
              strokeWidth={22}
            />
            <text x={0} y={32} textAnchor="middle" fontSize={92} fontWeight="bold" fill="#38bdf8" fontFamily="monospace">
              {device.name.split(' ')[0].slice(0, 6)}
            </text>
          </g>
        );
      default:
        return (
          <g>
            <rect
              x={-device.width / 2 + 60}
              y={-device.height / 2 + 60}
              width={device.width - 120}
              height={device.height - 120}
              fill={fill}
              stroke={stroke}
              strokeWidth={20}
            />
            <text x={0} y={40} textAnchor="middle" fontSize={110} fontWeight="bold" fill={labelColor} fontFamily="monospace">
              {device.name}
            </text>
          </g>
        );
    }
  };

  return (
    <svg viewBox={vb} className={className} aria-label={`${device.name} schematic preview`}>
      {/* Pins */}
      {device.pins.map((pin) => {
        if (device.shape === 'NPN') {
          return (
            <circle key={pin.id} cx={pin.dx} cy={pin.dy} r={22} fill="none" stroke={pinDotColor} strokeWidth={12} />
          );
        }
        let x2 = pin.dx;
        let y2 = pin.dy;
        if (device.shape === 'POWER' || device.shape === 'GROUND') {
          x2 = 0;
          y2 = 0;
        } else if (
          device.shape === 'IC_BOX' ||
          device.shape === '7SEG' ||
          device.shape === '7SEG_BCD' ||
          device.shape.startsWith('INSTRUMENT_')
        ) {
          const hw = device.width / 2 - 40;
          const hh = device.height / 2 - 40;
          if (pin.side === 'left') x2 = -hw;
          else if (pin.side === 'right') x2 = hw;
          else if (pin.side === 'top') y2 = -hh;
          else y2 = hh;
        } else {
          const len = 200;
          if (pin.side === 'left') x2 += len;
          else if (pin.side === 'right') x2 -= len;
          else if (pin.side === 'top') y2 += len;
          else if (pin.side === 'bottom') y2 -= len;
        }
        return (
          <g key={pin.id}>
            <line x1={pin.dx} y1={pin.dy} x2={x2} y2={y2} stroke={pinColor} strokeWidth={16} />
            <circle cx={pin.dx} cy={pin.dy} r={22} fill="none" stroke={pinDotColor} strokeWidth={12} />
          </g>
        );
      })}
      {renderShape()}
    </svg>
  );
};
