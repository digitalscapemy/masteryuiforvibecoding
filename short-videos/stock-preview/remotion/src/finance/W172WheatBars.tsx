import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kaca patri biru kobalt: enam berkas gandum menaik seperti carta bar, bergoyang; matahari dan garisan plumbum. */
type P = [number, number];
const LD = '#0d1230', r = mulberry32(95), J = Array.from({length: 700}, () => r()), pt = (p: P[]) => p.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');
const Gl: React.FC<{p: P[]; c: string; k: number; t: number; w?: number}> = ({p, c, k, t, w = 7}) => <g><polygon points={pt(p)} fill={c} /><polygon points={pt(p)} fill={J[(k * 3) % 700] > 0.45 ? '#fff' : '#050a30'} opacity={0.04 + 0.24 * J[(k * 7) % 700] * (0.5 + 0.5 * wave(t, 1 + (k % 2), J[k % 700]))} stroke="none" /><polygon points={pt(p)} fill="none" stroke={LD} strokeWidth={w} strokeLinejoin="round" /></g>;
// latar: grid bergerigi
const GX = 11, GY = 7, V = Array.from({length: GX + 1}, (_, i) => Array.from({length: GY + 1}, (_, j) => [i * (W / GX) + (i % GX ? (r() - 0.5) * 90 : 0), j * (H / GY) + (j % GY ? (r() - 0.5) * 80 : 0)] as P));
const BLU = ['#1c3fb0', '#2453cc', '#17338f', '#2f6ae0', '#1a48bd', '#3f82ea', '#122a7a'];
const BUN = Array.from({length: 6}, (_, i) => ({x: 620 + i * 222, h: 240 + i * 112}));

