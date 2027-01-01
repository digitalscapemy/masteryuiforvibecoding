import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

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
const LINE = (() => { const o: number[][] = []; for (let i = 0; i < 24; i++) o.push([-120 + i * 17, 640 - Math.sin(i / 23 * 1.5) * 320]); YR.forEach((d, n) => { const a = (d === 2 ? dig(2, 80) : d === 0 ? dig(0, 100).concat([dig(0, 1)[0]]).reverse() : dig(8, 130).concat([dig(8, 1)[0]])).map(([x, y]) => [290 + n * 365 + x * 2.3, 250 + y * 2.9]); if (n) { const p = o[o.length - 1], e = a[0]; for (let i = 1; i < 26; i++) { const u = i / 26, s = u * u * (3 - 2 * u); o.push([p[0] + (e[0] - p[0]) * u, p[1] + (e[1] - p[1]) * s + Math.sin(u * Math.PI) * 40]); } } else o.length = 24; o.push(...a); }); const l = o[o.length - 1]; for (let i = 1; i < 40; i++) o.push([l[0] + i * 17, l[1] - Math.sin(i / 16) * 150]); const L = [0]; for (let i = 1; i < o.length; i++) L.push(L[i - 1] + Math.hypot(o[i][0] - o[i - 1][0], o[i][1] - o[i - 1][1])); const N = 700, T = L[L.length - 1]; let i = 1; return Array.from({length: N}, (_, k) => { const q = (T * k) / (N - 1); while (i < o.length - 1 && L[i] < q) i++; const v = (q - L[i - 1]) / (L[i] - L[i - 1] || 1); return [o[i - 1][0] + (o[i][0] - o[i - 1][0]) * v, o[i - 1][1] + (o[i][1] - o[i - 1][1]) * v]; }); })();
/** Kapal terbang kertas menulis 2028 dengan garis putus-putus di kertas grid. */
export const N0672PaperPlanePath: React.FC = () => {
  const t = useT();
  const T = md(t + 0.68), h = cl(T / 0.66), k = Math.floor(h * 699), a = along(LINE, h), b = along(LINE, Math.min(1, h + 0.006)), c = along(LINE, Math.max(0, h - 0.006)), an = Math.atan2(b[1] - c[1], b[0] - c[0]), er = ss(0.86, 1, T), fl = Math.cos(an) < 0 ? -1 : 1;
  return (
    <AbsoluteFill style={{background: '#fbfbf7'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="g" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#c9dcea" strokeWidth="2" /></pattern></defs>
<rect width={W} height={H} fill="url(#g)" /><path d="M150 0V1080" stroke="#f2a7a0" strokeWidth={5} />{[140, 420, 700, 980].map((y) => <g key={y}><circle cx={72} cy={y} r={24} fill="#dfe6ea" /><circle cx={72} cy={y} r={24} fill="none" stroke="#b9c8d2" strokeWidth={4} /></g>)}
<g stroke="#1f3658" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.85}>{[[330, 130, 1], [1500, 110, 1.3], [1000, 950, 1.1], [1720, 900, 0.8]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + wave(t, 1, i * 0.27) * 24} ${y}) scale(${s})`} d="M-70 30Q-90 -6 -50 -10Q-40 -50 0 -36Q40 -60 56 -14Q90 -10 74 30Z" fill="#fff" />)}<path d="M240 960q30 -40 60 0t60 0t60 0M1300 1000l20 -34l20 34zM1380 1000l20 -34l20 34z" /></g>
<g stroke="#1f3658" fill="none" strokeLinecap="round"><path d="M1740 190m-50 0a50 50 0 1 0 100 0a50 50 0 1 0 -100 0" strokeWidth={6} fill="#ffe08a" />{Array.from({length: 10}, (_, i) => <path key={i} d="M0 -66V-88" strokeWidth={6} transform={`translate(1740 190) rotate(${i * 36 + t * 36})`} />)}</g>
{k > 3 && <g opacity={1 - er}><path d={`M${pt(LINE.slice(0, k))}`} stroke="#8fc4ff" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.35} /><path d={`M${pt(LINE.slice(0, k))}`} stroke="#1f3658" strokeWidth={13} strokeDasharray="26 20" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
<g transform={`translate(${a[0]} ${a[1]}) rotate(${(an * 180) / Math.PI}) scale(1.25 ${fl * 1.25})`} opacity={h < 1 ? 1 : 0} stroke="#1f3658" strokeWidth={5.5} strokeLinejoin="round"><path d="M70 0L-60 -50L-34 -4Z" fill="#fff" /><path d="M70 0L-34 -4L-44 42L-14 12Z" fill="#cfe2f4" /><path d="M70 0L-14 12L-56 30L-34 -4Z" fill="#fff" /><path d="M70 0L-34 -4" /></g>
      </svg>
    </AbsoluteFill>
  );
};
