import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const mod = (a: number, b = 1) => ((a % b) + b) % b;
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;
/** Helikopter perubatan dari sisi, menghadap kanan, pusat badan. ~560 lebar. r = fasa rotor 0..1. */
const Heli: React.FC<{r: number; c?: string; c2?: string; glass?: string; cross?: string; b?: number}> = ({r, c = '#e8582f', c2 = '#b93c1f', glass = '#1f3448', cross = '#fff', b = 0}) => { const s = Math.cos(TAU * r), q = Math.sin(TAU * r); return (
  <g>
    <path d="M-60 -34L-290 -52L-318 -112H-290L-262 -62L-40 -60Z" fill={c2} /><path d="M-300 -58L-330 -22H-306L-272 -52Z" fill={c2} />
    <path d="M-92 -40C-84 -84 -30 -96 40 -94C110 -92 168 -58 184 -8C190 26 164 48 120 50H-20C-70 48 -100 10 -92 -40Z" fill={c} /><path d="M-90 0C-30 14 100 16 184 -2C188 28 162 48 120 50H-20C-62 48 -88 24 -90 0Z" fill={c2} />
    <path d="M88 -78C132 -66 162 -36 172 -6L96 -4Q84 -4 84 -16V-66Q84 -78 88 -78Z" fill={glass} /><path d="M98 -66L128 -10H112L94 -44Z" fill="#fff" opacity={0.2} />
    <rect x={-10} y={-70} width={78} height={62} rx={10} fill={glass} opacity={0.92} /><path d="M-62 -50h16v16h16v16h-16v16h-16v-16h-16v-16h16z" fill={cross} transform="translate(12 4)" />
    <path d="M-34 -94L-20 -118H56L74 -92Z" fill={c2} /><rect x={12} y={-140} width={10} height={26} fill="#39444e" />
    <path d="M-30 50L-42 84M100 50L112 84M-86 84H140Q160 84 166 72" stroke="#39444e" strokeWidth={8} fill="none" strokeLinecap="round" />
    <ellipse cx={17} cy={-142} rx={300} ry={9} fill="#9fb0bc" opacity={0.22} /><path d={`M${17 - 300 * s} ${-142 - 6 * q}L17 -146L${17 + 300 * s} ${-142 + 6 * q}L17 -137Z`} fill="#2d3740" /><path d={`M${17 - 300 * q} ${-142 + 6 * s}L17 -146L${17 + 300 * q} ${-142 - 6 * s}L17 -137Z`} fill="#2d3740" opacity={0.75} />
    <g transform={`translate(-304 -88) rotate(${r * 720})`}><path d="M-4 -42H4V42H-4ZM-42 -4H42V4H-42Z" fill="#2d3740" /></g><circle cx={-304} cy={-88} r={44} fill="#9fb0bc" opacity={0.2} />
    <circle cx={-300} cy={-116} r={6} fill="#ff5b4a" opacity={0.3 + 0.7 * b} /><circle cx={40} cy={54} r={6} fill="#fff" opacity={1 - 0.7 * b} />
  </g>); };

