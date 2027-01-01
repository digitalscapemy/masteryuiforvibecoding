import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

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
const LINE = (() => { const o: number[][] = [[60, 930], [170, 860], [240, 900], [330, 800]]; const den: number[][] = []; for (let i = 0; i < 3; i++) for (let k = 0; k < 14; k++) den.push([o[i][0] + (o[i + 1][0] - o[i][0]) * k / 14, o[i][1] + (o[i + 1][1] - o[i][1]) * k / 14]); YR.forEach((d, n) => { const a = (d === 2 ? dig(2, 80) : d === 0 ? dig(0, 100).concat([dig(0, 1)[0]]).reverse() : dig(8, 130).concat([dig(8, 1)[0]])).map(([x, y]) => [330 + n * 320 + x * 2.05, 420 - n * 62 + y * 2.5]); const p = den[den.length - 1], e = a[0]; for (let i = 1; i < 24; i++) { const u = i / 24, s = u * u * (3 - 2 * u); den.push([p[0] + (e[0] - p[0]) * u, p[1] + (e[1] - p[1]) * s]); } den.push(...a); }); const l = den[den.length - 1]; [[1500, 330], [1580, 380], [1790, 120]].reduce((p, q) => { for (let k = 1; k <= 14; k++) den.push([p[0] + (q[0] - p[0]) * k / 14, p[1] + (q[1] - p[1]) * k / 14]); return q; }, l); return den; })();
const M = LINE.length;
/** Garis trend naik, membengkok menjadi 2028 dan berakhir dengan anak panah ke atas. */
export const N0702TrendLine: React.FC = () => {
  const t = useT();
  const T = md(t + 0.62), h = ss(0.02, 0.56, T), k = Math.max(2, Math.floor(h * (M - 1))), e = 1 - ss(0.88, 0.99, T), a = along(LINE, h), b = along(LINE, Math.max(0, h - 0.012)), an = (Math.atan2(a[1] - b[1], a[0] - b[0]) * 180) / Math.PI;
  return (
    <AbsoluteFill style={{background: '#ffffff'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="p" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M64 0H0V64" fill="none" stroke="#e1eeea" strokeWidth="3" /></pattern><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#19b27a" stopOpacity="0.2" /><stop offset="1" stopColor="#19b27a" stopOpacity="0" /></linearGradient></defs>
<rect width={W} height={H} fill="#fbfefc" /><rect width={W} height={H} fill="url(#p)" />{Array.from({length: 24}, (_, i) => { const q = 60 + i * 12 + ((i * 37) % 60) + wave(t, 2, i * 0.13) * 14; return <rect key={i} x={84 + i * 76} y={1000 - q} width={46} height={q} rx={6} fill={i % 3 ? '#cdeee0' : '#a5dfc8'} />; })}<path d="M60 60V1004H1860" stroke="#17402f" strokeWidth={9} fill="none" strokeLinecap="round" />
<g opacity={e}><path d={`M${pt(LINE.slice(0, k))}L${a[0]} 1000H60Z`} fill="url(#f)" /><path d={`M${pt(LINE.slice(0, k))}`} stroke="#0c6b48" strokeWidth={25} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.2} transform="translate(8 12)" /><path d={`M${pt(LINE.slice(0, k))}`} stroke="#19b27a" strokeWidth={25} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={`M${pt(LINE.slice(0, k))}`} stroke="#b8ffe0" strokeWidth={7} strokeDasharray="30 120" strokeDashoffset={-t * 1500} fill="none" strokeLinecap="round" />{[[60, 930], [170, 860], [240, 900]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={17} fill="#fff" stroke="#19b27a" strokeWidth={9} />)}<g transform={`translate(${a[0]} ${a[1]}) rotate(${an})`}>{h > 0.98 ? <path d="M-34 -56L62 0L-34 56Z" fill="#19b27a" stroke="#19b27a" strokeWidth={14} strokeLinejoin="round" /> : <><circle r={34 + 8 * wave(t, 12)} fill="#19b27a" opacity={0.25} /><circle r={23} fill="#fff" stroke="#19b27a" strokeWidth={10} /></>}</g></g>
      </svg>
    </AbsoluteFill>
  );
};
