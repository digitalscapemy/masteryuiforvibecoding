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
const along = (P: number[][], u: number) => { const q = Math.max(0, Math.min(0.99999, u)) * (P.length - 1), i = Math.floor(q), v = q - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * v, P[i][1] + (P[i + 1][1] - P[i][1]) * v]; };
const LINE = (() => { const o: number[][] = []; [2, 0, 2, 8].forEach((d, n) => { const q = d === 2 ? dig(2, 90) : d === 0 ? dig(0, 110).concat([dig(0, 110)[0]]).reverse().map((p) => p) : dig(8, 140).concat([dig(8, 140)[0]]); const a = q.map(([x, y]) => [250 + n * 370 + x * 2.3, 250 + y * 2.3]); if (o.length) { const p = o[o.length - 1], e = a[0]; for (let i = 1; i < 24; i++) { const u = i / 24, s = u * u * (3 - 2 * u); o.push([p[0] + (e[0] - p[0]) * u, p[1] + (e[1] - p[1]) * s + Math.sin(u * Math.PI) * 46]); } } o.push(...a); }); return o; })();
const M = LINE.length;
/** Anak kucing mengejar bebola benang yang talinya menulis 2028 kemudian tergulung semula. */
export const N0603KittenYarn: React.FC = () => {
  const t = useT();
  const T = md(t + 0.56), h = ss(0.02, 0.5, T), q = ss(0.66, 0.98, T), a = Math.floor(q * (M - 1)), b = Math.max(a + 1, Math.floor(h * (M - 1)));
  const [bx, by] = along(LINE, q > 0 ? q : h), roll = (q > 0 ? q * 9 : h * 9) * 360, vis = cl(Math.min(T, 1 - T) * 40);
  const kx = -140 + 1760 * (T < 0.58 ? ss(0.04, 0.54, T) : 1 - ss(0.68, 1, T)), face = T > 0.6 ? -1 : 1, run = cl(Math.max((0.56 - T) * 25, (T - 0.66) * 25)), L = (p: number) => wave(t, 24, p) * 30 * run, hop = Math.abs(wave(t, 12)) * 16 * run;
  return (
    <AbsoluteFill style={{background: '#fbf3e4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="d" width="48" height="48" patternUnits="userSpaceOnUse"><circle cx={24} cy={24} r={2.4} fill="#e6d8bd" /></pattern></defs>
<rect width={W} height={H} fill="url(#d)" /><path d="M0 930H1920V1080H0Z" fill="#f1e2c6" /><path d="M0 930H1920" stroke="#2b2b33" strokeWidth={6} />
{b > a + 1 && <><path d={`M${pt(LINE.slice(a, b))}`} stroke="#e9b7a8" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(10 14)" opacity={0.6} /><path d={`M${pt(LINE.slice(a, b))}`} stroke="#d8394a" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={`M${pt(LINE.slice(a, b))}`} stroke="#ffb0ac" strokeWidth={5} strokeDasharray="10 13" fill="none" /></>}
<g transform={`translate(${bx} ${by}) scale(${vis}) rotate(${roll})`}><circle r={62} fill="#d8394a" stroke="#2b2b33" strokeWidth={6} /><path d="M-50 -24Q0 -60 50 -22M-58 0Q0 -38 58 4M-52 26Q0 -14 50 30M-20 -56Q-46 0 -14 58M10 -60Q-14 0 20 56" stroke="#ffb0ac" strokeWidth={6} fill="none" /></g>
<ellipse cx={kx} cy={946} rx={130} ry={12} fill="#d8c49c" />
<g transform={`translate(${kx} ${918 - hop}) scale(${face} 1)`} fill="#fff" stroke="#2b2b33" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
  <path d={`M-96 -70Q-170 -90 -160 -170Q${-150 + wave(t, 6) * 24} -210 ${-120 + wave(t, 6) * 30} -200`} fill="none" strokeWidth={24} /><path d={`M-96 -70Q-170 -90 -160 -170Q${-150 + wave(t, 6) * 24} -210 ${-120 + wave(t, 6) * 30} -200`} fill="none" stroke="#ffb45c" strokeWidth={12} />
  {[[-70, 0], [-40, 0.5], [44, 0.35], [74, 0.85]].map(([x, p], i) => <path key={i} d={`M${x} -40L${x + L(p)} 22h16`} fill="none" strokeWidth={22} />)}{[[-70, 0], [-40, 0.5], [44, 0.35], [74, 0.85]].map(([x, p], i) => <path key={i} d={`M${x} -40L${x + L(p)} 20h14`} fill="none" stroke="#ffb45c" strokeWidth={10} />)}
  <path d="M-104 -70C-104 -120 -40 -122 40 -114C100 -110 110 -60 86 -34C40 -14 -60 -14 -88 -34C-100 -44 -104 -56 -104 -70Z" fill="#ffb45c" /><path d="M-50 -116l8 34M-20 -118l6 36M10 -117l6 34" stroke="#c9702a" />
  <g transform={`translate(92 -112) rotate(${wave(t, 4) * 6})`}><path d="M-56 -20L-58 -84L-16 -52H20L62 -84L58 -20C66 50 -64 50 -56 -20Z" fill="#ffb45c" /><circle cx={-20} cy={-12} r={9} fill="#2b2b33" stroke="none" /><circle cx={28} cy={-12} r={9} fill="#2b2b33" stroke="none" /><path d="M-4 6h16l-8 9zM4 16q-10 14 -22 6M4 16q10 14 22 6" strokeWidth={5} fill="#e8687a" /><path d="M-30 12l-44 -8M-30 20l-42 8M40 12l44 -8M40 20l42 8" strokeWidth={3.5} /></g>
</g>
      </svg>
    </AbsoluteFill>
  );
};
