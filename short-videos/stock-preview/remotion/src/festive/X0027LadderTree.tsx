import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 620;
const LT = seq(44).map((i) => { const u = i / 43, y = 210 + u * 640, w = 44 + u * 232, s = Math.sin(u * TAU * 4.5); return {x: CX + s * w, y: y + Math.cos(u * TAU * 4.5) * 16, i}; });
const Pot: React.FC<{x: number; y: number; k: number; t: number; c: string}> = ({x, y, k, t, c}) => <g transform={`translate(${x} ${y})`}>{k === 0 ? seq(9).map((i) => <g key={i} transform={`rotate(${-64 + i * 16 + 3 * wave(t, 1, i * 0.13)} 0 -34)`}><path d="M0 -34V-96" stroke="#4c7a5a" strokeWidth={3} />{seq(4).map((j) => <ellipse key={j} cx={j % 2 ? 9 : -9} cy={-52 - j * 13} rx={10} ry={6} fill={i % 2 ? '#7fab8b' : '#5f9272'} transform={`rotate(${j % 2 ? -30 : 30} ${j % 2 ? 9 : -9} ${-52 - j * 13})`} />)}</g>) : seq(7).map((i) => <path key={i} transform={`rotate(${3 * wave(t, 1, i * 0.1)})`} d={`M0 -36Q${(i - 3) * 20} -66 ${(i - 3) * 24} ${-30 + Math.abs(i - 3) * -4 + 26}`} stroke={i % 2 ? '#4f8a5f' : '#6ba87a'} strokeWidth={6} fill="none" strokeLinecap="round" />)}<path d="M-25 -40H25L18 0H-18Z" fill={c} /><path d="M6 -40H25L18 0H6Z" fill="#000" opacity={0.1} /><rect x={-28} y={-46} width={56} height={10} rx={3} fill={mix(c, '#ffffff', 0.2)} /></g>;
const Can: React.FC<{x: number; y: number; h: number; t: number; p: number}> = ({x, y, h, t, p}) => <g transform={`translate(${x} ${y})`}><circle cy={-h - 20} r={60} fill="url(#g)" opacity={0.7 + 0.2 * wave(t, 5, p)} /><rect x={-13} y={-h} width={26} height={h} rx={4} fill="#fffaf0" /><path d={`M0 ${-h - 4}C-11 ${-h - 16} ${-4 + 3 * wave(t, 6, p)} ${-h - 30} ${4 * wave(t, 4, p)} ${-h - 42 - 4 * wave(t, 7, p)}C${8 + 3 * wave(t, 5, p)} ${-h - 26} 11 ${-h - 14} 0 ${-h - 4}Z`} fill="#ffb648" /><path d={`M0 ${-h - 5}C-5 ${-h - 12} -2 ${-h - 20} 1 ${-h - 26}C5 ${-h - 18} 5 ${-h - 10} 0 ${-h - 5}Z`} fill="#fff3c2" /></g>;
export const X0027LadderTree: React.FC = () => {
  const t = useT();

  const SH = [330, 462, 594, 726, 858];
  return (
    <Svg bg="#eeebe4">
      <defs><LG id="w" h c={['#e4e1da', '#f6f4ee .5', '#dedbd3']} /><LG id="fl" c={['#d8b48c', '#c49a70']} /><RG id="g" c={['#ffe2a0 0 .9', '#ffcf80 .4 .3', '#ffcf80 1 0']} /><LG id="wd" h c={['#b98353', '#d9a574 .5', '#a87244']} /><LG id="wn" c={['#bcd9ea', '#eef6f8']} /><LG id="ray" c={['#fffbe8 0 .6', '#fffbe8 1 0']} /></defs>
      <rect width={W} height={900} fill="url(#w)" />{seq(13).map((i) => <path key={i} d={`M${i * 160} 620V872`} stroke="#d2cec4" strokeWidth={4} />)}<path d={`M0 620H${W}`} stroke="#d2cec4" strokeWidth={8} /><rect y={872} width={W} height={30} fill="#faf8f3" />
      <rect y={900} width={W} height={180} fill="url(#fl)" />{seq(7).map((i) => <path key={i} d={`M0 ${918 + i * i * 4.6 + i * 6}H${W}`} stroke="#a97e55" strokeWidth={2.5} opacity={0.6} />)}
      <g transform="translate(1420 110)"><rect x={-18} y={-18} width={356} height={476} fill="#fff" /><rect width={320} height={440} fill="url(#wn)" /><path d="M0 330Q90 270 170 320T320 290V440H0Z" fill="#fff" /><path d="M40 340l26 -80l26 80ZM220 320l34 -110l34 110Z" fill="#8fb3a8" />{rg(3, 40, (r, i) => <circle key={i} cx={4 + r() * 312} cy={4 + mod(r() + t * (1 + (i % 2))) * 430} r={2 + r() * 3.4} fill="#fff" />)}<path d="M160 0V440M0 220H320" stroke="#fff" strokeWidth={14} /><rect x={-34} y={452} width={388} height={22} rx={4} fill="#fbf9f4" /></g>
      <path d="M1420 560L1740 560L1560 1000L980 1000Z" fill="url(#ray)" opacity={0.5 + 0.06 * wave(t, 1)} />
      <ellipse cx={1130} cy={1000} rx={200} ry={26} fill="#a97e55" opacity={0} />
      <ellipse cx={CX} cy={976} rx={430} ry={44} fill="#e9e2d5" /><ellipse cx={CX} cy={976} rx={400} ry={38} fill="none" stroke="#c9bda8" strokeWidth={5} strokeDasharray="16 12" /><ellipse cx={CX + 20} cy={972} rx={330} ry={20} fill="#7d5b3a" opacity={0.3} />
      <path d={`M${CX - 30} 190L${CX - 214} 966H${CX - 182}L${CX - 8} 190Z`} fill="#8f6238" opacity={0.55} transform={`translate(28 0)`} /><path d={`M${CX + 30} 190L${CX + 214} 966H${CX + 182}L${CX + 8} 190Z`} fill="#8f6238" opacity={0.55} transform="translate(-28 0)" />
      {SH.map((y, i) => { const w = 62 + (y - 190) * 0.27 + 22; return <g key={i}><rect x={CX - w - 30} y={y} width={2 * w + 60} height={15} rx={3} fill="url(#wd)" /><rect x={CX - w - 30} y={y + 15} width={2 * w + 60} height={7} fill="#7d5230" opacity={0.5} /></g>; })}
      <path d={`M${CX - 46} 180L${CX - 252} 972H${CX - 222}L${CX - 18} 180Z`} fill="url(#wd)" /><path d={`M${CX + 46} 180L${CX + 252} 972H${CX + 222}L${CX + 18} 180Z`} fill="url(#wd)" /><rect x={CX - 60} y={170} width={120} height={18} rx={4} fill="#d9a574" />
      <Pot x={CX} y={330} k={0} t={t} c="#e9dfd0" /><Can x={CX - 62} y={462} h={34} t={t} p={0.2} /><Pot x={CX + 46} y={462} k={1} t={t} c="#c9785a" /><Pot x={CX - 90} y={594} k={1} t={t} c="#f6f0e6" /><Can x={CX + 2} y={594} h={54} t={t} p={0.5} /><Pot x={CX + 92} y={594} k={0} t={t} c="#9db3a6" />
      <g transform={`translate(${CX - 92} 726)`}><rect x={-44} y={-56} width={88} height={56} fill="#b8473e" /><path d="M-6 -56V0M-44 -30H44" stroke="#f6ead8" strokeWidth={9} /><path d="M-6 -56C-36 -84 -40 -54 -6 -56C26 -84 30 -54 -6 -56" fill="none" stroke="#f6ead8" strokeWidth={7} /></g><Pot x={CX + 20} y={726} k={0} t={t} c="#c9785a" /><Can x={CX + 124} y={726} h={42} t={t} p={0.8} />
      <Pot x={CX - 150} y={858} k={0} t={t} c="#e9dfd0" /><g transform={`translate(${CX - 20} 858)`}><rect x={-60} y={-44} width={120} height={44} fill="#5f8a78" /><path d="M0 -44V0" stroke="#f6ead8" strokeWidth={10} /><rect x={-42} y={-82} width={84} height={38} fill="#ead8b8" /><path d="M0 -82V-44M-42 -63H42" stroke="#b8473e" strokeWidth={7} /></g><Pot x={CX + 132} y={858} k={1} t={t} c="#f6f0e6" />
      <path d={poly(LT.map((l) => [l.x, l.y]), false)} fill="none" stroke="#4d4a42" strokeWidth={2.4} opacity={0.8} />{LT.map((l) => { const k = 0.4 + 0.6 * (0.5 + 0.5 * wave(t, 3, l.i * 0.25)); return <g key={l.i}><circle cx={l.x} cy={l.y} r={26} fill="url(#g)" opacity={k} /><circle cx={l.x} cy={l.y} r={5.5} fill={mix('#e8b35a', '#fffbe6', k)} /></g>; })}
      <circle cx={CX} cy={128} r={90} fill="url(#g)" opacity={0.6} /><path d={star(CX, 126, 46, 20)} fill="none" stroke="#c98f4a" strokeWidth={9} strokeLinejoin="round" />
    </Svg>
  );
};
