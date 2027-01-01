import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** ubin burung saling mengunci siang dan malam | burung terbang berlawanan */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const TW = 320, TH = 216;
const S0: React.FC = () => {
  const t = useT();
const fl = wave(t, 4) * 26, ED: number[][] = [[0, 0], [16, 34], [70, 52], [112, 66], [126, 84], [172, 96], [124, 106], [84, 122], [34, 150], [10, 190], [0, TH]], TP: number[][] = [[0, 0], [60, -14], [104, -58 + fl * 0.5], [128, -132 + fl], [176, -84 + fl * 0.7], [214, -30], [262, -10], [TW, 0]];
const bird = pl([...TP, ...ED.slice(1).map((p) => [p[0] + TW, p[1]]), ...TP.slice(0, -1).reverse().map((p) => [p[0], p[1] + TH]), ...ED.slice(1, -1).reverse()]), ox = mod(t * 2) * TW * 2 / 2 * 1;
return <>
  <rect width={W} height={H} fill="#f7ecd8" />
  {N(8).flatMap((j) => N(10).map((i) => { const X = (i - 2) * TW + ox * 1 + (j % 2) * 0 - TW * 0.3, Y = (j - 1) * TH + 30, k = ss(300, 1650, X + TW / 2), id = mod(i + j - Math.floor(t * 2) * 1, 2), c = id ? cm('#ef5a43', '#1f3f94', k) : cm('#f8efdc', '#f2b9a0', 1 - Math.abs(k - 0.5) * 2) , c2 = id ? c : cm('#f8efdc', '#8fa8e0', k); return <g key={`${i}${j}`} transform={`translate(${X} ${Y})`}><path d={bird} fill={c2} stroke={cm('#1f3f94', '#f8efdc', k)} strokeWidth={4} strokeLinejoin="round" /><circle cx={TW + 98} cy={80} r={6.5} fill={cm('#1f3f94', '#f8efdc', id ? 1 : k * 0.0)} /><path d={`M${TW + 124} 86L${TW + 168} 96L${TW + 122} 104Z`} fill="#ffb52e" /><path d={`M70 20Q110 ${-10 + fl * 0.3} 128 ${-96 + fl}M104 30Q140 ${0 + fl * 0.3} 156 ${-62 + fl * 0.8}M142 40Q176 16 196 ${-28 + fl * 0.3}M60 96Q140 130 230 96`} stroke={id ? '#f8efdc' : cm('#1f3f94', '#1f3f94', k)} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.75} /></g>; }))}
  <Gr c="#1f3f94" o={0.16} n={900} /><Gr c="#f8efdc" o={0.35} n={600} s={4} />
</>;
};

export const Z0714TessellatedGeese: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
