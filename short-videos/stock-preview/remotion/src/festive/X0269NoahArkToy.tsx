import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;

/** bahtera kayu mainan dengan haiwan berpasangan | bahtera terumbang, haiwan muncul di tingkap | permaidani biru | sisi | ukiran kayu bercat | pastel | atas */
export const X0269NoahArkToy: React.FC = () => {
  const t = useT();
  const rk = 5 * wave(t, 2), bob = 9 * wave(t, 2, 0.25), cx = 960, pk = (p: number) => Math.max(0, wave(t, 1, p)) ** 0.7;
  const Gi = <g><path d="M-22 120L-12 -40Q-8 -66 20 -66L62 -52Q66 -34 44 -32L16 -28L22 120Z" fill="#f2c14e" />{[[-4, 0], [2, 40], [-8, 78], [8, 96], [14, -48]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={9} ry={11} fill="#b5742a" />)}<path d="M2 -66V-92M18 -66V-90" stroke="#b5742a" strokeWidth={7} strokeLinecap="round" /><circle cx={28} cy={-52} r={4.5} fill="#2b1a10" /></g>;
  const El = <g><circle cx={-34} cy={10} r={34} fill="#8fa5b8" /><circle r={40} fill="#a9bccb" /><path d="M22 10Q50 40 40 84" stroke="#a9bccb" strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M-46 -18Q-66 20 -34 40Q-14 24 -18 -14Z" fill="#8fa5b8" /><circle cx={12} cy={-8} r={5} fill="#2b1a10" /></g>;
  const Li = <g>{N(12).map((i) => <circle key={i} cx={40 * Math.cos(i * 0.5236)} cy={40 * Math.sin(i * 0.5236)} r={18} fill="#c9702a" />)}<circle r={38} fill="#f0b25a" /><circle cx={-14} cy={-8} r={5} fill="#2b1a10" /><circle cx={14} cy={-8} r={5} fill="#2b1a10" /><path d="M-9 6H9L0 16ZM0 16V24M-12 26Q0 34 12 26" stroke="#2b1a10" strokeWidth={4} fill="#2b1a10" /></g>;
  const Zb = <g><path d="M-24 90L-14 -20Q-10 -44 14 -44L54 -20Q58 0 38 0L18 0L26 90Z" fill="#fff" /><path d="M-18 20L14 10M-20 46L20 36M-22 70L22 62M-4 -40L6 -14M12 -42L22 -18" stroke="#2b2b33" strokeWidth={9} /><path d="M-16 -18Q-30 -50 -2 -60L2 -44Z" fill="#2b2b33" /><circle cx={24} cy={-22} r={4.5} fill="#2b1a10" /></g>;
  const wv = (y: number, c: string, d: number, k: number) => <g><path d={P([...N(49).map((i) => [i * 40, y + 22 * Math.sin(TAU * ((i / 48) * k - d * t * 2))]), [1920, 1080], [0, 1080]])} fill={c} /><path d={P(N(49).map((i) => [i * 40, y + 18 + 22 * Math.sin(TAU * ((i / 48) * k - d * t * 2))]), false)} stroke="#fff" strokeWidth={7} strokeDasharray="22 16" opacity={0.6} fill="none" /></g>;
  return <Sv bg="#fbe3cf"><defs><R id="b" y={0.5} r={0.8} s="0 #fff6ea, .6 #fbe1cc, 1 #eab99a" /><G id="hl" v s="0 #c98250, 1 #8a4e2a" /></defs><rect width={W} height={H} fill="url(#b)" />{['#ef8a80', '#f7c27a', '#f9e59a', '#a8d8a0', '#8cc4de', '#b9a4dc'].map((c, i) => <circle key={i} cx={960} cy={860} r={770 - i * 38} fill="none" stroke={c} strokeWidth={38} opacity={0.5} />)}
    {wv(810, '#8cc8d8', 1, 5)}
    <g transform={`translate(0 ${bob}) ${rot(rk, cx, 900)}`}>
      <g transform={`translate(${cx - 360} ${690 - 110 * pk(0.1)})`}>{Gi}</g><g transform={`translate(${cx - 440} ${710 - 100 * pk(0.2)}) scale(-1 1)`}>{Gi}</g><g transform={`translate(${cx + 350} ${650 - 80 * pk(0.6)})`}>{Zb}</g><g transform={`translate(${cx + 440} ${660 - 80 * pk(0.5)}) scale(-1 1)`}>{Zb}</g>
      <path d={`M${cx - 250} 470H${cx + 250}V720H${cx - 250}Z`} fill="#f3d6a0" stroke="#7a4424" strokeWidth={7} />{N(5).map((i) => <path key={i} d={`M${cx - 250} ${514 + i * 42}H${cx + 250}`} stroke="#c99a5c" strokeWidth={4} />)}
      {[-150, 0, 150].map((x, i) => <g key={x}><clipPath id={`w${i}`}><path d={`M${cx + x - 52} 660V570Q${cx + x} 520 ${cx + x + 52} 570V660Z`} /></clipPath><path d={`M${cx + x - 52} 660V570Q${cx + x} 520 ${cx + x + 52} 570V660Z`} fill="#4a2a1c" /><g clipPath={`url(#w${i})`}><g transform={`translate(${cx + x} ${700 - 90 * pk(i / 3 + 0.3)}) scale(.86)`}>{i % 2 ? Li : El}</g></g><path d={`M${cx + x - 52} 660V570Q${cx + x} 520 ${cx + x + 52} 570V660Z`} fill="none" stroke="#3f8a7a" strokeWidth={9} /></g>)}
      <path d={`M${cx - 300} 480L${cx - 200} 350H${cx + 200}L${cx + 300} 480Z`} fill="#d9584a" stroke="#7a2a1e" strokeWidth={7} strokeLinejoin="round" />{N(3).map((r) => N(9 - r).map((i) => <path key={`${r}${i}`} d={`M${cx - 236 + r * 30 + i * 54} ${440 - r * 36}q26 26 52 0`} stroke="#f2a08a" strokeWidth={5} fill="none" />))}
      <g transform={`translate(${cx} ${338 + 6 * wave(t, 3)})`}><path d="M-44 0Q-20 -34 14 -26Q24 -46 44 -36L58 -30L44 -24Q40 8 0 12Q-20 14 -44 0Z" fill="#fff" stroke="#8a97a5" strokeWidth={4} /><path d="M50 -28Q70 -24 84 -36" stroke="#5aa05a" strokeWidth={5} fill="none" /><ellipse cx={80} cy={-42} rx={10} ry={5} fill="#5aa05a" /><path d="M-10 -8Q10 -40 -26 -52Q-30 -20 -10 -8Z" fill="#dfe8ef" stroke="#8a97a5" strokeWidth={3} transform={rot(20 * wave(t, 6), -10, -8)} /></g>
      <path d={`M${cx - 560} 690Q${cx - 470} 940 ${cx - 300} 950H${cx + 300}Q${cx + 470} 940 ${cx + 560} 690Q${cx + 300} 740 ${cx} 740Q${cx - 300} 740 ${cx - 560} 690Z`} fill="url(#hl)" stroke="#5c3018" strokeWidth={8} /><path d={`M${cx - 530} 770Q${cx} 860 ${cx + 530} 770M${cx - 480} 850Q${cx} 924 ${cx + 480} 850`} stroke="#5c3018" strokeWidth={5} fill="none" opacity={0.6} /><path d={`M${cx - 548} 716Q${cx} 800 ${cx + 548} 716`} stroke="#f2c14e" strokeWidth={12} fill="none" />{N(9).map((i) => <circle key={i} cx={cx - 400 + i * 100} cy={806 + 22 * Math.cos((i - 4) * 0.36)} r={13} fill={i % 2 ? '#3f8a7a' : '#fff3da'} />)}</g>
    {wv(900, '#5fa9c4', -1, 4)}{wv(985, '#3f86a8', 1, 3)}
  </Sv>;
};
