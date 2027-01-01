import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** kapel ais lutsinar | cahaya berubah melalui blok ais | Lapland | depan | kaca ais | biru, ungu | atas */
export const X0388IceChapel: React.FC = () => {
  const t = useT();
  const hue = (u: number) => { const k = fr(u), c = ['#3f8fff', '#7a5cff', '#d05cff', '#4fd0ff']; const i = Math.floor(k * 4); return mix(c[i], c[(i + 1) % 4], seg(k * 4 - i, 0, 1)); };
  const wallIn = (x: number, y: number) => { const dx = Math.abs(x - 960); return dx < 330 && y > 470 + dx * 0.82 && y < 900; }, bl: React.ReactNode[] = []; for (let j = 0; j < 13; j++) for (let i = -6; i < 7; i++) { const x = 960 + (i + (j % 2) * 0.5) * 62, y = 900 - (j + 1) * 40 + 20; if (!wallIn(x, y - 14) || !wallIn(x - 26, y) || !wallIn(x + 26, y)) continue; const c = hue(t + (x - 600) / 1100 + y / 900), lm = 0.5 + 0.5 * wave(t, 2, ((i * 7 + j * 3) % 11) / 11); bl.push(<g key={`${i}${j}`}><rect x={x - 30} y={y - 19} width={60} height={38} rx={5} fill={c} opacity={0.5 + 0.22 * lm} stroke="#e6f6ff" strokeWidth={2.5} /><path d={`M${x - 24} ${y - 13}H${x + 16}L${x + 4} ${y - 4}H${x - 24}Z`} fill="#fff" opacity={0.4 + 0.3 * lm} /><path d={`M${x + 24} ${y + 13}H${x - 8}`} stroke="#fff" strokeWidth={2} opacity={0.5} /></g>); }
  return <Sv bg="#0a1440"><defs><G id="b" v s="0 #070d2e, .6 #1c2f78, 1 #4a5cb8" /><R id="g" s="0 #bfe4ff .8, .4 #7a9cff .25, 1 #7a5cff 0" /><G id="sn" v s="0 #e3edff, .5 #9fb2e8, 1 #4f5fb0" /><G id="ic" d="0 0 1 1" s="0 #ffffff .95, .3 #a9dcff .5, .6 #6f9cff .4, 1 #e6f6ff .8" /></defs><rect width={W} height={H} fill="url(#b)" />{rnd(4, 120, 3).map((q, i) => <circle key={i} cx={q[0] * 1920} cy={q[1] * 640} r={1.2 + q[2] * 2.2} fill="#fff" opacity={0.45 + 0.45 * wave(t, 1 + (i % 3), q[2])} />)}{N(22).map((i) => { const x = i * 92 - 20, h = 90 + ((i * 61) % 130); return <g key={i}><path d={`M${x} 830L${x + 40} ${830 - h}L${x + 80} 830Z`} fill="#1a2a6a" /><path d={`M${x + 40} ${830 - h}l16 ${h * 0.4}l-16 -10l-14 8z`} fill="#8fa6e6" /></g>; })}
    <path d="M0 820Q480 770 960 830T1920 800V1080H0Z" fill="url(#sn)" /><circle cx={960} cy={690} r={640} fill="url(#g)" opacity={0.75 + 0.15 * wave(t, 1)} /><path d="M600 900H1320L1560 1080H360Z" fill={hue(t + 0.3)} opacity={0.4} />
    <path d="M630 900V740L960 470L1290 740V900Z" fill={hue(t)} opacity={0.32} />{bl}<path d="M600 752L960 448L1320 752L1290 776L960 500L630 776Z" fill="url(#ic)" stroke="#fff" strokeWidth={4} />{N(9).map((i) => [-1, 1].map((s) => <path key={`${i}${s}`} d={`M${960 + s * (24 + i * 36)} ${470 + i * 30.4}l${s * 2} 30`} stroke="#fff" strokeWidth={4} opacity={0.6} />))}<path d="M590 760Q600 716 680 666T960 424Q1200 620 1240 666T1330 760Q1280 740 1250 704Q1100 590 960 470Q820 590 670 704Q640 740 590 760Z" fill="#fff" opacity={0.95} />
    <path d="M948 430V300H972V430ZM904 336H1016V360H904Z" fill="url(#ic)" stroke="#fff" strokeWidth={4} /><path d={P(star(1004, 318, 40 * cl(wave(t, 2)), 4, 4))} fill="#fff" />
    <path d="M870 900V720Q880 640 960 610Q1040 640 1050 720V900Z" fill="#10206a" stroke="#fff" strokeWidth={8} /><path d="M892 900V724Q900 660 960 636Q1020 660 1028 724V900Z" fill={hue(t + 0.5)} opacity={0.85} /><path d="M912 900V760Q930 700 960 690Q990 700 1008 760V900Z" fill="#f3fbff" opacity={0.6 + 0.2 * wave(t, 2)} />{N(8).map((i) => { const a = Math.PI + ((i + 0.5) / 8) * Math.PI; return <path key={i} d={`M${960 + 92 * Math.cos(a)} ${722 + 92 * Math.sin(a)}L${960 + 132 * Math.cos(a)} ${722 + 126 * Math.sin(a)}`} stroke="#fff" strokeWidth={5} opacity={0.8} />; })}
    {[-1, 1].map((s) => N(3).map((i) => { const x = 960 + s * (400 + i * 130), y = 910 + i * 34, h = 150 + i * 26; return <g key={`${s}${i}`}><ellipse cx={x} cy={y + 4} rx={74} ry={14} fill={hue(t + i * 0.2)} opacity={0.5} /><path d={`M${x - 30} ${y}L${x - 22} ${y - h}L${x} ${y - h - 44}L${x + 22} ${y - h}L${x + 30} ${y}Z`} fill={hue(t + i * 0.2 + (s > 0 ? 0.5 : 0))} opacity={0.6} stroke="#fff" strokeWidth={4} /><path d={`M${x - 22} ${y - h}L${x - 2} ${y - h + 14}L${x + 22} ${y - h}M${x - 2} ${y - h + 14}L${x - 2} ${y}`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.8} /><path d={`M${x - 18} ${y - h + 20}L${x - 10} ${y - h + 24}V${y - 16}H${x - 22}Z`} fill="#fff" opacity={0.55} /></g>; }))}<path d="M560 916Q700 880 860 904M1060 904Q1220 880 1360 916" stroke="#fff" strokeWidth={30} strokeLinecap="round" fill="none" />{rnd(8, 60, 3).map((q, i) => <path key={i} d={P(star(q[0] * 1920, 880 + q[1] * 190, 10 * cl(wave(t, 2, q[2])), 1.6, 4))} fill="#fff" />)}<Snow p={fall(t, 9, 110)} k={1.1} o={0.9} />
  </Sv>;
};
