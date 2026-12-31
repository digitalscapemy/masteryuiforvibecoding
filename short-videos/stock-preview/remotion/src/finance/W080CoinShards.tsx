import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Low-poly: syiling emas berfaset berkecai meletup ke arah kamera dalam gerak perlahan, tergantung seketika, lalu bercantum. */
type V = [number, number, number];
const r = mulberry32(180), CX = 1240, CY = 540, R = 285, T = 38;
const RG = [0, 0.34, 0.66, 0.86, 1].map((q) => q * R), SG = 14;
const PV: V[][] = RG.map((q, k) => Array.from({length: SG}, (_, i) => { const a = ((i + (k % 2) * 0.5) / SG) * TAU + (k > 0 && k < 3 ? (r() - 0.5) * 0.16 : 0), j = k > 0 && k < 3 ? 1 + (r() - 0.5) * 0.14 : 1; return [Math.cos(a) * q * j, Math.sin(a) * q * j, k === 3 ? T * 1.05 : k === 4 ? T * 1.05 : k === 2 ? T * 0.3 : T * (0.35 + r() * 0.45)] as V; }));
const TR: V[][] = []; for (let k = 0; k < 4; k++) for (let i = 0; i < SG; i++) { const n = (i + 1) % SG, a = PV[k], b = PV[k + 1]; if (k === 0) TR.push([[0, 0, T * 0.9], b[i], b[n]]); else if (k % 2) { TR.push([a[i], b[i], a[n]], [b[i], b[n], a[n]]); } else { TR.push([a[i], b[i], b[n]], [a[i], b[n], a[n]]); } }
const SHD = TR.map((t) => { const c = [0, 1, 2].map((i) => (t[0][i] + t[1][i] + t[2][i]) / 3), d = Math.hypot(c[0], c[1]); return {t, c, d, v: [c[0] * (1.0 + r() * 1.3) + (r() - 0.5) * 130, c[1] * (0.9 + r() * 1.2) + (r() - 0.5) * 130, 60 + r() * 560 * (1.1 - d / R)] as V, ax: r() * TAU, w: 1.4 + r() * 3.2, s: r(), o: t.filter((p) => Math.hypot(p[0], p[1]) > R - 1).length === 2}; });
const ez = (u: number) => { const v = Math.max(0, Math.min(1, u)); return v; };
const DU = Array.from({length: 90}, () => ({a: r() * TAU, v: 260 + r() * 760, s: 3 + r() * 9, w: r() * 6}));
export const W080CoinShards: React.FC = () => {
  const t = useT(), a = ez((t - 0.12) / 0.5), b = ez((t - 0.62) / 0.26), e = (1 - (1 - a) ** 4) * (1 - b * b * (3 - 2 * b)), yaw = 0.36 * wave(t, 1) - 0.5, pit = -0.16 + 0.1 * wave(t, 1, 0.25), L = [-0.45, -0.62, 0.64], hit = Math.exp(-(((t - 0.13) / 0.02) ** 2));
  const rot = (p: number[]): V => { const x = p[0] * Math.cos(yaw) + p[2] * Math.sin(yaw), z = -p[0] * Math.sin(yaw) + p[2] * Math.cos(yaw); return [x, p[1] * Math.cos(pit) - z * Math.sin(pit), p[1] * Math.sin(pit) + z * Math.cos(pit)]; };
  const pr = (p: V) => { const k = 1500 / (1500 - Math.min(1150, p[2])); return [CX + p[0] * k, CY + p[1] * k]; };
  const all: {z: number; d: string; c: string; o?: string}[] = [];
  SHD.forEach((s) => {
    const an = e * s.w * 2, ca = Math.cos(an), sa = Math.sin(an), ux = Math.cos(s.ax), uy = Math.sin(s.ax);
    const tf = (p: number[]) => { const q = [p[0] - s.c[0], p[1] - s.c[1], p[2] - s.c[2]], dt = q[0] * ux + q[1] * uy, cr = [uy * q[2], -ux * q[2], ux * q[1] - uy * q[0]], m = [q[0] * ca + cr[0] * sa + ux * dt * (1 - ca), q[1] * ca + cr[1] * sa + uy * dt * (1 - ca), q[2] * ca + cr[2] * sa]; return rot([m[0] + s.c[0] + s.v[0] * e, m[1] + s.c[1] + s.v[1] * e, m[2] + s.c[2] + s.v[2] * e]); };
    const F = s.t.map(tf), B = s.t.map((p) => tf([p[0], p[1], p[2] - 30 - 40 * (1 - e)]));
    const face = (v: V[], g: number) => { const u = v[1].map((x, i) => x - v[0][i]), w = v[2].map((x, i) => x - v[0][i]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], q = Math.hypot(...n) || 1, sg = n[2] < 0 ? -1 : 1, li = Math.max(0, (n[0] * L[0] + n[1] * L[1] + n[2] * L[2]) / q * sg), lum = g + 46 * li ** 1.5 + s.s * 9; all.push({z: v.reduce((x, p) => x + p[2], 0) / v.length, d: 'M' + v.map((p) => pr(p).map((c) => c.toFixed(1)).join(' ')).join('L') + 'Z', c: `hsl(${35 + 12 * li} ${72 + 14 * li}% ${Math.min(90, lum)}%)`}); };
    if (e <= 0.004 && s.o) [0, 1, 2].forEach((i) => { const j = (i + 1) % 3; if (Math.hypot(s.t[i][0], s.t[i][1]) > R - 1 && Math.hypot(s.t[j][0], s.t[j][1]) > R - 1) face([F[i], F[j], B[j], B[i]] as V[], 14); });
    if (e > 0.004) { face([...B].reverse() as V[], 20); [0, 1, 2].forEach((i) => { const j = (i + 1) % 3; face([F[i], F[j], B[j], B[i]] as V[], 18); }); }
    face(F, 32);
  });
  all.sort((x, y) => x.z - y.z);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 62% 48%, #565b66 0%, #2f333c 50%, #15171c 100%)'}}>
      <svg width={W} height={H}>
        <defs><radialGradient id="w80g"><stop offset="0" stopColor="#ffd98a" stopOpacity=".6" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient><radialGradient id="w80s"><stop offset="0" stopColor="#000" stopOpacity=".55" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient></defs>
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 260 - 160} 1090L${i * 260 + 60} 700L${i * 260 + 240} 1090Z`} fill={i % 2 ? '#3a3f49' : '#262a32'} opacity={0.5} />)}
        <ellipse cx={CX} cy={960} rx={330 + 330 * e} ry={42} fill="url(#w80s)" opacity={1 - 0.45 * e} />
        <circle cx={CX} cy={CY} r={620} fill="url(#w80g)" opacity={0.35 + 0.65 * hit + 0.2 * e} />
        {[0, 1].map((k) => { const u = ez((t - 0.13 - k * 0.02) / 0.2); return u > 0 && u < 1 && <circle key={k} cx={CX} cy={CY} r={260 + 900 * u} fill="none" stroke="#ffe6b0" strokeWidth={16 * (1 - u)} opacity={(1 - u) * 0.8} />; })}
        {all.map((q, i) => <path key={i} d={q.d} fill={q.c} stroke={q.c} strokeWidth={1.4} strokeLinejoin="round" />)}
        {e > 0.01 && DU.map((d, i) => <path key={i} transform={`translate(${CX + Math.cos(d.a) * d.v * e} ${CY + Math.sin(d.a) * d.v * e * 0.8}) rotate(${e * d.w * 180}) scale(${(d.s / 7) * Math.min(1, e * 4)})`} d="M-7 5L0 -9L8 4Z" fill={i % 3 ? '#f2bd45' : '#fff0b8'} />)}
      </svg>
    </AbsoluteFill>
  );
};
