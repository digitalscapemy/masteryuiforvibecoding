import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Carta laut antik: kapal dagang sebenar belayar perlahan sementara kedudukan palsu merah mengelilinginya. */
const INK = '#3b2f22', RD = '#c0392b';
const coast = (cx: number, cy: number, r: number, s: number, n = 90, k = 1) => { const q = mulberry32(s), A = Array.from({length: 7}, () => [q(), q()]); return 'M' + Array.from({length: n}, (_, i) => { const a = (i / n) * TAU; let R = r * k; A.forEach(([m, p], j) => { R += (r * 0.24 * (0.4 + m) * Math.sin((j + 2) * a + p * TAU)) / (1 + j * 0.7); }); return `${(cx + Math.cos(a) * R).toFixed(1)} ${(cy + Math.sin(a) * R * 0.86).toFixed(1)}`; }).join('L') + 'Z'; };
const LAND: [number, number, number, number][] = [[60, 60, 330, 3], [1840, 1010, 360, 9], [330, 980, 150, 14], [1800, 170, 170, 21]];
const SND = (() => { const r = mulberry32(8); return Array.from({length: 120}, () => [r() * W, r() * H, r()]); })();
const HILLS = (() => { const r = mulberry32(17); return [[40, 60, 200], [1850, 1000, 230], [330, 975, 80], [1810, 160, 90]].flatMap(([x, y, s]) => Array.from({length: 7}, () => [x + (r() - 0.5) * s * 1.7, y + (r() - 0.5) * s * 1.2, 0.7 + r() * 0.6])); })();
const SHIP = 'M0 -74C16 -58 24 -38 24 -14V58Q24 70 12 70H-12Q-24 70 -24 58V-14C-24 -38 -16 -58 0 -74Z';
const Ship: React.FC<{c: string; f: string}> = ({c, f}) => <g><path d={SHIP} fill={f} stroke={c} strokeWidth={5} strokeLinejoin="round" />{[0, 1, 2, 3].map((i) => [-1, 0, 1].map((j) => <rect key={`${i}${j}`} x={j * 13 - 5.5} y={-34 + i * 17} width={11} height={14} fill={c} opacity={(i + j) % 2 ? 0.75 : 0.4} />))}<rect x={-15} y={40} width={30} height={15} rx={3} fill={c} /></g>;
const CX = 860, CY = 540;
const path = (u: number): [number, number, number] => { const a = TAU * u, x = CX + 170 * Math.sin(a), y = CY + 90 * Math.sin(2 * a), dx = 170 * Math.cos(a), dy = 180 * Math.cos(2 * a); return [x, y, (Math.atan2(dy, dx) * 180) / Math.PI + 90]; };

