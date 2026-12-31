import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kepala beruang low-poly 3D: titik diputar sebenar, warna setiap segi tiga ikut normal dan cahaya. */
type V = [number, number, number];
const P: Record<string, V> = {T: [0, -250, 60], F: [0, -130, 150], B: [0, -40, 185], N: [0, 50, 290], X: [0, 150, 270], C: [0, 255, 170], a: [110, -245, 40], b: [185, -345, 10], c: [285, -285, -10], d: [240, -170, 0], e: [285, -50, -20], f: [310, 100, -40], g: [215, 235, 0], h: [90, 275, 110], i: [58, -30, 165], j: [165, -45, 105], k: [115, 40, 150], l: [120, 115, 190], m: [75, 205, 200], n: [52, 62, 275], o: [34, 122, 285], p: [105, -135, 120], q: [360, 300, -120], s: [560, 520, -160], u: [250, 560, 60], v: [0, 420, 120], w: [0, 640, 160]};
const F3 = 'Tap TpF adp abd bcd pde pej pji Fpi FiB ijk Bin ikn jek efk kfl kln BnN nlo olm omX Xmh XhC lgm mgh lfg fqg gqu qsu ghu huv hCv uvw'.split(' ').filter((s) => s !== 'TpF').concat(['TaF', 'apF']).filter((s) => s !== 'Tap');
const NOSE = ['Nno', 'NoX'];
const g = (k: string, m: number): V => [P[k][0] * m, P[k][1], P[k][2]];
const r = mulberry32(3);
const LINE = [[-40, 190], [120, 130], [230, 210], [330, 170], [450, 330], [560, 290], [660, 470], [760, 430], [860, 640], [960, 600], [1090, 820], [1240, 780], [1420, 960], [1700, 930], [2000, 1010]];
const BG = (() => { const o: {d: string; s: number; ph: number}[] = []; const pt = (i: number, j: number) => { const q = mulberry32(i * 97 + j * 13 + 5); return [i * 190 - 60 + q() * 90, j * 190 - 60 + q() * 90]; }; for (let i = 0; i < 11; i++) for (let j = 0; j < 7; j++) { const [A, B, C, D] = [pt(i, j), pt(i + 1, j), pt(i, j + 1), pt(i + 1, j + 1)]; o.push({d: `M${A}L${B}L${C}Z`, s: r(), ph: (i + j) / 18}, {d: `M${B}L${D}L${C}Z`, s: r(), ph: (i + j + 0.5) / 18}); } return o; })();
export const W006PolyBear: React.FC = () => {
  const t = useT(), ya = -0.3 + 0.34 * wave(t, 1), pi = 0.07 * wave(t, 2, 0.1), la = -1.1 + 0.9 * wave(t, 1, 0.3), L = [Math.sin(la) * 0.75, -0.6, 0.6];
  const rot = ([x, y, z]: V): V => { const a = x * Math.cos(ya) + z * Math.sin(ya), b = -x * Math.sin(ya) + z * Math.cos(ya); return [a, y * Math.cos(pi) - b * Math.sin(pi), y * Math.sin(pi) + b * Math.cos(pi)]; };
  const pr = ([x, y, z]: V) => { const s = 1500 / (1500 - z); return `${(1330 + x * 1.32 * s).toFixed(1)} ${(500 + y * 1.32 * s).toFixed(1)}`; };
  const tri = [...F3.map((f) => [f, 0]), ...NOSE.map((f) => [f, 1])].flatMap(([f, n]: any) => [1, -1].map((m) => {
    const v = [...f].map((k: string) => rot(g(k, m))) as V[], [A, B, C] = v, u = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], w = [C[0] - A[0], C[1] - A[1], C[2] - A[2]];
    let nn = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; const q = Math.hypot(...nn) || 1; nn = nn.map((x) => (x / q) * (nn[2] < 0 ? -1 : 1));
    const li = Math.max(0, nn[0] * L[0] + nn[1] * L[1] + nn[2] * L[2]), rim = Math.max(0, nn[0] * (m === 1 ? 0.9 : 0.2) - nn[2] * 0.2), z = A[2] + B[2] + C[2];
    const c = n ? [20 + 60 * li, 18 + 40 * li, 34 + 60 * li] : [70 + 190 * li ** 1.4 + 90 * rim, 16 + 74 * li ** 1.6 + 20 * rim, 34 + 50 * li ** 1.5 + 70 * rim];
    return {z, d: `M${v.map(pr).join('L')}Z`, c: `rgb(${c.map((x) => Math.min(255, Math.round(x))).join(',')})`};
  })).sort((a, b) => a.z - b.z);
  const eye = [1, -1].map((m) => ['i', 'j', 'k'].map((k) => { const c = [112, -12, 142], q = g(k, 1); return rot([(c[0] + (q[0] - c[0]) * 0.52) * m, c[1] + (q[1] - c[1]) * 0.42, c[2] + (q[2] - c[2]) * 0.5 + 8]); }));
  const nose = rot([0, 120, 290]);
  return (
    <AbsoluteFill style={{background: '#101a38'}}>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="w6g"><stop offset="0" stopColor="#ff4d4d" stopOpacity=".5" /><stop offset="1" stopColor="#ff4d4d" stopOpacity="0" /></radialGradient>
          <radialGradient id="w6s"><stop offset="0" stopColor="#dfe6ff" stopOpacity=".5" /><stop offset="1" stopColor="#dfe6ff" stopOpacity="0" /></radialGradient>
        </defs>
        {BG.map((b, i) => { const l = 13 + b.s * 5 + 5 * (0.5 + 0.5 * wave(t, 1, -b.ph)); return <path key={i} d={b.d} fill={`hsl(226 ${48 - b.s * 10}% ${l}%)`} stroke={`hsl(226 48% ${l}%)`} strokeWidth={1.5} />; })}
        <circle cx={1330} cy={480} r={760} fill="url(#w6g)" opacity={0.7 + 0.2 * wave(t, 1)} />
        <polyline points={LINE.map((p) => p.join(',')).join(' ')} fill="none" stroke="#ff5a57" strokeOpacity={0.22} strokeWidth={34} strokeLinejoin="round" />
        <polyline points={LINE.map((p) => p.join(',')).join(' ')} fill="none" stroke="#ff6d63" strokeWidth={9} strokeLinejoin="round" />
        <polyline points={LINE.map((p) => p.join(',')).join(' ')} fill="none" stroke="#fff2e6" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" pathLength={300} strokeDasharray="16 84" strokeDashoffset={-t * 300} />
        {tri.map((q, i) => <path key={i} d={q.d} fill={q.c} stroke={q.c} strokeWidth={1.6} strokeLinejoin="round" />)}
        {eye.map((e, i) => <path key={i} d={`M${e.map(pr).join('L')}Z`} fill="#ffe08a" stroke="#fff6cf" strokeWidth={3} strokeLinejoin="round" />)}
        {Array.from({length: 16}, (_, i) => { const u = (t * 3 + i / 16) % 1, m = i % 2 ? 1 : -1, x = 1330 + nose[0] * 1.6 + m * (24 + u * 190) + Math.sin(i * 2.4) * 22 * u; return <circle key={i} cx={x} cy={500 + nose[1] * 1.6 + 26 + u * 120 - u * u * 60} r={14 + u * 70} fill="url(#w6s)" opacity={Math.sin(u * Math.PI) * (0.3 + 0.45 * (0.5 + 0.5 * wave(t, 3, -0.1)))} />; })}
        {Array.from({length: 26}, (_, i) => { const u = (t + i / 26 * 7.3) % 1, x = (i * 173) % W; return <path key={i} transform={`translate(${x} ${1120 - u * 1200}) rotate(${u * 360}) scale(${Math.sin(u * Math.PI)})`} d="M0 -9L8 6L-7 7Z" fill="#ff8a70" opacity={0.6} />; })}
      </svg>
    </AbsoluteFill>
  );
};
