import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Poster 70-an: lima jalur pelangi hangat menjunam, berpusing satu gelung, kemudian mendatar keluar. */
const COL = ['#6f2323', '#c23a22', '#ee7a26', '#f5b13c', '#3f8f86'], SW = 40;
const C = (() => { const p: number[][] = []; const add = (x: number, y: number) => p.push([x, y]); for (let x = -160; x < 330; x += 10) add(x, 250); for (let a = -90; a < -28; a += 1.5) { const q = (a * Math.PI) / 180; add(330 + 260 * Math.cos(q), 510 + 260 * Math.sin(q)); } const a0 = (-28 * Math.PI) / 180, X = 330 + 260 * Math.cos(a0), Y = 510 + 260 * Math.sin(a0), tx = -Math.sin(a0), ty = Math.cos(a0); const L = 170; for (let i = 1; i < L; i += 10) add(X + tx * i, Y + ty * i); const RX = X + tx * L, RY = Y + ty * L, rr = 300, cx = RX + ty * rr, cy = RY - tx * rr; const st = Math.atan2(RY - cy, RX - cx); const tot = (360 + 62) * (Math.PI / 180); for (let k = 0; k <= 220; k++) { const f = k / 220, a = st - tot * f, r2 = rr; add(cx + r2 * Math.cos(a) + f * 210, cy + r2 * Math.sin(a) + 0 * f); } const e = p[p.length - 1]; for (let x = e[0] + 12; x < W + 200; x += 12) add(x, e[1]); return p; })();
const off = (d: number) => { const n = C.length; return C.map((p, i) => { const a = C[Math.max(0, i - 2)], b = C[Math.min(n - 1, i + 2)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] - ((b[1] - a[1]) / l) * d, p[1] + ((b[0] - a[0]) / l) * d]; }); };
const OF = COL.map((_, i) => off((i - 2) * SW)), CUT = Math.round(C.length * 0.6);
const D = (p: number[][]) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L');
const A = OF.map((p) => D(p.slice(0, CUT + 1))), B = OF.map((p) => D(p.slice(CUT)));
const EA = [off(-2.5 * SW - 5), off(2.5 * SW + 5)].map((p) => D(p.slice(CUT)));
const PL = 240; const dl = (p: number[][]) => { let s = 0; for (let i = 1; i <= CUT; i++) s += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return s; };
const LA = OF.map((p) => dl(p));
export const W496StripePlunge: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><pattern id="g" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx={2} cy={2.5} r={1} fill="#7a4a20" opacity={0.2} /><circle cx={6.5} cy={7} r={0.9} fill="#fff" opacity={0.3} /></pattern><radialGradient id="v" cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#8a5a28" stopOpacity="0" /><stop offset="1" stopColor="#8a5a28" stopOpacity="0.32" /></radialGradient></defs>
      <rect width={W} height={H} fill="#f7e8c9" /><g transform="translate(1560 260)">{[210, 166, 122, 78].map((r, i) => <circle key={r} r={r + 5 * wave(t, 1, i * 0.18)} fill={['#f9d9a0', '#f7c777', '#f5b13c', '#ee7a26'][i]} opacity={0.6} />)}</g>
      {[A, B].map((S, h) => <g key={h}>{h === 1 && EA.map((d, i) => <path key={i} d={d} stroke="#f7e8c9" strokeWidth={22} fill="none" />)}{S.map((d, i) => <path key={i} d={d} stroke={COL[i]} strokeWidth={SW + 1} fill="none" />)}
        {S.map((d, i) => <g key={`f${i}`} fill="none" strokeLinecap="round"><path d={d} stroke="#fff" opacity={0.3} strokeWidth={10} strokeDasharray={`110 ${PL - 110}`} strokeDashoffset={-(t * 4 * PL) + (h ? LA[i] : 0) - i * 48} /><path d={d} stroke="#3a1010" opacity={0.17} strokeWidth={7} strokeDasharray={`54 ${PL - 54}`} strokeDashoffset={-(t * 4 * PL) + (h ? LA[i] : 0) - i * 48 - 150} /></g>)}</g>)}
      {[[1500, 520, 20], [1820, 560, 20], [130, 760, 24], [240, 920, 15], [1800, 90, 14], [90, 90, 16]].map(([x, y, r], i) => <path key={i} transform={`translate(${x} ${y}) rotate(${45 * wave(t, 1, i * 0.2)}) scale(${(r / 20) * (1 + 0.16 * wave(t, 2, i * 0.3))})`} d="M0 -26Q4 -4 26 0Q4 4 0 26Q-4 4 -26 0Q-4 -4 0 -26Z" fill={COL[(i + 1) % 5]} />)}
      <rect width={W} height={H} fill="url(#g)" /><rect width={W} height={H} fill="url(#v)" /><path d="" strokeWidth={TAU} />
    </svg></AbsoluteFill>
  );
};
