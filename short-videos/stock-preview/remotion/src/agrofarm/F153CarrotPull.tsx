import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Keratan tanah papercut: lobak merah melompat keluar bergilir dari rongganya. */
const N = 7, GY = 560;
const lift = (t: number, i: number) => {
  const p = (((t - i / N) % 1) + 1) % 1, w = 0.3;
  if (p > w) return 0;
  const x = p / w, e = x < 0.3 ? 1 - (1 - x / 0.3) ** 3 : x < 0.62 ? 1 : 1 - ((x - 0.62) / 0.38) ** 2 * (3 - (2 * (x - 0.62)) / 0.38);
  return Math.max(0, e);
};
const CAR = [{l: 300, w: 58}, {l: 356, w: 66}, {l: 270, w: 72}, {l: 380, w: 60}, {l: 320, w: 70}, {l: 286, w: 62}, {l: 350, w: 64}];
const body = (l: number, w: number, g = 0) => `M${-w - g} ${-6 - g}C${-w - 6 - g} ${l * 0.35} ${-w * 0.36 - g} ${l * 0.8} 0 ${l + g}C${w * 0.36 + g} ${l * 0.8} ${w + 6 + g} ${l * 0.35} ${w + g} ${-6 - g}C${w * 0.5} ${-34 - g} ${-w * 0.5} ${-34 - g} ${-w - g} ${-6 - g}Z`;
const Leafy: React.FC<{a: number; h: number; c: string}> = ({a, h, c}) => (
  <g transform={`rotate(${a})`}>
    <path d={`M-4 0L-2 ${-h}H2L4 0Z`} fill={c} />
    {Array.from({length: 6}, (_, k) => { const y = -h * (0.3 + k * 0.13), s = 44 - k * 5; return <path key={k} d={`M0 ${y}C${-s * 0.4} ${y - s * 0.9} ${-s} ${y - s * 0.7} ${-s * 1.2} ${y - s * 0.35}C${-s * 0.8} ${y} ${-s * 0.3} ${y + 6} 0 ${y}C${s * 0.3} ${y + 6} ${s * 0.8} ${y} ${s * 1.2} ${y - s * 0.35}C${s} ${y - s * 0.7} ${s * 0.4} ${y - s * 0.9} 0 ${y}Z`} fill={c} />; })}
    <path d={`M0 ${-h - 34}C-20 ${-h - 10} -14 ${-h + 14} 0 ${-h + 18}C14 ${-h + 14} 20 ${-h - 10} 0 ${-h - 34}Z`} fill={c} />
  </g>
);
const layer = (y: number, a: number, k: number, p: number) => `M0 ${H}V${y}${Array.from({length: 25}, (_, i) => `L${i * 80} ${y + Math.sin(i * k + p) * a}`).join('')}V${H}Z`;
const SOIL = [{y: 560, c: '#a4603c', a: 7, k: 0.9, p: 1}, {y: 700, c: '#8a4a33', a: 22, k: 0.5, p: 2}, {y: 835, c: '#6d372c', a: 26, k: 0.42, p: 4}, {y: 960, c: '#4e2627', a: 20, k: 0.55, p: 0.4}];
const peb = (() => { const r = mulberry32(12); return Array.from({length: 70}, () => ({x: r() * W, y: 600 + r() * 470, r: 5 + r() * 15, k: r(), a: r() * 180})); })();
const X = (i: number) => 192 + i * 256;

