import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0373FuchsiaDancers: React.FC = () => {
  const t = useT();
  const Fu = ({x, y, s, ph, k, c}: {x: number; y: number; s: number; ph: number; k: number; c: number}) => { const sp = TAU * (t * k + ph), op = 0.66 + 0.34 * wave(t, 2, ph), C = [['#f0458c', '#b81f62', '#ff9ac4'], ['#ff6a7c', '#c9344c', '#ffc0c4'], ['#e058c9', '#9c2c92', '#f7b0ea']][c], P = [['#6a3fd0', '#8f6af0', '#4a2498'], ['#8a3fc0', '#b06ae6', '#5f2090'], ['#fff0fa', '#ffffff', '#e6c4e0']][c]; const ring = (n: number, off: number) => R(n).map((i) => { const a = sp + (i / n) * TAU + off; return {a, z: Math.sin(a), i}; }).sort((p, q) => p.z - q.z);
    return <g transform={`translate(${x + wave(t, 1, ph) * 26} ${y + wave(t, 2, ph) * 14}) rotate(${wave(t, 1, ph + 0.2) * 7}) scale(${s})`}><path d={`M0 -150C${wave(t, 1, ph) * 8} -230 -8 -330 ${-wave(t, 1, ph) * 30} ${-y / s - 60}`} stroke="#7a5a4c" strokeWidth={6} fill="none" /><ellipse cy={-142} rx={15} ry={22} fill="#5f9a54" /><path d="M-17 -126C-22 -70 -26 -40 -30 -20H30C26 -40 22 -70 17 -126C10 -134 -10 -134 -17 -126Z" fill={C[0]} /><path d="M-8 -122C-12 -80 -14 -50 -16 -26" stroke={C[2]} strokeWidth={6} strokeLinecap="round" fill="none" />
      {ring(4, 0.5).filter((q) => q.z < 0).map((q) => <path key={`s${q.i}`} d={`M${Math.cos(q.a) * 20} -26C${Math.cos(q.a) * 110} ${-70 - op * 20} ${Math.cos(q.a) * 190} ${-60 - op * 40} ${Math.cos(q.a) * 210} ${-90 - op * 46}C${Math.cos(q.a) * 190} ${0 - op * 20} ${Math.cos(q.a) * 90} 10 ${Math.cos(q.a) * 20 + 6} 2Z`} fill={C[1]} />)}
      {ring(9, 0).map((q) => { const w = 84 + op * 74, X = Math.cos(q.a) * w, X0 = Math.cos(q.a) * 24, d = 0.28 + 0.14 * op, yy = 112 - op * 26 + q.z * w * d * 0.5, tw = Math.cos(q.a + 0.5) * w, tw2 = Math.cos(q.a - 0.5) * w; return <path key={`p${q.i}`} d={`M${X0 - 12} -14C${tw2 * 0.7} 20 ${tw2 * 0.95} 60 ${tw2} ${yy - 8 + Math.sin(q.a - 0.5) * 9}Q${X} ${yy + 24} ${tw} ${yy - 8 + Math.sin(q.a + 0.5) * 9}C${tw * 0.95} 60 ${tw * 0.7} 20 ${X0 + 12} -14Z`} fill={q.z < -0.2 ? P[2] : q.i % 2 ? P[0] : P[1]} opacity={0.96} />; })}
      {ring(7, 0.2).filter((q) => q.z > -0.3).map((q) => <g key={`l${q.i}`}><path d={`M${Math.cos(q.a) * 9} 60L${Math.cos(q.a) * 26} ${196 + q.i * 4}`} stroke="#ffb0d0" strokeWidth={3.4} /><ellipse cx={Math.cos(q.a) * 26} cy={202 + q.i * 4} rx={6} ry={9} fill="#f6d67a" /></g>)}<path d="M0 60V262" stroke="#ff8ab8" strokeWidth={5} /><circle cy={268} r={9} fill="#fff0c9" />
      {ring(4, 0.5).filter((q) => q.z >= 0).map((q) => <g key={`f${q.i}`}><path d={`M${Math.cos(q.a) * 20 - 14} -24C${Math.cos(q.a) * 90 - 20} ${-50 - op * 24} ${Math.cos(q.a) * 170} ${-40 - op * 40} ${Math.cos(q.a) * 205} ${-76 - op * 46}C${Math.cos(q.a) * 190} ${20 - op * 20} ${Math.cos(q.a) * 100 + 10} 34 ${Math.cos(q.a) * 20 + 16} 8Z`} fill={C[0]} /><path d={`M${Math.cos(q.a) * 30} -8C${Math.cos(q.a) * 90} -20 ${Math.cos(q.a) * 150} ${-30 - op * 26} ${Math.cos(q.a) * 186} ${-62 - op * 40}`} stroke={C[2]} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.8} /></g>)}</g>; };
  return (
    <Svg>
      <defs><Lg id="b" c={['#2c1b4c', '#56326f', '#a8608c', '#e0a0a0']} /><Lg id="l" c={['#fff0d8', '#fff0d8']} o={[0.5, 0]} /></defs><rect width={W} height={H} fill="url(#b)" />
      {R(90).map((i) => <path key={i} d={`M${(i * 313) % 1900} ${(i * 191) % 900}q${60 + (i % 5) * 20} ${-12 + (i % 7) * 4} ${140 + (i % 4) * 50} 0`} stroke={['#7a4a8c', '#c97a9c', '#4a2c66'][i % 3]} strokeWidth={22} strokeLinecap="round" opacity={0.13} fill="none" />)}
      {[320, 960, 1600].map((x, i) => <path key={x} d={`M${x + (i - 1) * 60} -40L${x - 260 + wave(t, 1, i / 3) * 90} 1000H${x + 260 + wave(t, 1, i / 3) * 90}Z`} fill="url(#l)" opacity={0.6} />)}
      <path d="M0 960C500 920 1400 920 1920 960V1080H0Z" fill="#3a2250" />{[320, 960, 1600].map((x, i) => <ellipse key={x} cx={x + wave(t, 1, i / 3) * 90} cy={1000} rx={270} ry={40} fill="#ffe0c8" opacity={0.3} />)}
      {[[120, 90, -30], [420, 40, 20], [700, 70, -16], [1230, 50, 24], [1500, 80, -20], [1810, 50, 16]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, i * 0.17) * 5})`}>{[-70, -25, 25, 70].map((b, j) => <path key={b} d={leaf(150, 44)} transform={`rotate(${b + 180})`} fill={j % 2 ? '#4f7a5c' : '#3a6050'} />)}</g>)}
      <Fu x={170} y={520} s={0.72} ph={0.2} k={3} c={1} /><Fu x={1750} y={500} s={0.74} ph={0.7} k={3} c={0} /><Fu x={560} y={420} s={0.98} ph={0.5} k={3} c={2} /><Fu x={1370} y={410} s={1.0} ph={0.35} k={3} c={1} /><Fu x={960} y={560} s={1.42} ph={0} k={2} c={0} />
      {R(26).map((i) => { const q = fr(t + i / 26); return <circle key={i} cx={(i * 283) % 1900 + Math.sin(q * 8 + i) * 40} cy={1060 - q * 1060} r={2.5 + (i % 4)} fill="#ffe9c9" opacity={0.6 * Math.sin(q * Math.PI)} />; })}
    </Svg>
  );
};
