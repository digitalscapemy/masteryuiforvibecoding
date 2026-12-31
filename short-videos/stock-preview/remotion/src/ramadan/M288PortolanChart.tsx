import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Peta portolan: kapal menyusuri laluan tertutup garis putus antara pelabuhan, garis rhumb dan ombak bergores tangan. */
const INK = '#4a2413', RED = '#b03a22', TEAL = '#3f7f7a', GOLD = '#c98f2e';
const rn = mulberry32(57);
const coast = (cx: number, cy: number, rx: number, ry: number, sd: number, n = 60) => { const r = mulberry32(sd), h = Array.from({length: 7}, () => [r() - 0.5, r()]); return Array.from({length: n}, (_, i) => { const a = (i / n) * TAU; let q = 1; h.forEach(([m, p], k) => { q += m * 0.5 * Math.sin((k + 2) * a + p * TAU) / (1 + k * 0.35); }); q += (r() - 0.5) * 0.09; return [cx + rx * q * Math.cos(a), cy + ry * q * Math.sin(a)]; }); };
const pd = (p: number[][]) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + 'Z';
const LANDS = [coast(120, 150, 420, 250, 3), coast(60, 940, 330, 260, 8), coast(1010, 60, 380, 170, 14), coast(1840, 330, 240, 330, 21), coast(1180, 620, 120, 76, 30, 40), coast(560, 620, 72, 50, 36, 32)];
const INNER = (p: number[][], k: number) => { const c = p.reduce((a, q) => [a[0] + q[0] / p.length, a[1] + q[1] / p.length], [0, 0]); return p.map((q) => [c[0] + (q[0] - c[0]) * k, c[1] + (q[1] - c[1]) * k]); };
// laluan tertutup
const RT = (u: number): [number, number] => { const a = TAU * u; return [880 + 480 * Math.cos(a) + 60 * Math.cos(2 * a + 1), 620 + 250 * Math.sin(a) + 46 * Math.sin(3 * a)]; };
const ROUTE = Array.from({length: 241}, (_, i) => RT(i / 240)), RLEN = ROUTE.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - ROUTE[i][0], p[1] - ROUTE[i][1]), 0);
const WAVES = Array.from({length: 150}, () => ({x: rn() * W, y: rn() * H, s: 0.7 + rn() * 0.7, p: rn()})).filter((w) => !LANDS.some((l) => { const c = l.reduce((a, q) => [a[0] + q[0] / l.length, a[1] + q[1] / l.length], [0, 0]); const m = Math.max(...l.map((q) => Math.hypot((q[0] - c[0]), (q[1] - c[1])))); return Math.hypot(w.x - c[0], w.y - c[1]) < m * 0.95; }) && !(w.x > 1240 && w.y > 740));
const SPOT = Array.from({length: 240}, () => ({x: rn() * W, y: rn() * H, r: 1 + rn() * 5, o: 0.03 + rn() * 0.1}));
const PORT = [0.03, 0.2, 0.36, 0.53, 0.69, 0.86];
const RX = 880, RY = 620;

