import React from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0249NopalPads: React.FC = () => {
  const t = useT();
  const P = ({x, y, a, s, ph, d, seed}: {x: number; y: number; a: number; s: number; ph: number; d: number; seed: number}) => { const k = d ? 0.12 + 0.88 * hold(t + ph, 0.02, 0.28, 0.72, 0.97) * (1 + 0.1 * pulse(t + ph, 0.3, 0.05)) : 1 + 0.015 * wave(t, 2, ph), kid = d < 2 ? (d ? [[-62, -228, -34], [56, -236, 30]] : [[-92, -236, -42], [0, -296, 2], [92, -236, 42]]) : []; return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * k})`}>
    {kid.map(([X, Y, A], i) => <P key={i} x={X} y={Y} a={A} s={0.7} ph={d ? ph + 0.5 * 0 - 0.06 - i * 0.03 : 0.3 + i * -0.05} d={d + 1} seed={seed * 3 + i} />)}
    <path d="M0 10C-60 0 -128 -90 -122 -180C-116 -262 -60 -304 0 -304C60 -304 116 -262 122 -180C128 -90 60 0 0 10Z" fill={['#1f8f5a', '#35ad63', '#63c66b'][d]} stroke="#0f4a36" strokeWidth={8} /><path d="M0 -14C-40 -24 -92 -100 -90 -176C-86 -236 -46 -270 0 -270C46 -270 86 -236 90 -176C92 -100 40 -24 0 -14Z" fill="none" stroke="#ffe08a" strokeWidth={5} strokeDasharray="2 17" strokeLinecap="round" />
    {[[0, -222], [-44, -180], [44, -180], [0, -148], [-36, -106], [36, -106], [0, -68]].map(([X, Y], i) => <g key={i} transform={`translate(${X} ${Y})`}>{R(4).map((j) => <ellipse key={j} cy={-11} rx={5} ry={11} transform={`rotate(${j * 90 + (i % 2) * 45})`} fill={i % 2 ? '#ff4f93' : '#ffd23c'} />)}<circle r={5} fill="#fff" /></g>)}
    {d === 2 ? R(3).map((i) => <g key={i} transform={`translate(${(i - 1) * 66} ${-296 + Math.abs(i - 1) * 24}) rotate(${(i - 1) * 26})`}><path d="M-20 6C-26 -34 26 -34 20 6Z" fill="#d81e6e" stroke="#0f4a36" strokeWidth={6} />{R(5).map((j) => <path key={j} d="M0 0C-16 -18 -10 -44 0 -50C10 -44 16 -18 0 0Z" transform={`translate(0 -22) rotate(${(j - 2) * 26})`} fill={j % 2 ? '#ffb02e' : '#ffd23c'} />)}</g>) : null}</g>; };
  const q = TAU * t, hx = 850 + Math.cos(q) * 90, hy = 330 + Math.sin(q * 2) * 40, fl = wave(t, 30);
  return (
    <Svg bg="#1c3fa8">
      <circle cx={1400} cy={470} r={400} fill="#ff8a3c" /><g transform={`translate(1400 470) rotate(${t * 30})`}>{R(24).map((i) => <path key={i} d={i % 2 ? 'M-26 -416L0 -490L26 -416Z' : 'M-14 -416C-20 -450 20 -450 14 -416Z'} transform={`rotate(${i * 15})`} fill={i % 2 ? '#ffd23c' : '#ff4f93'} />)}</g><circle cx={1400} cy={470} r={348} fill="none" stroke="#ffd23c" strokeWidth={7} strokeDasharray="4 22" strokeLinecap="round" />
      {R(26).map((i) => <g key={i} transform={`translate(${(i * 233) % 1900 + 10} ${(i * 137) % 760 + 30}) scale(${0.5 + 0.3 * wave(t, 1, i * 0.13)})`}>{(i * 233) % 1900 < 950 || i % 4 === 0 ? <path d="M0 -24L6 -6L24 0L6 6L0 24L-6 6L-24 0L-6 -6Z" fill={['#ffd23c', '#ff8fb8', '#8fe0d0'][i % 3]} opacity={0.8} /> : null}</g>)}
      <path d="M0 880C300 830 640 860 960 850S1600 830 1920 870V1080H0Z" fill="#d81e6e" /><path d="M0 930C400 890 900 920 1920 910V1080H0Z" fill="#7a1a5e" />{R(20).map((i) => <g key={i} transform={`translate(${i * 102 + 20} 1010)`}><path d="M0 -38L30 0L0 38L-30 0Z" fill={i % 2 ? '#ffd23c' : '#35ad63'} /><circle r={9} fill="#fff" /></g>)}
      <g transform={`rotate(${wave(t, 1) * 0.8} 1400 920)`}><P x={1400} y={930} a={0} s={1.18} ph={0} d={0} seed={1} /></g>
      <g transform={`translate(${hx} ${hy}) rotate(${6 + wave(t, 2) * 5})`}><path d={`M-4 -6C-30 ${-60 - fl * 50} -80 ${-90 - fl * 60} -116 ${-84 - fl * 70}C-96 -40 -50 0 -4 10Z`} fill="#8fe0d0" stroke="#0f2a6a" strokeWidth={5} /><path d="M-60 26C-100 40 -150 40 -186 70C-150 74 -100 74 -50 46Z" fill="#ff4f93" /><path d="M-66 20C-40 -20 10 -32 46 -24C66 -48 104 -40 108 -12C104 10 84 14 66 12C40 46 -20 60 -66 20Z" fill="#26b39a" stroke="#0f2a6a" strokeWidth={6} /><path d="M60 14C40 44 0 48 -24 38C0 30 30 20 46 2Z" fill="#ff8a3c" /><path d="M106 -18L206 2L106 -4Z" fill="#0f2a6a" /><circle cx={84} cy={-18} r={6} fill="#0f2a6a" /></g>
    </Svg>
  );
};
