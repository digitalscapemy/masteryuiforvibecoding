import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gasing kayu dari atas, berputar dan melilit orbit di atas lantai papan. */
const PL = 180;
const GRAIN = (() => {
  const r = mulberry32(4);
  return Array.from({length: 6}, (_, k) => ({
    c: ['#b98455', '#c18d5e', '#b07b4c', '#c69567', '#b58052', '#bd8959'][k], cut: 200 + r() * 1400,
    l: Array.from({length: 15}, () => { const y = 8 + r() * (PL - 16), a = (r() - 0.5) * 14; return `M0 ${y}C${400 + r() * 200} ${y + a} ${900 + r() * 200} ${y - a} ${W} ${y + a * 0.6}`; }).join(''),
    kn: r() > 0.4 ? {x: 100 + r() * 1700, y: 50 + r() * 80} : null,
  }));
})();
const petal = (n: number, r0: number, r1: number, w: number) => Array.from({length: n}, (_, i) => {
  const a = (i / n) * TAU, c = Math.cos(a), s = Math.sin(a), m = (r0 + r1) / 2;
  return `M${c * r0} ${s * r0}Q${c * m - s * w} ${s * m + c * w} ${c * r1} ${s * r1}Q${c * m + s * w} ${s * m - c * w} ${c * r0} ${s * r0}Z`;
}).join('');
const wedge = (n: number, r0: number, r1: number) => Array.from({length: n}, (_, i) => {
  const a = (i / n) * TAU, b = ((i + 0.5) / n) * TAU, p = (r: number, q: number) => `${(Math.cos(q) * r).toFixed(1)} ${(Math.sin(q) * r).toFixed(1)}`;
  return `M${p(r0, a)}L${p(r1, a)}A${r1} ${r1} 0 0 1 ${p(r1, b)}L${p(r0, b)}A${r0} ${r0} 0 0 0 ${p(r0, a)}Z`;
}).join('');
type Top = {R: number; c: string[]; n: number; turns: number; style: number};
const Top: React.FC<{p: Top; t: number; x: number; y: number; tilt: number}> = ({p, t, x, y, tilt}) => {
  const {R, c, n} = p, rot = 360 * p.turns * t, wx = Math.cos(TAU * tilt) * R * 0.05, wy = Math.sin(TAU * tilt) * R * 0.05;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={R * 0.26} cy={R * 0.34} r={R * 1.12} fill="url(#sh)" />
      <circle r={R} fill={c[0]} /><circle r={R} fill="url(#edge)" />
      <g transform={`translate(${wx * 0.3} ${wy * 0.3}) rotate(${rot})`}>
        <circle r={R * 0.9} fill={c[1]} />
        <path d={p.style === 1 ? wedge(n, R * 0.5, R * 0.88) : petal(n, R * 0.42, R * 0.88, R * 0.2)} fill={c[2]} />
        {p.style === 2 && <path d={petal(n, R * 0.5, R * 0.8, R * 0.08)} fill={c[3]} transform={`rotate(${180 / n})`} />}
        <circle r={R * 0.52} fill={c[3]} /><circle r={R * 0.46} fill={c[0]} />
        <path d={petal(6, R * 0.14, R * 0.44, R * 0.09)} fill={c[1]} />
        <circle cx={R * 0.68} r={R * 0.055} fill="#fff7e4" />
      </g>
      {[0.97, 0.9, 0.7, 0.5].map((q, i) => <circle key={i} r={R * q} fill="none" stroke={i % 2 ? '#fff' : '#2c1608'} strokeWidth={i % 2 ? 1.5 : 2.5} opacity={0.28} />)}
      <path d={`M${-R * 0.6} ${-R * 0.62}A${R * 0.86} ${R * 0.86} 0 0 1 ${R * 0.35} ${-R * 0.79}`} stroke="#fff" strokeWidth={R * 0.09} strokeLinecap="round" fill="none" opacity={0.3} />
      <path d={`M${R * 0.6} ${R * 0.62}A${R * 0.86} ${R * 0.86} 0 0 1 ${-R * 0.35} ${R * 0.79}`} stroke="#fff" strokeWidth={R * 0.05} strokeLinecap="round" fill="none" opacity={0.14} />
      <g transform={`translate(${wx} ${wy})`}><circle cx={R * 0.05} cy={R * 0.08} r={R * 0.17} fill="#1d0e05" opacity={0.4} /><circle r={R * 0.15} fill="#d9a566" /><circle r={R * 0.15} fill="url(#edge)" /><circle cx={-R * 0.04} cy={-R * 0.05} r={R * 0.06} fill="#ffe7bd" /></g>
    </g>
  );
};
const TOPS: Top[] = [
  {R: 205, c: ['#8e2f21', '#f4e2bd', '#c9402c', '#e9a83c'], n: 8, turns: 9, style: 2},
  {R: 118, c: ['#1f5f63', '#e8f0dc', '#2f8f8b', '#f0b94a'], n: 7, turns: 13, style: 1}, {R: 100, c: ['#a9651b', '#fbe6b8', '#e08a26', '#7a2f1c'], n: 5, turns: -11, style: 0},
  {R: 108, c: ['#3e3a78', '#efe6f3', '#6c5fb0', '#f29a7a'], n: 6, turns: 12, style: 2}, {R: 92, c: ['#3f6b2c', '#f3ecc8', '#6f9a3c', '#c9402c'], n: 9, turns: -14, style: 1},
];