export const M288PortolanChart: React.FC = () => {
  const t = useT();
  const p = RT(t), q = RT(t + 0.004), dir = q[0] >= p[0] ? 1 : -1, slope = Math.atan2(q[1] - p[1], Math.abs(q[0] - p[0])) * 14, turn = Math.min(1, Math.abs(q[0] - p[0]) / 3.2);
  const Rose: React.FC<{x: number; y: number; r: number; a?: number}> = ({x, y, r, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a})`}><circle r={r * 1.12} fill="#efd9a8" stroke={INK} strokeWidth={3} /><circle r={r * 0.98} fill="none" stroke={RED} strokeWidth={3} />{[[22.5, 0.72, 0.1, GOLD], [45, 0.86, 0.15, TEAL], [0, 1, 0.2, RED]].map(([o, l, w, c], j) => Array.from({length: j === 0 ? 8 : 4}, (_, i) => <g key={`${j}${i}`} transform={`rotate(${(o as number) + i * (j === 0 ? 45 : 90)})`}><path d={`M0 0L${r * (w as number)} ${-r * (w as number)}L0 ${-r * (l as number)}Z`} fill={c as string} stroke={INK} strokeWidth={1.4} /><path d={`M0 0L${-r * (w as number)} ${-r * (w as number)}L0 ${-r * (l as number)}Z`} fill="#f7e8c4" stroke={INK} strokeWidth={1.4} /></g>))}<circle r={r * 0.1} fill={GOLD} stroke={INK} strokeWidth={2} /></g>;
  return (
    <AbsoluteFill style={{background: '#e7cd98'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="pg" cx="0.5" cy="0.48" r="0.72"><stop offset="0" stopColor="#f6e6bf" /><stop offset="0.65" stopColor="#e8cd97" /><stop offset="1" stopColor="#a9743c" /></radialGradient>
          <linearGradient id="fo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6b3f1a" stopOpacity="0" /><stop offset="0.48" stopColor="#6b3f1a" stopOpacity="0.1" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.1" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#pg)" />{SPOT.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#7a4a1e" opacity={s.o} />)}
        {/* garis rhumb dari 3 pusat */}
        {[[RX, RY], [1560, 860], [330, 480]].map(([x, y], j) => Array.from({length: 32}, (_, i) => <path key={`${j}${i}`} d={`M${x} ${y}L${x + 2400 * Math.cos((i * TAU) / 32)} ${y + 2400 * Math.sin((i * TAU) / 32)}`} stroke={[INK, RED, TEAL][i % 3 === 0 ? 0 : i % 3 === 1 ? 1 : 2]} strokeWidth={1.5} opacity={j ? 0.16 : 0.3} />))}
        {WAVES.map((w, i) => <path key={i} transform={`translate(${w.x + wave(t, 1, w.p) * 9} ${w.y + wave(t, 2, w.p) * 2.4}) scale(${w.s})`} d="M-26 0Q-19 -11 -12 0Q-5 10 2 0Q9 -11 16 0Q21 7 27 1" fill="none" stroke={TEAL} strokeWidth={3} strokeLinecap="round" opacity={0.55} />)}
        {/* daratan */}
        {LANDS.map((l, i) => <g key={i}><path d={pd(INNER(l, 1.06))} fill="none" stroke={TEAL} strokeWidth={3} opacity={0.35} /><path d={pd(INNER(l, 1.03))} fill="none" stroke={TEAL} strokeWidth={5} opacity={0.5} /><path d={pd(l)} fill={['#d9b06a', '#cfa763', '#dcb878', '#d3a85f', '#d9a05c', '#cf9a55'][i]} stroke={INK} strokeWidth={4} strokeLinejoin="round" /><path d={pd(INNER(l, 0.95))} fill="none" stroke={INK} strokeWidth={1.6} strokeDasharray="3 7" opacity={0.7} /></g>)}
        {/* gunung, palma, kota */}
        {[[120, 120], [190, 90], [250, 150], [70, 210], [960, 70], [1050, 50], [1130, 86], [1820, 260], [1870, 330], [1800, 400]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M-36 24C-24 -6 -12 -30 0 -34C14 -26 24 -2 38 24Z" fill="#c08a48" stroke={INK} strokeWidth={3} /><path d="M2 -32C10 -10 10 4 6 22M12 -18C20 0 22 10 20 22" stroke={INK} strokeWidth={2.4} fill="none" /></g>)}
        {[[320, 200], [360, 120], [90, 860], [170, 930], [80, 1000], [1240, 60], [840, 90], [1880, 480]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M-3 20C-1 0 0 -20 5 -34" stroke={INK} strokeWidth={5} fill="none" />{[-170, -125, -80, -35, 10].map((a, j) => <path key={j} transform={`translate(5 -34) rotate(${a + wave(t, 1, j * 0.2 + i * 0.1) * 6})`} d="M0 0Q18 -13 34 5Q16 1 0 4Z" fill={TEAL} stroke={INK} strokeWidth={1.4} />)}</g>)}
        {[[430, 300, 1], [240, 780, 1], [1010, 180, 1], [1700, 250, 1.1], [1180, 600, 0.8], [1720, 520, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={3}><path d="M-38 16V-14H38V16Z" fill="#f4e2b8" /><path d="M-22 -14C-24 -38 -6 -42 0 -58C6 -42 24 -38 22 -14Z" fill={i % 2 ? RED : TEAL} /><path d="M-38 16V-40L-31 -54L-24 -40V16ZM24 16V-40L31 -54L38 -40V16Z" fill="#f4e2b8" /><path d="M-7 16V2A7 8 0 0 1 7 2V16Z" fill={INK} /></g>)}
        {/* laluan */}
        <path d={pd(ROUTE.slice(0, 240))} fill="none" stroke="#f6e6bf" strokeWidth={11} opacity={0.7} /><path d={pd(ROUTE.slice(0, 240))} fill="none" stroke={RED} strokeWidth={5.5} pathLength={RLEN} strokeDasharray={`${RLEN / 180} ${RLEN / 180}`} />
        {PORT.map((u, i) => { const [x, y] = RT(u); let d = Math.abs(t - u); d = Math.min(d, 1 - d); const on = Math.exp(-((d / 0.05) ** 2)); return <g key={i} transform={`translate(${x} ${y})`}><circle r={13 + 22 * on} fill="none" stroke={RED} strokeWidth={3} opacity={on} /><circle r={11 + 3 * on} fill={GOLD} stroke={INK} strokeWidth={3.4} /></g>; })}
        <Rose x={RX} y={RY} r={104} a={wave(t, 1) * 3} />
        {/* kapal: jejak buih + badan */}
        {Array.from({length: 7}, (_, i) => { const [x, y] = RT(t - 0.012 - i * 0.007); return <path key={i} d={`M${x - 12} ${y + 12}q6 -8 12 0q6 8 12 0`} stroke="#f7efd8" strokeWidth={4} fill="none" opacity={1 - i / 7} strokeLinecap="round" />; })}
        <g transform={`translate(${p[0]} ${p[1] - 8 + wave(t, 6) * 3}) rotate(${Math.max(-9, Math.min(9, slope)) * dir * 0.5 + wave(t, 5) * 3}) scale(${dir * (0.35 + 0.65 * turn) * 1.28} 1.28)`} stroke={INK} strokeWidth={3.4} strokeLinejoin="round"><path d="M-66 -10C-40 6 40 6 82 -26C74 8 56 30 36 34H-36C-54 26 -64 8 -66 -10Z" fill="#a85a2a" /><path d="M-58 4C-30 16 30 16 70 0" fill="none" stroke={GOLD} /><path d="M-6 0L14 -128M44 -10L52 -80" /><path d="M-52 -20C-10 -54 14 -92 30 -138C44 -92 44 -50 30 -16C4 -26 -24 -28 -52 -20Z" fill="#fbf1d8" /><path d="M-22 -26C6 -58 22 -90 32 -124" fill="none" stroke={RED} strokeWidth={5} /><path d="M40 -16C54 -38 60 -62 64 -88C76 -60 76 -40 70 -14C60 -18 50 -18 40 -16Z" fill="#f2d9a6" /></g>
        {/* ikan besar */}
        <g transform={`translate(430 ${850 + wave(t, 1) * 6})`} fill={TEAL} stroke={INK} strokeWidth={3}><path d={`M-70 0C-50 -44 30 -50 64 -8C74 -20 96 -34 108 -30C98 -10 98 6 110 ${22 + wave(t, 3) * 6}C92 24 76 14 66 4C40 34 -40 36 -70 0Z`} /><circle cx={-42} cy={-6} r={5} fill="#f6e6bf" /><path d="M-18 -30C0 -56 20 -54 28 -34M-10 -14q8 10 0 22M8 -16q8 12 0 26M26 -14q8 10 0 20" fill="none" /></g>
        {/* skala jarak kosong & bingkai */}
        <g transform="translate(1330 950)">{Array.from({length: 10}, (_, i) => <rect key={i} x={i * 44} width={44} height={16} fill={i % 2 ? RED : '#f6e6bf'} stroke={INK} strokeWidth={2.4} />)}</g>
        <rect width={W} height={H} fill="url(#fo)" /><rect x={24} y={24} width={W - 48} height={H - 48} fill="none" stroke={INK} strokeWidth={5} /><rect x={36} y={36} width={W - 72} height={H - 72} fill="none" stroke={RED} strokeWidth={12} strokeDasharray="60 60" /><rect x={48} y={48} width={W - 96} height={H - 96} fill="none" stroke={INK} strokeWidth={3} />
      </svg>
    </AbsoluteFill>
  );
};
