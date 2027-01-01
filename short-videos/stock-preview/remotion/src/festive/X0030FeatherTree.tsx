import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const CX = 1310;
const FR = (() => { const o: {y: number; L: number; s: number; l: number; a: number}[] = []; for (let l = 0; l < 9; l++) for (const [s, q] of [[-1, 1], [1, 1], [-1, 0.72], [1, 0.72], [-1, 0.42], [1, 0.42]]) o.push({y: 262 + l * 72 + (q < 1 ? 16 : 0) + (q < 0.5 ? 14 : 0), L: (78 + l * 37) * q, s, l, a: q === 1 ? 0 : q > 0.5 ? 9 : 20}); return o; })();
const barbs = (L: number) => { let a = '', b = ''; const n = Math.round(L / 6.5); for (let i = 0; i < n; i++) { const u = i / n, x = 8 + u * (L - 12), h = (16 + L * 0.065) * Math.sin(Math.min(1, u * 1.3 + 0.16) * Math.PI * 0.94) + 5; a += `M${x.toFixed(1)} 0q${(h * 0.5).toFixed(1)} ${(-h * 0.7).toFixed(1)} ${(h * 0.95).toFixed(1)} ${(-h).toFixed(1)}`; b += `M${x.toFixed(1)} 0q${(h * 0.5).toFixed(1)} ${(h * 0.7).toFixed(1)} ${(h * 0.95).toFixed(1)} ${h.toFixed(1)}`; } return [a, b]; };
const FB = FR.map((f) => barbs(f.L));
export const X0030FeatherTree: React.FC = () => {
  const t = useT();

  const curl = (x: number, s: number) => <g transform={`translate(${x} 0) scale(${s} 1)`} fill="none" stroke="#7f9480" strokeLinecap="round"><path d="M0 1080C60 860 -40 700 40 520C100 380 60 200 180 70C240 10 330 60 290 120C260 160 200 130 226 92" strokeWidth={9} /><path d="M40 520C130 500 190 410 150 340C126 300 80 330 104 360M14 760C110 740 170 820 120 870C86 900 50 860 80 840" strokeWidth={6} />{[[214, 62, 20], [140, 300, 140], [150, 880, 60]].map(([a, b, r], i) => <g key={i} transform={`translate(${a} ${b}) rotate(${r})`} fill="#a9bfa3" stroke="none"><path d="M0 0C20 -40 60 -40 80 -10C50 10 20 14 0 0Z" /><path d="M0 0C-4 44 30 66 62 54C52 20 26 4 0 0Z" fill="#c4d3ba" /></g>)}</g>;
  return (
    <Svg bg="#dfe3d0">
      <defs><RG id="b" c={['#fbf6e6', '#e6e8d6 .5', '#aebda4']} x={0.68} y={0.45} r={0.8} /><RG id="g" c={['#fff0c0 0 .95', '#ffd88f .35 .35', '#ffd88f 1 0']} /><LG id="fl" c={['#a88f6c', '#7c6447']} /><LG id="vs" h c={['#5f7a68', '#9fb8a0 .4', '#47604f']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{seq(16).map((i) => <g key={i} opacity={0.16} fill="#7f9480">{seq(8).map((j) => <path key={j} transform={`translate(${i * 126 + (j % 2) * 63} ${j * 126 + 20})`} d="M0 -26C18 -10 18 10 0 26C-18 10 -18 -10 0 -26ZM-6 30h12v6h-12Z" />)}</g>)}
      {curl(30, 1)}{curl(W - 30, -1)}
      <rect y={950} width={W} height={130} fill="url(#fl)" /><path d={`M0 950H${W}`} stroke="#e9dcbc" strokeWidth={6} /><ellipse cx={CX} cy={1000} rx={360} ry={28} fill="#3d2f1d" opacity={0.35} />
      <circle cx={CX} cy={560} r={560} fill="url(#g)" opacity={0.5 + 0.05 * wave(t, 3)} />
      <path d={`M${CX - 5} 210L${CX - 9} 940H${CX + 9}L${CX + 5} 210Z`} fill="#8c7a58" /><path d={`M${CX - 70} 920C${CX - 84} 980 ${CX - 60} 1006 ${CX - 50} 1010H${CX + 50}C${CX + 60} 1006 ${CX + 84} 980 ${CX + 70} 920Z`} fill="url(#vs)" /><rect x={CX - 78} y={912} width={156} height={16} rx={8} fill="#b9cfb4" />
      {FR.map((f, i) => { const d = f.a + 7 + 2.4 * wave(t, 1, f.l * 0.07 + (f.s > 0 ? 0.3 : 0)) + 0.9 * wave(t, 3, i * 0.11); return <g key={i} transform={`translate(${CX} ${f.y}) scale(${f.s} 1) rotate(${d})`} fill="none" strokeLinecap="round"><g transform="translate(6 10)" stroke="#6d6a4c" strokeWidth={5} opacity={0.12}><path d={FB[i][1]} /></g><path d={FB[i][0]} stroke="#fffdf4" strokeWidth={5.4} /><path d={FB[i][1]} stroke="#e4ddc4" strokeWidth={5.4} /><path d={`M0 0H${f.L - 4}`} stroke="#a8966c" strokeWidth={3} /></g>; })}
      {FR.filter((f) => f.a === 0 && f.l % 2 === 0).map((f, i) => { const d = ((7 + 2.4 * wave(t, 1, f.l * 0.07 + (f.s > 0 ? 0.3 : 0))) * Math.PI) / 180, x = CX + f.s * Math.cos(d) * f.L * 0.93, y = f.y + Math.sin(d) * f.L * 0.93, k = wave(t, 5 + (i % 3), i * 0.3); return <g key={i} transform={`translate(${x} ${y})`}><circle cy={-52} r={78} fill="url(#g)" opacity={0.75 + 0.15 * k} /><path d="M-14 -4h28l-6 8h-16Z" fill="#b08a3c" /><rect x={-6} y={-38} width={12} height={34} rx={2} fill="#b5483c" /><path d={`M0 -40C-9 -50 ${-3 + k * 2} -60 ${k * 3} -72C${6 + k * 2} -58 9 -50 0 -40Z`} fill="#ffb84a" /><path d="M0 -41C-4 -47 -1 -53 0 -58C4 -52 4 -46 0 -41Z" fill="#fff8d8" /></g>; })}
      {FR.filter((f) => f.a === 9 && f.l > 1 && f.l % 2).map((f, i) => <g key={i} transform={`translate(${CX + f.s * f.L * 0.9} ${f.y + 42})`}><circle r={16} fill={i % 2 ? '#c95d4c' : '#c9a24a'} /><circle cx={-5} cy={-5} r={5} fill="#fff" opacity={0.7} /><path d="M0 -16v-10" stroke="#8c7a58" strokeWidth={2} /></g>)}
      <circle cx={CX} cy={190} r={110} fill="url(#g)" /><g transform={`translate(${CX} 190) rotate(${5 * wave(t, 1)})`}>{seq(8).map((i) => <path key={i} transform={`rotate(${i * 45}) scale(${i % 2 ? 0.6 : 1})`} d="M0 0L-10 -20L0 -60L10 -20Z" fill={i % 2 ? '#e0b858' : '#c9952f'} />)}<circle r={9} fill="#fff3cf" /></g>
      {rg(6, 9, (r, i) => { const p = mod(r() + t), x = 200 + r() * 1500, y = p * 1180 - 50; return <g key={i} transform={`translate(${x + 60 * wave(t, 2, r())} ${y}) rotate(${50 * wave(t, 2, r() + 0.25) + 90})`} opacity={Math.sin(p * Math.PI)}><path d="M-26 0Q0 -14 28 0Q0 12 -26 0Z" fill="#fffdf4" /><path d="M-34 0H24" stroke="#b9a97c" strokeWidth={1.6} /></g>; })}
    </Svg>
  );
};
