import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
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
const r = mulberry32(650);
const D = Array.from({length: 340}, () => [r() * W, r() * H, r() * 2.4, r()]);
const PW = YR.map((d) => dig(d, 90).map(([x, y]) => [x + (r() - 0.5) * 3.4, y + (r() - 0.5) * 3.4]));
const BU = [[300, 250, 0, '#ffd8a0', 170], [720, 200, 0.4, '#ffaec4', 150], [1230, 230, 0.2, '#a8e4ff', 170], [1660, 210, 0.65, '#c8f0b0', 160], [960, 300, 0.8, '#ffe98a', 130]] as [number, number, number, string, number][];
const Ck = ({d, c = '#f4f1e8', w = 9}: any) => <><path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.75} /><path d={d} stroke="#20262b" strokeWidth={w * 0.5} strokeDasharray="1 11" fill="none" strokeLinecap="round" opacity={0.55} transform="translate(1.5 1)" /></>;
const Cat = ({t, p, f, c}: any) => <g transform={`scale(${f} 1)`}><path d="M-120 0C-130 -150 -80 -230 -40 -270C-60 -330 -40 -380 -34 -420L0 -384H50L88 -420C94 -370 104 -330 84 -276C130 -220 150 -140 130 0Z" fill="#15191d" stroke={c} strokeWidth={8} strokeLinejoin="round" opacity={0.96} /><path d={Array.from({length: 24}, (_, i) => `M${-96 + i * 9} ${-20 - (i % 4) * 9}l${14} ${-90 - (i % 5) * 22}`).join('')} stroke={c} strokeWidth={4} opacity={0.3} /><path d="M-16 -300l20 -16M30 -314l26 14M-4 -270l44 -2" stroke={c} strokeWidth={5} opacity={0.5} strokeLinecap="round" /><path d={`M110 -20C200 -20 ${230 + wave(t, 2, p) * 40} 40 ${220 + wave(t, 2, p) * 20} 110C${216 + wave(t, 2, p - 0.12) * 50} 160 ${180 + wave(t, 2, p - 0.2) * 70} 180 ${160 + wave(t, 2, p - 0.25) * 90} 170`} stroke={c} strokeWidth={40} fill="none" strokeLinecap="round" /><path d={`M110 -20C200 -20 ${230 + wave(t, 2, p) * 40} 40 ${220 + wave(t, 2, p) * 20} 110C${216 + wave(t, 2, p - 0.12) * 50} 160 ${180 + wave(t, 2, p - 0.2) * 70} 180 ${160 + wave(t, 2, p - 0.25) * 90} 170`} stroke="#15191d" strokeWidth={26} fill="none" strokeLinecap="round" /></g>;
/** Dua kucing di ambang tingkap melihat bunga api dan angka beku 2028, lukisan kapur. */
export const N0650WindowCats: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#20262b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<rect width={W} height={H} fill="#20262b" />{D.map(([x, y, q, p], i) => <circle key={i} cx={x} cy={y} r={q} fill="#fff" opacity={0.1 + p * 0.16} />)}{Array.from({length: 12}, (_, i) => <path key={i} d={`M${(i * 317) % 1700} ${(i * 211) % 1000}q180 -40 360 10`} stroke="#fff" strokeWidth={40} opacity={0.02} fill="none" />)}
{BU.map(([x, y, p, c, R], n) => { const u = md(t * 2 + p), q = 1 - (1 - u) ** 3; return <g key={n} transform={`translate(${x} ${y})`} opacity={cl((1 - u) * 2)}>{Array.from({length: 18}, (_, i) => { const a = (i / 18) * TAU, k = R * q * (i % 2 ? 1 : 0.72); return <path key={i} d={`M${Math.cos(a) * k * 0.45} ${Math.sin(a) * k * 0.45 + u * 10}L${Math.cos(a) * k} ${Math.sin(a) * k + u * u * 26}`} stroke={c} strokeWidth={8} strokeLinecap="round" strokeDasharray="13 9" />; })}</g>; })}
<Ck d="M90 700V590h60v-50h70v70h90v-90l50 -44l50 44v120h80v-60h120v80M1180 690V590h90v-70h80v50h70v-120l40 -50l40 50v160h100v-80h110v110" c="#9fb4c4" w={6} />{Array.from({length: 16}, (_, i) => <rect key={i} x={(i < 8 ? 110 : 1200) + (i % 8) * 68} y={630 + (i % 3) * 20} width={14} height={18} fill="#ffe98a" opacity={0.5 + 0.3 * wave(t, 2, i * 0.3)} />)}
{YR.map((d, n) => <g key={n} transform={`translate(${360 + n * 325} 130) scale(2.1)`} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${pt(PW[n])}${n % 2 ? 'Z' : ''}`} stroke="#e8f7ff" strokeWidth={24} opacity={0.8} /><path d={`M${pt(PW[n])}`} stroke="#20262b" strokeWidth={16} strokeDasharray="0.6 5.4" opacity={0.35} /><path d={`M${pt(PW[n])}`} stroke="#fff" strokeWidth={8} pathLength={100} strokeDasharray="9 16" strokeDashoffset={-t * 50} />{dig(d, 15).map(([x, y], i) => { const a = i * 2.3; return <path key={i} d={`M${x + Math.cos(a) * 14} ${y + Math.sin(a) * 14}l${Math.cos(a) * 11} ${Math.sin(a) * 11}m0 0l${Math.cos(a + 2.4) * 5} ${Math.sin(a + 2.4) * 5}m${-Math.cos(a + 2.4) * 5} ${-Math.sin(a + 2.4) * 5}l${Math.cos(a - 2.4) * 5} ${Math.sin(a - 2.4) * 5}`} stroke="#bfe6ff" strokeWidth={2.6} opacity={0.6 + 0.4 * wave(t, 3, i * 0.13)} />; })}</g>)}
<Ck d="M46 40H1874V850H46ZM76 70H1844V820H76ZM960 70V820" w={13} /><Ck d="M10 860H1910V910H10Z" w={13} /><path d={Array.from({length: 60}, (_, i) => `M${30 + i * 32} 900l20 -32`).join('')} stroke="#f4f1e8" strokeWidth={4} opacity={0.3} />
<g transform="translate(620 866) scale(0.84)"><Cat t={t} p={0} f={-1} c="#ffb98a" /></g><g transform="translate(1290 866) scale(0.74)"><Cat t={t} p={0.3} f={1} c="#c8d4ff" /></g>
<g transform="translate(1690 862)"><Ck d="M-60 0L-76 -110H76L60 0ZM-84 -110H84V-136H-84Z" c="#ff9a80" />{[-50, -18, 16, 48].map((a, i) => <g key={a} transform={`translate(0 -136) rotate(${a + wave(t, 1, i * 0.2) * 4})`}><Ck d="M0 0Q-30 -60 0 -120Q30 -60 0 0M0 0V-96" c="#a8e0a0" w={6} /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
