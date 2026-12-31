import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Low-poly: bekas garam terbalik menabur kiub data ke atas timbunan kristal. */
type V = [number, number, number];
const L: V = [-0.5, 0.72, 0.48];
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const shade = (c: number[], l: number) => `rgb(${(l > 0.5 ? mix(c, [255, 255, 255], (l - 0.5) * 0.95) : mix([12, 34, 58], c, 0.35 + l * 1.3)).join(',')})`;
const TI = (118 * Math.PI) / 180;
const N = 12;
// profil: [jejari, tinggi]
const PROF = [[0, -250], [120, -250], [138, -225], [132, -40], [112, 120], [124, 132], [124, 160], [104, 215], [52, 246], [0, 252]];
const R = mulberry32(90);
const PILE = (() => {
  const g: number[][] = [];
  for (let r = 0; r <= 5; r++) g.push(Array.from({length: 18}, () => (r === 5 ? 0 : (5 - r) * 44 + (R() - 0.5) * 34)));
  return g;
})();
const CUBES = Array.from({length: 96}, () => ({p: R(), k: 2 + Math.floor(R() * 2), a: R() * 6.283, r: R(), s: 8 + R() * 15, sp: 1 + Math.floor(R() * 3), c: R()}));

export const Y208SaltShaker: React.FC = () => {
  const t = useT();
  const jig = wave(t, 6) * 16, roll = TI + 0.07 * wave(t, 6, 0.2), spin = 0.16 * wave(t, 1);
  const ox = 1180 + jig, oy = 330 - Math.abs(jig) * 0.9;
  const xf = (r: number, h: number, a: number): V => {
    const x = r * Math.cos(a), z = r * Math.sin(a), y = h;
    const X = x * Math.cos(roll) + y * Math.sin(roll), Y = -x * Math.sin(roll) + y * Math.cos(roll);
    const cy = Math.cos(0.25), sy = Math.sin(0.25); return [X, Y * cy + z * sy, -Y * sy + z * cy];
  };
  const faces: {d: string; z: number; f: string}[] = [];
  const push = (p: V[], c: number[], X: number, Y: number, cull = true, K: V = L) => {
    const u = p[1].map((v, i) => v - p[0][i]), w = p[2].map((v, i) => v - p[0][i]);
    let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    const m = Math.hypot(...n) || 1; n = n.map((v) => v / m);
    if (cull && n[2] < 0) return;
    const l = Math.max(0, n[0] * K[0] + n[1] * K[1] + n[2] * K[2]);
    faces.push({d: 'M' + p.map((q) => `${(X + q[0]).toFixed(1)} ${(Y - q[1]).toFixed(1)}`).join('L') + 'Z', z: p.reduce((s, q) => s + q[2], 0) / p.length, f: shade(c, l)});
  };
  for (let i = 0; i < PROF.length - 1; i++) for (let j = 0; j < N; j++) {
    const a = (j / N) * 6.2832 + spin, b = ((j + 1) / N) * 6.2832 + spin, [r0, h0] = PROF[i], [r1, h1] = PROF[i + 1];
    const c = i >= 4 ? [196, 214, 224] : i === 0 || i === 1 ? [70, 160, 170] : i === 2 && j % 3 === 0 ? [255, 160, 90] : [64, 180, 186];
    const q: V[] = [xf(r0, h0, a), xf(r1, h1, a), xf(r1, h1, b), xf(r0, h0, b)];
    if (r0 === 0) push([q[0], q[1], q[2]], c, ox, oy); else if (r1 === 0) push([q[0], q[1], q[3]], c, ox, oy); else { push([q[0], q[1], q[2]], c, ox, oy); push([q[0], q[2], q[3]], c, ox, oy); }
  }
  const tip = xf(0, 250, 0), tx = ox + tip[0], ty = oy - tip[1];
  // timbunan
  const pile: typeof faces = [], hx = 1420, hy = 905;
  const pv = (r: number, j: number): V => { const a = ((j % 18) / 18) * 6.2832, rr = r * 74 + (r ? 10 * Math.sin(j * 5) : 0), h = r === 0 ? 235 + 5 * wave(t, 6) : PILE[r][j % 18]; const x = rr * Math.cos(a), z = rr * Math.sin(a); return [x, h * 0.94 - z * 0.3, z]; };
  const keep = faces.splice(0);
  for (let r = 0; r < 5; r++) for (let j = 0; j < 18; j++) { const A = pv(r, j), B = pv(r + 1, j), C = pv(r + 1, j + 1), D = pv(r, j + 1); push([A, C, B], [206, 224, 234], hx, hy, false, [-0.88, 0.3, 0.12]); if (r) push([A, D, C], [206, 224, 234], hx, hy, false, [-0.88, 0.3, 0.12]); }
  pile.push(...faces.splice(0)); pile.sort((a, b) => a.z - b.z);
  return (
    <AbsoluteFill style={{background: '#174a63'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#ffb777" /><stop offset="0.5" stopColor="#f58a63" /><stop offset="1" stopColor="#c9536a" /></linearGradient>
          <radialGradient id="s"><stop offset="0" stopColor="#3b1840" stopOpacity="0.55" /><stop offset="1" stopColor="#3b1840" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#g)" />
        {/* latar faset */}
        {Array.from({length: 12}, (_, i) => Array.from({length: 7}, (_, j) => { const x = i * 175, y = j * 125, k = ((i * 7 + j * 13) % 9) / 9; return <path key={`${i}-${j}`} d={j % 2 ? `M${x} ${y}h175l-87 125z` : `M${x} ${y + 125}h175l-87 -125z`} fill="#fff" opacity={0.03 + 0.05 * k + 0.025 * wave(t, 1, k)} />; }))}
        <path d="M0 830L420 800L980 822L1500 796L1920 826V1080H0Z" fill="#7c2f5b" /><path d="M0 830L420 800L700 1080H0ZM980 822L1500 796L1300 1080H820Z" fill="#8f3a63" /><path d="M1500 796L1920 826V1080H1700Z" fill="#69264f" />
        <ellipse cx={hx + 40} cy={920} rx={540} ry={86} fill="url(#s)" />
        {pile.map((f, i) => <path key={i} d={f.d} fill={f.f} stroke={f.f} strokeWidth={1} />)}
        {CUBES.map((c, i) => {
          const u = (c.p + t * c.k) % 1, d = Math.cos(c.a) * 40 * c.r, x = tx + d + (hx - tx) * Math.min(1, u * 1.4) + d * 3.4 * u, yEnd = 720 + Math.abs(d) * 4, y = ty + Math.sin(c.a) * 26 + (yEnd - ty) * (0.12 * u + 0.88 * u * u), s = c.s * Math.min(1, u * 8) * Math.min(1, (1 - u) * 12);
          const a = 6.2832 * c.sp * u + c.a, q = Math.cos(a) * s, w = Math.sin(a) * s;
          const col = c.c > 0.72 ? ['#ffe3a8', '#ffb347', '#d97b2b'] : c.c > 0.4 ? ['#ffffff', '#cfe5ec', '#8fb7c8'] : ['#a4f2ea', '#4fc7c4', '#1f8d95'];
          return <g key={i} transform={`translate(${x} ${y})`}><path d={`M0 ${-s}L${s * 0.87} ${-s / 2}L${q * 0.2} ${w * 0.15}L${-s * 0.87} ${-s / 2}Z`} fill={col[0]} /><path d={`M${-s * 0.87} ${-s / 2}L${q * 0.2} ${w * 0.15}L0 ${s}L${-s * 0.87} ${s / 2}Z`} fill={col[1]} /><path d={`M${s * 0.87} ${-s / 2}L${q * 0.2} ${w * 0.15}L0 ${s}L${s * 0.87} ${s / 2}Z`} fill={col[2]} /></g>;
        })}
        {keep.sort((a, b) => a.z - b.z).map((f, i) => <path key={i} d={f.d} fill={f.f} stroke={f.f} strokeWidth={1.2} />)}
        {/* lubang penutup */}
        {[[0, 0], [34, 0], [34, 1.26], [34, 2.51], [34, 3.77], [34, 5.03]].map(([r, a], i) => { const p = xf(r, 254 - r * 0.12, a); return <ellipse key={i} cx={ox + p[0]} cy={oy - p[1]} rx={6} ry={9} transform={`rotate(${28} ${ox + p[0]} ${oy - p[1]})`} fill="#24405a" />; })}
      </svg>
    </AbsoluteFill>
  );
};
