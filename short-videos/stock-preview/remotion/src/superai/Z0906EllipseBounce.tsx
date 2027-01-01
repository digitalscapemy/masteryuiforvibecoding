// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const A = 690, B = 400, N = 23, WN = 6; const run = (al) => { let p = [A, 0], d = [Math.cos(al), Math.sin(al)]; const P = [p]; let an = 0; for (let i = 0; i < N; i++) { const a = d[0] ** 2 / A ** 2 + d[1] ** 2 / B ** 2, b = 2 * (p[0] * d[0] / A ** 2 + p[1] * d[1] / B ** 2), s = -b / a, q = [p[0] + d[0] * s, p[1] + d[1] * s]; let da = Math.atan2(q[1] / B, q[0] / A) - Math.atan2(p[1] / B, p[0] / A); da = ((da % TAU) + TAU) % TAU; an += da; let n = [q[0] / A ** 2, q[1] / B ** 2]; const l = Math.hypot(n[0], n[1]); n = [n[0] / l, n[1] / l]; const k = 2 * (d[0] * n[0] + d[1] * n[1]); d = [d[0] - k * n[0], d[1] - k * n[1]]; p = q; P.push(p); } return [an, P]; };
const PP = (() => { let lo = Math.PI / 2 + 0.02, hi = Math.PI - 0.55; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (run(m)[0] < WN * TAU) lo = m; else hi = m; } return run(lo)[1]; })(), LN = [0]; PP.forEach((p, i) => i && LN.push(LN[i - 1] + Math.hypot(p[0] - PP[i - 1][0], p[1] - PP[i - 1][1])));
/** foton melantun dalam rongga elips: sinar memantul membentuk sampul. */
export const Z0906EllipseBounce: React.FC = () => {
  const t = useT();
  const TL = LN[N], at = (u) => { const s = fr(u) * TL; let i = 1; while (i < N && LN[i] < s) i++; const e = (s - LN[i - 1]) / (LN[i] - LN[i - 1]); return [lp(PP[i - 1][0], PP[i][0], e), lp(PP[i - 1][1], PP[i][1], e)]; }, NP = 5;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[960, 480, 1200]} s={[[0, '#ffffff'], [1, '#e3e6ec']]} /><RG id="g" s={[[0, '#ff3b30', 0.7], [0.4, '#ff3b30', 0.2], [1, '#ff3b30', 0]]} /><LG id="rm" u={[-700, -400, 700, 400]} s={[[0, '#c9d0da'], [0.3, '#ffffff'], [0.55, '#8d97a6'], [1, '#dfe4ea']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><g transform="translate(960 540)"><ellipse cx={14} cy={24} rx={A + 34} ry={B + 34} fill="#5b6678" opacity={0.2} /><ellipse rx={A + 32} ry={B + 32} fill="url(#rm)" /><ellipse rx={A + 32} ry={B + 32} fill="none" stroke="#6d7888" strokeWidth={2.5} /><ellipse rx={A + 4} ry={B + 4} fill="#fbfcfd" stroke="#7b8697" strokeWidth={5} />
          <path d={pl(PP, 0)} fill="none" stroke="#d98a86" strokeWidth={3} strokeLinejoin="round" opacity={0.6} />{[-1, 1].map((s) => <g key={s} transform={`translate(${s * Math.sqrt(A * A - B * B)} 0)`}><path d="M-14 0H14M0-14V14" stroke="#6d7888" strokeWidth={4} /><circle r={24} fill="none" stroke="#6d7888" strokeWidth={2.5} strokeDasharray="5 7" /></g>)}
          {rg(NP, (k) => { const h = t + k / NP, L = 0.11, P = rg(2, () => 0); const Q = [at(h)]; const s0 = fr(h) * TL, s1 = s0 - L * TL; for (let i = N; i > 0; i--) if (LN[i] < s0 && LN[i] > s1) Q.push(PP[i]); if (s1 < 0) { for (let i = N; i > 0; i--) if (LN[i] - TL > s1) Q.push(PP[i]); } Q.push(at(h - L)); const S2 = rg(Q.length - 1, (i) => [Q[i], Q[i + 1], 1 - i / (Q.length - 1)]); return <g key={k}>{S2.map(([a, b, o], i) => <path key={i} d={pl([a, b], 0)} stroke="#ff3b30" strokeWidth={3 + 6 * o} opacity={0.15 + 0.75 * o} strokeLinecap="round" />)}<circle cx={Q[0][0]} cy={Q[0][1]} r={60} fill="url(#g)" /><circle cx={Q[0][0]} cy={Q[0][1]} r={13} fill="#ff3b30" /><circle cx={Q[0][0] - 3} cy={Q[0][1] - 4} r={4} fill="#fff" /></g>; })}
          {PP.slice(1).map((p, i) => { const d = Math.min(...rg(NP, (k) => { const q = fr(t + k / NP - LN[i + 1] / TL); return q; })), o = Math.exp(-d * 40); return o > 0.02 && <circle key={i} cx={p[0]} cy={p[1]} r={16 + 60 * (1 - o)} fill="none" stroke="#ff3b30" strokeWidth={6 * o} opacity={o} />; })}</g>
      </svg>
    </AbsoluteFill>
  );
};
