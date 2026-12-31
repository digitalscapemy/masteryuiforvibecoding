import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Low-poly: dinding glasier merekah, bongkah ais gergasi gelongsor ke laut dengan percikan dan gelombang, kemudian terbentuk semula. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
type Q = [number, number];
const r = mulberry32(366);
const lerp = (a: string, b: string, k: number) => { const f = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); const A = f(a), B = f(b), q = Math.min(1, Math.max(0, k)); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * q)).join(',')})`; };
const mesh = (fn: (u: number, v: number) => Q, nx: number, ny: number, c0: string, c1: string, j: number, sh = 0.4) => { const g = Array.from({length: ny + 1}, (_, y) => Array.from({length: nx + 1}, (_, x): Q => { const e = x && y && x < nx && y < ny ? j : 0, q = fn(x / nx, y / ny); return [q[0] + (r() - 0.5) * e, q[1] + (r() - 0.5) * e]; })); const o: {d: string; c: string}[] = []; for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const [a, b, c, d] = [g[y][x], g[y][x + 1], g[y + 1][x + 1], g[y + 1][x]]; (r() > 0.5 ? [[a, b, c], [a, c, d]] : [[a, b, d], [b, c, d]]).forEach((T) => o.push({d: 'M' + T.map((p) => p.map((n) => n.toFixed(0)).join(' ')).join('L') + 'Z', c: lerp(c0, c1, (y / ny) * (1 - sh) + r() * sh)})); } return o; };
const M: React.FC<{m: {d: string; c: string}[]}> = ({m}) => <g strokeLinejoin="round">{m.map((p, i) => <path key={i} d={p.d} fill={p.c} stroke={p.c} strokeWidth={1.5} />)}</g>;
const WL = 740, top = (x: number) => 330 + 46 * Math.sin(x / 130) + 26 * Math.sin(x / 47) - (x - 600) * 0.05;
const SKY = mesh((u, v) => [-30 + u * 1980, -30 + v * 640], 11, 5, '#4b3f8f', '#ffc3b0', 90, 0.22), MT = mesh((u, v) => { const x = -30 + u * 1980, y = 400 - 210 * Math.abs(Math.sin(u * 4.4 + 0.4)) - 60 * Math.abs(Math.sin(u * 11)); return [x, y + v * (640 - y)]; }, 20, 3, '#8a7cc0', '#c4a9cf', 40);
const GL = mesh((u, v) => { const x = 760 + u * 1220; return [x, top(x) + v * (WL + 20 - top(x))]; }, 13, 7, '#f4feff', '#2f9fc6', 46, 0.5), GL0 = mesh((u, v) => { const x = -30 + u * 420; return [x, top(x) + 40 + v * (WL - 20 - top(x))]; }, 5, 6, '#f4feff', '#3fa8cc', 44, 0.5), CAV = mesh((u, v) => { const x = 380 + u * 400; return [x, top(x) + 50 + v * (WL - 40 - top(x))]; }, 5, 6, '#7fd0e6', '#125a8c', 40, 0.4);
const BL = mesh((u, v) => { const x = 372 + u * 400 + (u > 0 && u < 1 ? 0 : (v - 0.5) * 20); return [x, top(x) - 8 + v * (WL + 40 - top(x))]; }, 6, 8, '#ffffff', '#46b4d6', 40, 0.5);
const SEA = mesh((u, v) => [-30 + u * 1980, WL + v * 380], 14, 5, '#3f7fb8', '#1c2e6a', 60, 0.35);
const SPL = Array.from({length: 60}, () => ({a: -Math.PI * (0.12 + r() * 0.76), v: 260 + r() * 640, s: 9 + r() * 26, x: (r() - 0.5) * 380, d: r() * 0.05}));
export const W366GlacierCalving: React.FC = () => {
  const t = useT(), f = Math.max(0, (t - 0.16) / 0.24), g = Math.min(1, f), drop = g * g * 640, hit = Math.max(0, (t - 0.27) / 0.3), re = ss((t - 0.8) / 0.19), crack = ss((t - 0.02) / 0.15), sk = t > 0.05 && t < 0.4 ? 3 * wave(t, 50) * Math.sin(((t - 0.05) / 0.35) * Math.PI) : 0;
  return (
    <AbsoluteFill style={{background: '#4b3f8f'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><clipPath id="c366"><rect x={-40} y={-40} width={W + 80} height={WL + 46} /></clipPath></defs>
      <M m={SKY} />{[0, 1].map((i) => { const x = ((i * 0.5 + t) % 1) * (W + 700) - 350; return <g key={i} transform={`translate(${x} ${110 + i * 90})`}><path d="M0 0L80 -44L160 -26L240 -52L320 0Z" fill="#ffe0d6" /><path d="M0 0L160 -26L320 0L180 18Z" fill="#e8aeb8" /></g>; })}<M m={MT} />
      <g transform={`translate(${sk} 0)`}><M m={CAV} /></g>
      <g clipPath="url(#c366)">{re < 1 && g < 1 && <g transform={`translate(${g * -40 + sk} ${drop}) rotate(${-g * 13} 560 ${WL})`}><M m={BL} /></g>}{re > 0 && <g transform={`translate(0 ${(1 - re) * 470})`}><M m={BL} /></g>}</g>
      <g transform={`translate(${sk} 0)`}><M m={GL0} /><M m={GL} /></g>
      {/* retak sebelum runtuh */}{t < 0.3 && [[378, 1], [772, -1]].map(([x, s]) => <path key={x} d={`M${x} ${top(x) - 10}l${14 * s} 60l${-22 * s} 50l${26 * s} 70l${-16 * s} 60l${20 * s} 90`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - crack} stroke="#0c3f6c" strokeWidth={8 + crack * 6} fill="none" strokeLinejoin="round" opacity={crack * (1 - g)} />)}
      <M m={SEA} />
      {/* bongkah terapung kecil */}
      {[[960, 830, 1], [1330, 900, 1.5], [1660, 820, 0.9], [220, 920, 1.3], [1150, 1000, 1.1]].map(([x, y, s], i) => { const b = 7 * wave(t, 2, i * 0.23) + (hit > 0 && hit < 1.6 ? 20 * Math.sin(hit * 8 - x / 300) * Math.exp(-hit * 1.6) * Math.min(1, hit * 5) : 0); return <g key={i} transform={`translate(${x} ${y + b}) rotate(${b * 0.5}) scale(${s})`}><path d="M-64 8L70 8L48 30L-40 28Z" fill="#8fdcf0" opacity={0.45} /><path d="M-66 6L-44 -28L-6 -44L40 -26L70 6Z" fill="#f4feff" /><path d="M-6 -44L40 -26L70 6H10Z" fill="#a9e2f2" /><path d="M-66 6L-44 -28L-20 6Z" fill="#d3f3fa" /></g>; })}
      {/* gelombang */}
      {[0, 1, 2].map((i) => { const q = hit - i * 0.24; return q > 0 && q < 1.5 ? <path key={i} d={`M${560 - q * 900} ${800 + q * 60}L${560 - q * 420} ${768 - 60 * Math.exp(-q * 1.6) + q * 90}L560 ${786 + q * 150}L${560 + q * 460} ${768 - 60 * Math.exp(-q * 1.6) + q * 90}L${560 + q * 1000} ${800 + q * 60}L${560 + q * 460} ${800 + q * 100}L560 ${822 + q * 170}L${560 - q * 420} ${800 + q * 100}Z`} fill={i % 2 ? '#a9e2f2' : '#eafcff'} opacity={Math.max(0, 0.85 - q * 0.6) * Math.min(1, q * 6)} /> : null; })}
      {/* percikan */}
      {SPL.map((s, i) => { const q = (t - 0.27 - s.d) / 0.36; if (q <= 0 || q >= 1) return null; const T = q * 1.5, x = 560 + s.x + Math.cos(s.a) * s.v * T, y = 780 + Math.sin(s.a) * s.v * T * 1.25 + 720 * T * T; return y > 830 ? null : <path key={i} transform={`translate(${x} ${y}) rotate(${q * 300 + i * 40})`} d={`M${-s.s} ${s.s * 0.5}L0 ${-s.s}L${s.s} ${s.s * 0.4}Z`} fill={['#ffffff', '#c6f0fa', '#8fdcf0'][i % 3]} opacity={Math.min(1, (1 - q) * 3)} />; })}
      {[0, 1, 2, 3, 4, 5].map((i) => { const q = (t - 0.28) / 0.5; return q > 0 && q < 1 ? <path key={i} transform={`translate(${380 + i * 74} ${790 - q * 150 - (i % 2) * 40 * q}) scale(${0.6 + q * 1.5})`} d="M-70 20L-44 -34L4 -52L52 -30L74 22L10 40Z" fill="#fff" opacity={Math.sin(q * Math.PI) * 0.3} /> : null; })}<g opacity={0}>{TAU}</g>
    </svg></AbsoluteFill>
  );
};
