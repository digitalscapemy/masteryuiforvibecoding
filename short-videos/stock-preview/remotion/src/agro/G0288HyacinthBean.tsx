import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0288HyacinthBean: React.FC = () => {
  const t = useT(), r = mulberry32(67);
  const Pd = ({x, y, s, a, ph}: {x: number; y: number; s: number; a: number; ph: number}) => { const gl = 0.5 + 0.5 * wave(t, 1, ph); return <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, ph) * 4}) scale(${s})`}><path d="M0 -20Q-4 0 -6 16" stroke="#6a2a6e" strokeWidth={9} strokeLinecap="round" /><path d="M-8 10C70 20 100 120 84 220C74 290 30 340 -16 372C-10 340 -40 320 -54 270C-82 180 -78 40 -8 10Z" fill="url(#pd)" /><path d="M-8 10C70 20 100 120 84 220C74 290 30 340 -16 372C-10 340 -40 320 -54 270C-82 180 -78 40 -8 10Z" fill="url(#gl)" opacity={0.35 + gl * 0.6} />
    {[[2, 82, 30], [12, 160, 36], [6, 240, 32], [-10, 306, 20]].map(([X, Y, q], i) => <g key={i}><ellipse cx={X} cy={Y} rx={q * 1.25} ry={q * 1.15} fill="#ff9a5c" opacity={0.28 * gl} /><ellipse cx={X} cy={Y} rx={q} ry={q * 0.82} fill="#3c0b3f" opacity={0.62} transform={`rotate(24 ${X} ${Y})`} /></g>)}
    {R(12).map((i) => <path key={i} d={`M-58 ${70 + i * 20}C-20 ${60 + i * 21} 30 ${80 + i * 20} ${82 - Math.abs(i - 6) * 4} ${60 + i * 20}`} stroke="#ffd0b0" strokeWidth={1.6} opacity={0.22} fill="none" />)}<path d="M-8 10C70 20 100 120 84 220C74 290 30 340 -16 372" stroke="#ffcf9a" strokeWidth={6} opacity={0.5 + gl * 0.5} fill="none" strokeLinecap="round" /><path d="M-8 10C-78 40 -82 180 -54 270C-40 320 -10 340 -16 372" stroke="#5a1560" strokeWidth={6} fill="none" /></g>; };
  const Fl = ({x, y, s, ph}: {x: number; y: number; s: number; ph: number}) => <g transform={`translate(${x} ${y}) rotate(${wave(t, 1, ph) * 7}) scale(${s})`}><path d="M0 120V-170" stroke="#7a3a7c" strokeWidth={8} />{R(9).map((i) => { const m = i % 2 ? 1 : -1, q = 1 - i * 0.075; return <g key={i} transform={`translate(${m * 8} ${80 - i * 29}) rotate(${m * 64}) scale(${q})`}><path d="M0 0C-44 -12 -44 -58 0 -64C44 -58 44 -12 0 0Z" fill="#e06ac0" /><path d="M0 -6C-26 -14 -26 -44 0 -50C26 -44 26 -14 0 -6Z" fill="#f9a8dc" /><path d="M0 0C-10 -12 -8 -28 0 -34C8 -28 10 -12 0 0Z" fill="#a82f8c" /></g>; })}</g>;
  const Lf = ({x, y, a, s, o}: {x: number; y: number; a: number; s: number; o: number}) => <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, x / 700) * 3}) scale(${s})`} opacity={o}><path d="M0 0C-90 -10 -130 -90 -80 -160C-50 -200 -20 -210 0 -250C20 -210 50 -200 80 -160C130 -90 90 -10 0 0Z" fill="url(#lf)" /><path d="M0 0V-220M0 -30L-70 -110M0 -30L70 -110M0 -100L-44 -160M0 -100L44 -160" stroke="#a04a8c" strokeWidth={5} fill="none" opacity={0.7} /></g>;
  return (
    <Svg>
      <defs><Rg id="b" c={['#ffe3a0', '#f2a55c', '#8c3f5c', '#2c1236']} x={0.72} y={0.3} r={0.95} /><Lg id="pd" c={['#b03a9c', '#7a1f7c', '#a82f7c']} /><Rg id="gl" c={['#ff9a7a', '#e0409a', '#7a1f7c']} x={0.66} y={0.4} r={0.6} o={[0.95, 0.5, 0]} /><Lg id="lf" c={['#c9d05c', '#4f7a3c', '#2c4a34']} /><Rg id="bk" c={['#fff0c0', '#ffd68a', '#ffc060']} o={[0.5, 0.4, 0]} /></defs><rect width={W} height={H} fill="url(#b)" />
      {R(30).map((i) => { const x = r() * W, y = r() * H, q = 26 + r() * 74; return <circle key={i} cx={x + wave(t, 1, r()) * 24} cy={y + wave(t, 1, r()) * 16} r={q} fill={i % 3 ? 'url(#bk)' : '#e88ab0'} opacity={(i % 3 ? 0.6 : 0.16) * (0.6 + 0.4 * wave(t, 1, r()))} />; })}
      <Lf x={1180} y={150} a={200} s={1.1} o={0.5} /><Lf x={1840} y={420} a={250} s={1.2} o={0.5} />
      <path d={sm([[1000, -20], [1120, 90], [1320, 120], [1520, 90], [1700, 140], [1940, 110]])} stroke="#6a2a6e" strokeWidth={17} fill="none" />
      <Lf x={1060} y={60} a={-130} s={0.95} o={1} /><Lf x={1480} y={96} a={200} s={0.8} o={1} /><Lf x={1800} y={130} a={150} s={1.1} o={1} />
      <Pd x={1170} y={130} s={1.25} a={9} ph={0} /><Pd x={1370} y={140} s={1.6} a={-4} ph={0.3} /><Pd x={1620} y={136} s={1.35} a={-10} ph={0.6} /><Pd x={1790} y={160} s={1.05} a={-16} ph={0.85} />
      <Fl x={1000} y={720} s={1.1} ph={0.2} /><Fl x={1740} y={850} s={1.35} ph={0.7} /><path d="M1000 850C1010 960 980 1040 960 1100M1740 1010C1730 1050 1740 1080 1750 1100" stroke="#7a3a7c" strokeWidth={10} fill="none" />
      {R(26).map((i) => { const u = fr(t + i / 26), x = 300 + (i * 211) % 1600; return <circle key={i} cx={x + Math.sin(u * 8 + i) * 40} cy={1100 - u * 1150} r={2 + (i % 3) * 1.5} fill="#fff0c0" opacity={Math.sin(u * Math.PI) * 0.8} />; })}
    </Svg>
  );
};
