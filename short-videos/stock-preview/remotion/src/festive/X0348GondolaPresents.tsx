import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** kereta kabel mengangkut hadiah | gondola bergerak sepanjang kabel | gunung Alps | jauh | poster pelancongan | biru, merah | atas */
export const X0348GondolaPresents: React.FC = () => {
  const t = useT();
  const cb = (x: number) => 250 + 0.13 * x + 46 * Math.sin((x / 1920) * Math.PI), cb2 = (x: number) => cb(x) + 84, pal = ['#d8383f', '#f0b43c', '#2f7fa8'];
  const Ca = (x: number, y: number, c: string, s: number, k: number) => <g key={`${k}${s}`} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-26 -8H26" stroke="#23324f" strokeWidth={17} strokeLinecap="round" /><circle cx={-16} cy={-10} r={9} fill="#8fa3bd" /><circle cx={16} cy={-10} r={9} fill="#8fa3bd" /><g transform={rot(4.5 * wave(t, 3, k * 0.21))}><path d="M0 0V74M-54 92Q-50 74 0 74Q50 74 54 92" stroke="#23324f" strokeWidth={10} fill="none" /><path d="M-104 90H104Q124 92 126 116V214Q122 250 90 252H-90Q-122 250 -126 214V116Q-124 92 -104 90Z" fill={c} /><path d="M0 90H104Q124 92 126 116V214Q122 250 90 252H0Z" fill="#000" opacity={0.1} /><path d="M-104 112H-10V188H-112V122Q-112 112 -104 112ZM10 112H104Q112 112 112 122V188H10Z" fill="#dff2fb" /><path d="M-96 188V146H-62V188ZM-56 188V128H-22V188ZM24 188V140H62V188ZM66 188V156H100V188Z" fill="#8a5fb0" /><path d="M-84 146H-74V188H-84ZM-44 128H-34V188H-44ZM38 140H48V188H38ZM78 156H88V188H78Z" fill="#ffe08a" /><path d="M-56 188V128H-22V188ZM66 188V156H100V188Z" fill="#3fa88a" /><path d="M-44 128H-34V188H-44ZM78 156H88V188H78Z" fill="#fff" /><path d="M-126 204H126V220H-126Z" fill="#fff" /><path d="M-90 92Q-60 76 -20 86Q30 72 92 92Q60 98 0 96Q-60 100 -90 92Z" fill="#fff" /></g></g>;
  return <Sv bg="#f6dcb0"><defs><G id="b" v s="0 #f0a86a, .4 #f9d6a0, 1 #fdf0d4" /></defs><rect width={W} height={H} fill="url(#b)" /><circle cx={430} cy={300} r={130} fill="#fff3d8" />
    <path d="M0 620L150 500L300 590L560 260L760 520L900 430L1060 560L1300 220L1560 540L1700 440L1920 610V1080H0Z" fill="#8fb4d4" /><path d="M560 260L650 378L600 360L570 420L530 380L480 420L470 374ZM1300 220L1420 368L1350 344L1310 420L1270 360L1200 410L1204 356Z" fill="#fff" /><path d="M560 260L760 520L700 700H560L600 500ZM1300 220L1560 540L1500 740H1340L1380 480Z" fill="#6f98c0" />
    <path d="M0 760L240 560L430 720L640 600L900 790L1180 620L1420 780L1680 600L1920 740V1080H0Z" fill="#3f7098" /><path d="M240 560L330 636L280 626L240 660L190 620L140 644ZM640 600L730 664L676 660L640 690L600 660L556 676ZM1180 620L1270 680L1210 676L1170 710L1130 680L1080 682ZM1680 600L1780 658L1716 656L1680 690L1640 660L1590 676Z" fill="#fff" />
    <path d={P(N(49).map((i) => [i * 40, cb2(i * 40)]), false)} stroke="#23324f" strokeWidth={5} fill="none" opacity={0.7} />{N(3).map((i) => { const x = 2200 - fr(i / 3 + t) * 2520; return Ca(x, cb2(x) + 4, pal[(i + 1) % 3], 0.56, i + 5); })}
    <g stroke="#23324f" strokeWidth={14} fill="none"><path d={`M1500 1000V${cb(1500) - 26}M1400 ${cb(1500) - 20}H1600`} /><path d={`M1500 ${cb(1500) + 90}L1440 ${cb(1500) - 20}M1500 ${cb(1500) + 90}L1560 ${cb(1500) - 20}`} strokeWidth={7} /></g><path d={P(N(49).map((i) => [i * 40, cb(i * 40)]), false)} stroke="#23324f" strokeWidth={8} fill="none" />{N(4).map((i) => { const x = -320 + fr(i / 4 + t) * 2560; return Ca(x, cb(x), pal[i % 3], 1.06, i); })}
    <path d="M0 900Q260 800 520 880Q800 800 1100 900Q1400 820 1920 900V1080H0Z" fill="#fff" /><path d="M0 980Q400 900 820 984T1920 970V1080H0Z" fill="#dbe9f4" />{[[120, 900, 1], [300, 880, 0.75], [700, 880, 0.9], [1000, 910, 1.1], [1260, 880, 0.8], [1680, 880, 1], [1840, 900, 0.8]].map(([x, y, s], i) => <g key={i} transform={tr(x, y, s)}><path d="M0 -190L46 -106H24L70 -24H28L84 44H-84L-28 -24H-70L-24 -106H-46Z" fill="#1f4f5f" /><path d="M0 -190L30 -134L0 -148L-30 -134Z" fill="#fff" /></g>)}{[[470, 930], [860, 950]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M-70 40V-30H70V40Z" fill="#a8432f" /><path d="M-94 -22L0 -96L94 -22Z" fill="#fff" /><path d="M-40 -6h28v26h-28zM14 -6h28v26h-28z" fill="#ffe08a" /></g>)}<Snow p={fall(t, 7, 70)} k={1.3} />
  </Sv>;
};
