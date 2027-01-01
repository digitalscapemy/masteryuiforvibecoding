import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const CX = 960;
type Pn = {d: string; c: string; x: number; y: number; k: number};
const PN: Pn[] = (() => {
  const r = mulberry32(61), o: Pn[] = [], add = (p: number[][], c: string) => o.push({d: poly(p), c, x: p.reduce((s, q) => s + q[0], 0) / p.length, y: p.reduce((s, q) => s + q[1], 0) / p.length, k: r()});
  const NA = 30, SX = CX, SY = 200; const sky = ['#16367f', '#1d4fa3', '#2a6fc4', '#123070', '#3d8fd6', '#274aa0'];
  const ray = (i: number, q: number) => { const a = (i / NA) * TAU + 0.05, R = [70, 230, 430, 690, 1000, 1500][q] * (1 + 0.09 * Math.sin(i * 2.7 + q * 1.9)); return [SX + Math.cos(a) * R, SY + Math.sin(a) * R * 0.95]; };
  for (let q = 0; q < 5; q++) for (let i = 0; i < NA; i++) { const c = q === 0 ? ['#f7c948', '#f2a93b'][i % 2] : q === 1 && i % 3 === 0 ? '#8fc4ec' : sky[Math.floor(r() * 6)]; add([ray(i, q), ray(i + 1, q), ray(i + 1, q + 1), ray(i, q + 1)], c); }
  const gx = (i: number) => i * 192, gy = (i: number) => 930 + Math.sin(i * 1.3) * 26; for (let i = 0; i < 10; i++) { add([[gx(i), gy(i)], [gx(i + 1), gy(i + 1)], [gx(i + 1) + 30, 1010], [gx(i) + 30, 1010]], ['#dcecf7', '#bcd8ef', '#eef6fb'][i % 3]); add([[gx(i) + 30, 1010], [gx(i + 1) + 30, 1010], [gx(i + 1), 1090], [gx(i), 1090]], ['#a9c9e8', '#cfe3f4', '#93b6de'][i % 3]); } add([[0, 1010], [30, 1010], [0, 1090]], '#cfe3f4');
  add([[CX - 52, 850], [CX, 850], [CX, 980], [CX - 60, 980]], '#a8622e'); add([[CX, 850], [CX + 52, 850], [CX + 60, 980], [CX, 980]], '#7f431f');
  const G = ['#1f8f4d', '#2fae5f', '#14703f', '#4cc274', '#0f5c38', '#7ed08a'];
  ([[250, 430, 20, 170, 3], [400, 640, 80, 275, 5], [600, 870, 130, 400, 7]] as number[][]).forEach(([y0, y1, w0, w1, n], k) => { const m = 2 + (k > 0 ? 1 : 0), P = (i: number, j: number) => { const u = j / m, w = w0 + (w1 - w0) * u; return [CX - w + (2 * w * i) / n + (i > 0 && i < n && j < m ? Math.sin(i * 3 + j * 5 + k) * 16 : 0), y0 + (y1 - y0) * u + (j === m ? Math.sin((i / n) * Math.PI) * 24 : j > 0 ? Math.sin(i * 2 + k) * 10 : 0)]; }; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) add([P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], G[Math.floor(r() * 6)]); });
  return o;
})();
const BL = [[-60, 380, '#e8323c'], [64, 420, '#f7c948'], [-150, 590, '#f7c948'], [20, 560, '#e8323c'], [150, 600, '#c94fd0'], [-250, 810, '#e8323c'], [-90, 760, '#3d8fd6'], [90, 790, '#f7c948'], [250, 820, '#e8323c'], [0, 690, '#ff8a3c']] as [number, number, string][];
export const X0019GlassPaneTree: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#07070c">
      <defs><RG id="h" c={['#fff 0 .75', '#fff .5 .12', '#fff 1 0']} /><LG id="bm" h c={['#fff6d0 0 0', '#fff6d0 .5 .34', '#fff6d0 1 0']} /><RG id="v" c={['#000 .5 0', '#04040a 1 .55']} r={0.75} /></defs>
      {PN.map((p, i) => { const k = 0.5 + 0.5 * wave(t, 1, -p.x / 2600 - p.y / 4200 + p.k * 0.12), s = 0.5 + 0.5 * wave(t, 2, p.k); return <path key={i} d={p.d} fill={mix(mix(p.c, '#05060f', 0.38), mix(p.c, '#fffbe0', 0.36), 0.75 * k * k + 0.25 * s)} stroke="#0a0a10" strokeWidth={9} strokeLinejoin="round" />; })}
      {PN.map((p, i) => i % 3 === 0 && <circle key={i} cx={p.x - 8} cy={p.y - 8} r={34} fill="url(#h)" opacity={0.18 * (0.5 + 0.5 * wave(t, 1, -p.x / 2600 - p.y / 4200))} />)}
      {BL.map(([x, y, c], i) => <g key={i}><circle cx={CX + x} cy={y} r={27} fill={mix(c, '#fff4d0', 0.35 * (0.5 + 0.5 * wave(t, 2, i * 0.17)))} stroke="#0a0a10" strokeWidth={9} /><circle cx={CX + x - 7} cy={y - 8} r={9} fill="#fff" opacity={0.55} /></g>)}
      <g transform={`translate(${CX} 200)`}><circle r={230} fill="url(#h)" opacity={0.35 + 0.2 * wave(t, 2)} />{seq(8).map((i) => <g key={i} transform={`rotate(${i * 45}) scale(${i % 2 ? 0.66 : 1})`}><path d="M0 0L-24 -40L0 -126Z" fill="#fff0a8" stroke="#0a0a10" strokeWidth={8} strokeLinejoin="round" /><path d="M0 0L24 -40L0 -126Z" fill="#f2b233" stroke="#0a0a10" strokeWidth={8} strokeLinejoin="round" /></g>)}<circle r={22} fill="#fffbe2" stroke="#0a0a10" strokeWidth={8} /></g>
      <g transform="rotate(18 960 540)">{[0, 0.5].map((p) => <rect key={p} x={mod(t + p) * 3400 - 900} y={-500} width={380} height={2100} fill="url(#bm)" opacity={0.7} />)}</g>
      <rect width={W} height={H} fill="url(#v)" /><rect x={10} y={10} width={W - 20} height={H - 20} fill="none" stroke="#15141c" strokeWidth={22} />
    </Svg>
  );
};
