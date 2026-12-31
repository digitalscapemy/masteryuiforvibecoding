import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Betik belah papercut berlapis; biji berkilat beredar mengelilingi rongga. Ruang teks kiri dan kanan. */
const outline = (k: number, wob = 0, seed = 0) => {
  const p: string[] = [];
  for (let i = 0; i < 90; i++) {
    const a = (i / 90) * TAU, s = Math.sin(a), c = Math.cos(a), neck = s < 0 ? 1 - 0.36 * Math.pow(-s, 1.4) : 1;
    const w = 1 + wob * Math.sin(a * 5 + seed);
    p.push(`${(c * 262 * k * neck * w).toFixed(1)} ${(s * (s < 0 ? 440 : 400) * k * w).toFixed(1)}`);
  }
  return 'M' + p.join('L') + 'Z';
};
const Cut: React.FC<{d: string; c: string; e: string; dx?: number; dy?: number}> = ({d, c, e, dx = 9, dy = 12}) => (
  <g>{[1.5, 1, 0.55].map((k) => <path key={k} d={d} transform={`translate(${dx * k} ${dy * k})`} fill="#5b1c0a" opacity={0.13} />)}<path d={d} fill={c} /><path d={d} fill="none" stroke={e} strokeWidth={2.4} opacity={0.8} /></g>
);
const leafD = () => { // daun betik 7 jari
  let d = 'M0 0'; const tips = [-150, -112, -72, -36, 0, 36, 72, 112, 150];
  tips.forEach((a, i) => {
    const L = 330 - Math.abs(a) * 0.9, r = ((a - 90) * Math.PI) / 180, n = r + 0.31, m = r - 0.16, q = r + 0.16;
    d += `L${Math.cos(m) * L * 0.55} ${Math.sin(m) * L * 0.55}L${Math.cos(r - 0.17) * L * 0.72} ${Math.sin(r - 0.17) * L * 0.72}L${Math.cos(r) * L} ${Math.sin(r) * L}L${Math.cos(r + 0.17) * L * 0.72} ${Math.sin(r + 0.17) * L * 0.72}L${Math.cos(q) * L * 0.55} ${Math.sin(q) * L * 0.55}`;
    if (i < 8) d += `L${Math.cos(n) * 92} ${Math.sin(n) * 92}`;
  });
  return d + 'Z';
};
const LD = leafD();
const Leaf: React.FC<{x: number; y: number; r: number; s: number; c: string; e: string; t: number; ph: number}> = ({x, y, r, s, c, e, t, ph}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + wave(t, 1, ph) * 4}) scale(${s})`}><Cut d={LD} c={c} e={e} /><path d={[-112, -72, -36, 0, 36, 72, 112].map((a) => { const q = ((a - 90) * Math.PI) / 180, L = (330 - Math.abs(a) * 0.9) * 0.86; return `M0 0L${Math.cos(q) * L} ${Math.sin(q) * L}`; }).join('')} stroke={e} strokeWidth={5} opacity={0.75} fill="none" /></g>
);
const RINGS = [{k: 0.94, n: 22, d: 1, s: 1}, {k: 0.62, n: 14, d: -1, s: 1.08}, {k: 0.28, n: 6, d: 1, s: 1}];
const cav = (a: number, k: number) => { const s = Math.sin(a), w = 1 + 0.07 * Math.sin(5 * a + 0.6); return [Math.cos(a) * 104 * k * w * (s < 0 ? 1 - 0.22 * -s : 1), 26 + s * 236 * k * w]; };
const bits = (() => { const r = mulberry32(6); return Array.from({length: 70}, () => ({a: r() * TAU, k: 0.56 + r() * 0.34, r: 3 + r() * 6})); })();

export const F105PapayaSeeds: React.FC = () => {
  const t = useT();
  const hole = 'M' + Array.from({length: 80}, (_, i) => cav((i / 80) * TAU, 1.12).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
  return (
    <AbsoluteFill style={{background: '#ffc9a3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg"><stop offset="0" stopColor="#ffe6cf" /><stop offset="0.6" stopColor="#ffcfab" /><stop offset="1" stopColor="#f7ab80" /></radialGradient>
          <radialGradient id="sd" cx="0.34" cy="0.28" r="0.8"><stop offset="0" stopColor="#8d9a90" /><stop offset="0.3" stopColor="#33403b" /><stop offset="1" stopColor="#0d1413" /></radialGradient>
          <pattern id="fib" width="46" height="46" patternUnits="userSpaceOnUse"><path d="M3 9l11 3M28 5l9 -3M18 27l12 2M5 38l8 -4M36 33l6 7" stroke="#8a3b15" strokeWidth="1.3" opacity="0.16" /><path d="M22 14l8 4M9 23l7 -2M34 20l8 -1M20 42l10 -2" stroke="#fff" strokeWidth="1.3" opacity="0.32" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(960 560) rotate(${wave(t, 1, i * 0.2) * 3 + i * 40}) scale(${2.02 - i * 0.24} ${1.12 - i * 0.12})`}><Cut d={outline(1, 0.035, i * 2)} c={['#ffb98e', '#ffc7a1', '#ffd8b9'][i]} e="#ffe9d6" /></g>)}
        <Leaf x={660} y={320} r={-58} s={1.02} c="#2f7d5b" e="#5aa57d" t={t} ph={0.1} /><Leaf x={1270} y={310} r={56} s={1.02} c="#3b8c58" e="#74b985" t={t} ph={0.4} />
        <Leaf x={690} y={860} r={-118} s={0.86} c="#6fae58" e="#a3d284" t={t} ph={0.65} /><Leaf x={1240} y={860} r={118} s={0.86} c="#2f7d5b" e="#5aa57d" t={t} ph={0.9} />
        <g transform={`translate(960 575) rotate(${wave(t, 1) * 2.2})`}>
          <Cut d={outline(1.05)} c="#3f8f4f" e="#8fc97b" dx={16} dy={20} /><Cut d={outline(1)} c="#f2b632" e="#ffe08a" /><Cut d={outline(0.95, 0.012)} c="#ff9a3a" e="#ffc07a" />
          <Cut d={outline(0.84, 0.018, 2)} c="#ff7f35" e="#ffa869" /><Cut d={outline(0.71, 0.022, 4)} c="#f9672c" e="#ff9463" />
          {bits.map((b, i) => <circle key={i} cx={Math.cos(b.a) * 255 * b.k * (Math.sin(b.a) < 0 ? 0.76 : 1)} cy={Math.sin(b.a) * 395 * b.k} r={b.r * 0.6} fill="#ffd3a8" opacity={0.55} />)}
          <path d={hole} fill="#fff" transform="translate(0 0) scale(1.09)" opacity={0.25} /><path d={hole} fill="#a8330f" /><path d={hole} fill="#c9471a" transform="translate(8 12) scale(.96)" />
          {RINGS.map((g, j) => Array.from({length: g.n}, (_, i) => {
            const u = ((i + g.d * t * 3) / g.n) * TAU, [x, y] = cav(u, g.k), z = 1 + 0.09 * wave(t, 3, u / TAU);
            return <g key={`${j}-${i}`} transform={`translate(${x} ${y}) rotate(${(u * 180) / Math.PI * 2}) scale(${g.s * z})`}><ellipse cx={5} cy={8} rx={20} ry={17} fill="#4d1204" opacity={0.4} /><ellipse rx={20} ry={16.5} fill="url(#sd)" /><path d="M-10 -5Q-3 -12 7 -9" stroke="#dfe9e2" strokeWidth={2.8} strokeLinecap="round" fill="none" opacity={0.75} /></g>;
          }))}
          <Cut d="M-26 -446C-18 -480 -30 -506 -14 -528L18 -524C10 -500 22 -476 26 -446C10 -436 -12 -436 -26 -446Z" c="#8d9a3c" e="#c4ce77" />
        </g>
        <rect width={W} height={H} fill="url(#fib)" />
      </svg>
    </AbsoluteFill>
  );
};
