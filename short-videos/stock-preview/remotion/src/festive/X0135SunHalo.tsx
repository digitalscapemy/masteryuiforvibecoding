import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 960, CY = 470;
export const X0135SunHalo: React.FC = () => {
  const t = useT();

  const br = 1 + 0.006 * wave(t, 1), ring = (r: number, w: number, o: number, k: string) => [['#ff9a6a', 0], ['#ffd88a', 0.22], ['#fff6d8', 0.45], ['#cfeeff', 0.7], ['#a9d0ff', 0.95]].map(([c, d], i) => <circle key={`${k}${i}`} cx={CX} cy={CY} r={(r + +d * w) * br} fill="none" stroke={c as string} strokeWidth={w * 0.3} opacity={o * (1 - i * 0.12)} />);
  const dog = 0.85 + 0.15 * wave(t, 2);
  return (
    <Svg bg="#bcd8ec">
      <defs><LG id="s" c={['#5f9bd0', '#a5cbe6 .45', '#f3e3cc .78', '#fdeed2']} /><RG id="g" c={['#ffffff 0 1', '#fff6da .1 .9', '#ffe9b4 .35 .4', '#ffe9b4 1 0']} /><RG id="d" c={['#ffffff 0 1', '#ffe2a0 .25 .8', '#ffb46a .5 .35', '#ffb46a 1 0']} /><LG id="p" c={['#fff6da 0 0', '#fff6da .4 .65', '#ffffff .5 .9', '#fff6da .6 .65', '#fff6da 1 0']} /><LG id="sn" c={['#fdeed6', '#e3ecf6 .3', '#a9c4e2']} /><LG id="hz" h c={['#fff 0 0', '#fff .25 .5', '#fff .5 .8', '#fff .75 .5', '#fff 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#s)" />
      {ring(330, 46, 0.34, 'a')}{ring(660, 50, 0.13, 'b')}<path d={`M${CX - 400} ${CY - 190}Q${CX} ${CY - 480} ${CX + 400} ${CY - 190}`} stroke="#fff3d0" strokeWidth={24} fill="none" opacity={0.28} strokeLinecap="round" /><path d={`M${CX - 240} ${CY - 410}Q${CX} ${CY - 310} ${CX + 240} ${CY - 410}`} stroke="#fff6da" strokeWidth={18} fill="none" opacity={0.32 + 0.08 * wave(t, 1)} strokeLinecap="round" />
      <rect x={CX - 950} y={CY - 9} width={1900} height={18} fill="url(#hz)" opacity={0.6} /><rect x={CX - 22} y={CY - 460} width={44} height={920} fill="url(#p)" opacity={0.75 + 0.1 * wave(t, 2)} />
      <circle cx={CX} cy={CY} r={430} fill="url(#g)" /><circle cx={CX} cy={CY} r={54} fill="#fff" />
      {[-1, 1].map((s) => <g key={s}><ellipse cx={CX + s * 356} cy={CY} rx={150} ry={130} fill="url(#d)" opacity={dog} /><path d={`M${CX + s * 356} ${CY - 20}L${CX + s * 620} ${CY - 5}V${CY + 5}L${CX + s * 356} ${CY + 20}Z`} fill="#fff6da" opacity={0.55 * dog} /><ellipse cx={CX + s * 336} cy={CY} rx={10} ry={50} fill="#ff8f5a" opacity={0.5 * dog} /><ellipse cx={CX + s * 376} cy={CY} rx={12} ry={50} fill="#9fdcff" opacity={0.45 * dog} /></g>)}<circle cx={CX} cy={CY - 352} r={90} fill="url(#d)" opacity={0.65 * dog} />
      <path d="M0 800L180 760L420 790L640 752L900 786L1180 750L1450 784L1700 756L1920 790V860H0Z" fill="#b9c9dd" /><path d="M0 822C400 800 900 830 1300 812C1600 800 1800 816 1920 812V1080H0Z" fill="url(#sn)" />
      <path d={`M${CX - 90} 818L${CX - 380} 1080H${CX + 380}L${CX + 90} 818Z`} fill="#fff3d0" opacity={0.5} />{seq(20).map((i) => { const u = (i + 0.5) / 20, y = 822 + u * u * 250; return <path key={i} d={`M${CX - (30 + u * 260) + 18 * wave(t, 1, i * 0.13)} ${y}h${(60 + u * 520)}`} stroke="#fffdf4" strokeWidth={2 + u * 5} strokeLinecap="round" opacity={0.2 + 0.4 * (0.5 + 0.5 * wave(t, 2, i * 0.27))} />; })}
      {rg(4, 30, (r, i) => { const y = 840 + r() ** 1.3 * 220, L = 80 + (y - 800) * 1.4; return <path key={i} d={`M${r() * W - 100} ${y}q${L / 2} ${-8 - (y - 820) * 0.06} ${L} 0`} stroke={i % 2 ? '#8fb0d6' : '#ffffff'} strokeWidth={3 + (y - 820) / 50} fill="none" strokeLinecap="round" opacity={0.55} />; })}
      {[[150, 830, 1], [290, 826, 0.7], [1660, 826, 0.8], [1800, 834, 1.2]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d={`M0 6L${(x - CX) * 0.16} 40L${(x - CX) * 0.18 + 20} 36L8 2Z`} fill="#8fb0d6" opacity={0.5} /><path d="M0 -96L26 -44H14L38 4H-38L-14 -44H-26Z" fill="#6f8fae" /><path d="M0 -96L26 -44L8 -52L0 -46L-8 -52L-26 -44Z" fill="#fff" /></g>)}
      {rg(8, 190, (r, i) => { const p = mod(r() + t), x = r() * W + 40 * wave(t, 1, r()), y = p * 1000 - 20, d = Math.abs(Math.hypot(x - CX, y - CY) - 345) < 60 ? 1 : 0.55, k = Math.max(0, wave(t, 4 + (i % 4), r())) ** 3 * d; return k > 0.04 && <path key={i} d={star(x, y, 4 + 15 * k, 1.6, 4)} fill="#fffdf0" opacity={k} />; })}
    </Svg>
  );
};
