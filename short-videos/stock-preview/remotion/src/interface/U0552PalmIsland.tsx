// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
/** Cerah (k > 0) atau gelapkan (k < 0) warna. */
const sh = (c: string, k: number) => col(c, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** pulau kecil dengan dewan data dan nyiur | pulau berputar, ombak | laut tropika | tiga suku | low-poly | turquoise, pasir | kiri */
export const U0552PalmIsland: React.FC = () => {
  const t = useT();
  const a = TAU * t, ca = Math.cos(a), sa = Math.sin(a), CX = 1230, CY = 640, S = 3.05, P = (x, y, z = 0) => { const X = x * ca - y * sa, Y = x * sa + y * ca; return [CX + X * S, CY + Y * S * 0.46 - z * S, Y]; };
  const nL = (nx, ny, nz) => { const X = nx * ca - ny * sa, Y = nx * sa + ny * ca; return (-X * 0.45 + Y * 0.25 + nz * 0.85); };
  const rg = (k, r, z) => A(18, (i) => { const b = i * TAU / 18, q = mulberry32(i * 7 + k * 31)(); return [r * (0.86 + 0.28 * q) * Math.cos(b), r * (0.86 + 0.28 * q) * Math.sin(b), z * (0.85 + 0.3 * mulberry32(i + k * 9)())]; });
  const R0 = rg(1, 132, 0), R1 = rg(2, 104, 11), R2 = rg(3, 70, 20), F = []; const tri = (u, v, w, c) => { const A1 = [v[0] - u[0], v[1] - u[1], v[2] - u[2]], B1 = [w[0] - u[0], w[1] - u[1], w[2] - u[2]], n = [A1[1] * B1[2] - A1[2] * B1[1], A1[2] * B1[0] - A1[0] * B1[2], A1[0] * B1[1] - A1[1] * B1[0]], l = Math.hypot(...n) || 1, s = nL(n[0] / l, n[1] / l, n[2] / l), q = [u, v, w].map((e) => P(...e)); F.push({z: (q[0][2] + q[1][2] + q[2][2]) / 3, e: <path key={F.length} d={pts(q.map((e) => e.slice(0, 2)))} fill={sh(c, cl((s - 0.75) * 0.7, -0.4, 0.3))} stroke={sh(c, cl((s - 0.75) * 0.7, -0.4, 0.3))} strokeWidth={1.2} />}); };
  for (let i = 0; i < 18; i++) { const j = (i + 1) % 18; tri(R0[i], R0[j], R1[i], '#f4dca0'); tri(R0[j], R1[j], R1[i], '#f4dca0'); tri(R1[i], R1[j], R2[i], '#9fd06a'); tri(R1[j], R2[j], R2[i], '#8cc45c'); tri(R2[i], R2[j], [0, 0, 22], '#7fbb55'); }
  const box = (x, y, z, w, d, h, c, win) => { const q = [[x, y], [x + w, y], [x + w, y + d], [x, y + d]], fs = [[0, 1, 0, -1], [1, 2, 1, 0], [2, 3, 0, 1], [3, 0, -1, 0]].filter(([, , nx, ny]) => nx * sa + ny * ca > 0); return <g key={`${x}${y}${z}`}>{fs.map(([i, j, nx, ny], k) => { const A2 = q[i], B2 = q[j], s = nL(nx, ny, 0), at = (u, v) => P(A2[0] + (B2[0] - A2[0]) * u, A2[1] + (B2[1] - A2[1]) * u, z + h * v).slice(0, 2); return <g key={k}><path d={pts([at(0, 0), at(1, 0), at(1, 1), at(0, 1)])} fill={sh(c, cl(s * 0.35 - 0.12, -0.4, 0.1))} />{win && A(6, (e) => <path key={e} d={pts([at(0.08 + e * 0.15, 0.25), at(0.16 + e * 0.15, 0.25), at(0.16 + e * 0.15, 0.75), at(0.08 + e * 0.15, 0.75)])} fill={e % 2 ? '#3f9fd8' : '#7fd0f0'} opacity={0.9} />)}</g>; })}<path d={pts(q.map(([u, v]) => P(u, v, z + h).slice(0, 2)))} fill={sh(c, 0.35)} /></g>; };
  const palm = (x, y, h, i) => { const [u, v, zz] = P(x, y, 16), sw = 8 * wave(t, 2, i * 0.2), tx = u + 14 * ca + sw, ty = v - h * S; return {z: zz, e: <g key={`p${i}`}><path d={`M${u - 8} ${v + 4}Q${u + 2} ${(v + ty) / 2} ${tx - 4} ${ty}L${tx + 5} ${ty}Q${u + 14} ${(v + ty) / 2} ${u + 8} ${v + 4}Z`} fill="#a5713f" />{A(7, (j) => { const b = j * TAU / 7 + a, c = Math.cos(b), s2 = Math.sin(b); return <path key={j} d={`M${tx} ${ty}Q${tx + c * 44} ${ty - 34 + s2 * 10} ${tx + c * 88} ${ty + 22 + s2 * 26}Q${tx + c * 42} ${ty - 6 + s2 * 14} ${tx} ${ty + 8}Z`} fill={s2 > 0 ? '#4fae5a' : '#358a4a'} />; })}<circle cx={tx} cy={ty + 8} r={8} fill="#7a4c26" /></g>}; };
  const OB = [palm(-78, -40, 52, 0), palm(-88, 20, 44, 1), palm(66, 62, 48, 2), palm(84, -28, 56, 3), palm(6, 84, 42, 4), {z: P(-10, 0)[2], e: <g key="b">{box(-52, -34, 19, 90, 66, 24, '#f4f7fa', true)}{box(-40, -22, 43, 28, 40, 8, '#b9c7d2')}{box(4, -22, 43, 20, 40, 8, '#b9c7d2')}</g>}].sort((u, v) => u.z - v.z);
  return (
    <AbsoluteFill style={{background: '#6fd6e0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.64" cy="0.6" r="0.85" c="#9ff0ea,#6fd6e0,#36a6c4" /></defs><rect width={W} height={H} fill="url(#bg)" />
        {A(4, (i) => { const u = fr(i / 4 + t * 2); return <path key={i} d={pts(R0.map(([x, y]) => P(x * (1.03 + u * 0.5), y * (1.03 + u * 0.5)).slice(0, 2)))} fill="none" stroke="#fff" strokeWidth={7 * (1 - u) + 1} opacity={0.75 * (1 - u) * Math.min(1, u * 8)} strokeLinejoin="round" />; })}{A(30, (i) => { const r = mulberry32(i + 3), x = r() * W, y = 90 + r() * 960; return Math.hypot(x - CX, (y - CY) * 2) > 620 ? <path key={i} d={`M${x + 12 * wave(t, 1, r())} ${y}l22 -8l24 8`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.28 + 0.2 * wave(t, 2, r())} strokeLinejoin="round" /> : null; })}
        <ellipse cx={CX} cy={CY + 26} rx={430} ry={200} fill="#2f9ab5" opacity={0.35} />{F.sort((u, v) => u.z - v.z).map((f) => f.e)}{OB.map((o) => o.e)}
      </svg>
    </AbsoluteFill>
  );
};
