// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');

/** berkas kabel disikat kemas | sikat meluncur, kabel kusut jadi lurus | rak belakang | depan | flat vektor | biru, kuning, kelabu | atas */
export const U0503CableComb: React.FC = () => {
  const t = useT();
  const N = 14, k = ss(0.05, 0.45, t) - ss(0.55, 0.95, t), X0 = 300, X1 = 1620, cx = mx(X0 + 90, X1 - 90, k), y = (i) => 410 + i * 40, CL = ['#2f7fe0', '#ffc233', '#8894a3', '#2f7fe0', '#1fa58a'];
  const ms = (i, x) => { const r = mulberry32(i * 5 + 2), a = r(), b = r(), c = r(), u = (x - X0) / (X1 - X0), e = ss(0, 130, x - cx - 20) * Math.min(1, (X1 - x) / 180); return e * (118 * Math.sin(u * (7 + a * 7) + b * 6 + 0.35 * wave(t, 2, c)) + 52 * Math.sin(u * 19 * (0.7 + c * 0.5) + a * 6)) * (0.75 + 0.5 * b); };
  const pth = (i) => pts(A(56, (j) => { const x = X0 + j * (X1 - X0) / 55; return [x, y(i) + ms(i, x)]; }), false);
  return (
    <AbsoluteFill style={{background: '#e9eef3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#e9eef3" />{A(13, (i) => <rect key={i} x={i * 160} width={80} height={H} fill="#dfe6ed" />)}
        <rect x={X0 - 180} y={350} width={210} height={640} rx={18} fill="#2a3443" /><rect x={X1 - 30} y={350} width={210} height={640} rx={18} fill="#2a3443" />{[X0 - 150, X1 + 20].map((x) => A(N, (i) => <g key={`${x}${i}`}><rect x={x} y={y(i) - 14} width={110} height={28} rx={5} fill="#3d4a5e" /><circle cx={x < 900 ? x + 20 : x + 92} cy={y(i)} r={6} fill={wave(t, 3 + (i % 3), i * 0.37) > -0.2 ? '#3df08f' : '#5f6f86'} /></g>))}
        {[2, 9, 5, 0, 12, 7, 3, 10, 1, 13, 6, 11, 4, 8].map((i) => <g key={i}><path d={pth(i)} fill="none" stroke="#1d2733" strokeWidth={22} opacity={0.14} transform="translate(0 9)" strokeLinejoin="round" /><path d={pth(i)} fill="none" stroke={CL[i % 5]} strokeWidth={18} strokeLinejoin="round" strokeLinecap="round" /><path d={pth(i)} fill="none" stroke="#fff" strokeWidth={4} opacity={0.35} transform="translate(0 -4)" strokeLinejoin="round" /></g>)}
        {A(N, (i) => [0, 1].map((e) => <rect key={`${i}${e}`} x={e ? X1 - 44 : X0 + 4} y={y(i) - 15} width={40} height={30} rx={6} fill="#f7fafc" stroke="#8894a3" strokeWidth={3} />))}
        {[0.2, 0.45, 0.7].map((u, j) => { const x = X0 + u * (X1 - X0), on = ss(0, 60, cx - x - 60); return <g key={j} transform={`translate(${x} ${y(6.5)}) scale(1 ${on})`} opacity={on}><rect x={-20} y={-290} width={40} height={580} rx={12} fill="#e8503f" /><rect x={-20} y={-290} width={12} height={580} rx={6} fill="#ff8a78" /></g>; })}
        <g transform={`translate(${cx} 0)`}><rect x={-30} y={350} width={76} height={640} rx={24} fill="#1d2733" opacity={0.2} transform="translate(10 12)" /><rect x={-38} y={350} width={76} height={640} rx={24} fill="#ff8a3d" /><rect x={-38} y={350} width={22} height={640} rx={11} fill="#ffb27a" />{A(N, (i) => <circle key={i} cy={y(i)} r={15} fill={CL[i % 5]} stroke="#b9541a" strokeWidth={5} />)}<path d="M-38 350H38V300Q38 262 0 262Q-38 262 -38 300Z" fill="#b9541a" /></g>
      </svg>
    </AbsoluteFill>
  );
};
