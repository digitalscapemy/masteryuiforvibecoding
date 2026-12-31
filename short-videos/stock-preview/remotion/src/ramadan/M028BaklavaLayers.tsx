import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Baklava exploded view: lapisan filo, kacang dan madu terpisah melayang kemudian bercantum semula. */
const CX = 700, A = 330, B = 168; // rombus separuh lebar/tinggi
const seeds = (s: number, n: number) => { const r = mulberry32(s); return Array.from({length: n}, () => { let u = r() * 2 - 1, v = r() * 2 - 1; if (Math.abs(u) + Math.abs(v) > 0.97) { u *= 0.5; v *= 0.5; } return {u, v, k: r(), a: r() * 180, s: r()}; }).sort((a, b) => a.v - b.v); };
const NUT = [seeds(3, 190), seeds(9, 190)], TOPN = seeds(21, 90).map((q) => ({...q, u: q.u * 0.36, v: q.v * 0.34 }));
const edge = (seed: number) => { const r = mulberry32(seed); return Array.from({length: 26}, () => (r() - 0.5) * 7); };
const ED = Array.from({length: 40}, (_, i) => edge(i + 40));
// kepingan filo: rombus bergelombang di atas ketebalan
const sheet = (e: number[], dy: number) => { const c: [number, number][] = [[-A, 0], [0, -B], [A, 0], [0, B]]; let d = ''; for (let k = 0; k < 4; k++) for (let i = 0; i < 6; i++) { const p = c[k], q = c[(k + 1) % 4], u = i / 6; d += `${d ? 'L' : 'M'}${(p[0] + (q[0] - p[0]) * u + (i ? e[k * 6 + i] * 0.4 : 0)).toFixed(1)} ${(p[1] + (q[1] - p[1]) * u + dy + (i ? e[(k * 6 + i + 3) % 26] : 0)).toFixed(1)}`; } return d + 'Z'; };
const Filo: React.FC<{n: number; s: number; gold?: number}> = ({n, s, gold = 0}) => (
  <g>{Array.from({length: n}, (_, i) => <g key={i}><path d={sheet(ED[(s + i) % 40], -i * 9 + 5)} fill="#9c5a18" opacity={0.75} /><path d={sheet(ED[(s + i) % 40], -i * 9)} fill={['#f6cf7c', '#efb958', '#fbe0a0'][(s + i) % 3]} /></g>)}
    <path d={sheet(ED[(s + n - 1) % 40], -(n - 1) * 9)} fill="url(#top)" opacity={0.6 + gold * 0.4} /><path d={`M${-A * 0.7} ${-(n - 1) * 9 + 8}Q${-40} ${-B * 0.7 - n * 9} ${A * 0.55} ${-(n - 1) * 9 - 28}M${-A * 0.4} ${-(n - 1) * 9 + 42}Q60 ${-(n - 1) * 9 - 10} ${A * 0.72} ${-(n - 1) * 9 + 8}`} stroke="#fff3cc" strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" /></g>
);
const Nuts: React.FC<{q: ReturnType<typeof seeds>; w?: number}> = ({q, w = 1}) => <g>{w === 1 && <path d={sheet(ED[7], 0)} fill="#5b7a24" />}{q.map((n, i) => { const s = 9 + n.s * 12; return <g key={i} transform={`translate(${n.u * A} ${n.v * B - 7}) rotate(${n.a})`}><path d={`M${-s} 2L${-s * 0.4} ${-s * 0.7}L${s * 0.7} ${-s * 0.5}L${s} ${s * 0.3}L${s * 0.1} ${s * 0.7}Z`} fill={['#8fb53a', '#6b9226', '#b8d460', '#4c6e1c', '#a8733a'][Math.floor(n.k * 5)]} stroke="#36500f" strokeWidth={1.4} /></g>; })}</g>;
const CRUMB = seeds(33, 30);

