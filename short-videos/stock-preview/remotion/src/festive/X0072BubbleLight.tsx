import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const L3 = [[840, 905, 0.72, 0, 0], [1180, 860, 1, 1, 0.33], [1560, 915, 0.82, 2, 0.66]] as [number, number, number, number, number][];
const C3 = [['#ff5a48', '#8f1a14', '#2f8a5a'], ['#ffb02e', '#a65a08', '#c9302f'], ['#4fd07c', '#12693a', '#e0a02f']];
const nl = (s: number, n: number, L: number) => rg(s, n, (r, i) => { const u = i / n, k = i % 2 ? 1 : -1; return {d: `M${u * L} ${-30 * Math.sin(u * 3)}l${40 + r() * 20} ${k * (86 - u * 40) + r() * 20}`, c: ['#1f5238', '#2f7250', '#47916a', '#173f2b'][Math.floor(r() * 4)]}; });
const NA = nl(3, 170, 1300), NB = nl(8, 110, 760);
export const X0072BubbleLight: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#1c0f1a">
      <defs><RG id="b" c={['#6b2a38', '#33182a .5', '#120a14']} x={0.62} y={0.45} r={0.8} /><RG id="k" c={['#fff 0 .8', '#fff .7 .5', '#fff 1 0']} />{C3.map(([a, b, c], i) => <React.Fragment key={i}><RG id={`h${i}`} c={[`${a} 0 .8`, `${a} .4 .28`, `${a} 1 0`]} /><LG id={`t${i}`} h c={[b, a + ' .3', mix(a, '#ffffff', 0.55) + ' .5', a + ' .7', b]} /><LG id={`c${i}`} h c={[mix(c, '#000000', 0.5), mix(c, '#ffffff', 0.3) + ' .3', c + ' .6', mix(c, '#000000', 0.55)]} /></React.Fragment>)}</defs>
      <rect width={W} height={H} fill="url(#b)" />{rg(9, 34, (r, i) => <circle key={i} cx={r() * W + 24 * wave(t, 1, r())} cy={r() * 900} r={20 + r() * 58} fill={['#ff5a48', '#ffb02e', '#4fd07c', '#5aa8ff'][i % 4]} opacity={0.06 + 0.16 * (0.5 + 0.5 * wave(t, 1 + (i % 3), r()))} />)}
      <g transform={`translate(640 1000) rotate(${-4 + 0.5 * wave(t, 1)})`}><path d="M-80 20Q600 -60 1360 0" stroke="#4a2f1c" strokeWidth={26} fill="none" />{NA.map((n, i) => <path key={i} d={n.d} stroke={n.c} strokeWidth={9} strokeLinecap="round" />)}</g>
      {L3.map(([x, y, s, k, p], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
        <circle cy={-330} r={430} fill={`url(#h${k})`} opacity={0.7 + 0.08 * wave(t, 3, p)} /><circle cy={-60} r={240} fill={`url(#h${k})`} opacity={0.6} />
        <path d="M-40 -130V-540C-40 -580 -14 -590 -9 -622C-6 -650 6 -650 9 -622C14 -590 40 -580 40 -540V-130Z" fill={`url(#t${k})`} opacity={0.9} />
        {rg(k + 20, 26, (r, j) => { const q = mod(r() + t * (2 + (j % 3))), R = (4 + r() * 9) * (0.5 + 0.6 * q), yy = -140 - q * 420, x0 = (r() - 0.5) * 50 * (1 - q * 0.25) + 6 * Math.sin(q * 22 + j); return <g key={j} opacity={Math.min(1, q * 8, (1 - q) * 6)}><circle cx={x0} cy={yy} r={R} fill="#fff" opacity={0.28} /><circle cx={x0} cy={yy} r={R} fill="none" stroke="#fff" strokeWidth={2.4} opacity={0.85} /><circle cx={x0 - R * 0.35} cy={yy - R * 0.35} r={R * 0.24} fill="#fff" /></g>; })}
        <path d="M-27 -150V-520" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.55} /><path d="M29 -160V-470" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.3} />
        <path d="M-84 -60C-96 -128 -60 -146 -44 -150H44C60 -146 96 -128 84 -60C74 -8 34 6 24 40H-24C-34 6 -74 -8 -84 -60Z" fill={`url(#c${k})`} /><ellipse cy={-148} rx={46} ry={11} fill={mix(C3[k][0], '#ffffff', 0.55)} /><path d="M-86 -84Q0 -58 86 -84M-80 -46Q0 -18 80 -46" stroke="#fff" strokeWidth={4} fill="none" opacity={0.35} />{seq(7).map((j) => <circle key={j} cx={-66 + j * 22} cy={-62 + Math.sqrt(Math.max(0, 1 - ((j - 3) / 3.4) ** 2)) * 12} r={7} fill={mix(C3[k][0], '#ffffff', 0.4 + 0.4 * (0.5 + 0.5 * wave(t, 2, j / 7)))} />)}<ellipse cx={-46} cy={-104} rx={12} ry={24} fill="#fff" opacity={0.4} transform="rotate(24 -46 -104)" />
        <rect x={-22} y={38} width={44} height={56} rx={6} fill="#123a2a" /><path d="M-40 84H40L30 108H-30Z" fill="#8f979e" /></g>)}
      <g transform={`translate(760 1076) rotate(${-9 + 0.6 * wave(t, 1, 0.3)})`}><path d="M-60 10Q400 -40 820 0" stroke="#3a2415" strokeWidth={20} fill="none" />{NB.map((n, i) => <path key={i} d={n.d} stroke={n.c} strokeWidth={10} strokeLinecap="round" />)}</g><g transform={`translate(1330 1080) rotate(${-6 + 0.6 * wave(t, 1, 0.6)})`}>{NB.map((n, i) => <path key={i} d={n.d} stroke={n.c} strokeWidth={10} strokeLinecap="round" />)}</g>
    </Svg>
  );
};
