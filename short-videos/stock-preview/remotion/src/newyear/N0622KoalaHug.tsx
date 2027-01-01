import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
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
const KO = [[60, 330, 1], [300, 250, -1], [34, 360, 1], [300, 350, -1]];
const Koala = ({t, p, f}: any) => { const b = cl(pulse(t, md(p + 0.3), 0.014) + pulse(t, md(p + 0.82), 0.014)), h = wave(t, 1, p) * 9; return <g transform={`scale(${f} 1)`}>
  <ellipse cx={0} cy={60} rx={74} ry={92} fill="url(#k)" /><ellipse cx={20} cy={126} rx={40} ry={26} fill="url(#k)" transform="rotate(-20 20 126)" /><g transform={`rotate(${h}) translate(0 ${wave(t, 2, p) * 4})`}>{[-1, 1].map((s) => <g key={s} transform={`translate(${s * 76} -70) rotate(${s * (8 + 12 * pulse(t * 3, md(p * 3), 0.1))})`}><circle r={50} fill="url(#k)" /><circle r={30} cx={s * 2} cy={4} fill="#f3d9d2" />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={s * 40 * Math.cos(i * 0.5 - 1)} cy={44 * Math.sin(i * 0.5 - 1)} r={13} fill="#aeb6bd" />)}</g>)}<ellipse cy={-30} rx={92} ry={80} fill="url(#k)" /><ellipse cx={6} cy={-18} rx={20} ry={32} fill="#2d2a2e" /><ellipse cx={1} cy={-32} rx={7} ry={9} fill="#fff" opacity={0.35} />{[-36, 46].map((x) => <g key={x}><ellipse cx={x} cy={-38} rx={9.5} ry={10 * (1 - 0.9 * b)} fill="#1f1c20" />{b < 0.5 && <circle cx={x + 3} cy={-42} r={3.4} fill="#fff" />}</g>)}<ellipse cx={-48} cy={-8} rx={15} ry={9} fill="#e9a79e" opacity={0.7} /><ellipse cx={58} cy={-8} rx={15} ry={9} fill="#e9a79e" opacity={0.7} /><path d="M-10 22q14 12 30 0" stroke="#2d2a2e" strokeWidth={5} fill="none" strokeLinecap="round" /></g>
  {[[44, 20], [40, 84]].map(([x, y], i) => <g key={i}><path d={`M${x - 30} ${y}Q${x + 20} ${y - 26} ${x + 66} ${y - 6}`} stroke="#8f99a3" strokeWidth={34} strokeLinecap="round" fill="none" />{[0, 1, 2].map((k) => <path key={k} d={`M${x + 64} ${y - 16 + k * 10}h14`} stroke="#3b3a40" strokeWidth={6} strokeLinecap="round" />)}</g>)}</g>; };
/** Koala tanah liat memeluk tunggul pokok berbentuk 2028, telinga dan kepala bergerak. */
export const N0622KoalaHug: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#c3d3bd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.5" cy="0.3" r="0.9"><stop offset="0" stopColor="#eef3dd" /><stop offset="1" stopColor="#a3bda3" /></radialGradient><radialGradient id="k" cx="0.35" cy="0.25" r="0.9"><stop offset="0" stopColor="#c8cfd6" /><stop offset="0.7" stopColor="#929ca6" /><stop offset="1" stopColor="#69737e" /></radialGradient><linearGradient id="w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f0dcc0" /><stop offset="0.5" stopColor="#d9b48c" /><stop offset="1" stopColor="#a67a55" /></linearGradient><radialGradient id="l" cx="0.3" cy="0.3" r="0.9"><stop offset="0" stopColor="#a8cba4" /><stop offset="1" stopColor="#5c8a6c" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" />
{Array.from({length: 12}, (_, i) => <rect key={i} x={i * 170 - 20 + (i % 3) * 20} y={-20} width={40 + (i % 4) * 16} height={940} rx={20} fill={i % 2 ? '#b5c9b2' : '#a6bea6'} />)}
<ellipse cx={960} cy={980} rx={1200} ry={150} fill="#8fae86" /><ellipse cx={960} cy={1010} rx={1200} ry={130} fill="#a4c096" />
{YR.map((d, n) => <g key={n} transform={`translate(${265 + n * 375} 250)`}><ellipse cx={125} cy={690} rx={180} ry={26} fill="#5f7d5b" opacity={0.5} /><path d="M86 420L66 690H186L166 420Z" fill="url(#w)" /><path d="M66 690q-30 4 -50 16h220q-20 -12 -50 -16z" fill="#a67a55" /><g transform="scale(2.5)" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={DP[d]} stroke="#7a5638" strokeWidth={41} transform="translate(3 4)" /><path d={DP[d]} stroke="#d9b48c" strokeWidth={39} /><path d={DP[d]} stroke="#f0dcc0" strokeWidth={14} transform="translate(-6 -6)" opacity={0.8} />{dig(d, 12).map(([x, y], i) => <path key={i} d={`M${x - 8} ${y + 2}q8 -5 15 0`} stroke="#a67a55" strokeWidth={2.6} />)}</g>
  <g transform={`translate(${KO[n][0]} ${KO[n][1] + wave(t, 1, n * 0.25) * 22}) scale(0.94)`}><Koala t={t} p={n * 0.23} f={KO[n][2]} /></g></g>)}
{Array.from({length: 18}, (_, i) => <g key={i} transform={`translate(${i * 116 - 20} ${-10 + (i % 3) * 16}) rotate(${70 + (i * 41) % 50 + wave(t, 2, i * 0.11) * 8})`}><path d="M0 0Q90 -46 200 0Q90 30 0 0Z" fill="url(#l)" /><path d="M0 0H180" stroke="#466f56" strokeWidth={4} opacity={0.5} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
