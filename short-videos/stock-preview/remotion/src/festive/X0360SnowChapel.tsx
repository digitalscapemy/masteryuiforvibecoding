import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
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

/** gereja kecil di padang salji | tingkap bercahaya, salji turun | padang | jauh | minimal | putih, kelabu, amber | kiri */
export const X0360SnowChapel: React.FC = () => {
  const t = useT();
  const gl = 0.85 + 0.15 * wave(t, 2);
  return <Sv bg="#dfe6ec"><defs><G id="b" v s="0 #aebfce, .45 #d9e2ea, .66 #f6e9dc, 1 #ffffff" /><R id="g" s="0 #ffcf7a .8, .4 #ffc45a .25, 1 #ffc45a 0" /><G id="w" s="0 #ffffff, 1 #d3dde6" /></defs><rect width={W} height={H} fill="url(#b)" /><circle cx={1560} cy={560} r={260} fill="#fff6e4" opacity={0.6} />
    {N(4).map((i) => { const k = fr(i / 4 + t); return <path key={i} d="M-400 20Q-280 -20 -120 0Q40 -36 200 -6Q320 -20 420 16Q200 36 -400 20Z" fill="#fff" opacity={0.6 * Math.sin(k * Math.PI)} transform={`translate(${-300 + k * 2500} ${170 + i * 84})`} />; })}<path d="M0 690Q400 640 900 684T1920 660V760H0Z" fill="#cdd8e2" />{N(44).map((i) => { const x = i * 45, h = 26 + ((i * 37) % 44); return <path key={i} d={`M${x} ${690 - h}L${x + 15} 696H${x - 15}Z`} fill="#a3b4c2" />; })}<path d="M0 716Q480 676 960 716T1920 700V1080H0Z" fill="#f6f9fb" /><path d="M0 860Q600 780 1200 850T1920 820V1080H0Z" fill="#eef3f7" />
    <circle cx={1310} cy={660} r={420} fill="url(#g)" opacity={0.7 * gl} /><path d="M1200 780L1090 870H1560L1480 780Z" fill="#ffd99a" opacity={0.28 * gl} /><path d="M1236 786Q1180 880 1060 960T900 1080H1030Q1120 960 1200 890T1290 786Z" fill="#dbe4ec" />
    <g transform="translate(1310 780)"><ellipse cx={60} cy={8} rx={270} ry={18} fill="#b9c8d5" opacity={0.7} /><path d="M-20 0V-190L120 -290L260 -190V0Z" fill="url(#w)" /><path d="M-40 -176L120 -306L280 -176L264 -158L120 -270L-24 -158Z" fill="#8fa3b4" /><path d="M-50 -182L120 -318L290 -182Q270 -190 250 -176Q200 -226 120 -284Q40 -222 -10 -176Q-30 -190 -50 -182Z" fill="#fff" /><path d="M-130 0V-300H10V0Z" fill="#fff" /><path d="M-20 -300H10V0H-20Z" fill="#dbe4ec" /><path d="M-150 -292L-60 -500L30 -292Z" fill="#7c91a4" /><path d="M-60 -500L30 -292H-20Z" fill="#6b8094" /><path d="M-156 -288L-60 -512L36 -288Q20 -300 4 -292Q-30 -380 -60 -446Q-100 -370 -124 -292Q-142 -300 -156 -288Z" fill="#fff" /><path d="M-60 -512V-574M-82 -552H-38" stroke="#6b7f92" strokeWidth={9} strokeLinecap="round" /><path d="M-94 -210V-250Q-60 -290 -26 -250V-210Z" fill="#5c7083" /><path d={`M-78 -214Q-76 -254 -60 -254Q-44 -254 -42 -214Z`} fill="#e0b458" transform={rot(13 * wave(t, 3), -60, -262)} /><path d="M-96 0V-90Q-60 -134 -24 -90V0Z" fill="#a8693c" /><path d="M-60 -112V0" stroke="#7a4522" strokeWidth={5} /><circle cx={-60} cy={-158} r={20} fill="#ffcf6a" opacity={gl} stroke="#c9d5df" strokeWidth={6} />{[50, 124, 198].map((x, i) => <g key={x}><path d={`M${x - 20} -50V-120Q${x} -152 ${x + 20} -120V-50Z`} fill={mix('#ffb84a', '#fff0b8', 0.5 + 0.5 * wave(t, 3, i / 3))} stroke="#c9d5df" strokeWidth={7} /><path d={`M${x} -142V-50M${x - 20} -90H${x + 20}`} stroke="#c9d5df" strokeWidth={5} /></g>)}<path d="M-150 4Q-60 -18 40 0T290 2Q300 16 60 16T-150 4Z" fill="#fff" /></g>
    {[[1700, 800, 1], [1780, 830, 0.7], [1080, 800, 0.8]].map(([x, y, s], i) => <g key={i} transform={tr(x, y, s)}><path d="M0 -190L42 -110H22L64 -30H26L78 30H-78L-26 -30H-64L-22 -110H-42Z" fill="#7f95a6" /><path d="M0 -190L28 -136L0 -150L-28 -136ZM-50 -26L0 -60L46 -30L20 -36L0 -20L-20 -36Z" fill="#fff" /></g>)}<Snow p={fall(t, 6, 130)} k={1.2} o={1} />
  </Sv>;
};
