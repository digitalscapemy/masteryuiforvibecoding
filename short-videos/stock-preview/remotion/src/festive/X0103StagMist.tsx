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
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

const TR = (s: number, n: number, y: number, h0: number, h1: number, c: string) => rg(s, n, (r, i) => { const x = ((i + 0.2 + r() * 0.6) / n) * (W + 200) - 100, h = h0 + r() * (h1 - h0), w = h * (0.17 + r() * 0.05); let d = `M${x} ${y - h}`; const m = 8; for (let k = 1; k <= m; k++) { const q = k / m; d += `L${x + w * q + 4} ${y - h + h * 0.94 * q}L${x + w * q * 0.56} ${y - h + h * 0.94 * q - 7}`; } d += `L${x + 7} ${y - h * 0.06}V${y + 40}H${x - 7}V${y - h * 0.06}`; for (let k = m; k >= 1; k--) { const q = k / m; d += `L${x - w * q * 0.56} ${y - h + h * 0.94 * q - 7}L${x - w * q - 4} ${y - h + h * 0.94 * q}`; } return {d: d + 'Z', c}; });
const L1 = TR(3, 26, 640, 180, 330, '#a9c0d0'), L2 = TR(5, 19, 760, 260, 470, '#7c9cb3'), L3 = TR(8, 7, 900, 480, 760, '#4a6f8c').filter((_, i) => i !== 3 && i !== 4), L4 = [...TR(11, 3, 1150, 900, 1100, '#16324a')].filter((_, i) => i !== 1);
const ANT = 'M0 0C-30 -40 -74 -60 -84 -120C-90 -160 -76 -200 -60 -226M-84 -120C-104 -130 -124 -150 -130 -180M-40 -46C-66 -48 -90 -60 -104 -80M-78 -166C-58 -176 -46 -196 -44 -216';
export const X0103StagMist: React.FC = () => {
  const t = useT();

  const hd = ss(0.18, 0.3, t) - ss(0.62, 0.74, t), br = 1 + 0.008 * wave(t, 3), ear = pulse(t, 0.45, 0.012) + pulse(t, 0.49, 0.012) + pulse(t, 0.86, 0.012), mist = (y: number, s: number, o: number, k: number, p: number) => seq(4).map((i) => { const q = mod(i / 4 + p + t * k); return <ellipse key={i} cx={q * (W + 1500) - 750} cy={y + 12 * wave(t, 1, i / 4)} rx={640 * s} ry={70 * s} fill="url(#m)" opacity={o * Math.min(1, q * 5, (1 - q) * 5)} />; });
  const SC = '#122a3f';
  return (
    <Svg bg="#dfe9ee">
      <defs><LG id="s" c={['#b9cfdc', '#e3ebec .6', '#f6ead9']} /><RG id="m" c={['#f6f8f6 0 .95', '#f6f8f6 .5 .55', '#f6f8f6 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#s)" /><circle cx={1240} cy={330} r={110} fill="#fffaf0" opacity={0.9} /><circle cx={1240} cy={330} r={190} fill="#fffaf0" opacity={0.28 + 0.05 * wave(t, 1)} />
      <path d="M0 560C300 440 520 520 800 470C1100 420 1400 520 1920 430V1080H0Z" fill="#c6d7e1" />{L1.map((q, i) => <path key={i} d={q.d} fill={q.c} />)}<path d="M0 640C600 610 1200 650 1920 626V1080H0Z" fill="#a9c0d0" />{mist(630, 1, 0.9, 1, 0)}
      {L2.map((q, i) => <g key={i}><path d={q.d} fill="#1d3a50" opacity={0.14} transform="translate(8 10)" /><path d={q.d} fill={q.c} /></g>)}<path d="M0 752C500 720 1100 770 1920 736V1080H0Z" fill="#7c9cb3" />{mist(770, 1.1, 0.85, 1, 0.13)}
      {L3.map((q, i) => <g key={i}><path d={q.d} fill="#10283a" opacity={0.18} transform="translate(12 14)" /><path d={q.d} fill={q.c} /></g>)}<path d="M0 880C300 850 700 880 960 850C1300 820 1600 880 1920 856V1080H0Z" fill="#4a6f8c" />
      <g transform="translate(860 862)"><ellipse cx={40} cy={8} rx={230} ry={16} fill="#10283a" opacity={0.35} />
        <g fill={SC}><path d="M-122 -170L-136 -90L-122 -60L-132 4H-110L-96 -66L-78 -150ZM-80 -160L-92 -84L-76 -50L-82 6H-60L-52 -60L-40 -150ZM74 -160L66 -70L70 6H92L94 -70L104 -150ZM112 -160L112 -76L120 6H142L134 -76L138 -160Z" /><path d={`M-142 -250C-120 -284 -20 -276 60 -282C110 -288 150 -330 166 -370L214 -350C206 -290 184 -210 146 -152C90 -128 -60 -132 -116 -140C-152 -160 -160 -220 -142 -250Z`} transform={`translate(0 ${-200 * (br - 1)}) scale(1 ${br})`} /><path d="M-144 -246Q-166 -232 -158 -204Q-146 -214 -138 -226Z" />
        <path d="M150 -330C140 -290 156 -230 182 -208C204 -240 214 -300 214 -346Z" /></g>
        <g transform={`translate(190 -366) scale(${1 - 1.72 * hd} 1)`} fill={SC}><g fill="none" stroke={SC} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round"><path d={ANT} transform="translate(-8 -14)" /><path d={ANT} transform="translate(12 -16) scale(-.72 .96)" /></g><path d="M-34 10C-34 -20 -10 -30 12 -26C36 -22 60 4 84 20Q90 32 78 38C50 40 20 42 -6 40C-26 36 -34 26 -34 10Z" /><path d={`M-20 -18C-44 -34 -66 -32 -76 -22C-62 -8 -40 -4 -22 -4Z`} transform={`rotate(${-20 * ear} -20 -10)`} /></g>
      </g>
      {mist(880, 1.1, 0.8, 1, 0.3)}<path d="M0 960C400 930 900 980 1300 950C1600 930 1800 960 1920 950V1080H0Z" fill="#2c4f6b" />{L4.map((q, i) => <path key={i} d={q.d} fill={q.c} />)}
      {seq(40).map((i) => <path key={i} d={`M${i * 50} 1090Q${i * 50 + 8 + 5 * wave(t, 2, i * 0.07)} ${1030 - (i % 4) * 14} ${i * 50 + (i % 2 ? 24 : -14) + 9 * wave(t, 2, i * 0.07)} ${1000 - (i % 5) * 12}`} stroke="#16324a" strokeWidth={6} fill="none" strokeLinecap="round" />)}{mist(1030, 1.2, 0.5, 1, 0.6)}
      <Snow t={t} n={70} s={2} r={[1.5, 4.5]} />
    </Svg>
  );
};
