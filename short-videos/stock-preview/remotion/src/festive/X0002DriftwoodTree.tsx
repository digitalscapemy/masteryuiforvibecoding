import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 620;
const STICK = rg(21, 13, (r, i) => { const w = 90 + i * 37 + r() * 30, n = 9, th = 9 + r() * 6; const up = seq(n).map((k) => [(-0.5 + k / (n - 1)) * w, -th * (0.55 + 0.5 * Math.sin((k / (n - 1)) * Math.PI)) + (r() - 0.5) * 6]); const dn = seq(n).map((k) => [(0.5 - k / (n - 1)) * w, th * (0.5 + 0.5 * Math.sin((k / (n - 1)) * Math.PI)) + (r() - 0.5) * 6]); return {y: 262 + i * 46, w, a: (r() - 0.5) * 7, d: poly([...up, ...dn]), c: ['#b99a7c', '#cdb195', '#a3866c', '#d9c3a8'][i % 4], g: [r(), r(), r()]}; });
const Sea = (y: number, a: number, ph: number, t: number, k: number) => 'M-20 1100L' + seq(41).map((i) => `${i * 49 - 20} ${(y + Math.sin(i * 0.5 + ph) * a + Math.sin(TAU * (k * t) + i * 0.33 + ph) * a * 0.6).toFixed(1)}`).join('L') + 'L1960 1100Z';
export const X0002DriftwoodTree: React.FC = () => {
  const t = useT();

  const tide = 46 * wave(t, 2), shore = 800 + tide;
  return (
    <Svg bg="#f7b58a">
      <defs><LG id="sky" c={['#6fa6b4', '#f3c9a0 .45', '#ff9d6e .8', '#ffd28c']} /><RG id="sun" c={['#fff6d0 0 1', '#ffdf96 .3 .8', '#ffb070 1 0']} /><LG id="sea" c={['#e8a27c', '#4f9ea3 .25', '#1f7480']} /><LG id="sand" c={['#d9a877', '#f0cf9c .4', '#c99566']} /><LG id="wd" c={['#fff 0 .35', '#fff .4 0', '#4a2f22 1 .45']} /></defs>
      <rect width={W} height={640} fill="url(#sky)" /><circle cx={1180} cy={560} r={420} fill="url(#sun)" /><circle cx={1180} cy={560} r={74} fill="#fff3c9" />
      {[[300, 190, 1], [1500, 130, 1.3], [1640, 300, 0.8]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + 26 * wave(t, 1, i / 3)} ${y}) scale(${s})`} d="M-180 0C-130 -26 -70 -10 -30 -30C20 -54 90 -24 180 -8C110 8 -90 12 -180 0Z" fill="#ffe3c2" opacity={0.7} />)}
      <rect y={610} width={W} height={300} fill="url(#sea)" />
      {rg(5, 60, (r, i) => { const y = 620 + r() ** 1.5 * 170; return <rect key={i} x={1180 + (r() - 0.5) * (120 + (y - 610) * 3)} y={y} width={30 + r() * 70} height={3 + (y - 610) / 50} rx={2} fill="#fff0c4" opacity={0.25 + 0.55 * (0.5 + 0.5 * wave(t, 3, r()))} />; })}
      {[660, 712, 760].map((y, i) => <path key={y} d={Sea(y, 5 + i * 3, i * 2, t, 2)} fill="none" stroke="#d7f0e6" strokeWidth={3 + i} opacity={0.45} />)}
      <path d={Sea(858, 10, 1, t * 0, 0)} fill="url(#sand)" /><path d={Sea(shore + 66, 15, 1, t, 1)} fill="#b98258" opacity={0.35} />
      <g><path d={`${Sea(shore + 30, 16, 1, t, 1).replace('L1960 1100Z', 'L1960 700L-20 700Z').replace('M-20 1100L', 'M')}`} fill="#3d929a" opacity={0.55} /><path d={Sea(shore + 30, 16, 1, t, 1).replace('M-20 1100L', 'M').replace('L1960 1100Z', '')} fill="none" stroke="#fffaf0" strokeWidth={12} strokeLinecap="round" /><path d={Sea(shore + 12, 14, 1.3, t, 1).replace('M-20 1100L', 'M').replace('L1960 1100Z', '')} fill="none" stroke="#fffaf0" strokeWidth={5} strokeDasharray="60 24 20 34" opacity={0.7} /></g>
      <rect y={955} width={W} height={130} fill="url(#sand)" /><path d={Sea(950, 8, 4, 0, 0)} fill="url(#sand)" />
      {rg(8, 130, (r, i) => <circle key={i} cx={r() * W} cy={965 + r() * 115} r={1.5 + r() * 2.5} fill={r() > 0.5 ? '#a8734a' : '#fff0cf'} opacity={0.6} />)}
      <path d={`M${CX - 20} 985C${CX - 200} 990 ${CX - 420} 1020 ${CX - 470} 1036C${CX - 300} 1046 ${CX - 60} 1020 ${CX + 30} 1000Z`} fill="#8c5a3a" opacity={0.35} />
      <path d={`M${CX - 13} 210L${CX - 20} 990Q${CX} 1008 ${CX + 22} 990L${CX + 10} 210Z`} fill="#8b6c55" /><path d={`M${CX + 2} 212L${CX + 6} 990L${CX + 20} 990L${CX + 10} 210Z`} fill="#c9a98a" opacity={0.6} />
      {STICK.map((s, i) => <g key={i} transform={`translate(${CX} ${s.y}) rotate(${s.a + 0.5 * wave(t, 1, i * 0.06)})`}><path d={s.d} transform="translate(0 7)" fill="#5d4130" opacity={0.4} /><path d={s.d} fill={s.c} /><path d={s.d} fill="url(#wd)" /><path d={`M${-s.w * 0.4} ${-2}C${-s.w * 0.1} -6 ${s.w * 0.1} 5 ${s.w * 0.38} 0M${-s.w * 0.2} 5H${s.w * 0.2}`} stroke="#6b4c38" strokeWidth={1.8} fill="none" opacity={0.7} /><path d="M-10 -12L10 14M10 -12L-10 14" stroke="#efe2c8" strokeWidth={4} />
        {i > 1 && i % 2 === 0 && [-0.34, 0.3].map((u, k) => <g key={k} transform={`translate(${u * s.w} 8) rotate(${7 * wave(t, 2, i * 0.1 + k * 0.4)})`}><path d="M0 0V18" stroke="#efe2c8" strokeWidth={2} />{(i / 2 + k) % 2 ? <path d={star(0, 36, 20, 9)} fill="#e9694e" stroke="#e9694e" strokeWidth={6} strokeLinejoin="round" /> : <g transform="translate(0 18)"><path d="M0 0C-24 4 -24 30 0 36C24 30 24 4 0 0Z" fill="#fff1de" /><path d="M0 2L-14 28M0 2L-5 33M0 2L5 33M0 2L14 28" stroke="#e2a98b" strokeWidth={2.4} /></g>}</g>)}</g>)}
      <g transform={`translate(${CX} 206) rotate(${4 * wave(t, 1)})`}><path d={star(0, 0, 58, 24)} fill="#f0764f" stroke="#f0764f" strokeWidth={16} strokeLinejoin="round" />{seq(5).map((i) => <path key={i} transform={`rotate(${i * 72})`} d="M0 -6V-50" stroke="#ffc49a" strokeWidth={6} strokeLinecap="round" strokeDasharray="0.1 11" />)}</g>
    </Svg>
  );
};
