import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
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
/** Garis tengah digit bulat, kotak 100×160. */
const DP: Record<number, string> = {2: 'M7 46C7 -16 93 -16 93 44C93 82 48 112 6 160H97', 0: 'M50 0C80 0 94 34 94 80S80 160 50 160S6 126 6 80S20 0 50 0Z', 8: 'M50 74C26 74 13 58 13 37S27 0 50 0S87 16 87 37S74 74 50 74C22 74 6 93 6 117S24 160 50 160S94 141 94 117S78 74 50 74Z'};
const YR = [2, 0, 2, 8];
const Ant = ({p, t, s = 1, f = 1}: any) => <g transform={`scale(${s * f} ${s})`}>{[-22, 0, 22].map((x, i) => [1, -1].map((k) => { const w = wave(t, 20, p + i * 0.33 + (k > 0 ? 0.5 : 0)) * 11; return <path key={i + '' + k} d={`M${x * 0.5} 0L${x * 1.5 + w * 0.6} ${-16 + k * 2}L${x * 2 + w} 28`} stroke={k > 0 ? '#1f1512' : '#3a2620'} strokeWidth={4.5} fill="none" strokeLinejoin="round" strokeLinecap="round" />; }))}<ellipse cx={-42} cy={-8} rx={28} ry={19} fill="#1f1512" /><ellipse cx={0} cy={-6} rx={19} ry={12} fill="#1f1512" /><circle cx={32} cy={-12} r={17} fill="#1f1512" /><path d="M42 -24q12 -18 26 -16M38 -26q4 -20 16 -24" stroke="#1f1512" strokeWidth={4} fill="none" strokeLinecap="round" /><ellipse cx={-48} cy={-15} rx={9} ry={5} fill="#fff" opacity={0.3} /><circle cx={38} cy={-15} r={3.5} fill="#fff" /></g>;
const CH = YR.map((d, n) => dig(d, 16).filter((_, i) => i % 2 === 0).map(([x, y], i) => [x + ((i * 7 + n) % 9) - 4, y + ((i * 5) % 9) - 4]));
/** Barisan semut mengangkut serpihan biskut berbentuk 2028 merentas kain piknik berpetak. */
export const N0616AntCrumbs: React.FC = () => {
  const t = useT();
  const off = 140 + 2480 * t;
  return (
    <AbsoluteFill style={{background: '#fff6e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="p" width="240" height="240" patternUnits="userSpaceOnUse" patternTransform="translate(0 30)"><rect width="240" height="240" fill="#fff6e6" /><rect width="120" height="240" fill="#e5383b" opacity="0.5" /><rect width="240" height="120" fill="#e5383b" opacity="0.5" /><path d="M0 60H240M0 180H240M60 0V240M180 0V240" stroke="#fff" strokeWidth="2" opacity="0.5" /></pattern><linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.28" /><stop offset="1" stopColor="#5a0d0d" stopOpacity="0.3" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#p)" /><rect width={W} height={H} fill="url(#s)" />
{Array.from({length: 26}, (_, i) => <path key={i} d={`M${(i * 311) % 1900} ${(i * 173) % 1060}l10 -6l8 8l-9 8z`} fill="#c98742" />)}
{[250, 960].map((y, row) => <g key={row}>{Array.from({length: 9}, (_, i) => { const x = md(i * 275 + (row ? -1 : 1) * t * 275 * 6, 2475) - 250; return <g key={i} transform={`translate(${x} ${y + 30})`}><ellipse cx={4} cy={32} rx={60} ry={8} fill="#7c1518" opacity={0.3} /><Ant p={i * 0.21} t={t} f={row ? -1 : 1} s={1.1} /></g>; })}</g>)}
<g transform="translate(1720 150)"><circle r={260} fill="#7c1518" opacity={0.25} cx={14} cy={20} /><circle r={250} fill="#f7f9fb" /><circle r={180} fill="#e6edf2" />{[[-60, -40, 20], [60, 30, 70], [-20, 80, 140]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><circle r={80} fill="#9c5f2a" cx={4} cy={6} /><circle r={78} fill="#d6964f" />{[[0, 0], [30, 30], [-36, 20], [20, -40], [-26, -34]].map(([a1, b1], k) => <circle key={k} cx={a1} cy={b1} r={11} fill="#4a2512" />)}</g>)}</g>
{YR.map((d, n) => { const x = md(off + (3 - n) * -410 + 1500, 2480) - 340, b = Math.abs(wave(t, 20, n * 0.2)) * 7, e = 1; return <g key={n} transform={`translate(${x} 800)`}><ellipse cx={130} cy={42} rx={190} ry={14} fill="#7c1518" opacity={0.35} />{[-10, 130, 262].map((q, i) => <g key={i} transform={`translate(${q} 10)`}><Ant p={n * 0.3 + i * 0.37} t={t} s={1.35} /></g>)}
  <g transform={`translate(0 ${-448 - b}) rotate(${wave(t, 10, n * 0.3) * 1.4} 130 430) scale(2.55)`}><path d={DP[d]} fill="none" stroke="#7a4217" strokeWidth={43} strokeLinecap="round" strokeLinejoin="round" transform="translate(3 4)" /><path d={DP[d]} fill="none" stroke="#dfa055" strokeWidth={40} strokeLinecap="round" strokeLinejoin="round" /><path d={DP[d]} fill="none" stroke="#f3c484" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" opacity={0.6} transform="translate(-3 -4)" />{CH[n].map(([a, c], i) => <g key={i}><ellipse cx={a} cy={c} rx={7} ry={6} fill="#4a2512" /><circle cx={a - 2} cy={c - 2} r={1.6} fill="#a9744a" /></g>)}</g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