export const F153CarrotPull: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f8a8c" /><stop offset="1" stopColor="#8fd3c4" /></linearGradient>
          <linearGradient id="car" x1="0" x2="1"><stop offset="0" stopColor="#ff9a3d" /><stop offset="0.55" stopColor="#f47420" /><stop offset="1" stopColor="#d9540f" /></linearGradient>
          <linearGradient id="edge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0.32" /><stop offset="1" stopColor="#000" stopOpacity="0" /></linearGradient>
          <filter id="ps" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7" /></filter>
          <pattern id="pp" width="160" height="160" patternUnits="userSpaceOnUse">{Array.from({length: 70}, (_, i) => <circle key={i} cx={(i * 47) % 160} cy={(i * 83) % 160} r={0.9 + (i % 3) * 0.4} fill={i % 2 ? '#fff' : '#000'} opacity={0.08} />)}</pattern>
        </defs>
        <rect width={W} height={H} fill="url(#sky)" />
        <circle cx={960} cy={560} r={470} fill="#b5e3d0" opacity={0.55} /><circle cx={960} cy={560} r={350} fill="#d9f0d6" opacity={0.6} />
        {[[0, 470, '#3f9f8c'], [1, 515, '#2c7f72']].map(([k, y, c]) => (
          <g key={k as number}><path d={`M0 ${H}V${y}C240 ${(y as number) - 90} 460 ${(y as number) - 60} 720 ${y}C980 ${(y as number) + 40} 1240 ${(y as number) - 110} 1520 ${(y as number) - 60}C1700 ${(y as number) - 30} 1800 ${(y as number) - 60} 1920 ${(y as number) - 40}V${H}Z`} fill="#0b3b3a" opacity={0.22} transform="translate(0 -8)" />
            <path d={`M0 ${H}V${y}C240 ${(y as number) - 90} 460 ${(y as number) - 60} 720 ${y}C980 ${(y as number) + 40} 1240 ${(y as number) - 110} 1520 ${(y as number) - 60}C1700 ${(y as number) - 30} 1800 ${(y as number) - 60} 1920 ${(y as number) - 40}V${H}Z`} fill={c as string} /></g>
        ))}
        {SOIL.map((s, i) => <g key={i}><path d={layer(s.y, s.a, s.k, s.p)} fill="#1c0d10" opacity={0.3} transform="translate(0 -9)" /><path d={layer(s.y, s.a, s.k, s.p)} fill={s.c} /></g>)}
        {peb.map((p, i) => <ellipse key={i} cx={p.x} cy={p.y} rx={p.r} ry={p.r * 0.7} transform={`rotate(${p.a} ${p.x} ${p.y})`} fill={p.k > 0.6 ? '#c98d5f' : p.k > 0.3 ? '#3b1c1f' : '#e0b184'} opacity={0.75} />)}
        {CAR.map((c, i) => (
          <g key={i} transform={`translate(${X(i)} ${GY + 14})`}>
            <path d={body(c.l, c.w, 26)} fill="#c98055" /><path d={body(c.l, c.w, 14)} fill="#2d1418" />
            <path d={body(c.l, c.w, 14)} fill="url(#edge)" />
          </g>
        ))}
        {CAR.map((c, i) => {
          const u = lift(t, i), y = GY + 14 - u * (c.l + 6) * 0.98, rot = u * wave(t, 7, i * 0.1) * 4 + wave(t, 1, i * 0.15) * 0.8;
          const g = i % 2 ? ['#1d6b3f', '#2f8c4a', '#57ad52'] : ['#1a5f45', '#27804f', '#4aa35a'];
          return (
            <g key={i} transform={`translate(${X(i)} ${y}) rotate(${rot})`}>
              <g opacity={0.12 + 0.2 * u} filter="url(#ps)" transform="translate(16 18)"><path d={body(c.l, c.w)} fill="#0c1a1a" /></g>
              {[-34, 34, -18, 18, 0].map((a, k) => <Leafy key={k} a={a + wave(t, 2, i * 0.13 + k * 0.07) * 3.5 - rot} h={150 + (k === 4 ? 44 : k > 1 ? 22 : 0)} c={g[k >> 1]} />)}
              <path d={body(c.l, c.w)} fill="url(#car)" />
              <path d={`M${-c.w * 0.62} 6C${-c.w * 0.6} ${c.l * 0.36} ${-c.w * 0.3} ${c.l * 0.66} ${-c.w * 0.14} ${c.l * 0.8}`} stroke="#ffc27a" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8} />
              {[0.16, 0.3, 0.44, 0.58, 0.72].map((q, k) => <path key={k} d={`M${(k % 2 ? -1 : 1) * c.w * (0.92 - q * 0.8)} ${c.l * q}q${(k % 2 ? 1 : -1) * 20} 7 ${(k % 2 ? 1 : -1) * 34} 1`} stroke="#b9420a" strokeWidth={5} strokeLinecap="round" fill="none" />)}
              {u > 0.02 && u < 0.99 && [-1, 1].map((d) => <circle key={d} cx={d * 14} cy={c.l * 0.9 + (1 - u) * 60} r={7 * u * (1 - u) * 4} fill="#6d372c" />)}
            </g>
          );
        })}
        <rect width={W} height={H} fill="url(#pp)" />
      </svg>
    </AbsoluteFill>
  );
};
