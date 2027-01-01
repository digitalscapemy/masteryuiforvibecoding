import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0355GladiolusSword: React.FC = () => {
  const t = useT(), G = '#e6c06a';
  const Sp = ({x, y, s, ph, c}: {x: number; y: number; s: number; ph: number; c: string[]}) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, ph) * 1.2})`}>{[-13, 11, -25, 24].map((a, i) => <path key={i} d={`M-22 0C-26 -300 -14 -${560 - i * 50} 0 -${720 - i * 70}C14 -${560 - i * 50} 26 -300 22 0Z`} transform={`rotate(${a * 0.75})`} fill={i % 2 ? '#1f7a62' : '#14594a'} stroke={G} strokeWidth={4} />)}<path d="M-9 0L-4 -900H4L9 0Z" fill="#2f9a74" />
    {R(11).map((i) => { const u = i / 10, k = hold(t + ph - i * 0.045, 0.02, 0.22, 0.62, 0.88) * (1 - ss(0.8, 1, u) * 0.6), m = i % 2 ? 1 : -1, sz = 1.1 - u * 0.62; return <g key={i} transform={`translate(${m * 15} ${-260 - i * 62}) rotate(${m * (46 - u * 22)}) scale(${sz})`}><path d="M-22 6C-32 -40 -14 -80 0 -96C14 -80 32 -40 22 6Z" fill="#2f9a74" stroke={G} strokeWidth={3} />{[-58, 58, -30, 30, 0].map((a, j) => <path key={j} d="M0 0C-44 -34 -44 -100 0 -142C44 -100 44 -34 0 0Z" transform={`translate(0 -34) rotate(${a * k}) scale(${0.25 + 0.75 * k} ${0.5 + 0.5 * k})`} fill={j === 4 ? c[0] : j > 1 ? c[1] : c[2]} stroke={G} strokeWidth={3.4} />)}<path d={`M0 -40V${-60 - k * 60}`} stroke="#fff3cf" strokeWidth={5} opacity={k} /><path d="M0 -44C-15 -62 -12 -84 0 -98C12 -84 15 -62 0 -44Z" fill={c[3]} opacity={k} /></g>; })}</g>;
  return (
    <Svg bg="#0c3a40">
      <defs><Rg id="b" c={['#1f6f72', '#0f464c', '#07262c']} y={0.9} r={1} /></defs><rect width={W} height={H} fill="url(#b)" />
      {R(25).map((i) => <path key={i} d="M0 0L-38 -1400H38Z" transform={`translate(960 1120) rotate(${(i - 12) * 7.5})`} fill={G} opacity={i % 2 ? 0.05 : 0.13 + 0.05 * wave(t, 1, Math.abs(i - 12) / 12)} />)}{R(6).map((i) => <circle key={i} cx={960} cy={1120} r={300 + i * 190} fill="none" stroke={G} strokeWidth={i % 2 ? 3 : 7} opacity={0.35} />)}
      {[-1, 1].map((m) => <g key={m} transform={`translate(${960 + m * 960} 0) scale(${-m} 1)`}>{R(4).map((i) => <path key={i} d={`M${26 + i * 20} 0V${900 - i * 130}L${26 + i * 20 + 60} ${960 - i * 130}`} stroke={G} strokeWidth={i % 2 ? 2.5 : 6} fill="none" />)}</g>)}
      <Sp x={330} y={1110} s={0.84} ph={0.5} c={['#fff3e2', '#fbe0c6', '#f0c8a0', '#e0573e']} /><Sp x={1590} y={1110} s={0.84} ph={0.5} c={['#fff3e2', '#fbe0c6', '#f0c8a0', '#e0573e']} /><Sp x={640} y={1120} s={0.98} ph={0.25} c={['#ffb08c', '#ff8a6a', '#e8604c', '#fff0c9']} /><Sp x={1280} y={1120} s={0.98} ph={0.25} c={['#ffb08c', '#ff8a6a', '#e8604c', '#fff0c9']} /><Sp x={960} y={1130} s={1.16} ph={0} c={['#ff8a78', '#f0594f', '#c9353c', '#ffe6a8']} />
      <path d="M0 1040H1920V1080H0Z" fill="#07262c" /><path d="M0 1040H1920M0 1056H1920" stroke={G} strokeWidth={5} />
    </Svg>
  );
};
