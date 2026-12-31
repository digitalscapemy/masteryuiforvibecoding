import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Blueprint kerusi roda wakaf: roda berputar, bahagian terpisah dan bercantum semula; garis ukuran tanpa angka. */
const L = '#eaf6ff', D = '#8fc7ee', A = '#ffd27a';
const s0 = {fill: 'none', stroke: L, strokeWidth: 6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const}, th = {...s0, strokeWidth: 2.3, stroke: D};
const ss = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * c * (c * (c * 6 - 15) + 10); };
const dim = (x1: number, y1: number, x2: number, y2: number) => { const a = Math.atan2(y2 - y1, x2 - x1), c = (x: number, y: number, q: number) => `M${x + Math.cos(a + q) * 17} ${y + Math.sin(a + q) * 17}L${x} ${y}L${x + Math.cos(a - q) * 17} ${y + Math.sin(a - q) * 17}`; return `M${x1} ${y1}L${x2} ${y2}` + c(x1, y1, 0.35) + c(x2, y2, Math.PI - 0.35); };
const Tube: React.FC<{d: string; w?: number}> = ({d, w = 20}) => <g><path d={d} {...s0} strokeWidth={w} /><path d={d} {...s0} stroke="#184f8f" strokeWidth={w - 9} /></g>;
export const M417WheelchairBlueprint: React.FC = () => {
  const t = useT(), e = ss(0.5 + 0.62 * wave(t, 1, 0.25)), WX = 1190, WY = 690, r = 250, roll = t * 360;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.6" cy="0.5" r="0.85"><stop offset="0" stopColor="#1f63a8" /><stop offset="1" stopColor="#0c2f60" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d={Array.from({length: 65}, (_, i) => `M${i * 30} 0V${H}`).join('') + Array.from({length: 37}, (_, i) => `M0 ${i * 30}H${W}`).join('')} stroke="#7db7e6" strokeWidth={1} opacity={0.17} /><path d={Array.from({length: 13}, (_, i) => `M${i * 150} 0V${H}`).join('') + Array.from({length: 8}, (_, i) => `M0 ${i * 150}H${W}`).join('')} stroke="#7db7e6" strokeWidth={2} opacity={0.24} />
        <rect x={40} y={40} width={W - 80} height={H - 80} {...th} strokeWidth={3.4} /><path d="M40 940H1880" {...th} strokeWidth={3.4} /><path d={Array.from({length: 62}, (_, i) => `M${60 + i * 30} 940l-18 22`).join('')} {...th} opacity={0.5} />
        {/* garis pusat + bulatan bina */}
        <g {...th} strokeDasharray="18 9 4 9" opacity={0.8}><path d={`M${WX} 130V1010M860 ${WY}H1640`} /><circle cx={WX} cy={WY} r={300} /><circle cx={WX} cy={WY} r={150} /><path d="M1522 560V1010" /></g>
        <path d={dim(WX - 250, 1000, WX + 250, 1000) + dim(1742, 250, 1742, 940) + dim(860, 440, 860, 940) + dim(WX + 262, 1000, 1522, 1000)} {...th} /><path d="M1700 250h70M840 440h70" {...th} />
        {/* laluan leraian */}
        <g {...th} stroke={A} strokeDasharray="5 12" opacity={e}><path d={`M${WX} ${WY}L${WX - 0} ${WY}M1120 520V${520 - 150 * e}M1010 460L${1010 - 150 * e} ${460 - 40 * e}M1522 872L${1522 + 60 * e} 872`} /></g>
        {/* kerangka */}
        <Tube d="M1010 250L1040 540H1420L1492 786" /><Tube d="M1040 540L1070 830H1340" /><Tube d="M1070 700L1420 540" w={15} /><Tube d="M1050 410H1330V540" /><path d="M1100 402H1320" {...s0} strokeWidth={24} /><path d="M1100 402H1320" {...s0} stroke="#184f8f" strokeWidth={14} />
        <Tube d="M1010 250L930 236" /><path d="M960 240L922 234" {...s0} strokeWidth={30} stroke={A} />
        {/* penyandar */}
        <g transform={`translate(${-120 * e} ${-34 * e})`}><path d="M1016 290C1000 380 1012 450 1034 520L1072 516C1054 450 1044 380 1056 286Z" {...s0} fill="#5fb2ee" fillOpacity={0.22} />{[330, 380, 430, 480].map((y) => <path key={y} d={`M1012 ${y}l42 -5`} {...th} />)}</g>
        {/* kusyen + hati */}
        <g transform={`translate(0 ${-150 * e})`}><path d="M1056 500Q1048 484 1070 482H1400Q1424 484 1420 510Q1420 532 1396 532H1070Q1052 530 1056 500Z" {...s0} fill="#5fb2ee" fillOpacity={0.28} /><path d="M1090 508H1390" {...th} strokeDasharray="10 9" /><g transform={`translate(1240 ${448 - 14 * e}) scale(${0.8 + 0.12 * Math.max(0, wave(t, 6))})`}><path d="M0 30C-50 -2 -34 -42 0 -16C34 -42 50 -2 0 30Z" fill={A} fillOpacity={0.35} stroke={A} strokeWidth={5} strokeLinejoin="round" /></g></g>
        {/* tapak kaki */}
        <Tube d="M1462 680L1610 742" w={15} /><path d="M1590 762L1690 730" {...s0} strokeWidth={24} /><path d="M1590 762L1690 730" {...s0} stroke="#184f8f" strokeWidth={14} />
        {/* roda kecil */}
        <g transform={`translate(${1522 + 60 * e} 872)`}><path d="M0 0L-28 -86H16Z" {...s0} fill="#184f8f" /><g transform={`rotate(${roll * 4})`}><circle r={66} {...s0} strokeWidth={13} fill="#184f8f" /><circle r={48} {...th} />{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M0 14V46" {...s0} strokeWidth={5} transform={`rotate(${a})`} />)}<circle r={13} {...s0} fill={A} /></g></g>
        {/* roda besar */}
        <g transform={`translate(${WX - 26 * e} ${WY})`}><circle r={r + 8} fill="#0f3a72" opacity={0.35} /><g transform={`rotate(${roll})`}><circle r={r} {...s0} strokeWidth={22} /><circle r={r} fill="none" stroke="#184f8f" strokeWidth={12} strokeDasharray={`${(TAU * r) / 60} ${(TAU * r) / 60}`} /><circle r={r - 26} {...s0} strokeWidth={4} />{Array.from({length: 24}, (_, i) => { const a = (i * TAU) / 24, b = a + (i % 2 ? 0.5 : -0.5); return <path key={i} d={`M${Math.cos(b) * 28} ${Math.sin(b) * 28}L${Math.cos(a) * (r - 26)} ${Math.sin(a) * (r - 26)}`} {...th} stroke={L} strokeWidth={3} />; })}<circle r={30} {...s0} fill="#184f8f" />{Array.from({length: 8}, (_, i) => <circle key={i} cx={Math.cos((i * TAU) / 8) * 18} cy={Math.sin((i * TAU) / 8) * 18} r={3} fill={A} />)}</g><circle r={r - 52} fill="none" stroke={A} strokeWidth={7} opacity={0.85} />{[0, 90, 180, 270].map((a) => <path key={a} d={`M${r - 52} 0H${r - 26}`} stroke={A} strokeWidth={6} transform={`rotate(${a + roll})`} />)}</g>
        {/* pandangan kecil: ikon bintang berputar */}
        <g transform="translate(230 850)"><circle r={74} {...th} strokeDasharray="12 9" /><g transform={`rotate(${t * 45})`}><path d={Array.from({length: 16}, (_, i) => { const a = (i * TAU) / 16, q = i % 2 ? 40 : 58; return `${i ? 'L' : 'M'}${Math.cos(a) * q} ${Math.sin(a) * q}`; }).join('') + 'Z'} {...s0} strokeWidth={4} /></g><path d="M-100 0H100M0 -100V100" {...th} strokeDasharray="18 9 4 9" /></g>
      </svg>
    </AbsoluteFill>
  );
};
