import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pusaran laut dari atas: garis berus berputar ke tengah, bot layar kecil terperangkap mengelilingi mata pusaran yang gelap. */
const r = mulberry32(367), CX = 760, CY = 550;
const ST = Array.from({length: 520}, () => { const q = r() ** 0.62; return {q, a: r() * TAU, L: 0.12 + r() * 0.5, w: 3 + r() * 15 * (0.35 + q), k: q < 0.22 ? 4 : q < 0.42 ? 3 : q < 0.7 ? 2 : 1, c: ['#f3fbff', '#bfe3f2', '#5fa6cf', '#2f6fa8', '#17427a', '#0e2c5c'][Math.floor(r() ** 0.9 * 6)], o: 0.35 + r() * 0.6}; }).sort((a, b) => b.q - a.q);
const arc = (R: number, a0: number, L: number) => { const n = 12; return 'M' + Array.from({length: n + 1}, (_, i) => { const u = i / n, a = a0 + L * u, q = R * (1 - 0.16 * u * L); return `${(CX + Math.cos(a) * q).toFixed(1)} ${(CY + Math.sin(a) * q * 0.94).toFixed(1)}`; }).join('L'); };
const Boat: React.FC<{c: string}> = ({c}) => <g><path d="M-52 0C-40 -26 24 -30 62 0C24 30 -40 26 -52 0Z" fill="#06193a" opacity={0.45} transform="translate(8 12)" /><path d="M-52 0C-40 -26 24 -30 62 0C24 30 -40 26 -52 0Z" fill="#fff6e4" /><path d="M-42 0C-32 -18 20 -21 48 0C20 21 -32 18 -42 0Z" fill="#a9683a" /><path d="M-26 -14V14M-6 -18V18" stroke="#7a4522" strokeWidth={5} /><path d="M14 -2C-16 -14 -34 -40 -30 -66C2 -58 22 -34 14 -2Z" fill={c} /><path d="M14 -2C2 -26 -10 -46 -30 -66" stroke="#fff" strokeWidth={4} fill="none" opacity={0.7} /><circle cx={14} r={5} fill="#3b2412" /></g>;
export const W367Maelstrom: React.FC = () => {
  const t = useT(), BO = [[0.93, 0, 1, 1.25, '#e23b3b'], [0.74, 0.36, 1, 1.08, '#f4c03a'], [0.6, 0.72, 1, 0.92, '#e23b3b'], [0.44, 0.2, 2, 0.72, '#ffffff'], [0.31, 0.62, 2, 0.52, '#e23b3b']] as const;
  return (
    <AbsoluteFill style={{background: '#123a72'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="b367" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={1250}><stop offset="0" stopColor="#020816" /><stop offset=".07" stopColor="#051230" /><stop offset=".22" stopColor="#0f3468" /><stop offset=".55" stopColor="#1f5f9a" /><stop offset="1" stopColor="#123a72" /></radialGradient><radialGradient id="e367"><stop offset="0" stopColor="#01040c" /><stop offset=".55" stopColor="#030b1f" stopOpacity=".92" /><stop offset="1" stopColor="#030b1f" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#b367)" />
      <g fill="none" strokeLinecap="round">{ST.map((s, i) => { const R = 66 + s.q * 1230; return <path key={i} d={arc(R, s.a + TAU * t * s.k, s.L / (0.35 + s.q) * 0.62)} stroke={s.c} strokeWidth={s.w} opacity={s.o * Math.min(1, 0.35 + s.q * 1.4)} />; })}</g>
      {/* lengan buih utama */}
      {[0, 1, 2].map((k) => { const p = Array.from({length: 46}, (_, i) => { const u = i / 45, a = (k / 3) * TAU + TAU * t + u * 7.2, R = 1150 * (1 - u) ** 1.35 + 74; return {x: CX + Math.cos(a) * R, y: CY + Math.sin(a) * R * 0.94, s: 21 * (1 - u) + 4, i}; }); return <g key={k}>{p.map((q) => <g key={q.i}><circle cx={q.x} cy={q.y} r={q.s * (0.8 + 0.3 * Math.sin(q.i * 2.1))} fill="#f3fbff" opacity={0.85} /><circle cx={q.x + q.s * 1.1} cy={q.y + q.s * 0.9} r={q.s * 0.46} fill="#d5eef8" opacity={0.7} /></g>)}</g>; })}
      <ellipse cx={CX} cy={CY} rx={210} ry={196} fill="url(#e367)" />
      {BO.map(([q, p, k, s, c], i) => { const a = TAU * (t * k + p), R = 60 + q * 560 + 10 * wave(t, 3, p), x = CX + Math.cos(a) * R, y = CY + Math.sin(a) * R * 0.94, d = (Math.atan2(Math.cos(a) * 0.94, -Math.sin(a)) * 360) / TAU; return <g key={i}>{[1, 2, 3, 4].map((n) => { const b = a - n * 0.09 / (0.4 + q); return <circle key={n} cx={CX + Math.cos(b) * R} cy={CY + Math.sin(b) * R * 0.94} r={(19 - n * 3) * s} fill="#f3fbff" opacity={0.6 - n * 0.12} />; })}<g transform={`translate(${x} ${y}) rotate(${d + 12 + 8 * wave(t, 6, p)}) scale(${s})`}><Boat c={c} /></g></g>; })}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => { const u = (t * 2 + i / 12) % 1, a = i * 2.4 + u * 5.5, R = 330 * (1 - u) + 34; return <circle key={i} cx={CX + Math.cos(a) * R} cy={CY + Math.sin(a) * R * 0.94} r={6 * (1 - u) + 1.5} fill="#fff" opacity={Math.sin(u * Math.PI) * 0.9} />; })}
    </svg></AbsoluteFill>
  );
};
