import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** tindanan pancake bentuk orang salji | sirap meleleh, mentega menggelongsor | pinggan sarapan | depan serong | kartun comel | biru muda, karamel | kiri */
export const X0238PancakeSnowman: React.FC = () => {
  const t = useT();
  const cx = 1310, sw = 8 * wave(t, 1), pc = (x: number, y: number, rx: number, i: number) => <g key={i} transform={`translate(${x} ${y}) scale(${1 + 0.015 * wave(t, 2, i / 7)} ${1 - 0.03 * wave(t, 2, i / 7)})`}><path d={`M${-rx} -14Q${-rx - 14} 26 ${-rx + 26} 34H${rx - 26}Q${rx + 14} 26 ${rx} -14Z`} fill="#f6d591" /><path d={`M${-rx + 6} 22H${rx - 6}Q${rx - 10} 34 ${rx - 26} 36H${-rx + 26}Q${-rx + 10} 34 ${-rx + 6} 22Z`} fill="#d48c3c" /><ellipse cy={-14} rx={rx} ry={rx * 0.17} fill="#d98f3d" /><ellipse cy={-18} rx={rx - 12} ry={rx * 0.14} fill="#eaa955" /></g>;
  const drips = [[-170, 150, 0], [-70, 250, 0.3], [60, 190, 0.6], [150, 120, 0.15]];
  return <Sv bg="#a8d8f0"><defs><R id="b" x={0.68} y={0.5} r={0.8} s="0 #dff3fc, .6 #aedcf2, 1 #7ab9dc" /><G id="sy" v s="0 #b85a12, 1 #8a3a08" /></defs><rect width={W} height={H} fill="url(#b)" />
    {rnd(4, 20, 4).map((q, i) => <g key={i} transform={tr(q[0] * 1920, q[1] * 800, 0.5 + q[2], 60 * t + q[3] * 60)} opacity={0.5}>{[0, 60, 120].map((a) => <path key={a} d="M0 -30V30M-9 -22L0 -13L9 -22M-9 22L0 13L9 22" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" transform={rot(a)} />)}</g>)}
    <rect y={880} width={W} height={200} fill="#f4b6a6" /><path d={N(25).map((i) => `M${i * 80} 880v200`).join('')} stroke="#fff" strokeWidth={34} opacity={0.35} /><rect y={880} width={W} height={12} fill="#fff" opacity={0.6} />
    <ellipse cx={cx + 20} cy={972} rx={480} ry={42} fill="#a5584a" opacity={0.4} /><ellipse cx={cx} cy={940} rx={470} ry={66} fill="#fff" /><ellipse cx={cx} cy={934} rx={440} ry={54} fill="#e4f2f9" /><ellipse cx={cx} cy={936} rx={330} ry={36} fill="url(#sy)" opacity={0.9} />
    {[0, 1, 2, 3].map((i) => pc(cx + [0, 6, -6, 2][i], 896 - i * 52, 240, i))}
    <path d={`M${cx - 200} 722Q${cx - 120} 690 ${cx} 690Q${cx + 130} 690 ${cx + 200} 722Q${cx + 210} 748 ${cx + 170} 746Q${cx} 776 ${cx - 170} 746Q${cx - 214} 748 ${cx - 200} 722Z`} fill="url(#sy)" />{drips.map(([x, l, p], i) => { const k = 0.55 + 0.45 * wave(t, 1, p); return <g key={i}><path d={`M${cx + x} 740V${752 + l * 0.35 + l * 0.5 * k}`} stroke="#9a4509" strokeWidth={40 - i * 3} strokeLinecap="round" /><path d={`M${cx + x - 8} 744V${740 + l * 0.35 + l * 0.5 * k}`} stroke="#f0a050" strokeWidth={6} strokeLinecap="round" /></g>; })}
    <g transform={`translate(${sw * 0.5} 0)`}>{[0, 1, 2].map((i) => pc(cx + [0, 5, -4][i], 690 - i * 48, 176, i + 4))}{[[-4, 640, '#4a3a8a'], [0, 690, '#4a3a8a']].map(([x, y, c], i) => <g key={i}><circle cx={cx + +x} cy={+y - 6} r={19} fill={String(c)} /><circle cx={cx + +x - 6} cy={+y - 12} r={6} fill="#a99be6" /></g>)}</g>
    <g transform={`translate(${sw} ${3 * wave(t, 2)}) ${rot(sw * 0.3, cx, 560)}`}><path d={`M${cx - 130} 556Q${cx} 620 ${cx + 130} 556L${cx + 126} 596Q${cx} 654 ${cx - 126} 596Z`} fill="#e23d4c" /><path d={`M${cx + 60} 604L${cx + 130} 700L${cx + 178} 672L${cx + 110} 590Z`} fill="#c92c3c" /><path d={`M${cx + 124} 692l12 22M${cx + 142} 684l12 22M${cx + 160} 674l12 22`} stroke="#c92c3c" strokeWidth={8} />
      <circle cx={cx} cy={446} r={138} fill="#d48c3c" /><circle cx={cx} cy={440} r={134} fill="#f3cd85" /><circle cx={cx} cy={438} r={112} fill="#e9a750" />{rnd(6, 16, 3).map((q, i) => <ellipse key={i} cx={cx + (q[0] - 0.5) * 170} cy={440 + (q[1] - 0.5) * 170} rx={6 + q[2] * 8} ry={5 + q[2] * 5} fill="#d18b38" opacity={0.5} />)}
      {[-44, 44].map((x) => { const bl = 1 - 0.92 * pulse(t, 0.4, 0.012) - 0.92 * pulse(t, 0.85, 0.012); return <g key={x} transform={`translate(${cx + x} 416) scale(1 ${bl})`}><circle r={18} fill="#3b2a78" /><circle cx={-5} cy={-6} r={6} fill="#fff" /></g>; })}<path d={`M${cx - 6} 440L${cx + 96} 466L${cx - 2} 476Z`} fill="#f2742c" stroke="#d2561a" strokeWidth={5} strokeLinejoin="round" /><path d={`M${cx - 52} 492Q${cx} 536 ${cx + 50} 494`} stroke="#8a4a1a" strokeWidth={9} fill="none" strokeLinecap="round" />{[-78, 80].map((x) => <ellipse key={x} cx={cx + x} cy={474} rx={18} ry={11} fill="#ff8a76" opacity={0.6} />)}
      <g transform={`translate(${cx + sw * 1.6} ${316}) ${rot(sw * 0.7)}`}><path d="M-112 30Q-60 10 0 10Q70 10 112 32Q120 60 84 56Q66 96 50 58Q0 72 -60 58Q-78 84 -90 56Q-124 56 -112 30Z" fill="#ffe17a" /><path d="M-62 24L-50 -66H54L66 24Q0 44 -62 24Z" fill="#ffd84f" /><path d="M-50 -66L-34 -82H68L54 -66Z" fill="#fff0ae" /><path d="M54 -66L68 -82L80 10L66 24Z" fill="#e9b52e" /><path d="M-36 -44L-44 8" stroke="#fff6cf" strokeWidth={10} strokeLinecap="round" /></g></g>
    <g transform={tr(890, 930)}><path d="M0 30Q-50 -10 -38 -46Q0 -70 38 -46Q50 -10 0 30Z" fill="#e8364c" /><path d="M-30 -50L0 -38L30 -50L14 -66L0 -80L-14 -66Z" fill="#3f9a55" /></g><circle cx={1760} cy={946} r={24} fill="#4a5bb0" /><circle cx={1752} cy={938} r={7} fill="#aab8f0" /><circle cx={1712} cy={962} r={20} fill="#3c4c9c" />
  </Sv>;
};
