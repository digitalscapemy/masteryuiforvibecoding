import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jujukan gerhana bulan: rantaian bulan bergerak satu ruang pada arka, warna berubah ikut kedudukan dalam bayang bumi. */
const N = 9, R = 74;
const rn = mulberry32(34);
const MARE = [[-0.32, -0.34, 0.3, 0.22, -20], [0.08, -0.42, 0.2, 0.15, 10], [0.3, -0.16, 0.24, 0.17, 30], [-0.46, 0.04, 0.24, 0.36, 5], [-0.12, 0.28, 0.24, 0.16, -10], [0.44, 0.12, 0.13, 0.19, 0]];
const CR = Array.from({length: 22}, () => { const a = rn() * TAU, r = Math.sqrt(rn()) * 0.88; return [r * Math.cos(a), r * Math.sin(a), 0.02 + rn() * 0.05]; });
const STARS = Array.from({length: 330}, () => ({x: rn() * W, y: rn() * 860, s: 0.5 + rn() ** 4 * 2.2, p: rn(), k: 1 + Math.floor(rn() * 3)}));
const ridge = (y: number, a: number, sd: number) => { const r = mulberry32(sd); let d = `M0 ${H}V${y}`, v = 0; for (let x = 0; x <= W + 30; x += 30) { v = v * 0.75 + (r() - 0.5) * a; d += `L${x} ${(y + v - Math.abs(v) * 0.5).toFixed(0)}`; } return d + `V${H}Z`; };
const R1 = ridge(890, 80, 5), R2 = ridge(960, 60, 9);

export const M283EclipseArc: React.FC = () => {
  const t = useT();
  const moons = Array.from({length: N + 1}, (_, i) => (i + t) / N - 0.5 / N);
  const pos = (u: number) => ({x: -60 + u * (W + 120), y: 640 - 430 * Math.sin(Math.PI * Math.min(1, Math.max(0, u)))});
  return (
    <AbsoluteFill style={{background: '#05060c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#03040a" /><stop offset="0.55" stopColor="#0d1322" /><stop offset="0.86" stopColor="#2c2432" /><stop offset="1" stopColor="#5b3530" /></linearGradient>
          <radialGradient id="mn" cx="0.42" cy="0.4" r="0.7"><stop offset="0" stopColor="#fffdf4" /><stop offset="0.75" stopColor="#ded9cc" /><stop offset="1" stopColor="#8f8a82" /></radialGradient>
          <radialGradient id="bl" cx="0.44" cy="0.36" r="0.75"><stop offset="0" stopColor="#ff9a5c" /><stop offset="0.5" stopColor="#c4442a" /><stop offset="1" stopColor="#4a120f" /></radialGradient>
          <radialGradient id="um"><stop offset="0" stopColor="#0a0507" stopOpacity="0.98" /><stop offset="0.86" stopColor="#120709" stopOpacity="0.97" /><stop offset="0.95" stopColor="#2a0f10" stopOpacity="0.75" /><stop offset="1" stopColor="#2a0f10" stopOpacity="0" /></radialGradient>
          <radialGradient id="gw"><stop offset="0" stopColor="#fff" stopOpacity="0.4" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient><radialGradient id="gr"><stop offset="0" stopColor="#ff6a3c" stopOpacity="0.55" /><stop offset="1" stopColor="#ff6a3c" stopOpacity="0" /></radialGradient>
          <clipPath id="c"><circle r={R} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />{STARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#e6ebff" opacity={0.4 + 0.35 * wave(t, s.k, s.p)} />)}
        <path d={Array.from({length: 61}, (_, i) => { const p = pos(i / 60); return `${i ? 'L' : 'M'}${p.x} ${p.y}`; }).join('')} fill="none" stroke="#c9b48a" strokeWidth={1.6} strokeDasharray="3 11" opacity={0.4} />
        {moons.map((u, i) => { if (u < -0.06 || u > 1.06) return null; const p = pos(u), d = (u - 0.5) * 8.4, tot = Math.max(0, 1 - Math.abs(d) / 1.05), tt = Math.min(1, tot * 1.7), sx = -d * R * 0.98, ed = Math.min(1, Math.max(0, (u + 0.06) * 12), Math.max(0, (1.06 - u) * 12)); return (
          <g key={i} transform={`translate(${p.x} ${p.y}) scale(${1 + 0.28 * tt})`} opacity={ed}>
            <circle r={R * 2.3} fill="url(#gw)" opacity={(1 - tt) * Math.min(1, Math.abs(d) / 2.4) * 0.8} /><circle r={R * 2.6} fill="url(#gr)" opacity={tt * 0.8} />
            <g clipPath="url(#c)"><circle r={R + 1} fill="url(#mn)" /><circle cx={sx} cy={-sx * 0.12} r={R * 2.65} fill="url(#um)" opacity={Math.abs(d) > 3.9 ? 0 : 1} /><circle r={R + 1} fill="url(#bl)" opacity={tt} /><path d={`M${-R} ${-R * 0.2}A${R} ${R} 0 0 1 ${R * 0.3} ${-R}A${R * 1.2} ${R * 1.2} 0 0 0 ${-R} ${-R * 0.2}Z`} fill="#ffd9a0" opacity={tt * 0.55} />
              {MARE.map(([x, y, a, b, q], j) => <ellipse key={j} cx={x * R} cy={y * R} rx={a * R} ry={b * R} transform={`rotate(${q} ${x * R} ${y * R})`} fill={tt > 0.5 ? '#3a0f0e' : '#5a5650'} opacity={0.3} />)}{CR.map(([x, y, s], j) => <g key={j}><circle cx={x * R} cy={y * R} r={s * R} fill="#fff" opacity={0.18} /><circle cx={x * R + 1} cy={y * R + 1} r={s * R * 0.7} fill="#4a4642" opacity={0.2} /></g>)}</g>
          </g>); })}
        <path d={R1} fill="#1b1720" />
        {/* masjid kecil di permatang */}
        <g transform="translate(960 878)" fill="#14111a"><path d="M-150 60V-20H-70C-74 -70 -20 -84 0 -124C20 -84 74 -70 70 -20H150V60Z" /><path d="M-186 60V-130L-176 -160L-166 -130V60ZM166 60V-130L176 -160L186 -130V60Z" /><path d="M5 -158A15 15 0 1 0 5 -132A12 12 0 1 1 5 -158Z" fill="#c9a35a" /><path d="M-1 -132V-120" stroke="#c9a35a" strokeWidth={3} />{[-116, -40, 0, 40, 116].map((x, i) => <path key={x} d={`M${x - 9} 40V14a9 11 0 0 1 18 0V40Z`} fill="#ffc46a" opacity={0.8 + 0.2 * wave(t, 2, i * 0.2)} />)}</g>
        <path d={R2} fill="#0b090e" />
        {Array.from({length: 9}, (_, i) => { const x = 120 + i * 214, y = 1000 + ((i * 37) % 40); return <g key={i} transform={`translate(${x} ${y}) scale(${0.7 + (i % 3) * 0.2})`}><path d="M-3 60C-2 0 2 -40 8 -90" stroke="#050408" strokeWidth={9} fill="none" />{[-170, -135, -100, -65, -30, 5].map((a, j) => <path key={j} transform={`translate(8 -90) rotate(${a + wave(t, 1, j * 0.1 + i * 0.2) * 3})`} d="M0 0C24 -16 52 -12 74 12C48 2 24 4 0 6Z" fill="#050408" />)}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
