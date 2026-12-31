import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Oktagon zellige diputar 45° setiap ketukan; tukul menqach memecahkan lapan segi tiga sisa hingga tinggal bintang. Gaya low-poly. */
const CX = 1120, CY = 560, R = 210;
const sm = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * (3 - 2 * x); };
const P = (a: number, r: number) => [Math.cos(a) * r, Math.sin(a) * r];
const poly = (p: number[][]) => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const IN = R * Math.cos(Math.PI / 4) / Math.cos(Math.PI / 8);
const facets = (seed: number, x0: number, y0: number, w: number, h: number, nx: number, ny: number, j: number, col: (u: number, v: number, r: number) => string) => {
  const r = mulberry32(seed), g = Array.from({length: ny + 1}, (_, y) => Array.from({length: nx + 1}, (_, x) => [x0 + (x / nx) * w + (x % nx ? (r() - 0.5) * j : 0), y0 + (y / ny) * h + (y % ny ? (r() - 0.5) * j : 0)]));
  const o: {p: string; c: string}[] = [];
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
    const [a, b, c, d] = [g[y][x], g[y][x + 1], g[y + 1][x + 1], g[y + 1][x]], s = r() > 0.5;
    for (const t of s ? [[a, b, c], [a, c, d]] : [[a, b, d], [b, c, d]]) o.push({p: poly(t), c: col(x / nx, y / ny, r())});
  }
  return o;
};
const hsl = (h: number, s: number, l: number) => `hsl(${h} ${s}% ${l}%)`;
const BG = facets(3, -20, -20, W + 40, H + 40, 14, 8, 90, (u, v, r) => hsl(34 - v * 8, 52, 84 - u * 14 - v * 12 + r * 5));
const STONE = facets(8, -350, -330, 700, 660, 7, 7, 60, (u, v, r) => hsl(26, 14, 66 - (u + v) * 12 + r * 7));
const GL = [150, 158, 166, 172, 160, 154, 168, 176];
const Star: React.FC<{k?: number; h?: number; l?: number}> = ({k = 0, h = 0, l = 0}) => (
  <g>{Array.from({length: 8}, (_, i) => { const a = i * TAU / 8 - TAU / 16; return <g key={i}><polygon points={poly([[0, 0], P(a, IN * 0.98), P(a + TAU / 16, R)])} fill={hsl(GL[i] + h, 62, 30 + ((i + k) % 8) * 1.8 + l)} /><polygon points={poly([[0, 0], P(a + TAU / 16, R), P(a + TAU / 8, IN * 0.98)])} fill={hsl(GL[i] + h, 60, 37 + ((i + k) % 8) * 1.8 + l)} /></g>; })}</g>
);
const PILE = [[250, 860, 0.42, 10, 0], [420, 930, 0.46, 40, 48], [150, 990, 0.44, 22, -122], [340, 1040, 0.4, 5, 0], [560, 1010, 0.38, 30, -122]];

