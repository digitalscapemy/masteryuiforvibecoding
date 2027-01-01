import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;

const NH = 13, X0 = -140, X1 = 2060;
export const X0128RobinTracks: React.FC = () => {
  const t = useT();

  const tt = mod(t + 0.4), u = tt * NH, k = Math.floor(u + 1e-9), f = u - k, go = ss(0.34, 0.86, f), air = f > 0.34 && f < 0.86 ? Math.sin(((f - 0.34) / 0.52) * Math.PI) : 0, st = (X1 - X0) / NH, x = X0 + (k + go) * st, y = 760 - air * 92, cr = f < 0.34 ? Math.sin((f / 0.34) * Math.PI) : f > 0.86 ? Math.sin(((f - 0.86) / 0.14) * Math.PI) * 0.8 : 0, pk = k % 4 === 2 && f < 0.34 ? Math.sin((f / 0.34) * Math.PI) : 0, K = '#2b3440', bl = k % 3 === 1 ? pulse(f, 0.15, 0.05) : 0;
  const Foot = ({a, b}: {a: number; b: number}) => <path d={`M${a} ${b}l24 -6M${a} ${b}l26 3M${a} ${b}l21 12M${a} ${b}l-15 3`} stroke="#9fb4c6" strokeWidth={5} strokeLinecap="round" />;
  return (
    <Svg bg="#fbfcfd">
      <defs><LG id="b" c={['#eef4f8', '#fbfcfd .55', '#ffffff']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><path d="M0 640C300 560 560 600 820 640C1100 680 1400 580 1920 620" stroke="#b9cad8" strokeWidth={4} fill="none" strokeLinecap="round" /><path d="M0 760C400 720 900 780 1300 744C1600 720 1800 750 1920 744" stroke="#d3dfe8" strokeWidth={3} fill="none" opacity={0.8} />
      {[[250, 600, 1], [360, 606, 0.7], [1500, 604, 1.1], [1640, 598, 0.75], [1750, 606, 0.95]].map(([a, b, s], i) => <g key={i} transform={`translate(${a} ${b}) scale(${s})`} stroke="#8ea3b4" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M0 0V-200M0 -190L-16 -160M0 -190L16 -160M0 -158L-28 -116M0 -158L28 -116M0 -118L-40 -66M0 -118L40 -66M0 -76L-50 -20M0 -76L50 -20" /></g>)}
      <g transform="translate(1180 690)" stroke="#8ea3b4" strokeWidth={5} fill="#fff" strokeLinejoin="round"><path d="M-70 0V-60H70V0" /><path d="M-90 -60L0 -120L90 -60Z" /><path d="M0 0V130M-26 130H26" /><path d="M-96 -62Q-40 -112 0 -136Q40 -112 96 -62Q40 -80 0 -104Q-40 -80 -96 -62Z" fill="#fff" stroke="#b9cad8" /></g>
      {seq(NH + 1).map((i) => { const a = X0 + i * st, past = 1 - ss(0.3, 0.75, i > k ? mod(tt - (i - 0.14) / NH) : tt - (i - 0.14) / NH); return past > 0.01 && <g key={i} opacity={past}><Foot a={a - 8} b={862} /><Foot a={a + 6} b={884} /></g>; })}
      <ellipse cx={x} cy={872} rx={84 - 34 * air} ry={10 - 4 * air} fill="#b9cad8" opacity={0.55 - 0.25 * air} />
      <g transform={`translate(${x} ${y + 100}) scale(${1 + cr * 0.07} ${1 - cr * 0.1}) translate(0 -100) rotate(${-12 * air + pk * 46} 0 40)`}>
        <path d={`M-10 74L${-16 + air * 16} ${100 - air * 20}M16 74L${12 + air * 14} ${100 - air * 20}`} stroke={K} strokeWidth={6} strokeLinecap="round" />{[[-16, 0], [12, 0]].map(([a], i) => <path key={i} d={`M${a + air * 15} ${100 - air * 20}l20 2M${a + air * 15} ${100 - air * 20}l-12 2`} stroke={K} strokeWidth={5} strokeLinecap="round" />)}
        <path d={`M-80 20C-112 ${6 - air * 16} -140 ${-6 - air * 20} -160 ${-2 - air * 24}L-154 ${20 - air * 20}C-130 ${26 - air * 14} -100 40 -74 46Z`} fill="#fff" stroke={K} strokeWidth={6} strokeLinejoin="round" /><path d="M-88 24C-84 -40 -30 -92 30 -92C84 -92 108 -50 100 -6C92 50 50 84 0 82C-46 80 -84 64 -88 24Z" fill="#fff" stroke={K} strokeWidth={6} /><path d="M34 -62C60 -74 92 -66 98 -34C102 6 78 54 40 56C10 54 6 20 14 -14C18 -36 22 -54 34 -62Z" fill="#ef5b3a" /><path d={`M-70 4C-50 -34 0 -38 20 -14C14 ${26 - air * 30} -20 ${46 - air * 50} -70 ${44 - air * 60}C-80 30 -80 16 -70 4Z`} fill="#fff" stroke={K} strokeWidth={5.5} strokeLinejoin="round" /><path d={`M-56 ${26 - air * 26}q30 4 54 -14M-50 ${12 - air * 10}q24 0 44 -14`} stroke={K} strokeWidth={4} fill="none" strokeLinecap="round" /><path d="M96 -52L134 -42L98 -32Z" fill="#f0a53a" stroke={K} strokeWidth={5} strokeLinejoin="round" /><ellipse cx={66} cy={-56} rx={7} ry={7.5 * (1 - bl)} fill={K} />
      </g>
      {f > 0.86 && seq(6).map((i) => { const q = (f - 0.86) / 0.14; return <circle key={i} cx={x + (i - 2.5) * 26 * (0.6 + q)} cy={868 - Math.sin(q * 3) * 20} r={5 - q * 2} fill="#d3dfe8" opacity={1 - q} />; })}
      <path d="M0 980C400 950 800 1000 1200 972C1500 950 1750 980 1920 968" stroke="#d3dfe8" strokeWidth={4} fill="none" />
      {rg(5, 46, (r, i) => <circle key={i} cx={r() * W + 20 * wave(t, 1, r())} cy={mod(r() + t * (1 + (i % 2))) * 1120 - 20} r={3 + r() * 6} fill="none" stroke="#9fb4c6" strokeWidth={2.6} />)}
    </Svg>
  );
};
