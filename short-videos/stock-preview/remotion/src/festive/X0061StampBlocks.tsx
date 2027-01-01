import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const MO = [
  (c: string) => <g>{[0, 1, 2].map((i) => <path key={i} d={`M0 ${-62 + i * 30}L${24 + i * 11} ${-16 + i * 28}H${-24 - i * 11}Z`} fill={c} />)}<rect x={-8} y={40} width={16} height={20} fill={c} /></g>,
  (c: string) => <g stroke={c} strokeWidth={9} strokeLinecap="round">{seq(6).map((i) => <path key={i} d="M0 0V-58M0 -34L-15 -48M0 -34L15 -48" fill="none" transform={`rotate(${i * 60})`} />)}</g>,
  (c: string) => <path d={star(0, 4, 64, 27, 5)} fill={c} />,
  (c: string) => <g><path d="M-44 34C-36 10 -38 -46 0 -50C38 -46 36 10 44 34Z" fill={c} /><rect x={-52} y={36} width={104} height={11} rx={5} fill={c} /><circle cy={56} r={9} fill={c} /><circle cy={-56} r={8} fill={c} /></g>,
  (c: string) => <g><path d="M-6 8C-26 -6 -28 -30 -62 -36C-58 -16 -66 0 -50 14C-34 24 -18 22 -6 8ZM6 8C26 -6 28 -30 62 -36C58 -16 66 0 50 14C34 24 18 22 6 8Z" fill={c} /><circle cx={-12} cy={30} r={12} fill={c} /><circle cx={12} cy={30} r={12} fill={c} /><circle cy={48} r={12} fill={c} /></g>,
];
const RED = '#b8342c', GRN = '#2f6a4c', COL = [GRN, RED, RED, GRN, RED], DY = 214, LY = 690, CX = (i: number) => 400 + i * 280;
export const X0061StampBlocks: React.FC = () => {
  const t = useT();

  const c = mod(t * 5), mv = ss(0.52, 0.94, c), press = (i: number) => { const a = 0.06 + i * 0.045; return ss(a, a + 0.07, c) * (1 - ss(a + 0.13, a + 0.24, c)); }, sc = (t * 5 - c) * 0 + mv * DY;
  return (
    <Svg bg="#e9d3b4">
      <defs><LG id="tb" h c={['#8fa98f', '#a3bba0 .5', '#8aa48b']} /><LG id="kr" h c={['#c99f6c', '#dcb684 .08', '#dcb684 .92', '#c0955f']} /><LG id="rl" c={['#9c7040', '#e6c396 .4', '#c99f6c .7', '#8a6034']} /><LG id="wd" d c={['#f0cb94', '#d9a566 .6', '#b98344']} /><RG id="kn" c={['#f6d9aa', '#cf9855 .6', '#9c6a34']} x={0.38} y={0.34} r={0.75} /></defs>
      <rect width={W} height={H} fill="url(#tb)" />{seq(9).map((i) => <path key={i} d={`M0 ${i * 128 + 20}H1920`} stroke="#7d977e" strokeWidth={4} />)}{rg(4, 40, (r, i) => <path key={i} d={`M${r() * W} ${r() * H}q60 ${(r() - 0.5) * 12} 150 0`} stroke="#7d977e" strokeWidth={3} fill="none" opacity={0.5} />)}
      <rect x={246} y={-20} width={1450} height={1120} fill="#3a4a3c" opacity={0.3} transform="translate(14 10)" /><rect x={240} y={-20} width={1440} height={1120} fill="url(#kr)" />
      <clipPath id="p"><rect x={240} y={0} width={1440} height={1080} /></clipPath><g clipPath="url(#p)"><g transform={`translate(0 ${-sc})`}>{seq(8).map((j) => rg(9, 26, (r, i) => <path key={`${j}${i}`} d={`M${250 + r() * 1400} ${-DY + j * DY + r() * DY}l${14 + r() * 26} ${(r() - 0.5) * 8}`} stroke={i % 2 ? '#b98a54' : '#ecd0a4'} strokeWidth={2.6} strokeLinecap="round" opacity={0.7} />))}
        {seq(6).map((j) => seq(5).map((i) => (j > 0 || press(i) > 0.5 || c > 0.3) && <g key={`${j}${i}`} transform={`translate(${CX(i)} ${LY - j * DY})`}><g opacity={0.93}>{MO[i](COL[i])}</g>{rg(i + 30, 9, (r, k) => <circle key={k} cx={(r() - 0.5) * 90} cy={(r() - 0.5) * 90} r={1.6 + r() * 3} fill="#dcb684" opacity={0.8} />)}{i < 4 && seq(3).map((k) => <circle key={`d${k}`} cx={140} cy={-34 + k * 34} r={6.5} fill={k === 1 ? RED : GRN} />)}</g>))}</g></g>
      <g transform="translate(0 0)"><rect x={222} y={-30} width={1476} height={78} rx={12} fill="url(#rl)" /><path d={`M222 ${8 + 10 * wave(t, 5)}H1698`} stroke="#fff0d4" strokeWidth={4} opacity={0.3} />{[196, 1698].map((x) => <rect key={x} x={x} y={-30} width={28} height={66} rx={7} fill="#7a5230" />)}<path d="M240 48H1680V62H240Z" fill="#3a2a1a" opacity={0.2} /></g>
      {seq(5).map((i) => { const k = press(i), h = 1 - k, s = 1 + 0.1 * h; return <g key={i}><rect x={CX(i) - 104 + 8 + 34 * h} y={LY - 96 + 10 + 40 * h} width={208} height={192} rx={22} fill="#4a3018" opacity={0.34 - 0.12 * h} /><g transform={`translate(${CX(i)} ${LY}) scale(${s})`}><rect x={-102} y={-94} width={204} height={188} rx={20} fill="#8a5c2c" /><rect x={-102} y={-98} width={204} height={186} rx={20} fill="url(#wd)" />{seq(6).map((q) => <path key={q} d={`M-92 ${-74 + q * 29}Q${-20 + q * 8} ${-86 + q * 30} 92 ${-72 + q * 28}`} stroke="#b07c40" strokeWidth={3} fill="none" opacity={0.6} />)}<rect x={-86} y={-82} width={172} height={154} rx={12} fill="none" stroke={COL[i]} strokeWidth={6} opacity={0.85} /><circle cx={7} cy={9} r={50} fill="#6b431c" opacity={0.35} /><circle cy={-4} r={48} fill="url(#kn)" /><circle cy={-4} r={33} fill="#fbf0da" /><g transform="translate(0 -4) scale(.38)">{MO[i](COL[i])}</g></g></g>; })}
      {[[116, 250, RED], [116, 480, GRN]].map(([x, y, q], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-76} y={-76} width={164} height={164} rx={14} fill="#3a4a3c" opacity={0.3} /><rect x={-82} y={-82} width={164} height={164} rx={14} fill="#e9e2d2" /><rect x={-66} y={-66} width={132} height={132} rx={7} fill={q as string} /><path d={`M-50 ${-30 + i * 10}q40 -16 90 0M-46 ${14 + i * 8}q50 14 88 -4`} stroke="#fff" strokeWidth={6} opacity={0.3} fill="none" strokeLinecap="round" /></g>)}
      <g transform="translate(1800 380) rotate(8)"><path d="M0 -190V200" stroke="#5a3f2a" strokeWidth={9} strokeLinecap="round" transform={`rotate(${1.2 * wave(t, 1)})`} />{seq(26).map((i) => { const y = -176 + i * 14; return <path key={i} d={`M0 ${y}L-64 ${y + 46}M0 ${y}L64 ${y + 46}`} stroke={i % 2 ? '#3a7a58' : '#2a5f44'} strokeWidth={9} strokeLinecap="round" transform={`rotate(${1.2 * wave(t, 1, i * 0.01)})`} />; })}{[[-22, 40], [20, 62], [-4, 88]].map(([x, y], i) => <g key={i}><circle cx={x + 4} cy={y + 6} r={19} fill="#1f3a2c" opacity={0.3} /><circle cx={x} cy={y} r={19} fill="#c93a30" /><circle cx={x - 6} cy={y - 7} r={5} fill="#fff" opacity={0.8} /></g>)}</g>
      <g transform="translate(1806 860) rotate(-24)"><rect x={-22} y={-150} width={56} height={260} rx={18} fill="#3a4a3c" opacity={0.3} /><rect x={-28} y={-30} width={56} height={150} rx={20} fill="url(#wd)" /><rect x={-17} y={-58} width={34} height={36} fill="#c9ced6" /><path d="M-26 -58H26Q24 -120 0 -160Q-24 -120 -26 -58Z" fill={RED} /></g>
      {[[70, 760], [150, 830], [88, 920]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 50 + 2 * wave(t, 1, i * 0.3)})`}><path d={star(0, 0, 44, 20, 8)} fill="#8a5a34" /><path d={star(0, 0, 26, 12, 8)} fill="#b57c48" /><circle r={7} fill="#6b431c" /></g>)}
    </Svg>
  );
};
