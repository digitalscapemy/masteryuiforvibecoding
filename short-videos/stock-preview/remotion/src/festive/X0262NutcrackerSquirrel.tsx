import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** pemecah kacang kayu bentuk tupai | rahang menggigit walnut, ekor tuas | rak perapian | sisi | folk art kayu | merah, hijau, kuning | kiri */
export const X0262NutcrackerSquirrel: React.FC = () => {
  const t = useT();
  const u = fr(t * 2), op = win(u, 0.0, 0.18, 0.4, 0.5), sh = pulse(u, 0.52, 0.03), bx = 1300, nut = u < 0.5, cr = seg(u, 0.5, 0.66);
  return <Sv bg="#f2e2c2"><defs><R id="b" x={0.68} y={0.45} r={0.85} s="0 #fdf3dc, .6 #f1dfba, 1 #cfae78" /><G id="r" d="0 0 1 1" s="0 #e5563f, .6 #b93527, 1 #7f1d17" /><G id="t" d="0 0 1 1" s="0 #f08a4b, .6 #c9572a, 1 #8a3315" /></defs><rect width={W} height={H} fill="url(#b)" />
    {N(13).map((i) => N(6).map((j) => <g key={`${i}${j}`} transform={tr(i * 160 + (j % 2) * 80, j * 160 + 50)} opacity={0.5}>{N(4).map((k) => <ellipse key={k} cy={-14} rx={6} ry={13} fill="#dcbf87" transform={rot(k * 90 + 45)} />)}</g>))}
    <path d="M0 860H1920V930H0Z" fill="#8a4b2a" /><path d="M0 860H1920V878H0Z" fill="#bf7a4a" /><path d="M40 930H1880V1080H40Z" fill="#6d3820" />{N(12).map((i) => <path key={i} d={`M${80 + i * 156} 960h120v90h-120z`} fill="none" stroke="#4d2413" strokeWidth={7} />)}
    <ellipse cx={bx} cy={866} rx={300} ry={16} fill="#3b1a0c" opacity={0.45} />
    <g transform={`translate(${2.5 * sh} 0) ${rot(-13 * op, bx + 110, 720)}`}><path d={`M${bx + 90} 790C${bx + 330} 830 ${bx + 420} 600 ${bx + 330} 420C${bx + 270} 290 ${bx + 400} 220 ${bx + 440} 300C${bx + 470} 170 ${bx + 250} 130 ${bx + 190} 300C${bx + 140} 450 ${bx + 220} 560 ${bx + 90} 660Z`} fill="url(#t)" stroke="#5c1f0e" strokeWidth={7} /><path d={`M${bx + 130} 740C${bx + 300} 740 ${bx + 330} 580 ${bx + 270} 440C${bx + 230} 340 ${bx + 270} 250 ${bx + 340} 240`} stroke="#ffd9a0" strokeWidth={13} fill="none" strokeLinecap="round" />{N(6).map((i) => <circle key={i} cx={bx + 190 + 60 * Math.sin(i * 0.9)} cy={690 - i * 62} r={11} fill="#fff3d8" />)}</g>
    <path d={`M${bx - 180} 860Q${bx - 190} 820 ${bx - 120} 812H${bx + 120}Q${bx + 190} 820 ${bx + 180} 860Z`} fill="#2f7a4f" stroke="#173d28" strokeWidth={6} /><path d={`M${bx - 150} 838H${bx + 150}`} stroke="#ffd66b" strokeWidth={8} strokeDasharray="4 18" strokeLinecap="round" />
    <path d={`M${bx - 40} 430Q${bx - 130} 560 ${bx - 120} 690Q${bx - 110} 812 ${bx + 10} 814Q${bx + 150} 812 ${bx + 150} 680Q${bx + 150} 520 ${bx + 70} 430Z`} fill="url(#r)" stroke="#5c1410" strokeWidth={7} /><path d={`M${bx - 70} 560Q${bx - 100} 700 ${bx - 50} 780Q${bx + 10} 790 ${bx + 20} 700Q${bx + 20} 590 ${bx - 20} 530Z`} fill="#f7e3b8" /><path d={`M${bx + 20} 812Q${bx - 10} 700 ${bx + 70} 690Q${bx + 160} 700 ${bx + 150} 790Q${bx + 130} 816 ${bx + 20} 812Z`} fill="#d24a34" stroke="#5c1410" strokeWidth={6} /><g transform={tr(bx + 84, 750)}>{N(6).map((k) => <ellipse key={k} cy={-20} rx={10} ry={17} fill="#ffd66b" transform={rot(k * 60)} />)}<circle r={9} fill="#2f7a4f" /></g><path d={`M${bx - 60} 812H${bx - 170}Q${bx - 180} 780 ${bx - 130} 776L${bx - 40} 780Z`} fill="#d24a34" stroke="#5c1410" strokeWidth={6} />
    <g transform={`translate(${-2 * sh} 0)`}>{<g transform={rot(16 * op, bx + 20, 420)}><path d={`M${bx + 30} 420Q${bx - 100} 420 ${bx - 176} 392Q${bx - 190} 440 ${bx - 110} 462Q${bx - 20} 486 ${bx + 50} 470Z`} fill="#c9402f" stroke="#5c1410" strokeWidth={6} /><path d={`M${bx - 150} 404l10 -16l12 20l12 -18l12 22`} fill="#fff6e0" stroke="#5c1410" strokeWidth={3} /></g>}
      <path d={`M${bx - 190} 372Q${bx - 200} 330 ${bx - 130} 300Q${bx - 90} 226 ${bx} 224Q${bx + 110} 232 ${bx + 116} 340Q${bx + 112} 440 ${bx + 20} 440Q${bx - 20} 404 ${bx - 110} 402Q${bx - 170} 402 ${bx - 190} 372Z`} fill="url(#r)" stroke="#5c1410" strokeWidth={7} /><path d={`M${bx - 120} 400l10 16l12 -18l12 20l12 -18`} fill="#fff6e0" stroke="#5c1410" strokeWidth={3} /><path d={`M${bx + 6} 232L${bx - 10} 150Q${bx + 50} 160 ${bx + 62} 236Z`} fill="#d24a34" stroke="#5c1410" strokeWidth={6} /><path d={`M${bx - 6} 156l-14 -42l24 22l10 -36l8 46`} fill="#5c1410" /><circle cx={bx - 188} cy={352} r={13} fill="#2a120c" /><circle cx={bx - 48} cy={312} r={27} fill="#fff6e0" stroke="#5c1410" strokeWidth={5} /><circle cx={bx - 54} cy={314} r={14} fill="#2a120c" /><circle cx={bx - 60} cy={308} r={5} fill="#fff" /><path d={`M${bx + 10} 380q34 -10 40 -44`} stroke="#ffd66b" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
    <path d={`M${bx - 30} 560Q${bx - 110} 570 ${bx - 156} 520`} stroke="#5c1410" strokeWidth={48} fill="none" strokeLinecap="round" /><path d={`M${bx - 30} 560Q${bx - 110} 570 ${bx - 156} 520`} stroke="#d24a34" strokeWidth={36} fill="none" strokeLinecap="round" />
    {(nut || cr < 1) && <g>{nut ? <g transform={tr(bx - 128, lp(520, 428, seg(u, 0.14, 0.32)), 0.9 * seg(u, 0.02, 0.1))}><ellipse rx={42} ry={36} fill="#c58a4a" stroke="#5c3010" strokeWidth={5} /><path d="M-40 0Q0 -12 40 0M-26 -22Q-10 -10 -14 8M10 -30Q18 -14 8 -4M-20 24Q-4 14 4 26M22 20Q14 10 26 4" stroke="#5c3010" strokeWidth={4} fill="none" /></g> : N(9).map((i) => { const a = -2.9 + i * 0.3, d = cr * (190 + (i % 3) * 60); return <path key={i} d="M-14 0Q0 -16 14 0Q0 10 -14 0Z" fill={i % 2 ? '#c58a4a' : '#f0cf96'} stroke="#5c3010" strokeWidth={3} transform={`translate(${bx - 130 + d * Math.cos(a)} ${440 + d * Math.sin(a) * 0.5 + cr * cr * 420}) rotate(${cr * 500 + i * 40})`} opacity={1 - seg(cr, 0.8, 1)} />; })}</g>}
    {sh > 0.05 && N(8).map((i) => <path key={i} d={`M${bx - 130 + 70 * Math.cos(i * 0.785)} ${424 + 70 * Math.sin(i * 0.785)}l${46 * Math.cos(i * 0.785)} ${46 * Math.sin(i * 0.785)}`} stroke="#e0a020" strokeWidth={9} strokeLinecap="round" opacity={sh} />)}
    {[[880, 830], [960, 838], [1020, 826]].map(([x, y], i) => <g key={i} transform={tr(x, y, 1, i * 30)}><ellipse rx={36} ry={31} fill="#c58a4a" stroke="#5c3010" strokeWidth={5} /><path d="M-34 0Q0 -10 34 0M-20 -18Q-8 -8 -12 8M10 -24Q16 -10 8 -4" stroke="#5c3010" strokeWidth={4} fill="none" /></g>)}
  </Sv>;
};
