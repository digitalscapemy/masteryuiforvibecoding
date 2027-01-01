import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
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
const r = mulberry32(644);
const C = [['#2f8f5b', '#f4d35e', '#16452e'], ['#e0e2c8', '#c2392b', '#5c6a4a'], ['#2b6fa8', '#ffb03a', '#123556'], ['#8b3fa0', '#7fe0c0', '#3c1550']];
const ZE = (() => { const P = dig(0, 60); return P.slice(1, 58); })(), EI = (() => { const P = dig(8, 80); return P.slice(1, 79); })(), TW = dig(2, 54);
const SN = [TW.slice().reverse(), ZE, TW.slice().reverse(), EI];
const ROCK = Array.from({length: 46}, () => [r() * W, r() * H, 8 + r() * 30, r()]);
/** Ular bercorak berbaring dalam bentuk 2028 dengan corak sisik mengalir, pandangan atas. */
export const N0644SnakeCoils: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#c65a34'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stopColor="#e98a58" /><stop offset="1" stopColor="#b04a28" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{Array.from({length: 26}, (_, i) => <path key={i} d={`M-20 ${i * 44}Q480 ${i * 44 - 34 + (i % 3) * 20} 960 ${i * 44 + 8}T1940 ${i * 44}`} stroke="#a24324" strokeWidth={5} fill="none" opacity={0.35} />)}
{ROCK.map(([x, y, q, k], i) => <g key={i}><ellipse cx={x + 5} cy={y + 7} rx={q} ry={q * 0.7} fill="#6b2712" opacity={0.4} /><ellipse cx={x} cy={y} rx={q} ry={q * 0.7} fill={k > 0.5 ? '#d9946a' : '#9c5232'} /></g>)}
{SN.map((P, n) => { const B = P.map(([x, y], i) => { const v = i / (P.length - 1); return [x + Math.sin(TAU * (t * 2 - v * 2)) * 2.4, y + Math.cos(TAU * (t * 2 - v * 2)) * 1.6]; }), L = B.length, hd = B[L - 1], h0 = B[L - 4], an = (Math.atan2(hd[1] - h0[1], hd[0] - h0[0]) * 180) / Math.PI, tg = cl(pulse(t * 2, n * 0.23, 0.05) * 1.2), d = `M${pt(B)}`; return <g key={n} transform={`translate(${280 + n * 380} ${210}) scale(2.45 3.0)`} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#5c1f0c" strokeWidth={33} opacity={0.4} transform="translate(5 6)" />
  {B.slice(0, 8).map((q, i) => i < 7 && <path key={i} d={`M${q[0]} ${q[1]}L${B[i + 1][0]} ${B[i + 1][1]}`} stroke={C[n][2]} strokeWidth={6 + i * 3.4} />)}<path d={`M${pt(B.slice(7))}`} stroke={C[n][2]} strokeWidth={31} /><path d={`M${pt(B.slice(6))}`} stroke={C[n][0]} strokeWidth={26} /><path d={`M${pt(B.slice(5))}`} stroke={C[n][1]} strokeWidth={17} pathLength={120} strokeDasharray="0.1 8" strokeDashoffset={-t * 16.2} /><path d={`M${pt(B.slice(5))}`} stroke={C[n][2]} strokeWidth={9} pathLength={120} strokeDasharray="0.1 8" strokeDashoffset={-t * 16.2} /><path d={`M${pt(B.slice(5))}`} stroke="#fff" strokeWidth={3} opacity={0.3} transform="translate(-6 -6)" />
  <g transform={`translate(${hd[0]} ${hd[1]}) scale(${1} ${0.82}) rotate(${an})`}><path d={`M20 0H${26 + tg * 18}l10 -6M${26 + tg * 18} 0l10 6`} stroke="#ff2f4a" strokeWidth={2.6} opacity={tg > 0.1 ? 1 : 0} /><path d="M-16 -15C4 -22 26 -12 27 0C26 12 4 22 -16 15Z" fill={C[n][0]} stroke={C[n][2]} strokeWidth={2.4} /><circle cx={9} cy={-10} r={3.8} fill="#ffe27a" /><circle cx={9} cy={10} r={3.8} fill="#ffe27a" /><path d="M9 -13v6M9 7v6" stroke="#111" strokeWidth={2} /></g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
