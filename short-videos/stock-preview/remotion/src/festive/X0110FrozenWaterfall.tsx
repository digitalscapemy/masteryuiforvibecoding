import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

const CX = 1230;
const IC = rg(13, 120, (r, i) => { const u = (i / 120) * 2 - 1 + (r() - 0.5) * 0.06, lv = i % 3, y0 = 150 + Math.abs(u) * 60 + [0, 210, 440][lv] + r() * 60, L = (lv === 2 ? 320 : 380) * (0.5 + r() * 0.7), w = 16 + r() * 30; return {x: CX + u * (350 + lv * 40), y0, L: Math.min(L, 900 - y0), w, c: Math.floor(r() * 4), lv, k: r()}; }).sort((a, b) => a.lv - b.lv || a.y0 - b.y0);
const RK = (s: number, x0: number, x1: number) => { const r = mulberry32(s), o: {p: number[][]; c: string}[] = [], nx = 5, ny = 9, G = seq(ny + 1).map((j) => seq(nx + 1).map((i) => [x0 + ((x1 - x0) * i) / nx + (i > 0 && i < nx ? (r() - 0.5) * 90 : (r() - 0.5) * 110), (j / ny) * 980 - 20 + (r() - 0.5) * 50])); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = G[j][i], b = G[j][i + 1], c = G[j + 1][i + 1], d = G[j + 1][i], C = ['#3a4a5c', '#2f3d4f', '#46586c', '#26323f', '#536679']; o.push({p: [a, b, c], c: C[Math.floor(r() * 5)]}, {p: [a, c, d], c: C[Math.floor(r() * 5)]}); } return o; };
const RL = RK(4, 560, 900), RR = RK(7, 1940, 1560), LD = rg(6, 20, (r, i) => ({x: i % 2 ? 560 + r() * 300 : 1580 + r() * 320, y: 90 + r() * 760, w: 50 + r() * 110}));
export const X0110FrozenWaterfall: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#c9dde8">
      <defs><LG id="s" c={['#dcebf2', '#b3cfde']} /><LG id="l" h c={['#dfeef5', '#a9c6d6']} />{[['#eafcff', '#8fd8e6', '#3f9fbd'], ['#ffffff', '#a9e2ec', '#58b0c8'], ['#cdf3f7', '#6cc4d8', '#2b83a5'], ['#f2fdff', '#bfeaf0', '#7cc6d6']].map((c, i) => <LG key={i} id={`i${i}`} h c={[c[2], c[0] + ' .3', c[1] + ' .6', c[2]]} />)}<LG id="w" c={['#ffffff', '#d5f4f8']} /><RG id="m" c={['#ffffff 0 .95', '#ffffff .5 .5', '#ffffff 1 0']} /><LG id="po" c={['#4fa8bd', '#1f6a86']} /></defs>
      <rect width={W} height={H} fill="url(#s)" /><path d="M0 300L180 200L360 320L560 240V1080H0Z" fill="#b9d2df" /><path d="M0 520C200 470 420 520 640 480V1080H0Z" fill="#a3c1d0" />{rg(5, 12, (r, i) => { const h = 150 + r() * 160, x = i * 52 + r() * 20; return <path key={i} transform={`translate(${x} ${540 + r() * 30})`} d={`M0 ${-h}L${h * 0.17} ${-h * 0.5}H${h * 0.09}L${h * 0.25} 0H${-h * 0.25}L${-h * 0.09} ${-h * 0.5}H${-h * 0.17}Z`} fill={i % 2 ? '#7f9fb0' : '#93b1c1'} />; })}<path d="M0 560C200 530 420 560 700 540V1080H0Z" fill="#dfecf3" />
      <rect x={820} y={60} width={820} height={860} fill="#2b5f78" />{[...RL, ...RR].map((q, i) => <path key={i} d={poly(q.p)} fill={q.c} stroke={q.c} strokeWidth={1.4} />)}{LD.map((l, i) => <path key={i} d={`M${l.x - l.w / 2} ${l.y}Q${l.x} ${l.y - 30} ${l.x + l.w / 2} ${l.y}Q${l.x} ${l.y + 9} ${l.x - l.w / 2} ${l.y}Z`} fill="#f7fbfd" />)}
      {IC.map((c, i) => <g key={i}><path d={`M${c.x - c.w} ${c.y0}C${c.x - c.w * 1.05} ${c.y0 + c.L * 0.3} ${c.x - c.w * 0.5} ${c.y0 + c.L * 0.7} ${c.x} ${c.y0 + c.L}C${c.x + c.w * 0.5} ${c.y0 + c.L * 0.7} ${c.x + c.w * 1.05} ${c.y0 + c.L * 0.3} ${c.x + c.w} ${c.y0}Q${c.x} ${c.y0 - 26} ${c.x - c.w} ${c.y0}Z`} fill={`url(#i${c.c})`} /><path d={`M${c.x - c.w * 0.4} ${c.y0 + 10}C${c.x - c.w * 0.4} ${c.y0 + c.L * 0.3} ${c.x - c.w * 0.2} ${c.y0 + c.L * 0.5} ${c.x - 2} ${c.y0 + c.L * 0.75}`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.3 + 0.55 * pulse(t, mod(c.y0 / 1400 + c.k * 0.5), 0.09)} strokeLinecap="round" /></g>)}
      <path d={`M${CX - 44} 130C${CX - 40} 300 ${CX - 20} 420 ${CX - 34} 560C${CX - 46} 700 ${CX - 60} 800 ${CX - 78} 930H${CX + 78}C${CX + 52} 800 ${CX + 40} 700 ${CX + 36} 560C${CX + 30} 420 ${CX + 46} 300 ${CX + 44} 130Z`} fill="url(#w)" opacity={0.92} />
      {rg(8, 30, (r, i) => { const x = CX + (r() - 0.5) * 84, k = 2 + (i % 3); return <path key={i} d={`M${x} 130C${x + 6} 380 ${x - 8} 640 ${CX + (x - CX) * 1.7} 930`} stroke={i % 2 ? '#7cc6d6' : '#ffffff'} strokeWidth={2.5 + r() * 3} fill="none" strokeDasharray={`${60 + r() * 90} ${100}`.replace(/(\S+) (\S+)/, (_, a) => `${Math.round(+a)} ${200 - Math.round(+a)}`)} strokeDashoffset={-t * 200 * k * 3} opacity={0.75} />; })}
      <path d="M460 0H1920V86C1800 120 1700 90 1600 130C1500 160 1400 110 1290 140C1180 160 1080 110 960 146C840 170 700 110 600 128Q470 140 460 0Z" fill="#f7fbfd" /><path d="M560 120C700 110 840 170 960 146C1080 110 1180 160 1290 140C1400 110 1500 160 1600 130C1700 90 1800 120 1920 86V104C1800 140 1700 112 1600 150C1500 178 1400 130 1290 160C1180 180 1080 132 960 166C840 190 700 130 560 140Z" fill="#a9c9da" />
      <path d="M420 930C700 890 1700 890 1920 920V1080H380Z" fill="url(#po)" />{seq(6).map((i) => { const p = mod(t * 2 + i / 6); return <ellipse key={i} cx={CX} cy={950 + p * 30} rx={80 + p * 480} ry={12 + p * 62} fill="none" stroke="#dff6fa" strokeWidth={5 * (1 - p) + 1} opacity={(1 - p) * 0.7} />; })}
      {seq(7).map((i) => { const p = mod(t * 2 + i / 7); return <ellipse key={i} cx={CX + (i - 3) * 60 + 30 * wave(t, 1, i / 7)} cy={930 - p * 190} rx={130 + p * 130} ry={50 + p * 50} fill="url(#m)" opacity={Math.sin(p * Math.PI) * 0.65} />; })}
      <path d="M0 860C200 820 420 850 560 930C640 980 700 1030 740 1080H0Z" fill="#fff" /><path d="M0 930C200 890 380 930 520 1080H0Z" fill="#cfe0ea" /><path d="M1920 890C1780 880 1660 930 1560 1080H1920Z" fill="#f4f9fc" />{[[690, 1000, 70], [860, 1040, 56], [1500, 1010, 64]].map(([x, y, r], i) => <g key={i}><path d={`M${x - r} ${y + 20}Q${x - r} ${y - r * 0.7} ${x} ${y - r * 0.7}Q${x + r} ${y - r * 0.6} ${x + r} ${y + 20}Z`} fill="#33435a" /><path d={`M${x - r * 0.9} ${y - 10}Q${x - r * 0.6} ${y - r} ${x} ${y - r}Q${x + r * 0.7} ${y - r} ${x + r * 0.9} ${y - 10}Q${x} ${y - 30} ${x - r * 0.9} ${y - 10}Z`} fill="#fff" /></g>)}
      <Snow t={t} n={100} s={4} r={[2, 6]} />
    </Svg>
  );
};
