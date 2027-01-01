// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const X = 1260, Y = 560, N = 240, LF = rg(N, (i) => { const u = i / N, s = u < 0.5 ? 1 : -1, k = u < 0.5 ? u * 2 : 2 - u * 2, y = 430 - 860 * k, lob = 0.78 + 0.34 * Math.cos(k * 8 * Math.PI) * (1 - k * 0.5), w = k < 0.14 ? 12 : 12 + 235 * Math.pow(Math.sin(Math.PI * Math.pow((k - 0.14) / 0.86, 0.8)), 0.8) * lob; const x = s * w + 40 * Math.sin(k * 3), c = Math.cos(0.42), q = Math.sin(0.42); return [x * c - y * q, x * q + y * c]; });
const CF = (() => { const O = []; for (let f = -26; f <= 26; f++) { let a = 0, b = 0; LF.forEach((p, i) => { const w = -TAU * f * i / N; a += p[0] * Math.cos(w) - p[1] * Math.sin(w); b += p[0] * Math.sin(w) + p[1] * Math.cos(w); }); O.push({f, r: Math.hypot(a, b) / N, p: Math.atan2(b, a)}); } return O.filter((o) => o.f !== 0).sort((m, n) => n.r - m.r).slice(0, 34); })(), EV = (u, n = 34) => { let x = 0, y = 0; const P = [[0, 0]]; for (let i = 0; i < n; i++) { const o = CF[i]; x += o.r * Math.cos(TAU * o.f * u + o.p); y += o.r * Math.sin(TAU * o.f * u + o.p); P.push([x, y]); } return P; }, TRC = rg(360, (i) => { const P = EV(i / 360); return P[P.length - 1]; });
/** rantaian bulatan berputar melukis bentuk daun: lengan berputar melukis jejak. */
export const Z0910EpicycleTrace: React.FC = () => {
  const t = useT();
  const P = EV(t), pn = P[P.length - 1];
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[X, Y, 1250]} s={[[0, '#0f6a50'], [0.55, '#0a4638'], [1, '#062a24']]} /><RG id="g" s={[[0, '#fff'], [0.25, '#ffd0b0', 0.85], [1, '#ffb08a', 0]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d={rg(33, (i) => `M${i * 60} 0V${H}`).join('') + rg(19, (i) => `M0 ${i * 60}H${W}`).join('')} stroke="#9ff0d0" strokeWidth={1.2} opacity={0.08} />
        <g transform={`translate(${X} ${Y})`}><path d="M-620 0H620M0-500V480" stroke="#9ff0d0" strokeWidth={2} opacity={0.25} /><path d={pl(TRC)} fill="#ffb08a" fillOpacity={0.07} stroke="#9ff0d0" strokeWidth={2.5} strokeDasharray="3 9" strokeLinecap="round" opacity={0.75} />
          {rg(45, (i) => { const a = fr(t - (i + 1) * 0.018), n = Math.round(a * 360), S2 = rg(9, (j) => TRC[(n + j) % 360]); return <path key={i} d={pl(S2, 0)} stroke="#ffc2a0" strokeWidth={10 * (1 - i / 48) + 1} strokeLinecap="round" fill="none" opacity={Math.pow(1 - i / 45, 0.9)} />; })}<path d={pl([TRC[Math.floor(t * 360) % 360], TRC[(Math.floor(t * 360) + 359) % 360], pn], 0)} stroke="#ffc2a0" strokeWidth={10} strokeLinecap="round" fill="none" />
          {CF.map((o, i) => o.r > 1.5 && <g key={i}><circle cx={P[i][0]} cy={P[i][1]} r={o.r} fill="none" stroke="#c9fbe6" strokeWidth={Math.max(1.2, 3.5 - i * 0.2)} opacity={Math.max(0.25, 0.8 - i * 0.04)} />{i < 4 && rg(12, (j) => { const a = pol(P[i][0], P[i][1], o.r, j * TAU / 12 + TAU * o.f * t), b = pol(P[i][0], P[i][1], o.r - 9, j * TAU / 12 + TAU * o.f * t); return <path key={j} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#c9fbe6" strokeWidth={2} opacity={0.6} />; })}</g>)}
          <path d={pl(P, 0)} stroke="#fff6ea" strokeWidth={4} fill="none" strokeLinejoin="round" />{P.slice(0, 9).map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={Math.max(3, 9 - i)} fill="#fff6ea" />)}<circle cx={pn[0]} cy={pn[1]} r={60} fill="url(#g)" /><circle cx={pn[0]} cy={pn[1]} r={10} fill="#fff" /></g>
        {rg(5, (i) => <path key={i} d={pl(rg(61, (j) => [110 + j * 8, 250 + i * 120 + [44, 30, 22, 16, 12][i] * Math.sin(TAU * (j / 60 * (i + 1) - t * (i + 1)))]), 0)} stroke={i ? '#9ff0d0' : '#ffc2a0'} strokeWidth={4} fill="none" opacity={0.55 - i * 0.07} />)}
      </svg>
    </AbsoluteFill>
  );
};
