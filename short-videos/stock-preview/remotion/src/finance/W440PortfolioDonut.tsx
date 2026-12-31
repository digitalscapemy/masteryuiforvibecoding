import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Carta donut 3D matte: hirisan mengembang, mengecut dan terangkat ketika portfolio diimbang semula. */
const CX = 760, CY = 590, R = 430, r0 = 210, SQ = 0.56;
const COL: [string, string, string][] = [['#ff9e8a', '#e0705c', '#b9503f'], ['#ffd58a', '#e6ad52', '#b98232'], ['#9be0c8', '#62b89c', '#3f8f76'], ['#9ec5f7', '#6494d6', '#4270ad'], ['#c9b3f2', '#9a80d0', '#6f58a6'], ['#2f3b69', '#212a50', '#151b38']];
const BASE = [0.3, 0.12, 0.1, 0.2, 0.12, 0.16];
export const W440PortfolioDonut: React.FC = () => {
  const t = useT(), raw = BASE.map((b, i) => b * (1 + 0.62 * wave(t, 1, i * 0.29) + 0.16 * wave(t, 2, i * 0.41))), sum = raw.reduce((a, b) => a + b, 0), v = raw.map((x) => x / sum);
  let a = -0.5 + 0.35 * wave(t, 1, 0.2); const S = v.map((x, i) => { const s = {a, b: a + x * TAU, i, h: 74 + 130 * x * 2.1, lift: 120 * Math.max(0, wave(t, 1, 0.75 - i / 6)) ** 6, out: 0}; a += x * TAU; return s; });
  const pt = (an: number, r: number, z: number, m: number, o: number) => `${(CX + Math.cos(an) * r + Math.cos(m) * o).toFixed(1)} ${(CY + Math.sin(an) * r * SQ + Math.sin(m) * o * SQ - z).toFixed(1)}`;
  const arc = (a0: number, a1: number, r: number, z: number, m: number, o: number) => { const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / 0.07)); return Array.from({length: n + 1}, (_, k) => pt(a0 + ((a1 - a0) * k) / n, r, z, m, o)).join('L'); };
  const faces: {k: number; el: React.ReactNode}[] = [];
  S.forEach((s) => {
    const g = 0.022, A = s.a + g, B = s.b - g, m = (A + B) / 2, o = 16 + s.lift * 0.35, z = s.lift, c = COL[s.i], top = z + s.h, G: React.ReactNode[] = [];
    // dinding dalam (menghadap penonton bila sin<0), dinding potong, dinding luar
    const N = Math.max(3, Math.ceil((B - A) / 0.09));
    for (let k = 0; k < N; k++) { const p = A + ((B - A) * k) / N, q = A + ((B - A) * (k + 1)) / N + 0.004, mm = (p + q) / 2; if (Math.sin(mm) < 0.12) G.push(<path key={`i${k}`} d={`M${pt(p, r0, z, m, o)}L${pt(q, r0, z, m, o)}L${pt(q, r0, top, m, o)}L${pt(p, r0, top, m, o)}Z`} fill={c[2]} stroke={c[2]} />); }
    const cut = [[A, 1], [B, -1]].map(([an, d]) => ({an, d, vis: Math.cos(an) * d})).filter((q) => (q.d > 0 ? Math.cos(q.an) < 0 : Math.cos(q.an) > 0));
    cut.forEach((q, k) => G.push(<path key={`c${k}`} d={`M${pt(q.an, r0, z, m, o)}L${pt(q.an, R, z, m, o)}L${pt(q.an, R, top, m, o)}L${pt(q.an, r0, top, m, o)}Z`} fill={c[1]} />));
    for (let k = 0; k < N; k++) { const p = A + ((B - A) * k) / N, q = A + ((B - A) * (k + 1)) / N + 0.004, mm = (p + q) / 2; if (Math.sin(mm) > -0.12) { const L = 0.5 + 0.5 * Math.cos(mm - 2.3); G.push(<path key={`o${k}`} d={`M${pt(p, R, z, m, o)}L${pt(q, R, z, m, o)}L${pt(q, R, top, m, o)}L${pt(p, R, top, m, o)}Z`} fill={c[1]} stroke={c[1]} />); G.push(<path key={`h${k}`} d={`M${pt(p, R, z, m, o)}L${pt(q, R, z, m, o)}L${pt(q, R, top, m, o)}L${pt(p, R, top, m, o)}Z`} fill={L > 0.5 ? '#fff' : '#101838'} opacity={Math.abs(L - 0.5) * 0.5} />); } }
    G.push(<path key="t" d={`M${arc(A, B, R, top, m, o)}L${arc(B, A, r0, top, m, o)}Z`} fill={c[0]} />); G.push(<path key="e" d={`M${arc(A + 0.02, B - 0.02, R - 5, top, m, o)}`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.55} strokeLinecap="round" />);
    faces.push({k: Math.sin(m), el: <g key={s.i}>{G}</g>});
  });
  faces.sort((p, q) => p.k - q.k);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="bg" cx="0.4" cy="0.35" r="0.9"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#eceff6" /><stop offset="1" stopColor="#cdd4e4" /></radialGradient><radialGradient id="sh"><stop offset="0.35" stopColor="#4a5680" stopOpacity="0.5" /><stop offset="1" stopColor="#4a5680" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={CX + 60} cy={CY + 56} rx={R + 170} ry={(R + 150) * SQ} fill="url(#sh)" />
      {S.map((s) => { const m = (s.a + s.b) / 2; return <path key={s.i} d={`M${pt(m, r0, -20, m, 20)}L${pt(m, R, -20, m, 20)}`} stroke="#4a5680" strokeWidth={40 + s.lift * 0.2} opacity={0} strokeLinecap="round" />; })}
      {faces.map((f) => f.el)}
      {S.map((s) => { const m = (s.a + s.b) / 2, o = 16 + s.lift * 0.35, p = pt(m, (R + r0) / 2, s.lift + s.h, m, o).split(' ').map(Number); return s.b - s.a > 0.35 ? <g key={s.i} transform={`translate(${p[0]} ${p[1]}) scale(1 0.66)`} stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.92}>{[<path key={0} d="M-30 24V-2M0 24V-26M30 24V-12" />, <circle key={1} r={26} />, <path key={2} d="M-32 18L-8 -8L8 8L34 -22" />, <path key={3} d="M-28 24V-10L0 -32L28 -10V24Z" />, <path key={4} d="M0 -32L30 0L0 32L-30 0Z" />, <path key={5} d="M-28 -24H28V24H-28ZM-28 -4H28" />][s.i]}</g> : null; })}
      {v.map((x, i) => { const y = 330 + i * 78; return <g key={i}><rect x={1420} y={y} width={34} height={34} rx={9} fill={COL[i][0]} /><rect x={1480} y={y + 7} width={300} height={20} rx={10} fill="#d3dae8" /><rect x={1480} y={y + 7} width={Math.min(300, 700 * x)} height={20} rx={10} fill={COL[i][1]} /></g>; })}
    </svg></AbsoluteFill>
  );
};
