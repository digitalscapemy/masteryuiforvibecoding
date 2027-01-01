// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, pulse, useT} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');

const RQ = (k, a) => { const b = [560, 490, 424, 360, 298, 236][k] ?? 236; return b * (1 + 0.1 * Math.sin(a * 2 + 0.6 + k * 0.12) + 0.06 * Math.sin(a * 3 + 2 - k * 0.1) + 0.03 * Math.sin(a * 7 + k)); };

/** dewan data dalam kuari bertingkat | garis kontur berdenyut, lori bergerak | kuari | atas | peta topografi | krim, hijau | sudut */
export const U0564QuarryContours: React.FC = () => {
  const t = useT();
  const X = 760, Y = 545, P = (k, a, s = 1) => [X + RQ(k, a) * 1.12 * s * Math.cos(a), Y + RQ(k, a) * 0.86 * s * Math.sin(a)], ring = (k, s = 1) => pts(A(90, (i) => P(k, i * TAU / 90, s)));
  const rd = (u) => { const v = u * 3.999, k = Math.floor(v), f = v - k, a = 0.5 + u * TAU * 2.6, p0 = P(k, a, 0.94), p1 = P(k + 1, a, 0.94); return [mx(p0[0], p1[0], f), mx(p0[1], p1[1], f)]; };
  const out = (j) => pts(A(80, (i) => { const a = i * TAU / 80, r = 640 + j * 62 + 46 * Math.sin(a * 3 + j * 0.35) + 30 * Math.sin(a * 5 - j * 0.5 + 1); return [X + r * 1.15 * Math.cos(a), Y + r * 0.9 * Math.sin(a)]; }));
  return (
    <AbsoluteFill style={{background: '#efe7cf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="pp" width="160" height="160" patternUnits="userSpaceOnUse">{A(34, (i) => <path key={i} d={`M${(i * 61) % 160} ${(i * 43) % 160}l${8 - i % 9} ${i % 4}`} stroke="#8a7a4a" strokeWidth="1.2" opacity=".18" />)}</pattern></defs>
        <rect width={W} height={H} fill="#efe7cf" />{A(20, (i) => <path key={i} d={`M${i * 120} 0V1080M0 ${i * 120}H1920`} stroke="#8fb0a0" strokeWidth={1.5} opacity={0.3} />)}
        {A(17, (j) => <path key={j} d={out(j)} fill="none" stroke="#7d9a6a" strokeWidth={j % 4 === 0 ? 6 : 2.8} opacity={0.42 + 0.5 * pulse(fr(t * 2), fr(j / 17), 0.09)} />)}
        {['#d9cf9f', '#c3c98c', '#a5bd7d', '#86ab72', '#659368', '#467a60'].map((c, k) => <g key={k}><path d={ring(k)} fill={c} /><path d={ring(k)} fill="none" stroke="#35583f" strokeWidth={k % 2 ? 4 : 7} />{[0.965, 0.93].map((s) => <path key={s} d={ring(k, s)} fill="none" stroke="#35583f" strokeWidth={2} opacity={0.4 + 0.5 * pulse(fr(t * 2), fr(0.5 - k / 12), 0.09)} />)}{A(60, (i) => { const a = i * TAU / 60, u = P(k, a), v = P(k, a, 0.975); return <path key={i} d={pts([u, v], false)} stroke="#35583f" strokeWidth={3} opacity={0.6} />; })}</g>)}
        <path d={pts(A(140, (i) => rd(i / 139)), false)} stroke="#35583f" strokeWidth={30} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={pts(A(140, (i) => rd(i / 139)), false)} stroke="#fbf6e4" strokeWidth={22} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={pts(A(140, (i) => rd(i / 139)), false)} stroke="#d99a3a" strokeWidth={3} fill="none" strokeDasharray="14 12" />
        <g transform={`translate(${X - 6} ${Y})`}><rect x={-112} y={-74} width={224} height={148} rx={8} fill="#1f3a2e" opacity={0.35} transform="translate(10 12)" /><rect x={-112} y={-74} width={224} height={148} rx={8} fill="#fbf6e4" stroke="#35583f" strokeWidth={6} />{A(8, (i) => <g key={i} transform={`translate(${-78 + (i % 4) * 52} ${-34 + Math.floor(i / 4) * 68})`}><circle r={21} fill="#35583f" /><g transform={`rotate(${360 * t * 5 + i * 20})`}>{[0, 1, 2, 3, 4].map((j) => <path key={j} d="M0 0Q12 -4 14 -17Q3 -19 0 0Z" fill="#fbf6e4" transform={`rotate(${j * 72})`} />)}</g></g>)}</g>
        {[0, 1, 2, 3, 4].map((i) => { const u = fr(t + i / 5), dn = i % 2 === 0, q = dn ? u : 1 - u, [x, y] = rd(q), [x2, y2] = rd(Math.min(0.999, Math.max(0, q + (dn ? 0.004 : -0.004)))), an = Math.atan2(y2 - y, x2 - x) * 57.3; return <g key={i} transform={`translate(${x} ${y}) rotate(${an})`} opacity={Math.min(1, u * 20, (1 - u) * 20)}><rect x={-24} y={-11} width={34} height={22} rx={4} fill="#d9502f" stroke="#35583f" strokeWidth={3} /><rect x={12} y={-10} width={14} height={20} rx={4} fill="#fbf6e4" stroke="#35583f" strokeWidth={3} /></g>; })}
        <g transform="translate(1720 880)"><circle r={74} fill="none" stroke="#35583f" strokeWidth={5} /><path d="M0 -94L20 0H-20Z" fill="#d9502f" /><path d="M0 94L20 0H-20Z" fill="#35583f" /><path d="M-90 0H-60M60 0H90" stroke="#35583f" strokeWidth={6} /></g><g transform="translate(1560 1010)">{[0, 1, 2, 3].map((i) => <rect key={i} x={i * 60} width={60} height={12} fill={i % 2 ? '#fbf6e4' : '#35583f'} stroke="#35583f" strokeWidth={3} />)}</g><rect width={W} height={H} fill="url(#pp)" />
      </svg>
    </AbsoluteFill>
  );
};
