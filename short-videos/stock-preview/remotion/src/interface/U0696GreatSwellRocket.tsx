import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type N = number;
const cl = (x: N, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const es = (x: N) => { const k = cl(x); return k * k * (3 - 2 * k); };
const md = (x: N, m = 1) => ((x % m) + m) % m;
const lp = (a: N, b: N, k: N) => a + (b - a) * k;
const ra = <T,>(n: N, f: (i: N) => T) => Array.from({length: n}, (_, i) => f(i));
/** 0..1 licin antara fasa a dan b; hold = naik a-b, turun c-d. */
const seg = (t: N, a: N, b: N) => es((t - a) / (b - a));
const hold = (t: N, a: N, b: N, c: N, d: N) => seg(t, a, b) - seg(t, c, d);
const mx = (a: string, b: string, k: N) => { const p = (s: string, i: N) => parseInt(s.length < 6 ? s[i + 1] + s[i + 1] : s.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const pg = (p: N[][], close = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (close ? 'Z' : '');
const Sv: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const LG: React.FC<{id: string; c: string[]; h?: boolean; o?: N[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string; a?: N; m?: string}> = ({id, c, a = 1, m}) => <radialGradient id={id}><stop offset="0" stopColor={m ?? c} stopOpacity={a} /><stop offset=".45" stopColor={c} stopOpacity={a * 0.4} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>;

/** Tekstur bintik pegun, dilukis sekali. */
const Gr: React.FC<{a?: N; n?: N; c?: string[]; s?: N}> = ({a = 0.07, n = 26000, c = ['#000', '#fff'], s = 1.6}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const g = ref.current!.getContext('2d')!, r = mulberry32(9); g.clearRect(0, 0, W, H); for (let i = 0; i < n; i++) { g.fillStyle = c[i % c.length]; g.globalAlpha = a * (0.4 + r()); const k = s * (0.5 + r()); g.fillRect(r() * W, r() * H, k, k); } }, []);
  return <canvas ref={ref} width={W} height={H} style={{position: 'absolute', inset: 0}} />;
};

/** roket muncul dari ombak besar gaya cetakan blok. */
export const U0696GreatSwellRocket: React.FC = () => { const t = useT(); const Cw = (x: N, y: N, s: N, o: N, c: string, c2: string, k: N) => { const sw = wave(t, 1, o) * 26; return <g key={k} transform={`translate(${x + sw} ${y + wave(t, 2, o) * 10}) scale(${s})`}><path d="M-700 420C-560 160 -420 -140 -120 -250C60 -310 250 -240 300 -90C318 -20 270 40 210 30C250 -20 230 -90 150 -110C40 -130 -60 -30 -60 120C-60 260 60 380 260 420Z" fill={c} stroke="#16244a" strokeWidth={8} />{ra(8, (i) => <path key={i} d={`M${-640 + i * 62} 420C${-500 + i * 56} ${180 + i * 14} ${-390 + i * 44} ${-90 + i * 26} ${-130 + i * 20} ${-210 + i * 24}C${10 + i * 8} ${-256 + i * 20} ${130 - i * 6} ${-220 + i * 14} ${210 - i * 18} ${-150 + i * 8}`} stroke={i % 2 ? c2 : '#f5ecd6'} strokeWidth={9} fill="none" strokeDasharray="120 26 60 20" strokeDashoffset={226 * 2 * t} strokeLinecap="round" />)}
      {ra(22, (i) => { const q = i / 21, a = lp(-2.5, 0.25, q), bx = 120 + Math.cos(a) * 210 - 60 * (1 - q), by = -90 + Math.sin(a) * 170, r = 26 + (i % 3) * 9; return <g key={i} transform={`translate(${bx + wave(t, 3, q) * 5} ${by + wave(t, 3, q + 0.25) * 5})`}><circle r={r} fill="#f5ecd6" stroke="#16244a" strokeWidth={6} /><path d={`M${-r * 0.4} ${r * 0.2}a${r * 0.5} ${r * 0.5} 0 0 1 ${r * 0.8} ${-r * 0.3}`} stroke="#8fb0cf" strokeWidth={5} fill="none" /></g>; })}</g>; };
  const ry = wave(t, 1, 0.2) * 24;
  return <><Sv><defs><LG id="s" c={['#e9c48f', '#f2dfb6', '#f5ecd6']} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(5, (i) => <path key={i} d={`M${md(i * 0.21 - t) * 2600 - 500} ${120 + i * 66}h${360 - i * 30}q30 0 30 15t-30 15h-${240 - i * 20}q-30 0 -30 15`} stroke="#d9a873" strokeWidth={6} fill="none" opacity={0.6} />)}<circle cx={1640} cy={250} r={120} fill="#d2452f" />
    <path d="M1180 760L1420 560L1500 600L1560 556L1820 760Z" fill="#5f7fa8" stroke="#16244a" strokeWidth={6} /><path d="M1420 560L1500 600L1560 556L1610 594L1560 640L1510 616L1450 650L1380 594Z" fill="#f5ecd6" /><path d={`M-20 1090V770` + ra(25, (i) => `q40 ${-30 - (i % 3) * 9} 82 0`).join('') + 'V1090Z'} fill="#3f6fa0" stroke="#16244a" strokeWidth={6} transform={`translate(${-80 + wave(t, 1) * 30} 0)`} />
    <g transform={`translate(930 ${330 + ry}) rotate(${24 + wave(t, 2) * 1.5}) scale(1.1)`}>{ra(5, (i) => { const l = 180 + 40 * wave(t, 7, i * 0.21); return <path key={i} d={`M${-36 + i * 18} 170C${-60 + i * 30} 230 ${-44 + i * 22} ${200 + l * 0.5} ${-50 + i * 25} ${190 + l}C${-20 + i * 14} ${200 + l * 0.6} ${-20 + i * 16} 230 ${-20 + i * 18} 170Z`} fill={i % 2 ? '#f0a03c' : '#d2452f'} stroke="#16244a" strokeWidth={6} />; })}<path d="M-66 50L-140 180L-54 150ZM66 50L140 180L54 150Z" fill="#2b4f86" stroke="#16244a" strokeWidth={8} strokeLinejoin="round" /><path d="M0 -230C70 -160 84 -50 66 170H-66C-84 -50 -70 -160 0 -230Z" fill="#f5ecd6" stroke="#16244a" strokeWidth={9} /><path d="M0 -230C34 -197 56 -156 67 -104H-67C-56 -156 -34 -197 0 -230Z" fill="#d2452f" stroke="#16244a" strokeWidth={8} /><circle cy={-28} r={36} fill="#8fb0cf" stroke="#16244a" strokeWidth={9} /><path d="M-70 70q23 -24 46 0t46 0t46 0" stroke="#2b4f86" strokeWidth={9} fill="none" /><path d="M-68 104q23 -24 46 0t46 0t46 0" stroke="#2b4f86" strokeWidth={9} fill="none" /></g>
    {Cw(620, 760, 1.12, 0, '#2b4f86', '#6f9ac4', 0)}{ra(24, (i) => { const p = md(i * 0.37 + t * 2), a = -0.4 - (i * 0.618 % 1) * 1.7; return <circle key={i} cx={860 + Math.cos(a) * p * 330} cy={600 + Math.sin(a) * p * 330 + p * p * 240} r={5 + i % 4 * 4} fill="#f5ecd6" stroke="#16244a" strokeWidth={4} opacity={Math.sin(Math.PI * p)} />; })}{Cw(1560, 960, 0.62, 0.4, '#3f6fa0', '#8fb0cf', 1)}
    <path d={`M-160 1090V960` + ra(20, (i) => `q60 ${-54 - (i % 2) * 20} 120 0`).join('') + 'V1090Z'} fill="#1d3a6b" stroke="#16244a" strokeWidth={8} transform={`translate(${t * 240 - 100} 0)`} /><path d={`M-160 1100V1016` + ra(20, (i) => `q60 -40 120 0`).join('') + 'V1100Z'} fill="#2b4f86" stroke="#16244a" strokeWidth={7} transform={`translate(${-t * 120} 0)`} />
  </Sv><Gr a={0.16} s={2.2} n={36000} c={['#7a5a30', '#fff']} /></>; };
