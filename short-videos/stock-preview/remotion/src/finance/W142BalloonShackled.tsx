import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kaca patri: belon udara panas terikat bebola besi; naik, rantai menegang, ditarik turun. */
type P = [number, number];
const LD = '#1b1420', r = mulberry32(58);
const hue = ['#e8413f', '#f4a528', '#f7dc4e', '#3aa866', '#2b7fd4', '#7a45b8'];
const J = Array.from({length: 500}, () => r());
const s = (p: P[]) => p.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');
/** Kepingan kaca dengan variasi kecerahan berkilau. */
const Gl: React.FC<{p: P[]; c: string; k: number; t: number; w?: number}> = ({p, c, k, t, w = 8}) => { const g = 0.5 + 0.5 * wave(t, 1 + (k % 2), J[k % 500]); return <g><polygon points={s(p)} fill={c} /><polygon points={s(p)} fill={J[(k * 3) % 500] > 0.5 ? '#fff' : '#120a30'} opacity={0.05 + 0.2 * g * J[(k * 7) % 500]} /><polygon points={s(p)} fill="none" stroke={LD} strokeWidth={w} strokeLinejoin="round" /></g>; };
// langit: jejari dari matahari dibahagi gelang
const SX = 480, SY = 470, NA = 20, RG = [150, 330, 560, 830, 1180, 1700];
const SKY = RG.slice(0, -1).flatMap((q, i) => Array.from({length: NA}, (_, j) => { const o = (i % 2) * 0.5, a = ((j + o) / NA) * TAU, b = ((j + 1 + o) / NA) * TAU, R = RG[i + 1]; return {p: [[SX + Math.cos(a) * q, SY + Math.sin(a) * q], [SX + Math.cos(b) * q, SY + Math.sin(b) * q], [SX + Math.cos(b) * R, SY + Math.sin(b) * R], [SX + Math.cos(a) * R, SY + Math.sin(a) * R]] as P[], c: [['#ffd98a', '#ffc65c'], ['#ffb36b', '#f99c6a'], ['#a9d8ee', '#8cc7e8'], ['#6fb1e2', '#5a9ed9'], ['#3f7fc6', '#3570b5']][i][j % 2]}; }));
const HILL = [Array.from({length: 11}, (_, i) => [i * 200 - 40, 800 - 80 * Math.sin(i * 0.9 + 0.6)] as P), Array.from({length: 11}, (_, i) => [i * 200 - 40, 930 - 50 * Math.sin(i * 0.8 + 3)] as P)];

