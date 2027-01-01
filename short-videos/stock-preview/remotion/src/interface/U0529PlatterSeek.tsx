// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** piring cakera dan lengan pembaca | piring berputar, lengan mencari | dalam pemacu | atas | makro logam | perak, tembaga | kiri */
export const U0529PlatterSeek: React.FC = () => {
  const t = useT();
  const X = 1210, Y = 540, R = 430, sk = [0, 14, 5, 20, 9, 24, 2, 0], q = t * 7, n = Math.min(6, Math.floor(q + 1e-6)), an = mx(sk[n], sk[n + 1], ss(0.5, 0.78, q - n)), PX = 640, PY = 860, L = 560, a0 = -62 + an;
  return (
    <AbsoluteFill style={{background: '#14171c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.6" cy="0.4" r="0.9" c="#3a424d,#1d2229,#0c0e11" /><LG id="cs" d c="#5a636f,#2c323a,#454d58,#1f242a" /><RG id="pl" c="#8c96a3,#c9d1da,#9aa4b0,#d9dfe6,#8f99a6,#bcc5cf" /><LG id="ar" c="#f2f5f8,#a9b3be,#6b7582" /><RG id="hb" cx="0.4" cy="0.35" r="0.8" c="#ffffff,#b9c2cc,#5c6570" /><LG id="cu" h c="#e59a5c,#a85a24,#f0b27a,#8a4518" /><linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient><clipPath id="c"><circle cx={X} cy={Y} r={R} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect x={430} y={40} width={1300} height={1000} rx={56} fill="#000" opacity={0.5} transform="translate(20 26)" /><rect x={430} y={40} width={1300} height={1000} rx={56} fill="url(#cs)" /><rect x={452} y={62} width={1256} height={956} rx={42} fill="#23282f" /><circle cx={X} cy={Y} r={R + 26} fill="#15181c" />
        {[[480, 90], [1680, 90], [480, 990], [1680, 990]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={19} fill="#8c96a3" /><path d={`M${x - 9} ${y}h18M${x} ${y - 9}v18`} stroke="#23282f" strokeWidth={6} /></g>)}
        <circle cx={X} cy={Y} r={R} fill="url(#pl)" />{A(22, (i) => <circle key={i} cx={X} cy={Y} r={R - 12 - i * 14} fill="none" stroke={i % 2 ? '#fff' : '#4a535e'} strokeWidth={1.5} opacity={0.22} />)}<g clipPath="url(#c)">{[28, 118, 208, 298].map((a, i) => <g key={a} transform={`rotate(${a + 5 * wave(t, 14, i * 0.2)} ${X} ${Y})`}><path d={`M${X} ${Y}L${X - 74} ${Y - R - 20}H${X + 74}Z`} fill="url(#sh)" opacity={i % 2 ? 0.35 : 0.7} /></g>)}{[0, 1].map((i) => <path key={i} d={`M${X} ${Y - 300 + i * 90}A${300 - i * 90} ${300 - i * 90} 0 0 1 ${X + 300 - i * 90} ${Y}`} stroke="#4fb0ff" strokeWidth={9} fill="none" opacity={0.3} transform={`rotate(${360 * t * (9 + i * 4)} ${X} ${Y})`} strokeLinecap="round" />)}</g>
        <circle cx={X} cy={Y} r={112} fill="url(#hb)" /><circle cx={X} cy={Y} r={112} fill="none" stroke="#5c6570" strokeWidth={4} /><circle cx={X} cy={Y} r={56} fill="#8c96a3" /><g transform={`rotate(${360 * t * 15} ${X} ${Y})`}>{A(6, (i) => <circle key={i} cx={X + 82 * Math.cos(i * TAU / 6)} cy={Y + 82 * Math.sin(i * TAU / 6)} r={11} fill="#3a424d" />)}</g>
        <path d={`M${PX - 180} ${PY - 130}H${PX + 30}V${PY + 150}H${PX - 180}Z`} fill="#3a424d" /><path d={`M${PX - 180} ${PY - 130}H${PX + 30}V${PY + 150}H${PX - 180}Z`} fill="none" stroke="#6b7582" strokeWidth={5} />
        <g transform={`translate(${PX} ${PY}) rotate(${a0 + 62})`}><g transform="rotate(-38)"><path d={`M0 -52L${L - 90} -16L${L} -9V9L${L - 90} 16L0 52Z`} fill="#000" opacity={0.35} transform="translate(10 24)" /><path d="M-40 -66Q-190 -90 -196 0Q-190 90 -40 66Z" fill="url(#cu)" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-50 ${-52 + i * 9}Q${-176 + i * 16} ${-72 + i * 14} ${-182 + i * 16} 0Q${-176 + i * 16} ${72 - i * 14} -50 ${52 - i * 9}`} stroke="#6b3510" strokeWidth={4} fill="none" opacity={0.6} />)}<path d={`M0 -56L${L - 90} -16L${L} -9V9L${L - 90} 16L0 56Z`} fill="url(#ar)" /><path d={`M120 -22L330 -10V10L120 22Z`} fill="#23282f" opacity={0.75} /><rect x={L - 22} y={-17} width={42} height={34} rx={5} fill="#23282f" /><circle cx={L + 8} r={6} fill="#4fb0ff" opacity={0.6 + 0.4 * wave(t, 20)} /><circle r={66} fill="url(#hb)" /><circle r={34} fill="#5c6570" /><path d="M-14 -24L14 -24L28 0L14 24L-14 24L-28 0Z" fill="#2c323a" /></g></g>
      </svg>
    </AbsoluteFill>
  );
};
