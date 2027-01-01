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
const r = mulberry32(680), jt = (a: number[][], k = 3) => a.map(([x, y]) => [x + (r() - 0.5) * k, y + (r() - 0.5) * k]);
const LN = YR.map((d, n) => jt((d === 2 ? dig(2, 110) : dig(d, 130).concat([dig(d, 1)[0]])).map(([x, y]) => [330 + n * 335 + x * 2.3, 280 + y * 3.1])));
const DU = Array.from({length: 200}, () => [r() * W, r() * H, r() * 2.6]);
const X = [[170, 300], [180, 760], [250, 530], [1700, 380], [1720, 700], [1780, 540]];
const FL = jt(Array.from({length: 200}, (_, i) => { const e = Math.floor(i / 50), v = (i % 50) / 50; return e === 0 ? [70 + v * 1780, 70] : e === 1 ? [1850, 70 + v * 940] : e === 2 ? [1850 - v * 1780, 1010] : [70, 1010 - v * 940]; }), 4);
const d2 = (n: number) => n % 2 === 0;
const Ck = ({a, c = '#f3f6ee', w = 9, z = false, o = 0.8}: any) => a.length > 1 && <g opacity={o} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${pt(a)}${z ? 'Z' : ''}`} stroke={c} strokeWidth={w} /><path d={`M${pt(a)}`} stroke="#1f6b46" strokeWidth={w * 0.5} strokeDasharray="2 10 1 16" opacity={0.65} /></g>;
/** Papan taktik bola sepak kapur dengan anak panah melukis 2028. */
export const N0680TacticBoard: React.FC = () => {
  const t = useT();
  const T = md(t + 0.55);
  return (
    <AbsoluteFill style={{background: '#1f6b46'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stopColor="#2c8058" /><stop offset="1" stopColor="#124a30" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{DU.map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={q} fill="#fff" opacity={0.16} />)}{Array.from({length: 7}, (_, i) => <path key={i} d={`M${(i * 311) % 1500} ${100 + i * 140}q220 -50 440 20`} stroke="#fff" strokeWidth={70} opacity={0.025} fill="none" />)}
<Ck a={FL} z o={0.5} /><Ck a={[[960, 70], [958, 540], [961, 1010]]} o={0.4} /><Ck a={Array.from({length: 50}, (_, i) => [960 + Math.cos(i * 0.1283) * 190, 540 + Math.sin(i * 0.1283) * 190])} o={0.35} />{[[70, 1], [1850, -1]].map(([x, s]) => <g key={x}><Ck a={[[x, 290], [x + s * 260, 292], [x + s * 258, 790], [x, 790]]} o={0.45} /><Ck a={[[x, 420], [x + s * 100, 421], [x + s * 99, 660], [x, 660]]} o={0.45} /></g>)}
{LN.map((l, n) => { const a = ss(0.02 + n * 0.11, 0.17 + n * 0.11, T), e = 1 - ss(0.86 + n * 0.015, 0.94 + n * 0.015, T), k = Math.max(0, Math.floor(a * (l.length - 1))), q = l[k], q0 = l[Math.max(0, k - 5)], an = (Math.atan2(q[1] - q0[1], q[0] - q0[0]) * 180) / Math.PI, c = ['#ffe27a', '#ff9db0', '#8fe3ff', '#ffb46b'][n]; return k > 1 && <g key={n} opacity={e}><Ck a={l.slice(0, k + 1)} c={c} w={28} o={0.92} />{d2(n) || a < 0.98 ? <g transform={`translate(${q[0]} ${q[1]}) rotate(${an})`}><path d="M-34 -44L24 0L-34 44" stroke={c} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}</g>; })}
{X.map(([x, y], i) => { const dx = wave(t, 1, i * 0.17) * 24, dy = wave(t, 2, i * 0.23) * 14; return <g key={i} transform={`translate(${x + dx} ${y + dy})`}>{i < 3 ? <Ck a={Array.from({length: 26}, (_, k) => [Math.cos(k * 0.252) * 34, Math.sin(k * 0.252) * 34])} c="#8fe3ff" w={11} /> : <><Ck a={[[-30, -30], [0, 2], [30, 30]]} c="#ff9db0" w={12} /><Ck a={[[30, -30], [0, -2], [-30, 30]]} c="#ff9db0" w={12} /></>}</g>; })}
{(() => { const u = TAU * t, x = 960 + Math.cos(u) * 720, y = 930 + Math.sin(u * 2) * 24; return <g transform={`translate(${x} ${y}) rotate(${Math.cos(u) * 720})`}><circle r={40} fill="#1b5f3e" stroke="#f3f6ee" strokeWidth={7} /><path d="M0 -17L16 -5L10 14H-10L-16 -5ZM0 -17V-38M16 -5L36 -12M10 14L23 32M-10 14L-23 32M-16 -5L-36 -12" stroke="#f3f6ee" strokeWidth={6} fill="#f3f6ee" /></g>; })()}
      </svg>
    </AbsoluteFill>
  );
};