/** Papercut berlapis: helikopter mengapung, tali menurunkan bakul ke tebing dan naik semula. */
const ridge = (seed: number, y: number, a: number, n: number) => { const p = L(n + 1, seed, (r, i) => `${(i * W) / n} ${y - r() * a - (i % 2) * a * 0.5}`); return `M0 ${H}L${p.join('L')}L${W} ${H}Z`; };
const Lay: React.FC<{d: string; c: string; o?: number}> = ({d, c, o = 14}) => <g><path d={d} fill="#1c1038" opacity={0.18} transform={`translate(0 ${-o})`} /><path d={d} fill="#1c1038" opacity={0.14} transform={`translate(0 ${-o * 0.5})`} /><path d={d} fill={c} /></g>;
const R1 = ridge(4, 560, 170, 9), R2 = ridge(11, 720, 160, 7), R3 = ridge(17, 880, 120, 11);
const Cl = 'M-190 30Q-190 -10 -140 -8Q-120 -60 -56 -42Q-10 -84 48 -42Q106 -54 124 -8Q184 -10 190 30Z';
export const D009CliffHoist: React.FC = () => {
  const t = useT(), hx = 700 + 18 * wave(t, 1), hy = 300 + 12 * wave(t, 2), len = 220 + 190 * (0.5 - 0.5 * Math.cos(TAU * t)), sw = 5 * wave(t, 3);
  const cloud = (x: number, y: number, s: number, k: number, c: string) => <g transform={`translate(${mod(x / 2500 + t * k) * 2500 - 290} ${y}) scale(${s})`}><path d={Cl} fill="#1c1038" opacity={0.16} transform="translate(6 12)" /><path d={Cl} fill={c} /></g>;
  return (
    <Sv bg="#ffb27a">
      <defs><G id="sky" v s="0 #5b3a8c, .35 #b5568f, .7 #f58a6a, 1 #ffd18c" /></defs><rect width={W} height={H} fill="url(#sky)" />
      {[430, 330, 230].map((r, i) => <circle key={r} cx={1330} cy={470} r={r + 8 * wave(t, 1, i * 0.12)} fill="#ffd89a" opacity={0.16 + i * 0.1} />)}<circle cx={1330} cy={470} r={140} fill="#fff0c4" />
      {cloud(300, 190, 0.9, 1, '#f6b0a0')}{cloud(1500, 120, 1.2, 1, '#e594a4')}
      <Lay d={R1} c="#c4659a" />{cloud(900, 600, 1.3, 1, '#ffd9b8')}<Lay d={R2} c="#8b4590" />{cloud(2100, 740, 1.5, 1, '#f7b6b0')}
      <Lay d="M0 1080V640L70 600L130 640L220 590L330 660L420 700L560 716L820 720L900 760L940 860L1010 910L1040 1080Z" c="#5c2f7d" />
      <path d="M130 640L220 590L260 690L200 760ZM420 700L560 716L520 800L440 780ZM700 718L820 720L840 800L740 830Z" fill="#7a4796" />
      {[[90, 610, 1.1], [180, 600, 0.8], [290, 640, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${1.5 * wave(t, 2, i * 0.2)})`}><path d="M0 -150L-40 -60H-20L-54 10H54L20 -60H40Z" fill="#33204f" /><path d="M0 -150L40 -60H20L54 10H0Z" fill="#26173f" /></g>)}
      <g transform={`translate(${hx} ${hy}) rotate(${sw} 10 60)`}>
        <path d={`M28 50V${50 + len}`} stroke="#2b1a44" strokeWidth={5} /><g transform={`translate(28 ${50 + len})`}><path d="M0 0L-66 40M0 0L66 40" stroke="#2b1a44" strokeWidth={5} /><path d="M-76 40H76L64 84H-64Z" fill="#ffcf5c" /><path d="M-76 40H76V52H-73Z" fill="#fff0b8" /><path d="M-40 52L-36 84M0 52V84M40 52L36 84" stroke="#c98a24" strokeWidth={5} /><path d={plus(0, 66, 12)} fill="#1f9d76" /></g>
      </g>
      <g transform={`translate(${hx + 10} ${hy + 12}) rotate(${-3 + 2 * wave(t, 1, 0.3)}) scale(1.1)`} opacity={0.2}><path d="M-92 -40C-84 -84 -30 -96 40 -94C110 -92 168 -58 184 -8C190 26 164 48 120 50H-20C-70 48 -100 10 -92 -40Z" fill="#1c1038" /></g>
      <g transform={`translate(${hx} ${hy}) rotate(${-3 + 2 * wave(t, 1, 0.3)}) scale(1.1)`}><Heli r={mod(t * 24)} c="#ff8a4c" c2="#d9572f" glass="#3a2560" b={0.5 + 0.5 * wave(t, 10)} /></g>
      <Lay d={R3} c="#3b2160" /><path d={ridge(23, 1010, 60, 14)} fill="#26153f" />
    </Sv>
  );
};
