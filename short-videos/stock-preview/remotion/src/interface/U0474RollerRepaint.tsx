// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** penggelek cat menukar tema kad | penggelek naik turun meninggalkan warna gelap | dinding | depan | flat tekstur | navy, pic | kiri */
export const U0474RollerRepaint: React.FC = () => {
  const t = (useT() + 0.22) % 1;
  const N = 4, x0 = 900, w = 840, y0 = 150, h = 780, sw = w / N, pass = t < 0.5 ? t * 2 : (t - 0.5) * 2, dk = t < 0.5, tk = ss(0.46, 0.5, t) - ss(0.96, 1, t), u = cl((pass - 0.03) / 0.9), q = Math.min(3.9999, u * N), i0 = Math.floor(q), f = q - i0, e = f < 0.86 ? f / 0.86 : 1, mv = f < 0.86 ? 0 : ss(0, 1, (f - 0.86) / 0.14), done = pass >= 0.93, yy = y0 + (i0 % 2 ? 1 - e : e) * h, xx = x0 + sw * (i0 + 0.5) + sw * mv * (i0 < N - 1 ? 1 : 0), out = done ? ss(0.93, 1, pass) : 0;
  const col0 = (i) => { const y = i % 2 ? [y0 + h - h * (i < i0 || done ? 1 : i === i0 ? e : 0), y0 + h] : [y0, y0 + h * (i < i0 || done ? 1 : i === i0 ? e : 0)]; return [x0 + sw * i, y[0], sw + 1, y[1] - y[0]]; };
  const ui = (d) => { const b = d ? '#1b2350' : '#fff3ea', p = d ? '#2b3570' : '#ffe0cf', x = d ? '#ffffff' : '#4a2a20', a = d ? '#6fe0d0' : '#f2683c'; return <><rect x={x0} y={y0} width={w} height={h} fill={b} /><rect x={x0 + 50} y={y0 + 50} width={340} height={30} rx={15} fill={x} /><circle cx={x0 + w - 80} cy={y0 + 66} r={30} fill={a} /><rect x={x0 + 50} y={y0 + 130} width={w - 100} height={270} rx={30} fill={p} /><path d={`M${x0 + 90} ${y0 + 350}L${x0 + 230} ${y0 + 250}L${x0 + 350} ${y0 + 300}L${x0 + 520} ${y0 + 190}L${x0 + 740} ${y0 + 240}`} stroke={a} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />{[0, 1, 2].map((i) => <g key={i}><rect x={x0 + 50 + i * 255} y={y0 + 440} width={230} height={170} rx={26} fill={p} /><circle cx={x0 + 105 + i * 255} cy={y0 + 495} r={26} fill={i === 1 ? x : a} /><rect x={x0 + 80 + i * 255} y={y0 + 550} width={150} height={16} rx={8} fill={x} opacity={0.6} /></g>)}<rect x={x0 + 50} y={y0 + 660} width={280} height={74} rx={37} fill={a} /><rect x={x0 + 370} y={y0 + 684} width={240} height={22} rx={11} fill={x} opacity={0.35} /></>; };
  return (
    <AbsoluteFill style={{background: '#ffd9c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><clipPath id="o"><rect x={x0} y={y0} width={w} height={h} rx={46} /></clipPath><clipPath id="p">{A(N, (i) => { const [a, b, c, d] = col0(i); return <rect key={i} x={a} y={b} width={c} height={Math.max(0, d)} />; })}</clipPath><pattern id="g" width="80" height="80" patternUnits="userSpaceOnUse">{A(22, (i) => <circle key={i} cx={(i * 31) % 80} cy={(i * 47) % 80} r={1.6} fill="#7a3b22" opacity=".13" />)}</pattern><LG id="rl" h c={dk ? '#2b3570,#4a579e,#1b2350' : '#ffb393,#ffd9c4,#f58f66'} /></defs>
        <rect width={W} height={H} fill="#ffcfb5" /><rect width={W} height={H} fill="url(#g)" /><rect y={990} width={W} height={90} fill="#e88f68" /><rect x={x0} y={y0} width={w} height={h} rx={46} fill="#a84d28" opacity={0.25} transform="translate(20 26)" />
        <g clipPath="url(#o)">{ui(!dk)}<g clipPath="url(#p)">{ui(dk)}</g></g>
        <g transform={`translate(${xx + out * 700} ${yy + (1 - ss(0, 0.03, pass)) * 0}) `} opacity={Math.min(ss(0, 0.03, pass), 1 - out)}><rect x={-sw / 2 - 6} y={-44} width={sw + 12} height={88} rx={20} fill="#8f3d1c" opacity={0.3} transform="translate(10 16)" /><path d={`M${sw / 2 + 4} 0H${sw / 2 + 40}V120H0V190`} stroke="#59647a" strokeWidth={16} fill="none" strokeLinejoin="round" /><rect x={-sw / 2 - 6} y={-44} width={sw + 12} height={88} rx={20} fill="url(#rl)" />{A(9, (k) => <path key={k} d={`M${-sw / 2 + 14 + k * 24} -36V36`} stroke="#fff" strokeWidth={4} opacity={0.14} />)}<rect x={-24} y={180} width={48} height={190} rx={22} fill="#f2c14e" /><rect x={-24} y={200} width={48} height={20} fill="#c9962a" /></g>
        <g transform="translate(300 940)"><path d="M-130 -160H130L110 50H-110Z" fill="#59647a" /><ellipse cy={-160} rx={130} ry={34} fill="#3d465a" /><ellipse cy={-154} rx={112} ry={25} fill={col('#1b2350', '#fff3ea', tk)} /><path d="M-126 -160A130 170 0 0 1 126 -160" stroke="#aab2c6" strokeWidth={8} fill="none" /><rect x={-122} y={-90} width={244} height={70} fill="#f2c14e" /></g>
      </svg>
    </AbsoluteFill>
  );
};
