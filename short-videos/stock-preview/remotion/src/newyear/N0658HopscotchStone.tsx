import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
const pt = (a: number[][]) => a.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
/** Titik sama jarak di sepanjang garis tengah digit (kotak 100×160). */
const dig = (d: number, n: number): number[][] => {
  const P: number[][] = [], N = 160;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    if (d === 0) P.push([50 + 44 * Math.sin(u * TAU), 80 - 80 * Math.cos(u * TAU)]);
    else if (d === 8) { const a = u * TAU * 2; P.push(u < 0.5 ? [50 + 37 * Math.sin(a), 37 + 37 * Math.cos(a)] : [50 - 44 * Math.sin(a), 117 - 43 * Math.cos(a)]); }
    else if (u < 0.5) { const a = -2.9 + (u / 0.5) * 3.75; P.push([50 + 42 * Math.cos(a), 44 + 44 * Math.sin(a)]); }
    else if (u < 0.78) { const v = (u - 0.5) / 0.28; P.push([77.7 - 71.7 * v, 77 + 83 * v]); }
    else P.push([6 + 90 * ((u - 0.78) / 0.22), 160]);
  }
  const L = [0]; for (let i = 1; i <= N; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const m = d === 2 ? n - 1 : n;
  return Array.from({length: n}, (_, k) => { const q = (L[N] * k) / m; let i = 1; while (i < N && L[i] < q) i++; const v = Math.min(1, (q - L[i - 1]) / (L[i] - L[i - 1] || 1)); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * v, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * v]; });
};
const YR = [2, 0, 2, 8];
const r = mulberry32(658);
const SP = Array.from({length: 420}, () => [r() * W, r() * H, r() * 3, r()]);
const SQ = [[520, 430], [800, 430], [1080, 430], [1360, 430]];
const jit = (a: number[][], k: number, s: number) => { const q = mulberry32(s); return a.map(([x, y]) => [x + (q() - 0.5) * k, y + (q() - 0.5) * k]); };
const box = (x: number, y: number, s: number) => jit(Array.from({length: 48}, (_, i) => { const e = Math.floor(i / 12), v = (i % 12) / 12; return e === 0 ? [x - 130 + v * 260, y - 150] : e === 1 ? [x + 130, y - 150 + v * 300] : e === 2 ? [x + 130 - v * 260, y + 150] : [x - 130, y + 150 - v * 300]; }), 5, s);
const CK = ['#ff9db5', '#8fe0f0', '#ffe27a', '#a8f0a8'];
const Chalk = ({a, c, w = 13, z = true}: any) => <><path d={`M${pt(a)}${z ? 'Z' : ''}`} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.85} /><path d={`M${pt(a)}${z ? 'Z' : ''}`} stroke="#6f757c" strokeWidth={w * 0.55} strokeDasharray="2 9 1 14" fill="none" opacity={0.7} /></>;
const ST = [[250, 430], [520, 530], [800, 530], [1080, 530], [1360, 530], [1660, 430]];
/** Batu berwarna melompat di petak ting-ting kapur di antara nombor 2028. */
export const N0658HopscotchStone: React.FC = () => {
  const t = useT();
  const sq = [0, 1, 2, 3, 4, 5, 4, 3, 2, 1], q = md(t) * 10, a = Math.floor(q), v = ss(0.25, 0.95, q - a), A = ST[sq[a]], B = ST[sq[(a + 1) % 10]], x = A[0] + (B[0] - A[0]) * v, y = A[1] + (B[1] - A[1]) * v, h = Math.sin(Math.PI * v) * 120, land = Math.max(0, 1 - (q - a) * 4);
  return (
    <AbsoluteFill style={{background: '#6f757c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<rect width={W} height={H} fill="#6f757c" />{SP.map(([a1, b, c, p], i) => <circle key={i} cx={a1} cy={b} r={c} fill={p > 0.5 ? '#8c9298' : '#555b62'} />)}<path d="M0 760H1920M640 0V1080M1280 0V1080" stroke="#4c5258" strokeWidth={9} /><path d="M0 766H1920M646 0V1080M1286 0V1080" stroke="#8c9298" strokeWidth={3} />
<Chalk a={jit(Array.from({length: 40}, (_, i) => [250 + Math.cos((i / 40) * TAU) * 130, 430 + Math.sin((i / 40) * TAU) * 130]), 5, 3)} c="#fff" /><Chalk a={jit(Array.from({length: 40}, (_, i) => { const k = (i / 40) * TAU; return [1660 + Math.cos(k) * 130, 430 + Math.sin(k) * 130]; }), 5, 4)} c="#fff" /><Chalk a={jit(Array.from({length: 11}, (_, i) => { const k = -Math.PI / 2 + (i / 10) * TAU, R = i % 2 ? 34 : 76; return [1660 + Math.cos(k) * R, 430 + Math.sin(k) * R]; }), 3, 9)} c="#ffe27a" w={9} /><Chalk a={jit(Array.from({length: 40}, (_, i) => { const k = (i / 40) * TAU; return [250 + 4.6 * 16 * Math.sin(k) ** 3, 422 - 4.6 * (13 * Math.cos(k) - 5 * Math.cos(2 * k) - 2 * Math.cos(3 * k) - Math.cos(4 * k))]; }), 3, 12)} c="#ff9db5" w={9} />
{YR.map((d, n) => <g key={n}><Chalk a={box(SQ[n][0], SQ[n][1], n + 20)} c="#fff" /><Chalk a={jit(dig(d, 60).map(([X, Y]) => [SQ[n][0] - 62 + X * 1.24, SQ[n][1] - 100 + Y * 1.24]), 4, n + 30)} z={d !== 2} c={CK[n]} w={27} /></g>)}
<g opacity={0.8}>{Array.from({length: 7}, (_, i) => <path key={i} d={`M${140 + i * 290} ${900 + (i % 2) * 40}${i % 3 === 0 ? 'q30 -60 60 0t60 0t60 0' : i % 3 === 1 ? 'm30 -40l12 28l30 4l-22 20l6 30l-26 -16l-26 16l6 -30l-22 -20l30 -4z' : 'a40 40 0 1 1 80 0a26 26 0 1 1 -52 0a14 14 0 1 1 26 0'}`} stroke={CK[i % 4]} strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray="22 3 9 2" />)}</g>
{land > 0 && a < 10 && Array.from({length: 10}, (_, i) => <circle key={i} cx={A[0] + Math.cos(i * 0.63) * (40 + (1 - land) * 60)} cy={A[1] + 20 + Math.sin(i * 0.63) * (20 + (1 - land) * 30)} r={9 * land} fill="#fff" opacity={land * 0.7} />)}
<ellipse cx={x + 12 + h * 0.3} cy={y + 30 + h * 0.15} rx={46 - h * 0.08} ry={26} fill="#2f343a" opacity={0.55 - h * 0.002} /><g transform={`translate(${x} ${y - h}) rotate(${v * 360})`}><path d="M-46 6C-50 -26 -16 -42 12 -38C44 -34 54 -8 44 16C32 38 -36 40 -46 6Z" fill="#e8503c" /><path d="M-40 -2Q-4 -26 44 -6M-34 20Q6 2 42 18" stroke="#fff" strokeWidth={7} fill="none" /><circle cx={4} cy={-14} r={7} fill="#ffe27a" /></g>
{[0, 1].map((i) => { const u = TAU * (t + i * 0.5), fx = 960 + Math.cos(u) * (760 - i * 200), fy = 820 + Math.sin(u * 2 + i) * 150, w = 0.25 + 0.75 * Math.abs(wave(t, 16, i * 0.3)); return <g key={i}><ellipse cx={fx + 24} cy={fy + 40} rx={30 * w} ry={16} fill="#2f343a" opacity={0.35} /><g transform={`translate(${fx} ${fy}) rotate(${Math.sin(u) * -30})`}>{[-1, 1].map((s) => <path key={s} transform={`scale(${s * w} 1)`} d="M0 0C10 -50 60 -60 62 -26C64 0 20 10 0 4C20 12 48 20 40 42C30 58 4 40 0 8Z" fill={i ? '#ffb03c' : '#7fc8ff'} stroke="#2f343a" strokeWidth={3} />)}<path d="M0 -20V26" stroke="#2f343a" strokeWidth={7} strokeLinecap="round" /></g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