export const M028BaklavaLayers: React.FC = () => {
  const t = useT();
  const o0 = 0.5 - 0.5 * Math.cos(TAU * (t + 0.22)), op = o0 * o0 * (3 - 2 * o0);
  const base = 880, thin = [0, 44, 74, 118, 148, 190], far = [0, 150, 262, 410, 520, 650];
  const y = (i: number) => base - (thin[i] + (far[i] - thin[i]) * op) - op * 8 * wave(t, 2, i * 0.13);
  const rot = (i: number) => op * (i % 2 ? 1 : -1) * (1.6 + i * 0.3);
  const L: [number, React.ReactNode][] = [
    [0, <Filo n={5} s={0} />], [1, <Nuts q={NUT[0]} />], [2, <Filo n={5} s={8} />], [3, <Nuts q={NUT[1]} />], [4, <Filo n={5} s={17} gold={1} />],
  ];
  return (
    <AbsoluteFill style={{background: '#fbf0d9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.36" cy="0.5" r="0.8"><stop offset="0" stopColor="#fffaf0" /><stop offset="0.6" stopColor="#fbecd0" /><stop offset="1" stopColor="#eccf9c" /></radialGradient>
          <linearGradient id="top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffdc86" /><stop offset="0.5" stopColor="#e89a34" /><stop offset="1" stopColor="#b8611a" /></linearGradient>
          <linearGradient id="hn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd76a" /><stop offset="0.5" stopColor="#f2a01e" /><stop offset="1" stopColor="#c76a08" /></linearGradient>
          <radialGradient id="sd"><stop offset="0" stopColor="#6b3d12" stopOpacity="0.6" /><stop offset="1" stopColor="#6b3d12" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* garis bantu exploded view */}
        <g stroke="#c98f3e" strokeWidth={3} strokeDasharray="4 13" strokeLinecap="round" opacity={op * 0.85}>{[-A, 0, A].map((x, i) => <path key={x} d={`M${CX + x} ${y(0) + (i === 1 ? B : 0)}V${y(5) + (i === 1 ? B : 0)}`} />)}</g>
        <ellipse cx={CX} cy={base + 78} rx={470 - 40 * op} ry={92} fill="url(#sd)" />
        {/* pinggan */}
        <ellipse cx={CX} cy={base + 58} rx={452} ry={150} fill="#d9e4dd" /><ellipse cx={CX} cy={base + 44} rx={452} ry={150} fill="#ffffff" /><ellipse cx={CX} cy={base + 44} rx={414} ry={132} fill="none" stroke="#2f7f7a" strokeWidth={7} /><ellipse cx={CX} cy={base + 46} rx={362} ry={110} fill="#eef3ee" />
        {/* takungan madu */}
        <path d={`M${CX - 300} ${base + 60}C${CX - 340} ${base + 110} ${CX - 60} ${base + 150 + 5 * wave(t, 1)} ${CX + 60} ${base + 128}C${CX + 240} ${base + 134} ${CX + 380} ${base + 92} ${CX + 300} ${base + 40}Z`} fill="url(#hn)" opacity={0.92} /><path d={`M${CX - 210} ${base + 112}C${CX - 130} ${base + 128} ${CX - 60} ${base + 132} ${CX + 10} ${base + 124}`} stroke="#fff4c8" strokeWidth={8} fill="none" strokeLinecap="round" />
        {L.map(([i, el], k) => {
          const yy = y(i), gap = k < 4 ? y(k) - y(k + 1) : 0;
          return <g key={i}>
            <g transform={`translate(${CX} ${yy}) rotate(${rot(i)})`}>{k > 0 && <path d={sheet(ED[3], 16)} fill="#5b2c08" opacity={0.28 * (1 - op)} />}{el}</g>
            {/* benang madu ke lapisan atas */}
            {k < 4 && [-190, -70, 84, 196].map((x, j) => { const yb = B * (1 - Math.abs(x) / A) * 0.72, top = yy - gap + yb + 20, bot = yy + yb - 20, u = (t * 2 + j * 0.27 + k * 0.19) % 1, w = 7 * (1 - op * 0.55); return gap > 48 && <g key={j}><path d={`M${CX + x - w * 1.6} ${top}Q${CX + x - w * 0.3} ${top + 26} ${CX + x - w * 0.35} ${(top + bot) / 2}Q${CX + x - w * 0.4} ${bot - 16} ${CX + x - w * 1.8} ${bot}H${CX + x + w * 1.8}Q${CX + x + w * 0.4} ${bot - 16} ${CX + x + w * 0.35} ${(top + bot) / 2}Q${CX + x + w * 0.3} ${top + 26} ${CX + x + w * 1.6} ${top}Z`} fill="url(#hn)" opacity={(j + k) % 2 ? 0 : Math.min(1, (gap - 48) / 30)} /><ellipse cx={CX + x} cy={top + (bot - top) * u * u} rx={6.5} ry={10} fill="#f2a01e" opacity={(j + k) % 2 ? 0 : Math.min(1, u * 8, (1 - u) * 8, (gap - 48) / 30)} /></g>; })}
          </g>;
        })}
        {/* penutup: madu + pistachio */}
        <g transform={`translate(${CX} ${y(5)}) rotate(${rot(5)})`}>
          <path d={`M-230 10C-250 -50 -90 -96 0 -100C110 -96 250 -50 232 6C226 ${60 + 10 * wave(t, 1)} 190 ${84 + 12 * wave(t, 1)} 178 38C160 54 120 60 104 82C96 ${128 + 16 * wave(t, 2)} 66 ${126 + 16 * wave(t, 2)} 62 92C20 100 -30 96 -66 84C-74 ${116 + 12 * wave(t, 2, 0.3)} -104 ${114 + 12 * wave(t, 2, 0.3)} -106 70C-150 58 -210 50 -230 10Z`} fill="url(#hn)" opacity={0.94} /><path d="M-190 -4C-170 -40 -80 -70 -10 -76" stroke="#fff7d6" strokeWidth={12} fill="none" strokeLinecap="round" /><path d="M150 -40C176 -30 194 -18 198 -4" stroke="#fff7d6" strokeWidth={7} fill="none" strokeLinecap="round" />
          <g transform="translate(0 -10)"><Nuts q={TOPN} w={0} /></g>
        </g>
        {/* serpihan melayang */}
        {CRUMB.map((c, i) => { const a = TAU * (t + c.k), r = 1.2 + c.s * 0.35; return <path key={i} transform={`translate(${CX + c.u * A * 1.7 + 14 * Math.cos(a)} ${560 + c.v * 420 + 16 * Math.sin(a)}) rotate(${c.a + 360 * t}) scale(${op * r})`} d="M-9 -3L2 -7L9 0L3 6L-7 5Z" fill={c.k > 0.5 ? '#8fb53a' : '#e9ae4c'} />; })}
      </svg>
    </AbsoluteFill>
  );
};
