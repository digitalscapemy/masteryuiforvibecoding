import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** banjaran gunung daripada kotak hadiah | awan melintas, lampu kabel naik | lanskap fantasi | pandang jauh | landskap poster | biru, ungu, emas | atas */
export const X0276GiftMountainRange: React.FC = () => {
  const t = useT();
  const bx = (x: number, y: number, w: number, h: number, c: string[], rb: string, i: number) => { const d = w * 0.3; return <g key={i}><path d={`M${x} ${y}h${w}v${h}h${-w}Z`} fill={c[0]} /><path d={`M${x + w} ${y}l${d} ${-d * 0.5}v${h}l${-d} ${d * 0.5}Z`} fill={c[1]} /><path d={`M${x} ${y}l${d} ${-d * 0.5}h${w}l${-d} ${d * 0.5}Z`} fill="#fff" /><path d={`M${x} ${y}h${w}l${d} ${-d * 0.5}v${h * 0.1}q${-d * 0.3} ${h * 0.06} ${-d * 0.5} 0t${-d * 0.5} ${h * 0.08}q${-w * 0.1} ${h * 0.14} ${-w * 0.2} 0t${-w * 0.25} 0t${-w * 0.25} 0t${-w * 0.3} 0Z`} fill="#fff" /><path d={`M${x + w * 0.42} ${y + h * 0.08}h${w * 0.16}v${h * 0.92}h${-w * 0.16}Z`} fill={rb} opacity={0.95} /><path d={`M${x + w * 0.5 + d * 0.5} ${y - d * 0.25}q${-w * 0.3} ${-w * 0.34} ${-w * 0.28} ${-w * 0.08}q0 ${w * 0.1} ${w * 0.28} ${w * 0.08}q${w * 0.3} ${-w * 0.34} ${w * 0.28} ${-w * 0.08}q0 ${w * 0.1} ${-w * 0.28} ${w * 0.08}`} fill={rb} /></g>; };
  const rg = (c: string[][], rb: string[], L: number[][]) => L.map(([x, y, w], i) => bx(x, y, w, 1100 - y, c[i % c.length], rb[i % rb.length], i)), cld = (y: number, s: number, p: number, o: number, sp = 1) => <g transform={tr(-400 + fr(p + t * sp) * 2720, y, s)} opacity={o}><path d="M-200 30Q-260 -10 -180 -40Q-160 -100 -70 -76Q-10 -130 70 -84Q160 -104 180 -36Q270 -10 210 30Z" fill="#fff" /></g>;
  return <Sv bg="#3a2f7a"><defs><G id="b" v s="0 #2b2468, .45 #6a4fb0, .75 #e58fb5, 1 #ffd0a8" /></defs><rect width={W} height={H} fill="url(#b)" />{rnd(3, 60, 4).map((q, i) => <circle key={i} cx={q[0] * 1920} cy={q[1] * 420} r={1.5 + q[2] * 3} fill="#fff" opacity={0.5 + 0.45 * wave(t, 1 + (i % 3), q[3])} />)}<circle cx={560} cy={420} r={130} fill="#fff0c8" opacity={0.9} /><circle cx={560} cy={420} r={190} fill="#fff0c8" opacity={0.2} />
    {rg([['#8f7fd0', '#7a6abf'], ['#9d8cdb', '#8373c9']], ['#c9b6f0'], [[-40, 640, 200], [220, 560, 190], [470, 650, 170], [700, 520, 210], [980, 420, 230], [1290, 540, 200], [1560, 470, 220], [1820, 600, 200]])}{cld(560, 1.1, 0.1, 0.55)}{cld(620, 0.9, 0.6, 0.5)}
    {rg([['#4f6fd0', '#3c57b0'], ['#5b4fc0', '#473da0'], ['#3f8fc9', '#2f74a8']], ['#ffd76b', '#ff9db8'], [[60, 760, 230], [390, 690, 220], [660, 790, 190], [900, 640, 280], [1290, 740, 220], [1580, 660, 260]])}
    <path d={`M170 700Q700 760 1040 590M1040 590Q1400 740 1720 600`} stroke="#2b2468" strokeWidth={5} fill="none" />{N(16).map((i) => { const k = fr(i / 16 + t), a = k < 0.5, u = a ? k * 2 : k * 2 - 1, q = a ? [170, 700, 700, 760, 1040, 590] : [1040, 590, 1400, 740, 1720, 600], x = (1 - u) ** 2 * q[0] + 2 * u * (1 - u) * q[2] + u * u * q[4], y = (1 - u) ** 2 * q[1] + 2 * u * (1 - u) * q[3] + u * u * q[5]; return <g key={i}><circle cx={x} cy={y + 12} r={20} fill="#ffe08a" opacity={0.25} /><circle cx={x} cy={y + 12} r={9} fill="#fff3c0" /></g>; })}
    {cld(790, 1.1, 0.35, 0.55)}{cld(840, 1, 0.85, 0.5)}{rg([['#d8434f', '#b02f40'], ['#2f9a8a', '#237a6e'], ['#8f3fa8', '#73308a']], ['#ffd76b', '#fff'], [[-60, 910, 270], [310, 850, 250], [650, 940, 220], [1010, 880, 270], [1400, 930, 230], [1720, 840, 280]])}{cld(1070, 1.5, 0.2, 0.95)}{cld(1090, 1.5, 0.7, 0.95)}{cld(1100, 1.6, 0.45, 0.95)}{cld(1100, 1.6, 0.95, 0.95)}
    <Snow p={fall(t, 12, 80)} k={1.1} />
  </Sv>;
};
