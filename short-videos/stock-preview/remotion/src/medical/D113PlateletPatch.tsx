import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Claymation: platelet kuning datang menampal celah dinding salur, tali fibrin merentang, kemudian luruh dan bermula semula. */
const R = mulberry32(113);
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const SLOT = [[-118, 40], [-40, 62], [44, 58], [122, 36], [-84, -22], [0, -8], [86, -26], [-128, -74], [-40, -76], [46, -84], [132, -78], [-84, -132], [4, -146], [92, -136]].map(([x, y], i) => ({x: 1010 + x, y: 830 + y, d: 0.04 + i * 0.036, s: 46 + R() * 13, r: R() * 360, c: i % 3}));
const RB = Array.from({length: 15}, (_, i) => ({o: (i + R() * 0.7) / 15, y: 150 + R() * 430, s: 46 + R() * 26, n: 1 + (i % 2), p: R()}));
const PC = [['#ffd86b', '#e89a2e'], ['#ffc65a', '#d98427'], ['#ffe38c', '#eba63c']];
const Clay: React.FC<{s: number; id: number}> = ({s, id}) => {
  const n = 9, p = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, r = s * (1 + 0.16 * Math.sin(i * 2.4 + id)); return [Math.cos(a) * r, Math.sin(a) * r * 0.86]; });
  const d = p.map((q, i) => { const w = p[(i + 1) % n], m = [(q[0] + w[0]) / 2, (q[1] + w[1]) / 2]; return i ? `Q${q[0]} ${q[1]} ${m[0]} ${m[1]}` : `M${m[0]} ${m[1]}`; }).join('') + `Q${p[0][0]} ${p[0][1]} ${(p[0][0] + p[1][0]) / 2} ${(p[0][1] + p[1][1]) / 2}Z`;
  return <g><path d={d} fill={`url(#p${id % 3})`} /><path d={`M${-s * 0.4} ${-s * 0.1}q${s * 0.3} ${-s * 0.3} ${s * 0.7} 0M${-s * 0.3} ${s * 0.16}q${s * 0.3} ${-s * 0.26} ${s * 0.6} 0`} stroke="#c57a1f" strokeWidth={3} opacity={0.4} fill="none" strokeLinecap="round" /><ellipse cx={-s * 0.32} cy={-s * 0.4} rx={s * 0.24} ry={s * 0.12} fill="#fffbe4" opacity={0.8} transform="rotate(-20)" /></g>;
};
export const D113PlateletPatch: React.FC = () => {
  const t = (useT() + 0.62) % 1, out = ss(0.88, 0.985, t), fib = ss(0.5, 0.72, t);
  const wall = (y: number, k: number) => `M-40 ${y}H${860 + k * 12}C${905 + k * 8} ${y} ${915 - k * 6} ${y + 50} ${900 - k * 6} ${y + 110}L${880 - k * 6} 1200H-40ZM${W + 40} ${y + 4}H${1165 - k * 12}C${1118 - k * 8} ${y + 4} ${1108 + k * 6} ${y + 50} ${1122 + k * 6} ${y + 110}L${1140 + k * 6} 1200H${W + 40}Z`;
  const F = [[800, 752, 1230, 770], [840, 800, 1190, 700], [830, 700, 1200, 830], [900, 860, 1130, 690], [880, 680, 1150, 860], [790, 770, 1080, 676], [950, 690, 1240, 764]];
  return (
    <AbsoluteFill style={{background: '#7c1b34'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffc2ad" /><stop offset="0.55" stopColor="#f08a83" /><stop offset="1" stopColor="#c3485a" /></linearGradient>
          {PC.map((c, i) => <radialGradient key={i} id={`p${i}`} cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff0b8" /><stop offset="0.4" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></radialGradient>)}
          <radialGradient id="rb" cx="0.38" cy="0.3" r="0.8"><stop offset="0" stopColor="#ff9c88" /><stop offset="0.5" stopColor="#e3444c" /><stop offset="1" stopColor="#a81f38" /></radialGradient>
          <radialGradient id="ri" cx="0.6" cy="0.7" r="0.7"><stop offset="0" stopColor="#e8565a" /><stop offset="1" stopColor="#a11c35" /></radialGradient>
          <linearGradient id="w1" x1="0" y1="740" x2="0" y2="1080" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffb9b0" /><stop offset="0.12" stopColor="#f38f92" /><stop offset="1" stopColor="#c45572" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[0, 1, 2].map((i) => <path key={i} d={`M-20 ${230 + i * 150}C500 ${190 + i * 150 + wave(t, 1, i * 0.3) * 26} 1300 ${290 + i * 150 - wave(t, 1, i * 0.3) * 26} 1940 ${220 + i * 150}`} stroke="#fff" strokeWidth={26} opacity={0.09} fill="none" />)}
        {RB.map((c, i) => { const x = ((c.o + t * c.n) % 1) * (W + 240) - 120; return <g key={i} transform={`translate(${x} ${c.y + wave(t, 1, c.p) * 22}) rotate(${wave(t, 1, c.p) * 30 + c.p * 60})`}><ellipse cx={6} cy={12} rx={c.s} ry={c.s * 0.74} fill="#8f1d36" opacity={0.28} /><ellipse rx={c.s} ry={c.s * 0.74} fill="url(#rb)" /><ellipse rx={c.s * 0.52} ry={c.s * 0.32} fill="url(#ri)" /><ellipse cx={-c.s * 0.4} cy={-c.s * 0.42} rx={c.s * 0.22} ry={c.s * 0.09} fill="#fff" opacity={0.6} transform="rotate(-18)" /></g>; })}
        <rect x={860} y={760} width={300} height={320} fill="#4d0f27" /><path d="M870 1080V880Q1010 940 1150 880V1080Z" fill="#6a1733" />
        <g transform="translate(0 -10)"><path d={wall(762, 0)} fill="#8f2e4b" /></g><path d={wall(768, 1)} fill="url(#w1)" />
        {Array.from({length: 15}, (_, i) => { const x = 30 + i * 132; if (x > 820 && x < 1200) return null; return <g key={i}><path d={`M${x - 62} 786Q${x} ${758 + wave(t, 2, i * 0.13) * 5} ${x + 62} 786L${x + 56} 838Q${x} 858 ${x - 56} 838Z`} fill="#ffcabf" stroke="#d3677a" strokeWidth={5} strokeLinejoin="round" /><ellipse cx={x} cy={812} rx={20} ry={11} fill="#d3677a" /></g>; })}
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M-20 ${900 + i * 34}Q430 ${884 + i * 36} ${860 - i * 3} ${904 + i * 32}M${1160 + i * 3} ${904 + i * 32}Q1540 ${886 + i * 36} 1940 ${900 + i * 34}`} stroke="#a83f5e" strokeWidth={5} opacity={0.5} fill="none" />)}
        {SLOT.map((s, i) => {
          const u = ss(s.d, s.d + 0.17, t), sx = -120 - (i % 3) * 60, sy = 260 + (i * 97) % 330, x = sx + (s.x - sx) * u, y = sy + (s.y - sy) * u ** 2.2 - Math.sin(Math.PI * u) * 60, land = Math.exp(-(((t - s.d - 0.18) / 0.02) ** 2));
          const k = 1 - out, dy = -out * 60; if (k < 0.01 || u <= 0) return null;
          return <g key={i} transform={`translate(${x + out * 90} ${y + dy}) rotate(${s.r + (1 - u) * 300}) scale(${k * (1 + 0.16 * land)} ${k * (1 - 0.14 * land)})`}><ellipse cx={5} cy={11} rx={s.s} ry={s.s * 0.84} fill="#6e1430" opacity={0.3} /><Clay s={s.s} id={i} /></g>;
        })}
        {F.map((f, i) => { const L = 520, p = ss(i * 0.1, 0.4 + i * 0.1, fib); return p <= 0 ? null : <g key={i} fill="none" strokeLinecap="round" opacity={1 - out} strokeDasharray={L} strokeDashoffset={L * (1 - p)}><path d={`M${f[0]} ${f[1]}Q${1010 + i * 9} ${742 + (i % 3) * 34} ${f[2]} ${f[3]}`} transform="translate(3 7)" stroke="#7a1a35" strokeWidth={12} opacity={0.35} /><path d={`M${f[0]} ${f[1]}Q${1010 + i * 9} ${742 + (i % 3) * 34} ${f[2]} ${f[3]}`} stroke="#fff1dc" strokeWidth={10} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