export const W172WheatBars: React.FC = () => {
  const t = useT(), G = 960;
  const ear = (x: number, h: number, k: number, d: number, n: number) => { // bengkok ikut angin
    const b = (v: number) => (wave(t, 1, x / 2200 + d * 0.0007) * 30 + d * 0.5) * v * v, at = (v: number): P => [x + d * 0.4 + b(v), G - 40 - h * v];
    const stem = Array.from({length: 9}, (_, i) => at((i / 8) * 0.96)); const kr: React.ReactNode[] = [], base = 1 - (n * 30 + 20) / h;
    for (let i = n - 1; i >= 0; i--) { const v = base + (i * 30) / h, p = at(v), q = at(v + 0.02), a = Math.atan2(q[0] - p[0], p[1] - q[1]) * 57.3; kr.push(<g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${a})`}>{[-1, 1].map((s) => <Gl key={s} t={t} k={k + i * 2 + s + 1} w={5} c={['#ffc53a', '#f29a1f', '#ffdb70'][(i + (s > 0 ? 1 : 0)) % 3]} p={[[0, 8], [s * 25, -10], [s * 27, -34], [s * 9, -48], [0, -26]]} />)}</g>); }
    const tp = at(0.985); return <g key={k}><path d={`M${stem.map((p) => p.join(' ')).join('L')}`} stroke={LD} strokeWidth={19} fill="none" strokeLinejoin="round" /><path d={`M${stem.map((p) => p.join(' ')).join('L')}`} stroke="#d9a02c" strokeWidth={8} fill="none" />{[-0.28, 0, 0.28].map((a) => <path key={a} d={`M${tp[0]} ${tp[1] + 16}l${Math.sin(a) * 90} ${-Math.cos(a) * 84}`} stroke={LD} strokeWidth={5} strokeLinecap="round" />)}{kr}<g transform={`translate(${tp[0]} ${tp[1]})`}><Gl t={t} k={k + 60} w={5} c="#ffdb70" p={[[0, 16], [-15, -6], [0, -38], [15, -6]]} /></g></g>; };
  return (
    <AbsoluteFill style={{background: LD}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="lt" gradientUnits="userSpaceOnUse" cx={420} cy={360} r={1500}><stop offset="0" stopColor="#fff6cf" stopOpacity=".42" /><stop offset=".4" stopColor="#fff" stopOpacity=".04" /><stop offset="1" stopColor="#02051c" stopOpacity=".5" /></radialGradient></defs>
        {Array.from({length: GX}, (_, i) => Array.from({length: GY}, (_, j) => { const a = V[i][j], b = V[i + 1][j], c = V[i + 1][j + 1], d = V[i][j + 1], k = i * GY + j, q = J[k + 100]; const col = (m: number) => BLU[Math.floor(J[k * 2 + m + 200] * 6.99)]; return q > 0.45 ? <g key={k}><Gl t={t} k={k} c={col(0)} p={[a, b, c]} w={6} /><Gl t={t} k={k + 90} c={col(1)} p={[a, c, d]} w={6} /></g> : <Gl key={k} t={t} k={k} c={col(0)} p={[a, b, c, d]} w={6} />; }))}
        {/* matahari */}
        {Array.from({length: 12}, (_, i) => { const a = (i / 12) * TAU + 0.1, b = ((i + 1) / 12) * TAU + 0.1, f = (q: number, R: number): P => [420 + Math.cos(q) * R, 360 + Math.sin(q) * R]; return <g key={i}><Gl t={t} k={i + 300} c={i % 2 ? '#ff8a3a' : '#ffb04a'} p={[f(a, 150), f((a + b) / 2, 232), f(b, 150)]} /><Gl t={t} k={i + 320} c={i % 2 ? '#ffd35a' : '#ffe48a'} p={[f(a, 70), f(a, 150), f(b, 150), f(b, 70)]} /></g>; })}<Gl t={t} k={340} c="#fff3b8" p={Array.from({length: 12}, (_, i) => [420 + Math.cos((i / 12) * TAU + 0.1) * 70, 360 + Math.sin((i / 12) * TAU + 0.1) * 70] as P)} />
        {/* bar di belakang gandum */}
        {BUN.map((b, i) => <g key={i}>{Array.from({length: Math.ceil(b.h / 116)}, (_, j) => { const y1 = G - 20 - j * 116, y0 = Math.max(G - 20 - b.h, y1 - 116); return <Gl key={j} t={t} k={i * 9 + j + 360} c={['#e5533d', '#f07a3a', '#c93a44', '#f5a03f'][(i + j) % 4]} p={[[b.x - 74, y1], [b.x - 74, y0], [b.x + 74, y0], [b.x + 74, y1]]} />; })}</g>)}
        {BUN.map((b, i) => <g key={i}>{ear(b.x, b.h + 14, i * 70 + 10, -56, 4)}{ear(b.x, b.h + 20, i * 70 + 30, 56, 4)}{ear(b.x, b.h + 70, i * 70 + 50, 0, 5)}</g>)}
        {/* tanah + ikatan */}
        {Array.from({length: 12}, (_, i) => { const x = i * 175 - 60, a: P = [x, G - 18 + (i % 2) * 22], b: P = [x + 175, G - 18 + ((i + 1) % 2) * 22]; return <g key={i}><Gl t={t} k={i + 440} c={i % 2 ? '#3a9a52' : '#5cb85c'} p={[a, b, [x + 120, 1030]]} /><Gl t={t} k={i + 460} c={i % 2 ? '#2a7a48' : '#1f6640'} p={[a, [x + 120, 1030], [x + 60, 1100], [x - 20, 1100]]} /><Gl t={t} k={i + 480} c={i % 2 ? '#348a4a' : '#2a7a48'} p={[b, [x + 120, 1030], [x + 60, 1100], [x + 175, 1100]]} /></g>; })}
        <rect width={W} height={H} fill="url(#lt)" /><path d={`M${-600 + ((t * 2) % 1) * 3200} 0h170l-420 1080h-170Z`} fill="#fff" opacity={0.08} /><rect x={11} y={11} width={W - 22} height={H - 22} fill="none" stroke={LD} strokeWidth={26} />
      </svg>
    </AbsoluteFill>
  );
};
