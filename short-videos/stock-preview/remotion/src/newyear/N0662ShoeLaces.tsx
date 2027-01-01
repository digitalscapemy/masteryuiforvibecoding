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
const LINE = (() => { const o: number[][] = []; const add = (a: number[][]) => { if (o.length) { const p = o[o.length - 1], e = a[0]; for (let i = 1; i < 26; i++) { const u = i / 26, s = u * u * (3 - 2 * u); o.push([p[0] + (e[0] - p[0]) * u, p[1] + (e[1] - p[1]) * s + Math.sin(u * Math.PI) * 50]); } } o.push(...a); }; YR.forEach((d, n) => { const a = d === 2 ? dig(2, 80) : d === 0 ? dig(0, 100).concat([dig(0, 1)[0]]) : dig(8, 130).concat([dig(8, 1)[0]]); add(a.map(([x, y]) => [150 + n * 335 + x * 2.25, 300 + y * 2.9])); }); const l = o[o.length - 1]; for (let i = 1; i < 36; i++) o.push([l[0] + i * 9, l[1] + Math.sin(i / 6) * 40 + i * 1.5]); return o; })();
const M = LINE.length;
/** Tali kasut larian menganyam dirinya menjadi 2028 di sebelah kasut. */
export const N0662ShoeLaces: React.FC = () => {
  const t = useT();
  const T = md(t + 0.55), a = Math.floor(ss(0.64, 0.98, T) * (M - 1)), b = Math.max(a + 2, Math.floor(ss(0.02, 0.5, T) * (M - 1))), seg = LINE.slice(a, b + 1), w = seg.map(([x, y], i) => [x + wave(t, 3, i * 0.02) * 1.5, y + wave(t, 3, i * 0.02 + 0.25) * 1.5]), e0 = w[0], e1 = w[w.length - 1], e2 = w[Math.max(0, w.length - 4)], an = (Math.atan2(e1[1] - e2[1], e1[0] - e2[0]) * 180) / Math.PI, an0 = (Math.atan2(e0[1] - w[Math.min(3, w.length - 1)][1], e0[0] - w[Math.min(3, w.length - 1)][0]) * 180) / Math.PI;
  return (
    <AbsoluteFill style={{background: '#e9e4da'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="w" width="480" height="120" patternUnits="userSpaceOnUse"><rect width="480" height="120" fill="#d8c3a0" /><rect x="0" y="2" width="478" height="116" fill="#dfcba9" /><path d="M0 30Q240 20 480 34M0 64Q200 74 480 60M0 94Q260 86 480 98" stroke="#c9b189" strokeWidth="3" fill="none" /></pattern><linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.45" /><stop offset="1" stopColor="#6b4a24" stopOpacity="0.28" /></linearGradient><pattern id="me" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#ff7a3c" /><circle cx={7} cy={7} r={3.4} fill="#e2581c" /></pattern></defs>
<rect width={W} height={H} fill="url(#w)" /><rect width={W} height={H} fill="url(#s)" />
<g transform="translate(1660 520) rotate(8)"><path d="M-130 -400C-170 -300 -170 -80 -150 100C-140 260 -130 420 0 430C130 420 140 260 150 100C170 -80 170 -300 130 -400C80 -470 -80 -470 -130 -400Z" fill="#6b4a24" opacity={0.35} transform="translate(22 28)" /><path d="M-130 -400C-170 -300 -170 -80 -150 100C-140 260 -130 420 0 430C130 420 140 260 150 100C170 -80 170 -300 130 -400C80 -470 -80 -470 -130 -400Z" fill="#fff" /><path d="M-108 -380C-144 -290 -144 -80 -128 96C-120 250 -108 396 0 404C108 396 120 250 128 96C144 -80 144 -290 108 -380C66 -440 -66 -440 -108 -380Z" fill="url(#me)" /><path d="M-76 200C-90 300 -60 384 0 388C60 384 90 300 76 200C50 130 -50 130 -76 200Z" fill="#3a2a24" /><path d="M-60 214C-70 300 -46 366 0 370C46 366 70 300 60 214C40 160 -40 160 -60 214Z" fill="#ffd9b0" /><path d="M-64 -180L-84 150H84L64 -180Q0 -220 -64 -180Z" fill="#fff" /><path d="M-40 -170L-50 140H50L40 -170Z" fill="#ffc9a0" /><path d="M-108 -380C-66 -440 66 -440 108 -380C120 -340 126 -310 128 -280Q0 -240 -128 -280C-126 -310 -120 -340 -108 -380Z" fill="#fff" opacity={0.9} />{[0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M${-56 - i * 4} ${-150 + i * 62}L${56 + i * 4} ${-118 + i * 62}M${56 + i * 4} ${-150 + i * 62}L${-56 - i * 4} ${-118 + i * 62}`} stroke="#fff" strokeWidth={17} strokeLinecap="round" /><path d={`M${-56 - i * 4} ${-150 + i * 62}L${56 + i * 4} ${-118 + i * 62}M${56 + i * 4} ${-150 + i * 62}L${-56 - i * 4} ${-118 + i * 62}`} stroke="#b9c2c9" strokeWidth={17} strokeDasharray="3 9" opacity={0.5} /></g>)}<path d="M130 -240C100 -120 60 -60 140 60" stroke="#fff" strokeWidth={24} fill="none" /><path d="M-130 -240C-100 -120 -60 -60 -140 60" stroke="#fff" strokeWidth={24} fill="none" /></g>
<g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${pt(w)}`} stroke="#6b4a24" strokeWidth={38} opacity={0.3} transform="translate(9 14)" /><path d={`M${pt(w)}`} stroke="#d9501a" strokeWidth={39} /><path d={`M${pt(w)}`} stroke="#ff7a3c" strokeWidth={32} /><path d={`M${pt(w)}`} stroke="#ffb68a" strokeWidth={32} strokeDasharray="5 9" strokeLinecap="butt" opacity={0.7} strokeDashoffset={a * 1.3} /><path d={`M${pt(w)}`} stroke="#fff" strokeWidth={6} opacity={0.5} transform="translate(-5 -7)" /></g>
{[[e1, an], [e0, an0]].map(([e, q]: any, i) => <g key={i} transform={`translate(${e[0]} ${e[1]}) rotate(${q})`}><rect x={-8} y={-17} width={66} height={34} rx={8} fill="#e8f0f4" stroke="#8fa0aa" strokeWidth={4} /><rect x={0} y={-10} width={48} height={8} rx={4} fill="#fff" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
