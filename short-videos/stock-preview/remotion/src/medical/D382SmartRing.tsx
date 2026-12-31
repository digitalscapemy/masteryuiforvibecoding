import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Still life: cincin pintar titanium berputar (torus segmen diunjur sendiri), sensor hijau berkelip di sisi dalam, atas sutera champagne. */
const r = mulberry32(382), CX = 1230, CY = 510, R = 262, HW = 78, N = 120;
const FOLD = Array.from({length: 11}, (_, i) => ({y: 300 + i * 84, a: 34 + r() * 60, s: r() * 9, w: 60 + r() * 60, k: i % 2}));
const mix = (a: number[], b: number[], u: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * Math.max(0, Math.min(1, u)))).join(',')})`;

export const D382SmartRing: React.FC = () => {
  const t = useT(), sp = TAU * t, tl = 0.42 + 0.05 * wave(t, 1), ct = Math.cos(tl), st = Math.sin(tl), yaw = 0.55;
  // titik pada gelang: sudut a, lebar h (-1..1), jejari luar/dalam
  const P = (a: number, h: number, rr: number) => { const x = Math.cos(a) * rr, y = Math.sin(a) * rr, z = h * HW, X = x * Math.cos(yaw) + z * Math.sin(yaw), Z = -x * Math.sin(yaw) + z * Math.cos(yaw); return [CX + X, CY + y * ct - Z * st, y * st + Z * ct]; };
  const q4 = (a: number, b: number, h0: number, h1: number, r0: number, r1: number) => 'M' + [P(a, h0, r0), P(b, h0, r0), P(b, h1, r1), P(a, h1, r1)].map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';
  const F: {z: number; el: React.ReactNode}[] = [];
  for (let i = 0; i < N; i++) {
    const a = (i / N) * TAU, b = a + TAU / N + 0.004, m = (a + b) / 2, nx = Math.cos(m) * Math.cos(yaw), nz = -Math.cos(m) * Math.sin(yaw), ny = Math.sin(m), facing = ny * st + nz * ct; // >0 menghadap kamera
    const zc = P(m, 0, R)[2];
    // luar
    if (facing > -0.05) [-1, -0.6, -0.2, 0.2, 0.6].forEach((h, k) => { const l = 0.34 + 0.3 * -ny * ct + 0.24 * -nx + 0.75 * Math.exp(-(((m - 3.95 + 0.0) / 0.17) ** 2)) + 0.5 * Math.exp(-(((m - 0.55) / 0.2) ** 2)) - 0.12 * Math.abs(k - 2) * 0.5, c = mix([38, 36, 40], [226, 218, 212], l); F.push({z: zc + 20, el: <path key={`o${i}${k}`} d={q4(a, b, h, h + 0.4, R - (h === -1 ? 7 : 0), R - (h > 0.5 ? 7 : 0))} fill={c} stroke={c} strokeWidth={1} />}); });
    // dalam
    if (facing < 0.05) [-1, 0].forEach((h, k) => { const l = 0.2 + 0.2 * ny + 0.16 * nx + 0.2 * Math.exp(-(((m - 1.2) / 0.3) ** 2)), c = mix([14, 13, 17], [128, 120, 124], l); F.push({z: zc - 20, el: <path key={`i${i}${k}`} d={q4(a, b, h, h + 1, R - 26, R - 26)} fill={c} stroke={c} strokeWidth={1} />}); });
    // bibir hadapan (h=-1 & 1)
    [-1, 1].forEach((h) => { const vis = h * (Math.cos(yaw) * ct) > 0; if (!vis) return; const l = 0.62 - 0.3 * ny - 0.2 * nx + 0.5 * Math.exp(-(((m - 4.1) / 0.3) ** 2)), c = mix([70, 64, 66], [255, 246, 236], l); F.push({z: zc + 30 * h, el: <path key={`e${i}${h}`} d={q4(a, b, h, h, R - 7, R - 26)} fill={c} stroke={c} strokeWidth={1.2} />}); });
  }
  F.sort((a, b) => a.z - b.z);
  const SN = [0, 0.16, 0.32].map((o, k) => { const a = sp + o, p = P(a, 0, R - 27), nz = Math.sin(a) * st - Math.cos(a) * Math.sin(yaw) * ct, v = Math.max(0, -nz); return {p, v, k}; });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f8e9d6" /><stop offset="1" stopColor="#c9a583" /></linearGradient><linearGradient id="fa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6ea" /><stop offset="0.35" stopColor="#edd3b6" /><stop offset="0.8" stopColor="#c49a74" /><stop offset="1" stopColor="#e6c6a4" /></linearGradient><linearGradient id="fb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffaf2" /><stop offset="0.5" stopColor="#e2c09c" /><stop offset="1" stopColor="#b08560" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#5a3a22" stopOpacity="0.65" /><stop offset="1" stopColor="#5a3a22" stopOpacity="0" /></radialGradient><radialGradient id="gr"><stop offset="0" stopColor="#7dff9f" stopOpacity="0.9" /><stop offset="1" stopColor="#2fff6f" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#a)" /><circle cx={420} cy={180} r={420} fill="#fff" opacity={0.25} />
      {FOLD.map((f, i) => { const y = (x: number) => f.y + f.a * Math.sin(x / 330 + f.s) + 0.35 * f.a * Math.sin(x / 140 + f.s * 2) + 5 * wave(t, 1, x / 2600 + f.s); let d = `M-20 ${H + 40}`; for (let x = -20; x <= W + 20; x += 40) d += `L${x} ${y(x).toFixed(1)}`; return <path key={i} d={d + `L${W + 20} ${H + 40}Z`} fill={`url(#${f.k ? 'fa' : 'fb'})`} opacity={0.62} />; })}
      <ellipse cx={CX + 40} cy={CY + 300} rx={400} ry={74} fill="url(#sh)" />
      <g>{F.filter((f) => f.z < 0).map((f) => f.el)}</g>
      {SN.map(({p, v, k}) => v > 0.05 ? <g key={k} transform={`translate(${p[0]} ${p[1]})`} opacity={Math.min(1, v * 2.4)}><circle r={74} fill="url(#gr)" opacity={0.35 + 0.65 * Math.max(0, wave(t, 5, k * 0.2))} /><ellipse rx={15} ry={9} fill="#0c1a10" /><ellipse rx={10} ry={6} fill={k === 1 ? '#ff6a5a' : '#8dffab'} opacity={0.4 + 0.6 * Math.max(0, wave(t, 5, k * 0.2))} /></g> : null)}
      <g>{F.filter((f) => f.z >= 0).map((f) => f.el)}</g>
      {[[0, 3.95, -0.2], [0.5, 0.6, 0.3]].map(([p, a, h], i) => { const q = P(a, h, R), s = 0.5 + 0.5 * wave(t, 2, p); return <path key={i} d="M0 -46L6 -6L46 0L6 6L0 46L-6 6L-46 0L-6 -6Z" transform={`translate(${q[0]} ${q[1]}) scale(${s})`} fill="#fff" />; })}
      {/* gelombang data halus */}
      {[0, 1, 2].map((k) => { const q = (t * 2 + k / 3) % 1; return <ellipse key={k} cx={CX} cy={CY - 30} rx={330 + 190 * q} ry={270 + 150 * q} fill="none" stroke="#fff" strokeWidth={4 * (1 - q)} opacity={0.6 * Math.sin(Math.PI * q)} strokeDasharray="3 17" strokeLinecap="round" />; })}
    </svg>
  );
};
