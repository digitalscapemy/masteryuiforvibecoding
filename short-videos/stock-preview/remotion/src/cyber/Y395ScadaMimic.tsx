import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Skrin mimik SCADA tanpa teks: aliran paip, paras tangki, pam, injap dan ikon penggera amber. */
const CYN = '#38d6e8', AM = '#ffb02e', PN = '#1b2329', LN = '#46565f';
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const PIP: [string, number][] = [['M60 300H190', 0], ['M330 300H450V210H560', 0], ['M330 640H450V730H560', 0], ['M60 640H190', 0], ['M740 250H860V470H930', 1], ['M740 690H860V530H930', 1], ['M1110 500H1250', 1], ['M260 890V960H1020V590', 0], ['M650 420V540', 0]];
const Tank: React.FC<{x: number; y: number; w: number; h: number; l: number; hot: number; t: number; i: number}> = ({x, y, w, h, l, hot, t, i}) => { const c = hot > 0.4 ? AM : CYN, ly = y + h - 14 - (h - 28) * l; let d = `M${x + 12} ${y + h - 14}V${ly}`; for (let k = 0; k <= 12; k++) d += `L${x + 12 + ((w - 24) * k) / 12} ${(ly + 5 * Math.sin(6.283 * (k / 6 - t * 4 + i * 0.3))).toFixed(1)}`; return <g><rect x={x} y={y} width={w} height={h} rx={26} fill="#12181c" stroke={LN} strokeWidth={6} /><path d={`${d}V${y + h - 14}Z`} fill={c} opacity={0.75} /><path d={`M${x + 22} ${y + 30}V${y + h - 30}`} stroke="#fff" strokeWidth={6} opacity={0.12} strokeLinecap="round" />{[0.2, 0.4, 0.6, 0.8].map((k) => <path key={k} d={`M${x + w - 34} ${y + h * k}h22`} stroke={k === 0.2 ? AM : LN} strokeWidth={5} />)}<rect x={x + w + 14} y={y + 10} width={14} height={h - 20} rx={7} fill="#12181c" /><rect x={x + w + 14} y={y + 10 + (h - 20) * (1 - l)} width={14} height={(h - 20) * l} rx={7} fill={c} /></g>; };
const Pump: React.FC<{x: number; y: number; a: number; hot: number}> = ({x, y, a, hot}) => <g transform={`translate(${x} ${y})`}><circle r={70} fill="#12181c" stroke={hot > 0.4 ? AM : CYN} strokeWidth={7} /><path d="M-52 62H52L66 84H-66Z" fill={LN} /><g transform={`rotate(${a})`}>{[0, 120, 240].map((q) => <path key={q} d="M0 0C-26 -14 -24 -46 6 -52C16 -36 14 -14 0 0Z" fill={hot > 0.4 ? AM : CYN} transform={`rotate(${q})`} />)}<circle r={11} fill={PN} /></g></g>;
const Valve: React.FC<{x: number; y: number; o: number; hot: number}> = ({x, y, o, hot}) => <g transform={`translate(${x} ${y})`}><path d="M-30 -22V22L30 -22V22Z" fill={o > 0.5 ? CYN : hot > 0.4 ? AM : '#6b7d87'} stroke={PN} strokeWidth={5} strokeLinejoin="round" /><path d="M0 0V-34" stroke="#8a9ca6" strokeWidth={6} /><g transform={`translate(0 -38) rotate(${90 * o})`}><path d="M-22 0H22" stroke="#c9d6dc" strokeWidth={9} strokeLinecap="round" /></g></g>;
export const Y395ScadaMimic: React.FC = () => {
  const t = useT(), al = ss(0.3, 0.42, t) * (1 - ss(0.72, 0.86, t)), bl = al * (0.55 + 0.45 * wave(t, 10)), l1 = 0.52 + 0.1 * wave(t, 1, 0.1), l2 = 0.45 + 0.42 * al, l3 = 0.6 - 0.44 * al, l4 = 0.5 + 0.12 * wave(t, 1, 0.6);
  const SP = (k: number, a: number, s: number) => Array.from({length: 41}, (_, i) => { const u = i / 40; return `${(i ? 'L' : 'M')}${(u * 400).toFixed(0)} ${(-34 * (0.5 + 0.35 * Math.sin(6.283 * (u * k - t * s)) + a * 0.9 * Math.sin(6.283 * (u * 11 - t * 7)))).toFixed(1)}`; }).join('');
  return (
    <AbsoluteFill style={{background: '#151b20'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="#2b363d" /></pattern><radialGradient id="ag"><stop offset="0" stopColor={AM} stopOpacity="0.5" /><stop offset="1" stopColor={AM} stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="#151b20" /><rect width={W} height={H} fill="url(#g)" />
        <rect x={30} y={96} width={1300} height={950} rx={24} fill={PN} opacity={0.75} stroke="#2b363d" strokeWidth={3} />
        {/* bar atas */}
        <rect x={30} y={26} width={1300} height={52} rx={14} fill={PN} />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={48 + i * 104} y={40} width={88} height={24} rx={8} fill={i === Math.floor(t * 6 + 0.5) % 6 ? CYN : '#2f3c44'} />)}<rect x={1190} y={36} width={120} height={32} rx={10} fill={al > 0.4 ? AM : '#2f3c44'} opacity={al > 0.4 ? 0.5 + 0.5 * (bl / Math.max(0.01, al)) : 1} />
        {/* paip */}
        {PIP.map(([d, z], i) => <g key={i} fill="none" strokeLinejoin="round"><path d={d} stroke="#0e1317" strokeWidth={34} /><path d={d} stroke="#34434c" strokeWidth={24} /><path d={d} stroke={z && al > 0.4 ? AM : CYN} strokeWidth={9} strokeDasharray="22 26" strokeDashoffset={-t * 48 * (z ? 14 : 10)} opacity={0.9} strokeLinecap="round" /></g>)}
        <Tank x={190} y={190} w={140} h={230} l={l1} hot={0} t={t} i={0} /><Tank x={190} y={520} w={140} h={370} l={l4} hot={0} t={t} i={1} /><Tank x={560} y={150} w={180} h={270} l={l2} hot={al} t={t} i={2} /><Tank x={560} y={540} w={180} h={300} l={l3} hot={al} t={t} i={3} />
        {/* pengaduk */}
        <g transform="translate(260 520)"><rect x={-24} y={-46} width={48} height={40} rx={7} fill={LN} /><path d="M0 -6V270" stroke="#8a9ca6" strokeWidth={8} /><path d={`M${-46 * Math.cos(6.283 * t * 8)} 264H${46 * Math.cos(6.283 * t * 8)}`} stroke="#dfe9ee" strokeWidth={16} strokeLinecap="round" /></g>
        <Pump x={1020} y={500} a={t * 360 * 12} hot={al} />
        <Valve x={450} y={256} o={1} hot={0} /><Valve x={450} y={690} o={1 - al} hot={al} /><Valve x={860} y={330} o={1} hot={al} /><Valve x={650} y={482} o={al} hot={al} /><Valve x={640} y={960} o={1} hot={0} />
        {/* tolok bulat */}
        {[[960, 220, 0.35], [1180, 220, 0.1]].map(([x, y, p], i) => { const v = Math.min(1, 0.42 + 0.07 * wave(t, 2, p) + (i ? 0.5 : 0.36) * al), A = (k: number, r: number) => { const a = (-210 + 240 * k) * Math.PI / 180; return `${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}`; }; return <g key={i} fill="none" strokeLinecap="round"><circle cx={x} cy={y} r={94} fill="#12181c" stroke="#2b363d" strokeWidth={4} /><path d={`M${A(0, 68)}A68 68 0 1 1 ${A(1, 68)}`} stroke="#2f3c44" strokeWidth={16} /><path d={`M${A(0, 68)}A68 68 0 ${v * 240 > 180 ? 1 : 0} 1 ${A(v, 68)}`} stroke={v > 0.75 ? AM : CYN} strokeWidth={16} /><path d={`M${x} ${y}L${A(v, 46)}`} stroke="#dfe9ee" strokeWidth={7} /><circle cx={x} cy={y} r={9} fill="#dfe9ee" /></g>; })}
        {/* graf trend */}
        <rect x={870} y={690} width={430} height={150} rx={14} fill="#12181c" stroke="#2b363d" strokeWidth={3} />{[725, 765, 805].map((y) => <path key={y} d={`M884 ${y}H1286`} stroke="#2b363d" strokeWidth={2} />)}<g transform="translate(884 790)" fill="none" strokeWidth={5} strokeLinejoin="round"><path d={SP(2, 0, 2)} stroke={CYN} /><path d={SP(3, al, 3)} stroke={AM} transform="translate(0 -26)" opacity={0.9} /></g>
        {/* butang */}
        {[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={1070 + i * 50} y={905} width={38} height={38} rx={9} fill="#2f3c44" /><rect x={1080 + i * 50} y={915} width={18} height={18} rx={4} fill={al > 0.4 && i % 2 ? AM : i === 0 ? CYN : '#5a6b74'} /></g>)}{[0, 1, 2].map((i) => <g key={i}><rect x={1070} y={966 + i * 20} width={240} height={9} rx={4} fill="#2f3c44" /><rect x={1070} y={966 + i * 20} width={240 * (0.5 + 0.35 * wave(t, 1 + i, i * 0.3))} height={9} rx={4} fill={i === 1 && al > 0.4 ? AM : CYN} /></g>)}
        {/* ikon penggera */}
        {[[650, 118, 1], [790, 560, 0.8], [1020, 384, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y - 4}) scale(${s * (0.6 + 0.4 * al)})`} opacity={al}><circle r={90} fill="url(#ag)" opacity={0.5 + 0.5 * wave(t, 10, i * 0.2)} /><path d="M0 -36L40 32H-40Z" fill={AM} stroke={PN} strokeWidth={6} strokeLinejoin="round" /><path d="M0 -12V10" stroke={PN} strokeWidth={9} strokeLinecap="round" /><circle cy={22} r={5} fill={PN} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
