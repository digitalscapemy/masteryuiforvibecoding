import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Jet perubatan di atas lautan awan senja; tiga lapis awan bergerak tepat satu petak. */
const puffs = (seed: number, n: number, y: number, r0: number, r1: number) => L(n, seed, (r, i) => ({x: ((i + r()) / n) * 2400, y: y + r() * 60, r: r0 + r() * (r1 - r0)}));
const C1 = puffs(3, 46, 640, 40, 92), C2 = puffs(8, 40, 775, 60, 128), C3 = puffs(14, 32, 950, 90, 180);
export const D021AirAmbulanceJet: React.FC = () => {
  const t = useT();
  const Bank: React.FC<{c: typeof C1; k: number; f: string; base: string; y: number}> = ({c, k, f, base, y}) => <g><rect y={y} width={W} height={H - y} fill={base} />{[0, 2400].map((o) => c.map((p, i) => { const x = p.x + o - mod(t * k) * 2400; return x > -260 && x < W + 260 ? <circle key={`${o}${i}`} cx={x} cy={p.y} r={p.r} fill={`url(#${f})`} /> : null; }))}</g>;
  const fl = pulse(mod(t * 10), 0.5, 0.09);
  return (
    <Sv bg="#f7b39a">
      <defs><G id="sky" v s="0 #3d3a78, .35 #9a5f9e, .62 #f08f86, .8 #ffd09a, 1 #ffe7bd" /><R id="sun" s="0 #fffbe8, .12 #fff2c8, .2 #ffe0a0 .7, 1 #ffce8a 0" />
        <R id="a" cx={0.55} cy={0.22} r={0.62} s="0 #ffeacb, .45 #f9bba8, .8 #e59ea9, 1 #e39ba8 0" /><R id="b" cx={0.55} cy={0.2} r={0.62} s="0 #ffd9c4, .4 #e09cb0, .8 #b878aa, 1 #b374a8 0" /><R id="c" cx={0.55} cy={0.2} r={0.62} s="0 #f0b0bd, .4 #a86aa6, .8 #70499a, 1 #6a4796 0" />
        <G id="fu" v s="0 #fff, .45 #fdeee6, .7 #dcb5bf, 1 #8f6a97" /><G id="wg" s="0 #b992ac, 1 #fff4ea" /><G id="en" v s="0 #fff, .5 #e6c8cd, 1 #83618f" /><G id="tr" s="0 #fff 0, 1 #fff .8" /></defs>
      <rect width={W} height={H} fill="url(#sky)" /><circle cx={1500} cy={560} r={560} fill="url(#sun)" />
      {[[150, 180, 420], [900, 110, 300], [1700, 220, 360]].map(([x, y, w], i) => <ellipse key={i} cx={mod(x / 2600 - t) * 2600 - 300} cy={y} rx={w} ry={9} fill="#ffd9d0" opacity={0.35} />)}
      <Bank c={C1} k={1} f="a" base="#e39ba8" y={690} /><Bank c={C2} k={2} f="b" base="#b374a8" y={850} />
      <g transform={`translate(${1000 + 26 * wave(t, 1)} ${440 + 16 * wave(t, 2)}) rotate(${-5 + 1.6 * wave(t, 1, 0.2)})`}>
        <path d="M-1500 6L-430 -10V22Z" fill="url(#tr)" opacity={0.8} />
        <path d="M60 -8L-120 -190H-168L-60 -8Z" fill="#a67f9f" /><path d="M-360 -30L-486 -200H-404L-262 -48Z" fill="#1f9d76" /><path d="M-360 -30L-486 -200H-464L-330 -34Z" fill="#157a5b" /><path d="M-494 -214H-370L-356 -198H-486Z" fill="#fff0e8" />
        <path d="M-420 2Q-360 -48 -250 -54H290Q400 -50 470 4Q478 20 440 30Q380 48 260 50H-190Q-330 44 -420 2Z" fill="url(#fu)" /><path d="M-406 12Q-150 30 466 10Q470 22 440 30Q380 48 260 50H-190Q-320 44 -406 12Z" fill="#1f9d76" opacity={0.85} /><path d="M-416 6Q-150 22 468 4L466 12Q-150 31 -406 13Z" fill="#f2c230" />
        <path d="M352 -44Q404 -34 436 -10L370 -8Q352 -8 350 -22Z" fill="#2c2b57" /><path d="M362 -38L396 -14H378L360 -32Z" fill="#fff" opacity={0.3} />
        {N(7).map((i) => <g key={i}><ellipse cx={-120 + i * 58} cy={-20} rx={14} ry={17} fill="#2c2b57" /><path d={`M${-128 + i * 58} -28q8 -8 14 -4`} stroke="#ffe0b8" strokeWidth={3} fill="none" /></g>)}<path d="M-196 -46V28M296 -46V40" stroke="#c49dab" strokeWidth={3} /><path d={plus(-232, -14, 24)} fill="#1f9d76" />
        <path d="M-330 -74Q-332 -100 -300 -102H-190Q-160 -96 -156 -76Q-160 -56 -190 -52H-300Q-330 -54 -330 -74Z" fill="url(#en)" /><ellipse cx={-160} cy={-77} rx={9} ry={23} fill="#2c2b57" />
        <path d="M80 26L-180 214H-252L-110 26Z" fill="url(#wg)" /><path d="M-180 214L-214 176L-262 178L-252 214Z" fill="#1f9d76" /><path d="M20 40L-190 194" stroke="#a67f9f" strokeWidth={3} /><circle cx={-220} cy={212} r={7} fill="#ff6a5a" /><circle cx={-220} cy={212} r={60} fill="#ff8a7a" opacity={0.6 * fl} /><circle cx={-430} cy={-214} r={6} fill="#fff" /><circle cx={-430} cy={-214} r={50} fill="#fff" opacity={0.7 * fl} />
      </g>
      <Bank c={C3} k={4} f="c" base="#6a4796" y={1050} />
    </Sv>
  );
};
