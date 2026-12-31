import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Hutan kelpa dilihat dari dasar ke permukaan: batang menumpu ke cahaya, daun melambai, ikan kecil lalu. */
const VP = {x: 980, y: 40};
type Pl = {a: number; r0: number; r1: number; s: number; ph: number; z: number; n: number};
const plants = (seed: number, n: number, z: number): Pl[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => ({a: 0.07 + ((i + 0.15 + r() * 0.7) / n) * (Math.PI - 0.14), r0: 1500, r1: 120 + r() * 170 + (2 - z) * 40, s: 0.8 + r() * 0.5, ph: r(), z, n: [11, 10, 8][z]})); };
const SETS = [plants(5, 15, 0), plants(11, 7, 1), plants(29, 6, 2).filter((p) => Math.abs(p.a - Math.PI / 2) > 0.42)];
const TONE = [['#3f8a6a', '#5aa576', '#9fd08a'], ['#5d7a22', '#8a9c2f', '#dfc74e'], ['#2c3f12', '#4a5c17', '#a08a26']];
const Kelp: React.FC<{p: Pl; t: number}> = ({p, t}) => {
  const c = TONE[p.z], w0 = [7, 13, 24][p.z] * p.s, L = [70, 130, 250][p.z] * p.s;
  const at = (u: number) => { // u 0 pangkal (jauh dari VP), 1 pucuk
    const R = p.r0 + (p.r1 - p.r0) * Math.pow(u, 0.62), sw = Math.sin(TAU * (t - u * 0.7 + p.ph)) * (10 + 34 * u) * (0.6 + p.z * 0.35) + Math.sin(TAU * (2 * t - u * 1.4 + p.ph * 2)) * 9 * u;
    return [VP.x + Math.cos(p.a) * R - Math.sin(p.a) * sw, VP.y + Math.sin(p.a) * R + Math.cos(p.a) * sw, 1 - 0.8 * u] as const;
  };
  const pts = Array.from({length: 26}, (_, i) => at(i / 25));
  const L1 = pts.map((q, i) => { const n = pts[Math.min(25, i + 1)], m = pts[Math.max(0, i - 1)], d = Math.atan2(n[1] - m[1], n[0] - m[0]); return [q[0], q[1], d, q[2]]; });
  const side = (s: number) => L1.map((q) => `${(q[0] - Math.sin(q[2]) * s * w0 * q[3]).toFixed(1)} ${(q[1] + Math.cos(q[2]) * s * w0 * q[3]).toFixed(1)}`);
  return (
    <g>
      {Array.from({length: p.n * 2}, (_, i) => {
        const u = 0.12 + (i / (p.n * 2)) * 0.86, q = at(u), q2 = at(Math.min(1, u + 0.02)), d = (Math.atan2(q2[1] - q[1], q2[0] - q[0]) * 180) / Math.PI, s = i % 2 ? 1 : -1, k = Math.max(0.14, q[2]) * L / 100;
        const an = d + s * (46 + 16 * Math.sin(TAU * (2 * t - u * 1.5 + p.ph + i * 0.03))), b = 16 * Math.sin(TAU * (2 * t - u * 1.5 + p.ph + 0.2 + i * 0.05));
        return <g key={i} transform={`translate(${q[0].toFixed(1)} ${q[1].toFixed(1)}) rotate(${an.toFixed(1)}) scale(${k.toFixed(3)})`}>
          <path d={`M0 0C24 ${-26 + b} 44 ${-14 + b} 70 ${-27 + b}C96 ${-34 + b} 110 ${-12 + b} 134 ${-20 + b * 1.3}C154 ${-20 + b * 1.5} 170 ${-8 + b * 1.6} 190 ${b * 1.8}C160 ${14 + b * 1.4} 148 ${8 + b * 1.3} 124 ${22 + b}C100 ${32 + b} 84 ${12 + b} 58 ${25 + b * 0.8}C38 ${28 + b * 0.5} 20 ${14 + b * 0.3} 0 0Z`} fill={i % 3 ? c[1] : c[0]} /><path d={`M6 0C50 ${-4 + b * 0.8} 100 ${-4 + b} 168 ${b * 1.6}`} stroke={c[2]} strokeWidth={p.z === 2 ? 3 : 5} fill="none" opacity={0.6} />
          <ellipse cx={3} cy={0} rx={22} ry={15} fill={c[2]} opacity={0.9} /></g>;
      })}
      <path d={`M${side(1).join('L')}L${side(-1).reverse().join('L')}Z`} fill={c[0]} /><path d={`M${side(-0.35).join('L')}`} fill="none" stroke={c[2]} strokeWidth={w0 * 0.22} opacity={0.5} />
    </g>
  );
};
const r = mulberry32(77);
const FISH = Array.from({length: 26}, () => ({x: r() * 560, y: r() * 190, s: 0.6 + r() * 0.5, ph: r()}));
export const F306KelpBelow: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#0a4a55'}}>
      <defs>
        <radialGradient id="w" gradientUnits="userSpaceOnUse" cx={VP.x} cy={VP.y} r="1250"><stop offset="0" stopColor="#f6ffd9" /><stop offset="0.12" stopColor="#c9f3c8" /><stop offset="0.32" stopColor="#5cc3ad" /><stop offset="0.62" stopColor="#1b7a80" /><stop offset="1" stopColor="#06333f" /></radialGradient>
        <linearGradient id="ry" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1150"><stop offset="0" stopColor="#fbffdc" stopOpacity="0.75" /><stop offset="1" stopColor="#d6ffd8" stopOpacity="0" /></linearGradient>
        <radialGradient id="vg" cx="0.5" cy="0.2" r="0.95"><stop offset="0.5" stopColor="#04222a" stopOpacity="0" /><stop offset="1" stopColor="#04222a" stopOpacity="0.7" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#w)" />
      {Array.from({length: 15}, (_, i) => <path key={i} transform={`translate(${VP.x} ${VP.y - 60}) rotate(${-98 + i * 14 + wave(t, 1, i * 0.27) * 5})`} d={`M-8 0L${-50 - (i % 4) * 22} 1300H${50 + (i % 3) * 26}L8 0Z`} fill="url(#ry)" opacity={0.2 + 0.16 * wave(t, 1 + (i % 2), i * 0.31)} />)}
      {Array.from({length: 9}, (_, i) => <ellipse key={i} cx={VP.x + wave(t, 1, i * 0.13) * 20} cy={VP.y - 20 + wave(t, 2, i * 0.2) * 7} rx={90 + i * 62} ry={20 + i * 15} fill="none" stroke="#fffff0" strokeWidth={7 - i * 0.6} strokeDasharray={`${60 + i * 30} ${40 + i * 14}`} opacity={0.5 - i * 0.045} />)}
      {SETS[0].map((p, i) => <Kelp key={i} p={p} t={t} />)}
      {SETS[1].map((p, i) => <Kelp key={i} p={p} t={t} />)}
      {/* kawanan ikan perak membuat lengkung */}
      {FISH.map((f, i) => { const u = (t + f.x / 2600) % 1, x = -260 + u * 2440, y = 640 - Math.sin(u * Math.PI) * 250 + f.y - 90 + wave(t, 2, f.ph) * 12, d = (-Math.cos(u * Math.PI) * 250 * Math.PI / 2440) * 57; return <g key={i} transform={`translate(${x} ${y}) rotate(${d}) scale(${f.s})`}><path d={`M34 0C16 -15 -14 -13 -30 -2L-50 ${-14 + wave(t, 15, f.ph) * 5}L-45 0L-50 ${14 + wave(t, 15, f.ph) * 5}L-30 2C-14 13 16 15 34 0Z`} fill="#10505a" /><path d="M30 -2C14 -12 -10 -10 -26 -2Z" fill="#e8ffe9" opacity={0.65} /></g>; })}
      {SETS[2].map((p, i) => <Kelp key={i} p={p} t={t} />)}
      {Array.from({length: 22}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.381) % 1, a = 0.3 + ((i * 0.618) % 1) * 2.5, R = 1150 * (1 - u) + 60; return <circle key={i} cx={VP.x + Math.cos(a) * R + wave(t, 3, i * 0.2) * 8} cy={VP.y + Math.sin(a) * R} r={(3 + (i % 5) * 2) * (1.1 - u) * Math.min(1, u * 8, (1 - u) * 5)} fill="none" stroke="#efffee" strokeWidth={2.5} opacity={0.75} />; })}
      <rect width={W} height={H} fill="url(#vg)" />
    </svg>
  );
};