export const M156ZelligeChip: React.FC = () => {
  const t = (useT() + 0.47) % 1, S = 0.095, T0 = 0.13;
  const n = (t - T0) / S, hits = Math.max(0, Math.min(8, Math.floor(n) + 1)), u = n >= 0 && n < 8 ? n - Math.floor(n) : n < 0 ? 0.999 : 1;
  const turn = Array.from({length: 7}, (_, k) => sm((n - k - 0.3) / 0.35)).reduce((a, b) => a + b, 0) * 45;
  // sudut tukul: ketuk pada u=0, naik, tunggu, turun
  const near = n > -1 && n < 7.99 ? (n >= 0 ? (n < 7 ? Math.min(sm(u / 0.35), 1 - Math.pow(Math.max(0, (u - 0.72) / 0.28), 2.4)) : sm(u / 0.35)) : 1 - Math.pow(Math.max(0, (n + 0.28) / 0.28), 2.4)) : 1;
  const inn = sm(t / 0.1), out = sm((t - 0.9) / 0.1), ty = (1 - inn) * -900 + 0, tx = out * -1500;
  const hx = 34 * near, tip = [CX + IN * 1.03, CY];
  return (
    <AbsoluteFill style={{background: '#e9cfa6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="lg" cx="0.35" cy="0.2" r="1"><stop offset="0" stopColor="#fff4d6" stopOpacity="0.55" /><stop offset="0.6" stopColor="#fff4d6" stopOpacity="0" /><stop offset="1" stopColor="#4d2a12" stopOpacity="0.4" /></radialGradient></defs>
        {BG.map((f, i) => <polygon key={i} points={f.p} fill={f.c} stroke={f.c} strokeWidth={1} />)}
        {/* bintang siap */}
        {PILE.map(([x, y, s, r, h], i) => <g key={i}><g transform={`translate(${x + 16} ${y + 20}) rotate(${r}) scale(${s})`} opacity={0.3}><polygon points={poly(Array.from({length: 16}, (_, k) => P(k * TAU / 16, k % 2 ? IN * 0.98 : R)))} fill="#3a1c08" /></g><g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><Star k={i} h={h} l={h === 48 ? 6 : h ? 22 : 0} /></g></g>)}
        {/* bongkah batu */}
        <g transform={`translate(${CX} ${CY})`}>
          <polygon points="-340,-300 330,-330 360,300 -330,330" fill="#3a1c08" opacity={0.32} transform="translate(46 56)" />
          <g>{STONE.map((f, i) => <polygon key={i} points={f.p} fill={f.c} stroke={f.c} strokeWidth={1} />)}</g>
          <polygon points="-350,330 350,330 330,392 -326,392" fill="#6f5b4a" /><polygon points="-350,330 -40,330 -60,392 -326,392" fill="#86705c" />
        </g>
        {/* jubin */}
        <g transform={`translate(${CX + tx} ${CY + ty})`}>
          <g transform={`translate(14 18) rotate(${turn - 22.5})`} opacity={0.35}><polygon points={poly(Array.from({length: 8}, (_, i) => [i, i + 0.5]).flatMap(([i], k) => { const v = [P(k * TAU / 8 , R)]; const gone = 8 - k <= hits || (k === 0 && hits > 0 && false); return gone ? [v[0], P((i + 0.5) * TAU / 8, IN * 0.98)] : v; }))} fill="#241005" /></g>
          <g transform={`rotate(${turn - 22.5})`}>
            {Array.from({length: 8}, (_, i) => { const k = (8 - i) % 8; return k >= hits ? <g key={i}><polygon points={poly([P(i * TAU / 8, R), P((i + 1) * TAU / 8, R), P((i + 0.5) * TAU / 8, IN * 0.98)])} fill="#c98d5e" /><polygon points={poly([P(i * TAU / 8, R * 0.985), P((i + 0.5) * TAU / 8, R * 0.915), P((i + 0.5) * TAU / 8, IN * 0.98)])} fill={hsl(162, 46, 44)} /><polygon points={poly([P((i + 1) * TAU / 8, R * 0.985), P((i + 0.5) * TAU / 8, R * 0.915), P((i + 0.5) * TAU / 8, IN * 0.98)])} fill={hsl(166, 46, 38)} /></g> : null; })}
            <g transform="rotate(0)"><Star /></g>
            <polygon points={poly(Array.from({length: 16}, (_, k) => P(k * TAU / 16, k % 2 ? IN * 0.98 : R)))} fill="none" stroke="#d9f5e4" strokeWidth={3} opacity={0.75} />
          </g>
          <polygon points="-120,-90 -30,-140 20,-120 -100,-40" fill="#fff" opacity={0.2} />
        </g>
        {/* serpihan */}
        {n >= 0 && n < 8.6 && Array.from({length: 11}, (_, i) => { const r = mulberry32(100 + i * 7 + Math.min(7, Math.floor(n)) * 31), v = Math.min(1, n - Math.min(7, Math.floor(n))), a = -1.1 + r() * 2.3, d = 60 + r() * 330, s = (i ? 6 + r() * 15 : 34) * (1 - v * v); const x = tip[0] - 20 + Math.cos(a) * d * Math.sqrt(v), y = tip[1] + Math.sin(a) * d * Math.sqrt(v) - Math.sin(Math.PI * v) * 60; return v > 0 && v < 1 ? <polygon key={i} transform={`translate(${x} ${y}) rotate(${v * 500 * (r() - 0.5)})`} points={poly([[-s, s * 0.6], [s * 0.9, s * 0.5], [s * 0.1, -s]])} fill={i % 3 ? hsl(160 + r() * 14, 50, 38 + r() * 14) : '#c98d5e'} /> : null; })}
        {/* tukul: pangsi di hujung pemegang */}
        {[1, 0].map((sh) => <g key={sh} transform={`translate(${tip[0] + (sh ? 10 + hx * 1.7 : 0)} ${tip[1] + (sh ? 16 + hx * 2.3 : 0)}) rotate(${24 * near} 420 560) scale(${1 + 0.05 * near})`} opacity={sh ? 0.3 : 1}>
          <polygon points="150,-34 206,-8 520,640 452,672" fill={sh ? '#241005' : '#a8673a'} />{!sh && <><polygon points="150,-34 176,-22 484,656 452,672" fill="#cf8f58" /><polygon points="206,-8 520,640 500,650 192,-14" fill="#7c4522" /></>}
          <polygon points="0,0 74,-64 150,-80 214,-66 290,-108 236,-14 180,34 120,44 62,28" fill={sh ? '#241005' : '#56606b'} />
          {!sh && <><polygon points="0,0 74,-64 150,-80 128,-20" fill="#a9b6c2" /><polygon points="150,-80 214,-66 180,-14 128,-20" fill="#8492a0" /><polygon points="214,-66 290,-108 180,-14" fill="#c4d0da" /><polygon points="0,0 128,-20 120,44 62,28" fill="#66727f" /><polygon points="128,-20 180,-14 180,34 120,44" fill="#4a545f" /></>}
        </g>)}
        <rect width={W} height={H} fill="url(#lg)" />
      </svg>
    </AbsoluteFill>
  );
};