export const M453SpinningTops: React.FC = () => {
  const t = useT(), cx = 1250, cy = 545;
  const pos = [1, 2, 3, 4].map((k) => { const a = TAU * (t + k / 4), b = 24 * wave(t, 6, k * 0.23); return {x: cx + Math.cos(a) * (392 + b), y: cy + Math.sin(a) * (345 + b)}; });
  const trail = (k: number) => 'M' + Array.from({length: 26}, (_, i) => { const u = t - i * 0.0055, a = TAU * (u + k / 4), b = 24 * wave(u, 6, k * 0.23); return `${(cx + Math.cos(a) * (392 + b)).toFixed(1)} ${(cy + Math.sin(a) * (345 + b)).toFixed(1)}`; }).join('L');
  return (
    <AbsoluteFill style={{background: '#b98455'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="edge" cx=".36" cy=".32" r=".75"><stop offset="0" stopColor="#fff" stopOpacity=".42" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#1a0a02" stopOpacity=".55" /></radialGradient>
          <radialGradient id="sh"><stop offset=".55" stopColor="#2a1204" stopOpacity=".62" /><stop offset="1" stopColor="#2a1204" stopOpacity="0" /></radialGradient>
          <radialGradient id="li" cx=".22" cy=".12" r="1.05"><stop offset="0" stopColor="#fff1cf" stopOpacity=".6" /><stop offset=".45" stopColor="#ffdca0" stopOpacity=".12" /><stop offset="1" stopColor="#2b1206" stopOpacity=".6" /></radialGradient>
        </defs>
        {GRAIN.map((g, k) => <g key={k} transform={`translate(0 ${k * PL})`}><rect width={W} height={PL} fill={g.c} /><path d={g.l} stroke="#6f4322" strokeWidth={2} fill="none" opacity={0.28} />
          {g.kn && [26, 17, 8].map((q) => <ellipse key={q} cx={g.kn!.x} cy={g.kn!.y} rx={q * 1.9} ry={q} fill="none" stroke="#6b3d1c" strokeWidth={3} opacity={0.35} />)}
          <path d={`M0 1H${W}M${g.cut} 0V${PL}`} stroke="#4a280f" strokeWidth={4} opacity={0.7} /><path d={`M0 5H${W}M${g.cut + 4} 4V${PL}`} stroke="#f0c896" strokeWidth={2} opacity={0.35} /></g>)}
        <g fill="none" stroke="#fff0cf" opacity={0.28}><ellipse cx={cx} cy={cy} rx={392} ry={345} strokeWidth={3} strokeDasharray="4 16" strokeLinecap="round" /><circle cx={cx} cy={cy} r={236} strokeWidth={3} /></g>
        {[1, 2, 3, 4].map((k) => <g key={k} fill="none" strokeLinecap="round" stroke="#fff3d8"><path d={trail(k)} strokeWidth={70} opacity={0.07} /><path d={trail(k)} strokeWidth={26} opacity={0.12} /></g>)}
        <Top p={TOPS[0]} t={t} x={cx + 7 * wave(t, 3)} y={cy + 7 * wave(t, 3, 0.25)} tilt={t * 3} />
        {pos.map((p, i) => <Top key={i} p={TOPS[i + 1]} t={t} {...p} tilt={t * 5 + i * 0.2} />)}
        <rect width={W} height={H} fill="url(#li)" style={{mixBlendMode: 'soft-light'}} /><rect width={W} height={H} fill="url(#li)" opacity={0.45} />
      </svg>
    </AbsoluteFill>
  );
};
