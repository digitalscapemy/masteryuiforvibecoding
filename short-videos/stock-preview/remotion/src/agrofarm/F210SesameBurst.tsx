import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Quilling kertas: pokok bijan daripada jalur kertas bergulung; kapsul membelah bergilir dan biji melompat keluar. */
/** Jalur kertas berdiri: bayang, sisi gelap, tepi terang. */
const Strip: React.FC<{d: string; c: string; e: string; w?: number}> = ({d, c, e, w = 7}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#0b3f45" strokeWidth={w + 3} opacity={0.28} transform="translate(7 10)" /><path d={d} stroke={c} strokeWidth={w} transform="translate(2 3)" /><path d={d} stroke={e} strokeWidth={w * 0.55} /></g>;
const spiral = (r: number, turns: number, sx = 1, sy = 1, a0 = 0) => { let d = ''; const n = Math.round(turns * 26); for (let i = 0; i <= n; i++) { const u = i / n, a = a0 + u * turns * Math.PI * 2, q = r * (0.08 + 0.92 * u); d += `${i ? 'L' : 'M'}${(Math.cos(a) * q * sx).toFixed(1)} ${(Math.sin(a) * q * sy).toFixed(1)}`; } return d; };
const SP = [spiral(30, 4), spiral(22, 3.4), spiral(15, 3)];
const G = [['#2f8f4e', '#8fe08a'], ['#4aa84a', '#c4f08c'], ['#1f7a58', '#6fd0a0']];
const drop = 'M0 0C34 -34 40 -100 0 -150C-40 -100 -34 -34 0 0Z';
const Leaf: React.FC<{x: number; y: number; r: number; s: number; t: number; p: number; k: number}> = ({x, y, r, s, t, p, k}) => <g transform={`translate(${x} ${y}) rotate(${r + wave(t, 1, p) * 5}) scale(${s})`}><path d={drop} fill={G[k][0]} opacity={0.3} /><Strip d={drop} c={G[k][0]} e={G[k][1]} /><Strip d="M0 -6C20 -36 24 -92 0 -128C-24 -92 -20 -36 0 -6" c={G[(k + 1) % 3][0]} e={G[(k + 1) % 3][1]} w={6} /><Strip d="M0 -14C9 -40 11 -76 0 -100C-11 -76 -9 -40 0 -14" c={G[k][0]} e={G[k][1]} w={5} /><path d="M0 0V-22" stroke={G[k][1]} strokeWidth={5} /></g>;
const Flower: React.FC<{x: number; y: number; r: number; s: number; t: number; p: number}> = ({x, y, r, s, t, p}) => <g transform={`translate(${x} ${y}) rotate(${r + wave(t, 1, p) * 6}) scale(${s})`}>{[-64, -32, 0, 32, 64].map((a, i) => <g key={a} transform={`rotate(${a}) scale(${0.52 + 0.03 * wave(t, 2, p + i * 0.1)})`}><path d={drop} fill="#ff9fc0" opacity={0.45} /><Strip d={drop} c="#e2588c" e="#ffd0e0" w={10} /><Strip d="M0 -20C14 -50 16 -96 0 -118C-16 -96 -14 -50 0 -20" c="#c03a78" e="#ff9fc0" w={8} /></g>)}<g transform="scale(0.7)"><Strip d={SP[1]} c="#e0a02c" e="#ffe28a" w={6} /></g></g>;
const SEED = (() => { const r = mulberry32(5); return Array.from({length: 26}, () => ({a: (r() - 0.5) * 1.5, v: 230 + r() * 330, d: r() * 0.22, sp: (r() > 0.5 ? 1 : -1) * (1 + Math.floor(r() * 2)), s: 0.8 + r() * 0.5, c: Math.floor(r() * 3)})); })();
const Seed: React.FC<{c: number}> = ({c}) => <g><path d="M0 -15C9 -6 11 6 0 12C-11 6 -9 -6 0 -15Z" fill="#0b3f45" opacity={0.25} transform="translate(5 8)" /><path d="M0 -15C9 -6 11 6 0 12C-11 6 -9 -6 0 -15Z" fill={['#fff3d0', '#f2d596', '#fffaf0'][c]} stroke="#b98a44" strokeWidth={2.4} /><path d="M0 -8C4 -3 5 3 0 7" stroke="#d9b26a" strokeWidth={2} fill="none" /></g>;
/** Kapsul: dua belah melengkung; c = fasa pembukaan sendiri. */
const Capsule: React.FC<{x: number; y: number; r: number; s: number; t: number; p: number}> = ({x, y, r, s, t, p}) => {
  const c = ((t - p) % 1 + 1) % 1, sm = (v: number) => { const k = Math.max(0, Math.min(1, v)); return k * k * (3 - 2 * k); }, op = sm(c / 0.07) * (1 - sm((c - 0.55) / 0.35)), a = op * 25, half = 'M0 0C-40 -20 -50 -90 -38 -150C-32 -182 -14 -204 0 -218C-6 -150 -6 -70 0 0Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + wave(t, 1, p) * 2.5}) scale(${s})`}>
      <g opacity={op}>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${(i % 2 ? 7 : -7)} ${-60 - i * 28}) rotate(${i % 2 ? 24 : -24})`}><Seed c={i % 3} /></g>)}</g>
      {[1, -1].map((d) => <g key={d} transform={`scale(${d} 1) rotate(${-a})`}><path d={half} fill="#7fb04a" opacity={0.9} /><Strip d={half} c="#4d7f2c" e="#d3f08a" w={8} /><Strip d="M-8 -22C-30 -46 -36 -96 -28 -140C-24 -162 -16 -176 -9 -186" c="#3a6b28" e="#a9d864" w={6} /><g transform="translate(-20 -84) scale(0.5 0.8)"><Strip d={SP[1]} c="#4d7f2c" e="#d3f08a" w={8} /></g></g>)}
      <g transform="translate(0 6)"><Strip d={SP[2]} c="#2f8f4e" e="#8fe08a" w={6} /></g>
      {c < 0.6 && SEED.map((q, i) => { const u = (c - 0.03 - q.d * 0.35) / 0.42; if (u <= 0 || u >= 1) return null; const rr = r * Math.PI / 180, vx = Math.sin(q.a) * q.v, vy = -Math.cos(q.a) * q.v * 1.9, lx = vx * u * 1.5, ly = -150 + vy * u, gx = Math.sin(rr) * 1500 * u * u, gy = Math.cos(rr) * 1500 * u * u; return <g key={i} transform={`translate(${lx + gx} ${ly + gy}) rotate(${u * 360 * q.sp}) scale(${q.s * Math.min(1, u * 9) * Math.min(1, (1 - u) * 7)})`}><Seed c={q.c} /></g>; })}
    </g>
  );
};

export const F210SesameBurst: React.FC = () => {
  const t = useT(), X = 1330;
  const caps: [number, number, number, number, number][] = [[-34, 850, -46, 1.02, 0.94], [36, 780, 44, 1.06, 0.3], [-32, 640, -42, 1, 0.6], [32, 560, 40, 0.94, 0.12], [-26, 430, -36, 0.82, 0.42], [26, 356, 34, 0.74, 0.76]];
  return (
    <AbsoluteFill style={{background: '#2fa3a0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.62" cy="0.36" r="0.85"><stop offset="0" stopColor="#7fd6c8" /><stop offset="0.55" stopColor="#37a9a5" /><stop offset="1" stopColor="#14656e" /></radialGradient>
          <pattern id="fb" width="130" height="130" patternUnits="userSpaceOnUse">{Array.from({length: 44}, (_, i) => { const r = mulberry32(i + 3); return <path key={i} d={`M${r() * 130} ${r() * 130}l${(r() - 0.5) * 20} ${(r() - 0.5) * 20}`} stroke={i % 2 ? '#fff' : '#0b3f45'} strokeWidth={1.1} opacity={0.12} />; })}</pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#fb)" />
        {/* sudut hiasan gulungan, perlahan berputar */}
        {([[90, 960, 2.4, '#1f8a88', '#a9ece0'], [230, 1010, 1.7, '#e0a02c', '#ffe28a'], [60, 820, 1.4, '#e2588c', '#ffd0e0'], [340, 1050, 1.2, '#1f8a88', '#a9ece0'], [1850, 70, 2, '#1f8a88', '#a9ece0'], [1740, 40, 1.3, '#e0a02c', '#ffe28a'], [1880, 200, 1.2, '#e2588c', '#ffd0e0']] as [number, number, number, string, string][]).map(([x, y, s, c, e], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${(i % 2 ? 1 : -1) * t * 360}) scale(${s})`}><Strip d={SP[0]} c={c} e={e} w={5} /></g>)}
        <g transform={`rotate(${wave(t, 1) * 1.1} ${X} 1100)`}>
          <Strip d={`M${X} 1110C${X - 12} 860 ${X + 14} 560 ${X} 210`} c="#1f7a58" e="#8fe08a" w={20} /><Strip d={`M${X + 12} 1110C${X} 860 ${X + 26} 560 ${X + 6} 230`} c="#2f8f4e" e="#c4f08c" w={8} />
          <Leaf x={X - 8} y={960} r={-74} s={1.75} t={t} p={0.1} k={0} /><Leaf x={X + 14} y={920} r={78} s={1.7} t={t} p={0.4} k={1} /><Leaf x={X - 4} y={720} r={-84} s={1.35} t={t} p={0.6} k={2} /><Leaf x={X + 14} y={660} r={86} s={1.3} t={t} p={0.85} k={0} /><Leaf x={X} y={500} r={-86} s={1.05} t={t} p={0.25} k={1} /><Leaf x={X + 10} y={440} r={84} s={1} t={t} p={0.5} k={2} />
          <Leaf x={X - 2} y={230} r={-34} s={0.8} t={t} p={0.7} k={0} /><Leaf x={X + 4} y={230} r={36} s={0.8} t={t} p={0.2} k={1} /><Leaf x={X} y={226} r={2} s={0.9} t={t} p={0.45} k={2} />
          <Flower x={X - 58} y={312} r={-68} s={0.92} t={t} p={0.3} /><Flower x={X + 62} y={268} r={66} s={0.86} t={t} p={0.65} />
          {caps.map(([dx, y, r, s, p], i) => <Capsule key={i} x={X + dx} y={y} r={r} s={s} t={t} p={p} />)}
        </g>
        {/* timbunan biji di bawah */}
        {Array.from({length: 74}, (_, i) => { const r = mulberry32(i + 90), x = 1330 + (r() + r() - 1) * 620, y = 1040 + r() * 34; return <g key={i} transform={`translate(${x} ${y}) rotate(${r() * 360}) scale(1.05)`}><Seed c={i % 3} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