export const W142BalloonShackled: React.FC = () => {
  const t = useT(), up = 0.5 - 0.5 * Math.cos(TAU * t * 2), k = up ** 0.7, X = 1230, Y = 336 - k * 66, sway = wave(t, 1) * 12, tug = Math.max(0, up - 0.85) / 0.15 * wave(t, 20) * 3;
  const N = 6, prof = (v: number) => 262 * Math.sin(Math.PI * Math.min(1, 0.06 + v * 0.8)) ** 0.75 * (v > 0.7 ? 1 - (v - 0.7) * 1.15 : 1), yv = (v: number) => -300 + v * 560, V = [0, 0.16, 0.36, 0.58, 0.8, 1];
  const wd = (i: number) => Math.sin(((i / N) - 0.5) * Math.PI), pt = (i: number, v: number): P => [wd(i) * prof(v), yv(v)];
  const bx = X + sway, by = Y + tug, ball: P = [1230, 906], top: P = [bx, by + 412 * 0.78], n = 7, slack = (1 - k) * 60;
  const lk = Array.from({length: n}, (_, i) => { const u = (i + 0.5) / n, x = top[0] + (ball[0] - top[0]) * u + Math.sin(Math.PI * u) * slack * 1.1, y = top[1] + (ball[1] - 96 - top[1]) * u + Math.sin(Math.PI * u) * slack * 0.3; return {x, y, a: Math.atan2(ball[1] - 96 - top[1], ball[0] - top[0] + Math.cos(Math.PI * u) * slack * 5) * 57.3 - 90}; });
  return (
    <AbsoluteFill style={{background: LD}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="lt" gradientUnits="userSpaceOnUse" cx={SX} cy={SY} r={1500}><stop offset="0" stopColor="#fff6cf" stopOpacity=".5" /><stop offset=".5" stopColor="#fff" stopOpacity=".06" /><stop offset="1" stopColor="#0a0a2a" stopOpacity=".4" /></radialGradient></defs>
        {SKY.map((q, i) => <Gl key={i} p={q.p} c={q.c} k={i} t={t} w={6} />)}
        {Array.from({length: 8}, (_, i) => { const a = (i / 8) * TAU, b = ((i + 1) / 8) * TAU; return <Gl key={i} p={[[SX, SY], [SX + Math.cos(a) * 150, SY + Math.sin(a) * 150], [SX + Math.cos((a + b) / 2) * 158, SY + Math.sin((a + b) / 2) * 158], [SX + Math.cos(b) * 150, SY + Math.sin(b) * 150]]} c={i % 2 ? '#fff0a8' : '#ffe27a'} k={i + 100} t={t} />; })}
        {[[250, 210, 1], [900, 170, 0.8], [1650, 300, 1.1]].map(([x, y, q], i) => <g key={i} transform={`translate(${x + wave(t, 1, i / 3) * 26} ${y}) scale(${q})`}>{([[[-150, 30], [-120, -24], [-60, -40], [-50, 30]], [[-50, 30], [-60, -40], [0, -70], [50, -44], [40, 30]], [[40, 30], [50, -44], [110, -30], [150, 30]]] as P[][]).map((p, j) => <Gl key={j} p={p} c={['#eef6fb', '#ffffff', '#dcebf5'][j]} k={i * 5 + j + 200} t={t} />)}</g>)}
        {HILL.map((h, m) => h.slice(0, -1).map((p, i) => { const q = h[i + 1], mid: P = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + 90]; return <g key={`${m}${i}`}><Gl p={[p, q, mid]} c={m ? ['#2f9a5c', '#46b36c'][i % 2] : ['#79c06a', '#5fae62'][i % 2]} k={m * 40 + i + 230} t={t} /><Gl p={[p, mid, [mid[0], 1100], [p[0], 1100]]} c={m ? '#1f7a4a' : '#4a9a58'} k={m * 40 + i + 250} t={t} /><Gl p={[q, mid, [mid[0], 1100], [q[0], 1100]]} c={m ? '#288a50' : '#3f8f55'} k={m * 40 + i + 270} t={t} /></g>; }))}
        <g transform={`translate(${bx} ${by}) rotate(${sway * 0.12}) scale(.78)`}>
          {Array.from({length: N}, (_, i) => V.slice(0, -1).map((v, j) => { const w = V[j + 1], c = hue[(i + j * 2) % 6]; return <Gl key={`${i}${j}`} p={[pt(i, v), pt(i + 1, v), pt(i + 1, (v + w) / 2), pt(i + 1, w), pt(i, w), pt(i, (v + w) / 2)]} c={c} k={i * 7 + j + 300} t={t} />; }))}
          <path d="M-170 -170C-190 -90 -180 -20 -140 50" stroke="#fff" strokeWidth={16} fill="none" opacity={0.45} strokeLinecap="round" />
          <path d={`M${pt(1, 1)[0]} 262L-52 332M${pt(5, 1)[0]} 262L52 332M0 262V332`} stroke={LD} strokeWidth={7} /><path d={`M-16 330C-22 306 ${wave(t, 9) * 7} 292 ${wave(t, 7) * 5} 274C14 296 24 310 16 330Z`} fill="#ffb52e" stroke={LD} strokeWidth={4} />
          <Gl p={[[-60, 332], [60, 332], [48, 412], [-48, 412]]} c="#b9743a" k={410} t={t} /><path d="M-56 358H56M-20 332V412M20 332V412" stroke={LD} strokeWidth={6} />
        </g>
        {lk.map((l, i) => <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.a})`}><rect x={i % 2 ? -7 : -15} y={-25} width={i % 2 ? 14 : 30} height={50} rx={i % 2 ? 7 : 15} fill="none" stroke={LD} strokeWidth={19} /><rect x={i % 2 ? -7 : -15} y={-25} width={i % 2 ? 14 : 30} height={50} rx={i % 2 ? 7 : 15} fill="none" stroke="#b9c6dc" strokeWidth={8} /></g>)}
        <g transform={`translate(${ball[0]} ${ball[1] - Math.max(0, up - 0.9) * 40})`}>{Array.from({length: 10}, (_, i) => { const a = (i / 10) * TAU, b = ((i + 1) / 10) * TAU, f = (q: number, R: number): P => [Math.cos(q) * R, Math.sin(q) * R]; return <g key={i}><Gl p={[f(a, 56), f(b, 56), f(b, 106), f((a + b) / 2, 110), f(a, 106)]} c={i > 4 && i < 9 ? '#6d7f9e' : '#3d4b66'} k={i + 430} t={t} /></g>; })}<Gl p={Array.from({length: 10}, (_, i) => [Math.cos((i / 10) * TAU) * 56, Math.sin((i / 10) * TAU) * 56] as P)} c="#54678a" k={450} t={t} /><path d="M-60 -50Q-40 -80 -8 -84" stroke="#dfe9fa" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.8} /></g>
        <rect width={W} height={H} fill="url(#lt)" /><rect x={11} y={11} width={W - 22} height={H - 22} fill="none" stroke={LD} strokeWidth={26} />
      </svg>
    </AbsoluteFill>
  );
};
