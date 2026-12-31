import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Sejadah delima membuka gulungan di atas lantai herringbone, dari atas. */
const ss = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * c * (c * (c * 6 - 15) + 10); };
const X0 = 130, L = 1120, Y0 = 210, RW = 660;
const PLANKS = (() => {
  const r = mulberry32(5), o: {x: number; y: number; f: boolean; c: string; g: number[]}[] = [], P = 300, w = 75, cs = ['#b98a5c', '#c4966a', '#ae7e51', '#bd8f62', '#a97748', '#c89c70'];
  for (let k = -8; k < 34; k++) for (let j = -7; j < 12; j++) for (const f of [true, false]) o.push({x: k * w * Math.SQRT2 * 0 + j * P * Math.SQRT2 * 0.75, y: k * w * Math.SQRT2, f, c: cs[Math.floor(r() * cs.length)], g: [r(), r(), r()]});
  return o;
})();
const Floor: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#9a6d43" />
    {PLANKS.map((p, i) => (
      <g key={i} transform={`translate(${p.x + (p.f ? 0 : 212)} ${p.y - (p.f ? 212 : 0)}) rotate(${p.f ? -45 : 45})`}>
        <rect x={1} y={1} width={298} height={73} fill={p.c} />
        {p.g.map((q, k) => <path key={k} d={`M4 ${10 + q * 54}C90 ${4 + q * 60} 190 ${16 + q * 50} 296 ${8 + q * 56}`} stroke="#7d5330" strokeWidth={1.4} fill="none" opacity={0.28} />)}
        <path d="M1 1.6H299" stroke="#e8c59a" strokeWidth={1.6} opacity={0.5} />
      </g>
    ))}
  </g>
);
const flower = (x: number, y: number, s: number, a: string, b: string, k: number, n = 8, rot = 0) => (
  <g key={k} transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    {Array.from({length: n}, (_, i) => <path key={i} d="M0 0C9 -8 8 -22 0 -28C-8 -22 -9 -8 0 0Z" fill={i % 2 ? a : b} transform={`rotate(${(i * 360) / n})`} />)}
    <circle r={6} fill="#f5dfae" /><circle r={2.6} fill="#7c1d2b" />
  </g>
);
const Rug: React.FC = () => {
  const bx = Array.from({length: 17}, (_, i) => 50 + (i * (L - 100)) / 16), by = Array.from({length: 9}, (_, i) => 50 + (i * (RW - 100)) / 8);
  const arch = 'M150 118H760C800 118 800 160 838 178C900 206 930 280 1000 330C930 380 900 454 838 482C800 500 800 542 760 542H150Z';
  return (
    <g>
      <rect width={L} height={RW} fill="#7c1a2c" />
      <rect x={12} y={12} width={L - 24} height={RW - 24} fill="none" stroke="#e9c987" strokeWidth={5} />
      <rect x={22} y={22} width={L - 44} height={RW - 44} fill="#1f3550" />
      {bx.map((x, i) => [flower(x, 50, 0.92, '#e2a24e', '#c94a4a', i, 8, i * 22.5), flower(x, RW - 50, 0.92, '#e2a24e', '#c94a4a', i + 40, 8, i * 22.5)])}
      {by.slice(1, -1).map((y, i) => [flower(50, y, 0.92, '#c94a4a', '#e2a24e', i + 80, 8, i * 22.5), flower(L - 50, y, 0.92, '#c94a4a', '#e2a24e', i + 90, 8, i * 22.5)])}
      <rect x={80} y={80} width={L - 160} height={RW - 160} fill="#5d1322" stroke="#e9c987" strokeWidth={4} />
      <path d={Array.from({length: 48}, (_, i) => `M${90 + i * 19.8} 92l9 9l9 -9M${90 + i * 19.8} ${RW - 92}l9 -9l9 9`).join('')} stroke="#d8b26a" strokeWidth={3} fill="none" />
      <path d={arch} fill="#a3283a" stroke="#f0d79c" strokeWidth={6} />
      <path d={arch} fill="none" stroke="#1f3550" strokeWidth={5} transform="translate(52 33) scale(0.9)" />
      {[[880, 128, 0], [975, 150, 40], [1010, 230, 80], [880, 532, 0], [975, 510, 40], [1010, 430, 80]].map(([x, y, r], i) => flower(x, y, 1.25, '#5f8f8a', '#e9c987', i + 120, 6, r))}
      <path d="M250 330H470M640 330H830" stroke="#e9c987" strokeWidth={4} />
      {[290, 340, 390, 690, 740, 790].map((x, i) => <g key={i}><path d={`M${x} 330C${x + 10} 300 ${x + 30} 292 ${x + 44} 270C${x + 14} 276 ${x - 6} 296 ${x} 330C${x + 10} 360 ${x + 30} 368 ${x + 44} 390C${x + 14} 384 ${x - 6} 364 ${x} 330`} fill="#5f8f8a" />{flower(x + 48, 262, 0.55, '#f0d79c', '#e2a24e', 1)}{flower(x + 48, 398, 0.55, '#f0d79c', '#e2a24e', 2)}</g>)}
      <g transform="translate(555 330)">
        {[0, 45].map((r) => <rect key={r} x={-74} y={-74} width={148} height={148} fill="#1f3550" stroke="#f0d79c" strokeWidth={5} transform={`rotate(${r})`} />)}
        <circle r={66} fill="#7c1a2c" stroke="#e9c987" strokeWidth={4} />{flower(0, 0, 2, '#e9c987', '#e2a24e', 3, 12)}
      </g>
      <path d={Array.from({length: Math.floor(L / 7)}, (_, i) => `M${i * 7} 0V${RW}`).join('')} stroke="#2a0a10" strokeWidth={1.3} opacity={0.2} />
      <path d={Array.from({length: Math.floor(RW / 7)}, (_, i) => `M0 ${i * 7}H${L}`).join('')} stroke="#ffe7c0" strokeWidth={1} opacity={0.08} />
    </g>
  );
};
const Fringe: React.FC<{x: number; dir: number; k: number}> = ({x, dir, k}) => (
  <path d={Array.from({length: 66}, (_, i) => { const y = Y0 + 5 + i * 9.9, l = (34 + 6 * Math.sin(i * 1.7)) * k; return `M${x} ${y}q${dir * l * 0.5} ${3 * Math.sin(i * 2.3)} ${dir * l} ${4 * Math.sin(i * 1.1)}`; }).join('')} stroke="#f1dfb8" strokeWidth={4} strokeLinecap="round" fill="none" />
);
export const M401PrayerRugUnroll: React.FC = () => {
  const t = (useT() + 0.52) % 1;
  const u = ss((t - 0.02) / 0.36) * (1 - ss((t - 0.62) / 0.36)), rem = L * 0.8 * (1 - u), e = X0 + L - rem;
  const D = Math.sqrt(rem) * 5.6, rot = rem / 60, k = 1 - ss(rem / 26);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <clipPath id="rg"><rect x={X0} y={Y0} width={Math.max(0, e - X0)} height={RW} /></clipPath>
          <linearGradient id="cyl"><stop offset="0" stopColor="#1b0508" stopOpacity={0.75} /><stop offset="0.22" stopColor="#3a0a12" stopOpacity={0.2} /><stop offset="0.45" stopColor="#ffd9b0" stopOpacity={0.5} /><stop offset="0.7" stopColor="#3a0a12" stopOpacity={0.15} /><stop offset="1" stopColor="#120204" stopOpacity={0.8} /></linearGradient>
          <linearGradient id="sh"><stop offset="0" stopColor="#1e0c04" stopOpacity={0.55} /><stop offset="1" stopColor="#1e0c04" stopOpacity={0} /></linearGradient>
          <linearGradient id="li" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0cf" stopOpacity={0.42} /><stop offset="0.5" stopColor="#fff0cf" stopOpacity={0} /><stop offset="1" stopColor="#23100a" stopOpacity={0.5} /></linearGradient>
          <clipPath id="rc"><rect x={e - D / 2} y={Y0 - 5} width={D} height={RW + 10} rx={8} /></clipPath>
        </defs>
        <Floor />
        <rect x={X0 - 30} y={Y0 + 12} width={e - X0 + 44} height={RW + 12} fill="#2b1408" opacity={0.35} rx={8} />
        <Fringe x={X0 + 3} dir={-1} k={1} />
        {k > 0 && <Fringe x={e - 3} dir={1} k={k} />}
        <g clipPath="url(#rg)"><g transform={`translate(${X0} ${Y0})`}><Rug /></g></g>
        {rem > 2 && <g>
          <rect x={e + D / 2 - 6} y={Y0 + 10} width={D * 0.8} height={RW + 6} fill="url(#sh)" />
          <rect x={e - D / 2 - D * 0.35} y={Y0} width={D * 0.4} height={RW} fill="url(#sh)" transform={`translate(${2 * (e - D / 2) - D * 0.3} 0) scale(-1 1)`} />
          <g clipPath="url(#rc)">
            <rect x={e - D / 2} y={Y0 - 5} width={D} height={RW + 10} fill="#8f3140" />
            {Array.from({length: 7}, (_, i) => { const a = ((rot + (i * TAU) / 7) % TAU + TAU) % TAU; if (a > Math.PI) return null; const x = e - (Math.cos(a) * D) / 2, w = Math.abs(Math.sin(a)) * D * 0.13; return <g key={i}><rect x={x - w / 2} y={Y0 - 5} width={w} height={RW + 10} fill="#c98f5c" />{Array.from({length: 13}, (_, j) => <ellipse key={j} cx={x + w} cy={Y0 + 30 + j * 50} rx={w * 0.5} ry={15} fill="#1f3550" />)}</g>; })}
            <rect x={e - D / 2} y={Y0 - 5} width={D} height={RW + 10} fill="url(#cyl)" />
          </g>
        </g>}
        <rect width={W} height={H} fill="url(#li)" />
        <path d={`M1330 0L1500 0L1080 ${H}L860 ${H}ZM1560 0L1640 0L1230 ${H}L1140 ${H}Z`} fill="#fff1cc" opacity={0.13} />
      </svg>
    </AbsoluteFill>
  );
};
