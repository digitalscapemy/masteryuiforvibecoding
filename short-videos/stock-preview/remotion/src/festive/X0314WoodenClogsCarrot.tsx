import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** terompah kayu Belanda berisi lobak merah | lobak terhidu hidung rusa, jerami bergerak | ambang pintu | sisi | jubin lukisan | kuning, biru | atas */
export const X0314WoodenClogsCarrot: React.FC = () => {
  const t = useT();
  const nz = win(t, 0.12, 0.34, 0.66, 0.88), sn = wave(t, 8) * nz, nx = 1960 - 480 * nz, ny = 690 + 10 * sn;
  const Cl = (x: number, s: number) => <g transform={tr(x, 880, s)}><ellipse cx={20} cy={8} rx={270} ry={18} fill="#1c2f4a" opacity={0.4} />{N(3).map((i) => <g key={i} transform={`translate(${-120 + i * 62} -150) rotate(${-24 + i * 20 + 3 * sn})`}><path d="M-24 60Q-34 -20 -18 -70H18Q34 -20 24 60Z" fill="#f2812e" /><path d="M-16 -40h18M-12 -14h20M-18 14h16" stroke="#c9560f" strokeWidth={6} strokeLinecap="round" />{[-22, 0, 22].map((a) => <path key={a} d="M0 -66Q-12 -110 0 -150Q12 -110 0 -66Z" fill={a ? '#5fae56' : '#4a9444'} transform={rot(a + 5 * wave(t, 2, i / 3), 0, -66)} />)}</g>)}{N(18).map((i) => <path key={i} d={`M${-190 + i * 12} -130q${(i % 5) * 10 - 20} -40 ${(i % 7) * 16 - 48} ${-64 - (i % 4) * 14}`} stroke={i % 2 ? '#e9c65a' : '#c99a35'} strokeWidth={6} fill="none" strokeLinecap="round" />)}
      <path d="M-230 -140Q-250 -40 -210 0H200Q300 -4 306 -70Q310 -130 250 -126Q200 -96 120 -110Q50 -124 20 -140Q-20 -96 -110 -96Q-200 -98 -230 -140Z" fill="#f7c52e" /><path d="M-210 0H200Q300 -4 306 -70Q240 -26 60 -30Q-120 -24 -236 -60Q-232 -20 -210 0Z" fill="#dfa315" /><path d="M-230 -140Q-200 -98 -110 -96Q-20 -96 20 -140" stroke="#8a5f0a" strokeWidth={9} fill="none" /><path d="M-60 -60Q40 -80 150 -66" stroke="#2f7a4a" strokeWidth={7} fill="none" />{[[-20, -66, 1], [60, -74, 1.3], [140, -66, 1]].map(([a, b, q], i) => <g key={i} transform={tr(a, b, q)}>{N(5).map((k) => <circle key={k} cx={13 * Math.cos(k * 1.257)} cy={13 * Math.sin(k * 1.257)} r={10} fill={i === 1 ? '#d8303a' : '#2c5fa8'} />)}<circle r={7} fill="#fff" /></g>)}<path d="M268 -110q26 10 22 34" stroke="#fff3c0" strokeWidth={10} fill="none" strokeLinecap="round" /></g>;
  return <Sv bg="#27466f"><defs><G id="b" v s="0 #1d3763, 1 #4a78ac" /><R id="l" x={0.3} y={0.3} r={0.6} s="0 #ffdf9a .55, 1 #ffdf9a 0" /></defs><rect width={W} height={H} fill="url(#b)" />{N(12).map((j) => N(13).map((i) => <rect key={`${i}${j}`} x={i * 160 - (j % 2) * 80} y={j * 74} width={154} height={68} rx={4} fill={['#a5513c', '#96462f', '#b35c44', '#8f4230'][(i * 3 + j * 5) % 4]} />))}<rect width={W} height={880} fill="#1d3763" opacity={0.35} />
    <path d="M330 0H960V880H330Z" fill="#fff6e4" /><path d="M370 0H920V880H370Z" fill="#1f6b5a" /><path d="M410 40H630V420H410ZM660 40H880V420H660ZM410 470H630V840H410ZM660 470H880V840H660Z" fill="#2c8a74" stroke="#12463a" strokeWidth={8} /><path d="M410 40H630V420H410ZM660 40H880V420H660Z" fill="#ffe09a" stroke="#12463a" strokeWidth={8} /><path d="M520 40V420M770 40V420M410 230H630M660 230H880" stroke="#12463a" strokeWidth={9} /><circle cx={648} cy={450} r={18} fill="#ffd25e" /><rect width={W} height={H} fill="url(#l)" />
    <g transform="translate(645 230)">{N(20).map((i) => { const a = (i / 20) * TAU; return <g key={i} transform={`translate(${120 * Math.cos(a)} ${120 * Math.sin(a)}) ${rot((a * 180) / Math.PI + 90 + 4 * wave(t, 1, i / 9))}`}><path d="M-34 0Q0 -30 34 0Q0 26 -34 0Z" fill={i % 2 ? '#2f7a4a' : '#47995c'} /></g>; })}{N(6).map((i) => <circle key={i} cx={122 * Math.cos(i * 1.047)} cy={122 * Math.sin(i * 1.047)} r={13} fill="#d8303a" />)}</g>
    <path d="M0 880H1920V1080H0Z" fill="#8fa9c4" /><path d="M0 880H1920V904H0Z" fill="#e9f2fa" />{N(8).map((i) => <path key={i} d={`M${i * 260 - 40} 904L${i * 260 - 110} 1080`} stroke="#6b88a8" strokeWidth={6} />)}<path d="M0 900Q100 840 220 890T330 880H0ZM960 880Q1300 850 1500 880T1920 850V920H960Z" fill="#fff" />
    {Cl(1290, 0.94)}{Cl(1060, 1)}
    <g transform={`translate(${nx} ${ny}) rotate(${-6 + 5 * nz + 1.5 * sn})`}><path d="M-10 60Q-60 20 -40 -50Q10 -110 120 -140Q300 -200 620 -330V300Q360 190 180 130Q60 110 -10 60Z" fill="#f4f1ec" /><path d="M-10 60Q60 110 180 130Q360 190 620 300V220Q360 120 190 80Q70 60 -10 60Z" fill="#d6d3d2" /><path d="M-44 -30Q-64 30 -20 62Q30 92 90 84Q40 50 30 0Q20 -50 20 -84Q-30 -70 -44 -30Z" fill="#c9b5b2" /><ellipse cx={-6} cy={-22} rx={15 + 3 * sn} ry={11 + 2 * sn} fill="#5c464a" transform="rotate(-36 -6 -22)" /><path d={`M-20 52Q20 ${66 + 6 * Math.abs(sn)} 74 60`} stroke="#8a7074" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M170 -160L210 136M168 -156Q200 -160 214 134" stroke="#a82a2e" strokeWidth={22} fill="none" /><circle cx={190} cy={-10} r={19} fill="none" stroke="#ffd25e" strokeWidth={9} /><path d="M200 -40Q380 -90 620 -160" stroke="#a82a2e" strokeWidth={17} fill="none" /></g>
    {N(6).map((i) => { const k = fr(i / 6 + t * 4); return <circle key={i} cx={nx - 50 - 90 * k} cy={ny - 20 + 20 * Math.sin(i * 2) * k} r={8 + 26 * k} fill="#fff" opacity={0.4 * (1 - k) * nz} />; })}<Snow p={fall(t, 8, 80)} k={1.2} />
  </Sv>;
};
