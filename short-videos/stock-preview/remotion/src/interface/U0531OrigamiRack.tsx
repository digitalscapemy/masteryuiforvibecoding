// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;
/** Bayang sentuh lembut. */
const Sh: any = ({x, y, rx, ry, o = 0.35, c = '#000'}: any) => { const id = `s${Math.round(x)}_${Math.round(y)}_${Math.round(rx)}`; return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.55} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>; };

/** rak dilipat daripada kertas | panel kertas melipat dan terbuka | meja | tiga suku | origami | putih, biru langit | kiri */
export const U0531OrigamiRack: React.FC = () => {
  const t = useT();
  const k = 0.5 - 0.5 * Math.cos(TAU * t), X = 1180, Y0 = 190, h = 128, N = 5, w = 300;
  return (
    <AbsoluteFill style={{background: '#8ecdf2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.6" cy="0.45" r="0.85" c="#c9ecff,#8ecdf2,#5aa6d6" /></defs><rect width={W} height={H} fill="url(#bg)" /><path d="M0 850L1920 790V1080H0Z" fill="#79bde6" /><Sh x={X + 60} y={925} rx={520} ry={70} o={0.35} c="#123f5e" />
        {A(N, (i) => { const q = ss(0, 1, cl(k * 1.9 - i * 0.2)), y = Y0 + i * h, o = 190 * q, d = 74, L = X - w, R = X + w * 0.5; return {i, e: <g key={i}><path d={`M${L} ${y}L${X - w * 0.35} ${y + d * 0.55}V${y + h + d * 0.55}L${L} ${y + h}Z`} fill={i % 2 ? '#e3f2fb' : '#f3faff'} /><path d={`M${X - w * 0.35} ${y + d * 0.55}L${R} ${y}V${y + h}L${X - w * 0.35} ${y + h + d * 0.55}Z`} fill={i % 2 ? '#a9d3ec' : '#bcdff3'} /><path d={`M${X - w * 0.35} ${y + d * 0.55}L${X + w * 0.07} ${y + h * 0.64}L${R} ${y}Z`} fill="#fff" opacity={0.28} />
          {q > 0.01 && <g><path d={`M${L} ${y + 14}L${X - w * 0.35} ${y + d * 0.55 + 14}L${X - w * 0.35 - o} ${y + d * 0.55 + 14 + o * 0.5}L${L - o} ${y + 14 + o * 0.5}Z`} fill="#fff" /><path d={`M${L} ${y + 14}L${(L + X - w * 0.35) / 2 - o * 0.5} ${y + d * 0.28 + 14 + o * 0.25}L${L - o} ${y + 14 + o * 0.5}Z`} fill="#d6ecf9" /><path d={`M${L - o} ${y + 14 + o * 0.5}L${X - w * 0.35 - o} ${y + d * 0.55 + 14 + o * 0.5}V${y + h * 0.78 + d * 0.55 + o * 0.5}L${L - o} ${y + h * 0.78 + o * 0.5}Z`} fill={['#3f9fd8', '#62b6e6', '#2f86bf'][i % 3]} /><path d={`M${L - o} ${y + 14 + o * 0.5}L${X - w * 0.35 - o} ${y + d * 0.55 + 14 + o * 0.5}L${L - o} ${y + h * 0.78 + o * 0.5}Z`} fill="#fff" opacity={0.18} /><path d={`M${X - w * 0.35} ${y + d * 0.55 + 14}L${X - w * 0.35 - o} ${y + d * 0.55 + 14 + o * 0.5}V${y + h * 0.78 + d * 0.55 + o * 0.5}L${X - w * 0.35} ${y + h * 0.78 + d * 0.55}Z`} fill="#8fc4e2" /></g>}
          {(() => { const fx = L - o, fy = y + o * 0.5; return <g><path d={`M${fx + 34} ${fy + 46 + d * 0.1}l14 5v46l-14 -5ZM${fx + 62} ${fy + 52 + d * 0.13}l14 5v46l-14 -5ZM${fx + 90} ${fy + 58 + d * 0.15}l14 5v46l-14 -5Z`} fill={q > 0.05 ? '#fff' : '#8fc4e2'} opacity={0.85} /><path d={`M${fx + 148} ${fy + 92}l10 -10l10 17l-10 10Z`} fill="#ffd15c" opacity={0.7 + 0.3 * wave(t, 3, i * 0.2)} /></g>; })()}</g>}; }).reverse().map((v) => v.e)}
        <path d={`M${X - w} ${Y0}L${X - w * 0.15} ${Y0 - 52 - 40 * k}L${X + w * 0.5} ${Y0}L${X - w * 0.35} ${Y0 + 41}Z`} fill="#fff" /><path d={`M${X - w} ${Y0}L${X - w * 0.15} ${Y0 - 52 - 40 * k}L${X - w * 0.35} ${Y0 + 41}Z`} fill="#e3f2fb" />
        {[0, 1, 2].map((i) => { const u = fr(i / 3 + t), x = -140 + u * 2200, y = 190 + i * 130 + 50 * Math.sin(TAU * u * 2 + i); return <g key={i} transform={`translate(${x} ${y}) rotate(${-8 + 14 * Math.cos(TAU * u * 2 + i)}) scale(${0.7 + i * 0.18})`}><path d="M70 0L-60 -44L-34 0Z" fill="#fff" /><path d="M70 0L-34 0L-60 34Z" fill="#cfe8f7" /><path d="M-34 0L-28 30L-8 8Z" fill="#8fc4e2" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
