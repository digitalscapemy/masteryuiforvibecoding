import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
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
const along = (P: number[][], u: number) => { const q = Math.max(0, Math.min(0.99999, u)) * (P.length - 1), i = Math.floor(q), v = q - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * v, P[i][1] + (P[i + 1][1] - P[i][1]) * v]; };
const r = mulberry32(742), jt = (a: number[][], k = 3) => a.map(([x, y]) => [x + (r() - 0.5) * k, y + (r() - 0.5) * k]);
const seg = (p: number[][], n = 14) => jt(p.slice(1).flatMap((b, i) => Array.from({length: n}, (_, k) => [p[i][0] + (b[0] - p[i][0]) * k / n, p[i][1] + (b[1] - p[i][1]) * k / n])).concat([p[p.length - 1]]), 4);
const ST: {p: number[][]; c: string; w: number}[] = [...YR.map((d, n) => ({p: jt((d === 2 ? dig(2, 80) : dig(d, 110).concat([dig(d, 1)[0]])).map(([x, y]) => [330 + n * 335 + x * 2.2, 190 + y * 2.35])), c: '#1f5fd0', w: 30})), {p: seg([[330, 640], [1560, 630]], 50), c: '#e0403a', w: 14}, {p: seg([[240, 720], [240, 930], [600, 930]], 20), c: '#2b3138', w: 10}, {p: seg([[260, 900], [340, 840], [400, 870], [480, 780], [580, 730]]), c: '#1f9c5a', w: 12}, {p: jt(Array.from({length: 40}, (_, i) => [860 + Math.cos(i * 0.1653) * 100, 825 + Math.sin(i * 0.1653) * 96])), c: '#2b3138', w: 10}, {p: seg([[860, 730], [860, 826], [940, 880]]), c: '#e0403a', w: 10}, {p: seg([[1130, 900], [1130, 840], [1190, 840], [1190, 900]], 10), c: '#1f5fd0', w: 10}, {p: seg([[1220, 900], [1220, 790], [1280, 790], [1280, 900]], 10), c: '#1f9c5a', w: 10}, {p: seg([[1310, 900], [1310, 730], [1370, 730], [1370, 900]], 10), c: '#e0403a', w: 10}, {p: seg([[1480, 830], [1540, 890], [1670, 740]]), c: '#1f9c5a', w: 22}];
const LN = ST.map((s) => s.p.length + 12), TOT = LN.reduce((a, b) => a + b, 0);
/** Pen penanda melakar 2028 dengan carta di papan putih. */
export const N0742WhiteboardSketch: React.FC = () => {
  const t = useT();
  const T = md(t + 0.68), q = cl(T / 0.66) * TOT, er = ss(0.84, 0.98, T), ex = -160 + er * 2240; let acc = 0, px = 1700, py = 960, pc = '#1f9c5a', dn = 0; const cut = ST.map((s, n) => { const a = acc; acc += LN[n]; const k = cl((q - a) / s.p.length); if (q >= a && q < acc) { const e = along(s.p, k), nx = (ST[n + 1] ?? {p: [[1700, 960]]}).p[0], g = ss(0, 1, (q - a - s.p.length) / 12); px = e[0] + (nx[0] - e[0]) * g; py = e[1] + (nx[1] - e[1]) * g - Math.sin(Math.PI * g) * 50; pc = s.c; dn = g; } return Math.floor(k * (s.p.length - 1)); });
  if (T >= 0.66) { const g = ss(0.97, 1, T); px = 1700 + (ST[0].p[0][0] - 1700) * g; py = 960 + (ST[0].p[0][1] - 960) * g; }
  return (
    <AbsoluteFill style={{background: '#cfd8dc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#e9eef1" /></linearGradient><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dfe5e9" /><stop offset="1" stopColor="#97a3ab" /></linearGradient><clipPath id="c"><rect x={ex} y={0} width={W * 2} height={H} /></clipPath></defs>
<rect width={W} height={H} fill="#c3ced3" /><rect x={80} y={50} width={1760} height={960} rx={20} fill="#6b7880" opacity={0.3} transform="translate(12 18)" /><rect x={80} y={50} width={1760} height={960} rx={20} fill="url(#f)" /><rect x={106} y={76} width={1708} height={908} fill="url(#g)" /><path d="M106 76H900L500 984H106ZM1000 76H1120L720 984H600Z" fill="#fff" opacity={0.6} />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${200 + i * 220} ${180 + (i % 3) * 240}q90 -30 190 10`} stroke="#c9d6e6" strokeWidth={28} opacity={0.18} fill="none" strokeLinecap="round" />)}
<g clipPath="url(#c)" fill="none" strokeLinecap="round" strokeLinejoin="round">{ST.map((s, n) => cut[n] > 0 && <g key={n}><path d={`M${pt(s.p.slice(0, cut[n] + 1))}`} stroke={s.c} strokeWidth={s.w} opacity={0.9} /><path d={`M${pt(s.p.slice(0, cut[n] + 1))}`} stroke="#fff" strokeWidth={s.w * 0.18} opacity={0.3} transform={`translate(${-s.w * 0.2} ${-s.w * 0.15})`} /></g>)}</g>
{er > 0 && er < 1 && <g transform={`translate(${ex} ${520 + Math.sin(er * 40) * 330})`}><rect x={-60} y={-110} width={120} height={220} rx={18} fill="#4a555e" opacity={0.3} transform="translate(10 14)" /><rect x={-60} y={-110} width={120} height={220} rx={18} fill="#3c4a8a" /><rect x={28} y={-110} width={32} height={220} rx={12} fill="#e9dfcf" /></g>}
<g transform={`translate(${px} ${py - dn * 14}) rotate(${34 + wave(t, 9) * 3})`}><path d="M6 8L70 -250H110L40 20Z" fill="#4a555e" opacity={0.18} transform="translate(26 20)" /><path d="M-7 -4L0 6L7 -4L12 -34H-12Z" fill={pc} /><path d="M-22 -34H22L28 -76H-28Z" fill="#2b3138" /><rect x={-30} y={-330} width={60} height={256} rx={14} fill="#fff" stroke="#c3ced3" strokeWidth={3} /><rect x={-30} y={-210} width={60} height={70} fill={pc} /><rect x={-30} y={-344} width={60} height={50} rx={14} fill={pc} /><path d="M-18 -290V-90" stroke="#dfe5e9" strokeWidth={9} /></g>
<rect x={620} y={996} width={700} height={34} rx={10} fill="#8d99a1" />{[['#e0403a', 700], ['#1f9c5a', 860], ['#1f5fd0', 1020]].map(([c, x]: any) => <g key={c}><rect x={x} y={974} width={130} height={24} rx={9} fill="#fff" /><rect x={x + 92} y={974} width={38} height={24} rx={9} fill={c} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
