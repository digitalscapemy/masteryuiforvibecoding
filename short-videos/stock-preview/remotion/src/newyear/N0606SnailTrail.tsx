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
const r = mulberry32(606);
const PTH = YR.map((d, n) => dig(d, 120).map(([x, y]) => [300 + n * 345 + x * 2.25, 230 + y * 2.25]));
const DEW = Array.from({length: 54}, () => [r() * W, r() * H, 5 + r() ** 3 * 34, r()]);
/** Siput merayap meninggalkan jejak lendir perak berbentuk 2028 pada daun berembun waktu malam. */
export const N0606SnailTrail: React.FC = () => {
  const t = useT();
  const T = md(t + 0.62), sx = -260 + 2440 * T, sy = 800 - 30 * Math.sin(T * TAU), sq = wave(t, 8);
  return (
    <AbsoluteFill style={{background: '#0e2a1c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2f7a46" /><stop offset="0.5" stopColor="#1b5433" /><stop offset="1" stopColor="#0b2a1c" /></linearGradient><radialGradient id="m" cx="0.22" cy="0.1" r="0.8"><stop offset="0" stopColor="#d8fff0" stopOpacity="0.4" /><stop offset="1" stopColor="#d8fff0" stopOpacity="0" /></radialGradient><radialGradient id="dw" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stopColor="#fff" stopOpacity="0.9" /><stop offset="0.3" stopColor="#c8f5da" stopOpacity="0.35" /><stop offset="0.85" stopColor="#0d3320" stopOpacity="0.45" /><stop offset="1" stopColor="#dfffee" stopOpacity="0.8" /></radialGradient><radialGradient id="sh" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor="#ffd9a0" /><stop offset="0.5" stopColor="#c8753a" /><stop offset="1" stopColor="#5a2714" /></radialGradient><linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2d9b4" /><stop offset="1" stopColor="#9a7350" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" />
<path d="M-20 905Q960 850 1940 905" stroke="#57a86a" strokeWidth={26} fill="none" /><path d="M-20 895Q960 840 1940 895" stroke="#a6dfa6" strokeWidth={5} fill="none" opacity={0.6} />
{Array.from({length: 14}, (_, i) => <path key={i} d={`M${i * 160 - 120} 890Q${i * 160 + 60} 500 ${i * 160 + 380} -20M${i * 160 - 120} 900Q${i * 160 + 40} 1000 ${i * 160 + 110} 1100`} stroke="#4b9a60" strokeWidth={7} fill="none" opacity={0.55} />)}
{Array.from({length: 70}, (_, i) => <path key={i} d={`M${(i * 211) % 1920} ${(i * 97) % 1080}q40 -18 76 -6`} stroke="#3c8452" strokeWidth={3} fill="none" opacity={0.5} />)}
<rect width={W} height={H} fill="url(#m)" />
{PTH.map((P, n) => { const a = P.map((p) => p); return <g key={n} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${pt(a)}${n % 2 ? 'Z' : ''}`} stroke="#062014" strokeWidth={62} opacity={0.5} transform="translate(5 8)" /><path d={`M${pt(a)}${n % 2 ? 'Z' : ''}`} stroke="#9fd6c4" strokeWidth={56} opacity={0.85} /><path d={`M${pt(a)}${n % 2 ? 'Z' : ''}`} stroke="#e6fff6" strokeWidth={34} opacity={0.75} />
  <path d={`M${pt(a)}`} stroke="#fff" strokeWidth={15} pathLength={100} strokeDasharray="7 18" strokeDashoffset={-t * 50} /><path d={`M${pt(a)}`} stroke="#b7c8ff" strokeWidth={6} pathLength={100} strokeDasharray="3 9.5" strokeDashoffset={t * 25} transform="translate(-12 -12)" opacity={0.9} /></g>; })}
<path d={`M-20 838L${sx - 60} ${sy + 42}`} stroke="#d9fff2" strokeWidth={22} strokeLinecap="round" opacity={0.5 * cl((1 - T) * 8)} />
{DEW.map(([x, y, q, p], i) => <g key={i} transform={`translate(${x} ${y}) scale(${1 + 0.05 * wave(t, 2, p)})`}><ellipse cx={q * 0.2} cy={q * 0.35} rx={q} ry={q * 0.9} fill="#04170d" opacity={0.4} /><circle r={q} fill="url(#dw)" /><circle cx={-q * 0.35} cy={-q * 0.4} r={q * (0.14 + 0.08 * wave(t, 3, p))} fill="#fff" /></g>)}
<g transform={`translate(${sx} ${sy})`}><ellipse cx={10} cy={62} rx={220 + sq * 12} ry={16} fill="#04170d" opacity={0.55} />
  <path d={`M${-210 - sq * 12} 54C-120 20 -60 10 40 14C120 16 150 -10 168 -60C190 -100 250 -90 250 -40C250 10 230 54 ${200 + sq * 10} 58Z`} fill="url(#bd)" />{[[196, -84, 180 + wave(t, 3) * 12, -170], [226, -84, 262 + wave(t, 3, 0.2) * 12, -166]].map(([a, b, c, d], i) => <g key={i}><path d={`M${a} ${b}Q${a} -130 ${c} ${d}`} stroke="#e3c398" strokeWidth={13} fill="none" strokeLinecap="round" /><circle cx={c} cy={d} r={13} fill="#2a1a10" /><circle cx={c + 4} cy={d - 4} r={4} fill="#fff" /></g>)}<path d="M236 -20l26 12M236 -8l22 20" stroke="#c79f74" strokeWidth={8} strokeLinecap="round" />
  <g transform={`translate(-10 -80) rotate(${sq * 2})`}><circle r={124} fill="url(#sh)" /><path d={`M${pt(Array.from({length: 90}, (_, i) => { const a = i * 0.21, q = 8 + i * 1.28; return [Math.cos(a) * q, Math.sin(a) * q]; }))}`} stroke="#4a1d0e" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M-80 -66Q-40 -106 10 -106" stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.6} /></g></g>
      </svg>
    </AbsoluteFill>
  );
};