export const Y381ShipSpoofChart: React.FC = () => {
  const t = useT(), [sx, sy, sa] = path(t), G = 6;
  return (
    <AbsoluteFill style={{background: '#f1e3c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="p" cx="0.45" cy="0.5" r="0.8"><stop offset="0" stopColor="#f3ecd6" /><stop offset="0.7" stopColor="#e9d9b4" /><stop offset="1" stopColor="#c9ab74" /></radialGradient><radialGradient id="se" cx="0.45" cy="0.5" r="0.7"><stop offset="0" stopColor="#bcd8d6" stopOpacity="0.85" /><stop offset="1" stopColor="#a8c6c0" stopOpacity="0.3" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#p)" /><rect width={W} height={H} fill="url(#se)" />
        {/* garis rhumb */}
        <g stroke={INK} strokeWidth={1.8} opacity={0.32}>{[[1430, 720], [470, 300]].map(([x, y], k) => Array.from({length: 32}, (_, i) => <path key={`${k}${i}`} d={`M${x} ${y}L${x + Math.cos((i / 32) * TAU) * 2300} ${y + Math.sin((i / 32) * TAU) * 2300}`} stroke={i % 4 ? INK : RD} />))}</g>
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 240} 0V1080M0 ${i * 180}H1920`} stroke={INK} strokeWidth={2.5} opacity={0.22} />)}
        {/* pantai */}
        {LAND.map(([x, y, r, s], i) => <g key={i}>{[1.36, 1.24, 1.13].map((k, j) => <path key={k} d={coast(x, y, r, s, 90, k)} fill="none" stroke="#3f7f86" strokeWidth={3.4 - j * 0.6} strokeDasharray={j === 0 ? '3 9' : undefined} opacity={0.5 + j * 0.12 + 0.1 * wave(t, 2, j * 0.2)} />)}<path d={coast(x, y, r, s)} fill="#e8cf9a" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d={coast(x, y, r, s, 90, 0.93)} fill="none" stroke="#a5804a" strokeWidth={3} opacity={0.7} /></g>)}
        {HILLS.map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round"><path d="M-30 14Q-12 -30 0 -26Q14 -30 32 14" fill="#dbb978" /><path d="M4 -22L14 10M12 -14L22 12M20 -4L27 12" strokeWidth={2.6} /></g>)}
        {/* kedalaman: titik dan ombak kecil (tiada nombor) */}
        {SND.map(([x, y, k], i) => (k > 0.55 ? <path key={i} d={`M${x + 8 * wave(t, 1, k)} ${y}q7 -8 14 0t14 0`} stroke="#3f7f86" strokeWidth={3} fill="none" opacity={0.42 + 0.2 * wave(t, 2, k)} strokeLinecap="round" /> : <g key={i} fill={INK} opacity={0.38}><circle cx={x} cy={y} r={2.8} /><circle cx={x + 9} cy={y} r={2.8} />{k > 0.3 && <circle cx={x + 4.5} cy={y + 8} r={2.8} />}</g>))}
        {/* laluan sebenar */}
        <path d={`M${Array.from({length: 121}, (_, i) => path(i / 120).slice(0, 2).map((v) => (v as number).toFixed(1)).join(' ')).join('L')}`} fill="none" stroke={INK} strokeWidth={5} strokeDasharray="17 13" opacity={0.75} />
        {/* bulatan kekeliruan + kedudukan palsu */}
        {[330, 250].map((r, i) => <circle key={r} cx={sx} cy={sy} r={r} fill={i ? 'none' : RD} fillOpacity={0.06} stroke={RD} strokeWidth={i ? 3 : 5} strokeDasharray={i ? '4 12' : '26 16'} transform={`rotate(${(i ? -1 : 1) * t * 360} ${sx} ${sy})`} opacity={0.75} />)}
        {Array.from({length: G}, (_, i) => { const a = TAU * (t + i / G), r = i % 2 ? 330 : 250, x = sx + Math.cos(a) * r, y = sy + Math.sin(a) * r, o = 0.62 + 0.38 * wave(t, 6, i * 0.37), jx = Math.sin(t * 6.283 * 17 + i * 2) > 0.75 ? 16 : 0; return <g key={i} opacity={o}><path d={`M${sx} ${sy}L${x} ${y}`} stroke={RD} strokeWidth={3} strokeDasharray="7 11" opacity={0.6} /><g transform={`translate(${x + jx} ${y}) rotate(${(a * 180) / Math.PI + 180}) scale(0.74)`}><Ship c={RD} f="#f6d9cb" /></g><g transform={`translate(${x} ${y})`} stroke={RD} strokeWidth={5} fill="none"><path d="M-62 -44V-62H-44M44 -62H62V-44M62 44V62H44M-44 62H-62V44" /></g></g>; })}
        {/* kapal sebenar */}
        {[0, 1].map((k) => { const q = (t * 3 + k / 2) % 1; return <circle key={k} cx={sx} cy={sy} r={60 + q * 110} fill="none" stroke="#1f6f6b" strokeWidth={6 * (1 - q) + 1} opacity={1 - q} />; })}<g transform={`translate(${sx} ${sy}) rotate(${sa})`}><path d="M-20 74Q-46 130 -84 168M20 74Q46 130 84 168M0 80V176" stroke="#fff" strokeWidth={5} fill="none" opacity={0.75} strokeDasharray="16 12" strokeDashoffset={-t * 28 * 20} strokeLinecap="round" /><Ship c={INK} f="#fff6df" /></g>
        {/* mawar kompas */}
        <g transform="translate(1430 720)"><circle r={152} fill="#f1e3c4" stroke={INK} strokeWidth={5} /><circle r={134} fill="none" stroke={INK} strokeWidth={3} />{Array.from({length: 72}, (_, i) => <path key={i} d={`M0 -134V${i % 6 ? -142 : -150}`} stroke={INK} strokeWidth={i % 6 ? 2 : 5} transform={`rotate(${i * 5})`} />)}<g transform={`rotate(${22 * wave(t, 1) + 9 * wave(t, 5)})`}>{[45, 135, 225, 315].map((a) => <path key={a} d="M0 -88L14 -14L0 0L-14 -14Z" fill="#b99557" stroke={INK} strokeWidth={3} transform={`rotate(${a})`} />)}{[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0 -124L20 -20L0 0Z" fill={a ? INK : RD} stroke={INK} strokeWidth={3} /><path d="M0 -124L-20 -20L0 0Z" fill="#fff6df" stroke={INK} strokeWidth={3} /></g>)}</g><circle r={12} fill="#b99557" stroke={INK} strokeWidth={4} /></g>
        {/* bingkai skala */}
        <path d="M22 22H1898V1058H22Z" fill="none" stroke={INK} strokeWidth={5} /><path d="M31 31H1889V1049H31Z" fill="none" stroke={INK} strokeWidth={15} strokeDasharray="70 70" /><path d="M42 42H1878V1038H42Z" fill="none" stroke={INK} strokeWidth={3} />
      </svg>
    </AbsoluteFill>
  );
};
