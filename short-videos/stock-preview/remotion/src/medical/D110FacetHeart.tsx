import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Hati low-poly: permukaan berfaset menangkap cahaya yang mengelilinginya, serpih segi tiga mengorbit. */
const R = mulberry32(110), M = 26, RG = [1, 0.8, 0.56, 0.3];
const o = (a: number) => [16 * Math.sin(a) ** 3, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))];
type P = {x: number; y: number; z: number};
const PT: P[][] = RG.map((s, r) => Array.from({length: M}, (_, i) => { const a = ((i + (r % 2) * 0.5) / M) * TAU, [x, y] = o(a), j = r ? 0.9 : 0; return {x: x * s + (R() - 0.5) * j * 2, y: (y + 2) * s - 2 + (R() - 0.5) * j * 2, z: r ? 9.5 * Math.sqrt(1 - s * s) + (R() - 0.5) * 1.6 : 0}; }));
const C0: P = {x: 0.6, y: -1, z: 9.2};
const TRI: P[][] = [];
for (let r = 0; r < RG.length - 1; r++) for (let i = 0; i < M; i++) { const n = (i + 1) % M, A = PT[r], B = PT[r + 1]; if (r % 2 === 0) TRI.push([A[i], A[n], B[i]], [A[n], B[n], B[i]]); else TRI.push([A[i], B[n], B[i]], [A[i], A[n], B[n]]); }
for (let i = 0; i < M; i += 2) TRI.push([PT[3][i], PT[3][(i + 2) % M], C0]);
const NR = TRI.map(([a, b, c]) => { const u = [b.x - a.x, b.y - a.y, b.z - a.z], v = [c.x - a.x, c.y - a.y, c.z - a.z]; let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(n[0], n[1], n[2]) || 1; n = n.map((q) => q / l); return n[2] < 0 ? n.map((q) => -q) : n; });
const SH = Array.from({length: 34}, () => ({a: R() * TAU, r: 1.12 + R() * 0.75, s: 7 + R() * 24, z: R(), c: R(), k: R() > 0.5 ? 1 : 2}));
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k);
export const D110FacetHeart: React.FC = () => {
  const t = useT(), la = TAU * t, L = [Math.cos(la) * 0.62, -0.42 + 0.3 * Math.sin(la), 0.68], LL = Math.hypot(...L), b = Math.exp(-((((t * 8) % 1) - 0.3) ** 2) / 0.012), sc = 25 * (1 + 0.035 * b);
  const rot = Math.sin(la) * 0.3, cr = Math.cos(rot), sr = Math.sin(rot);
  const pr = (p: P) => { const x = p.x * cr + p.z * sr * 0.8, z = p.z * cr - p.x * sr, f = 1 + z * 0.006; return `${(x * f).toFixed(3)},${(p.y * f).toFixed(3)}`; };
  return (
    <AbsoluteFill style={{background: '#2b0b3f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff9a5c" /><stop offset="0.45" stopColor="#d9467f" /><stop offset="1" stopColor="#4a1466" /></linearGradient>
          <radialGradient id="h"><stop offset="0" stopColor="#ffe0b8" stopOpacity="0.75" /><stop offset="0.45" stopColor="#ff9c8f" stopOpacity="0.28" /><stop offset="1" stopColor="#ff9c8f" stopOpacity="0" /></radialGradient>
          <radialGradient id="s"><stop offset="0" stopColor="#1d0530" stopOpacity="0.6" /><stop offset="1" stopColor="#1d0530" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#b)" />
        {Array.from({length: 26}, (_, i) => { const x = (i % 9) * 260 - 120, y = Math.floor(i / 9) * 390 - 40; return <path key={i} d={`M${x} ${y}l260 60l-150 300Z`} fill={i % 2 ? '#fff' : '#2b0b3f'} opacity={0.035 + 0.03 * wave(t, 1, i * 0.13)} />; })}
        <circle cx={690} cy={510} r={640 + 26 * b} fill="url(#h)" /><ellipse cx={690} cy={1000} rx={330} ry={34} fill="url(#s)" />
        {SH.filter((s) => s.z < 0.5).map((s, i) => { const a = s.a + TAU * t * s.k * 0 + 0.16 * wave(t, 1, s.z), x = 690 + Math.cos(a) * s.r * 470, y = 510 + Math.sin(a) * s.r * 430; return <path key={i} transform={`translate(${x} ${y}) rotate(${360 * (t * (s.c > 0.5 ? 1 : -1) + s.z)})`} d={`M0 ${-s.s}L${s.s * 0.9} ${s.s * 0.6}L${-s.s * 0.8} ${s.s * 0.5}Z`} fill={s.c > 0.5 ? '#ffc7a0' : '#ff7a9a'} opacity={0.55} />; })}
        <g transform={`translate(690 ${520 + wave(t, 1) * 12}) scale(${sc})`} strokeLinejoin="round">
          {TRI.map((p, i) => {
            const n = NR[i], nx = n[0] * cr + n[2] * sr, nz = n[2] * cr - n[0] * sr, d = Math.max(0, (nx * L[0] + n[1] * L[1] + nz * L[2]) / LL), sp = d ** 9, y = (p[0].y + 14) / 30;
            const c = mix(mix(mix([118, 12, 74], [170, 20, 70], y), [255, 88, 104], d ** 1.3), [255, 236, 214], sp * 0.85).map(Math.round), f = `rgb(${c.join()})`;
            return <polygon key={i} points={p.map(pr).join(' ')} fill={f} stroke={f} strokeWidth={0.05} />;
          })}
        </g>
        {SH.filter((s) => s.z >= 0.5).map((s, i) => { const a = s.a + 0.2 * wave(t, 1, s.z), x = 690 + Math.cos(a) * s.r * 450, y = 510 + Math.sin(a) * s.r * 420, r = 360 * (t * s.k + s.z), f = 0.5 + 0.5 * wave(t, s.k, s.c); return <path key={i} transform={`translate(${x} ${y}) rotate(${r})`} d={`M0 ${-s.s}L${s.s * 0.9} ${s.s * 0.6}L${-s.s * 0.8} ${s.s * 0.5}Z`} fill={f > 0.5 ? '#ffe3c6' : '#ff5f87'} opacity={0.9} />; })}
      </svg>
    </AbsoluteFill>
  );
};
