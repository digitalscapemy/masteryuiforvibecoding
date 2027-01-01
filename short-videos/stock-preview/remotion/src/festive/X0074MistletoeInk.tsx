import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

type Br = {x: number; y: number; a: number; L: number; d: number; p: number};
const BRS: Br[] = (() => { const r = mulberry32(21), o: Br[] = []; const go = (x: number, y: number, a: number, L: number, d: number) => { o.push({x, y, a, L, d, p: r()}); if (d >= 3) return; const X = x + Math.cos(a) * L, Y = y + Math.sin(a) * L; for (const s of [-1, 1]) go(X, Y, a + s * (0.42 + r() * 0.28), L * (0.68 + r() * 0.14), d + 1); }; go(1330, 190, 1.57, 150, 0); go(1330, 190, 1.0, 150, 0); go(1330, 190, 2.14, 150, 0); return o; })();
const TIPS = BRS.filter((b) => b.d === 3);
export const X0074MistletoeInk: React.FC = () => {
  const t = useT();

  const sw = 2.4 * wave(t, 1), P = (x: number, y: number) => { const a = ((sw * ((y - 190) / 700)) * Math.PI) / 180 * 1.2; const dx = x - 1330, dy = y - 190; return [1330 + dx * Math.cos(a) - dy * Math.sin(a), 190 + dx * Math.sin(a) + dy * Math.cos(a)]; };
  return (
    <Svg bg="#f2eddf">
      <defs><RG id="b" c={['#fbf8ee', '#f0ead9 .6', '#d8cdb2']} r={0.8} /><RG id="w1" c={['#8fa39a 0 .35', '#a9b8ae .5 .16', '#c9d2c6 1 0']} /><RG id="be" c={['#ffffff', '#f3f1e2 .5', '#c9ccb4']} x={0.36} y={0.32} r={0.75} /><LG id="lf" c={['#6f9070 0 .95', '#3f6650 1 .85']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{rg(5, 70, (r, i) => <path key={i} d={`M${r() * W} ${r() * H}q${r() * 60 - 30} ${r() * 14} ${r() * 110 - 50} ${r() * 16}`} stroke="#b7a67c" strokeWidth={1.2} fill="none" opacity={0.28} />)}
      {[[1330, 560, 520, 420], [1180, 420, 300, 240], [1540, 640, 340, 260], [300, 900, 420, 160]].map(([x, y, a, b], i) => <ellipse key={i} cx={x} cy={y} rx={a * (1 + 0.03 * wave(t, 1, i / 4))} ry={b} fill="url(#w1)" />)}
      {BRS.map((b, i) => { const p = P(b.x, b.y), q = P(b.x + Math.cos(b.a) * b.L, b.y + Math.sin(b.a) * b.L); return <path key={i} d={`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`} stroke={['#4a5a44', '#56694e', '#64795a', '#74896a'][b.d]} strokeWidth={[13, 10, 7.5, 5.5][b.d]} strokeLinecap="round" />; })}
      {BRS.filter((b) => b.d >= 2).map((b, i) => { const q = P(b.x + Math.cos(b.a) * b.L, b.y + Math.sin(b.a) * b.L); return [-1, 1].map((s) => { const a = (b.a * 180) / Math.PI + s * 34 + 5 * wave(t, 2, b.p) + sw, L = b.d === 3 ? 92 : 76; return <g key={`${i}${s}`} transform={`translate(${q[0]} ${q[1]}) rotate(${a})`}><path d={`M0 0C${L * 0.3} ${-s * 22} ${L * 0.8} ${-s * 26} ${L} ${-s * 4}C${L * 0.9} ${s * 15} ${L * 0.4} ${s * 15} 0 0Z`} fill="url(#lf)" /><path d={`M6 0Q${L * 0.5} ${-s * 7} ${L - 8} ${-s * 4}`} stroke="#2b4a3a" strokeWidth={1.8} fill="none" opacity={0.5} /><path d={`M${L * 0.3} ${-s * 13}Q${L * 0.6} ${-s * 20} ${L * 0.85} ${-s * 11}`} stroke="#d9e6cc" strokeWidth={3} fill="none" opacity={0.5} strokeLinecap="round" /></g>; }); })}
      {TIPS.map((b, i) => { const q = P(b.x + Math.cos(b.a) * b.L, b.y + Math.sin(b.a) * b.L); return <g key={i} transform={`translate(${q[0]} ${q[1]})`}>{[[0, 2, 15], [-17, 9, 12], [15, 12, 13]].slice(0, 1 + (i % 3)).map(([x, y, r], k) => <g key={k} transform={`translate(${x} ${y})`}><circle r={r + 1} fill="#7d8a6c" opacity={0.5} cx={2} cy={3} /><circle r={r} fill="url(#be)" stroke="#8a9678" strokeWidth={1} /><circle cy={r * 0.5} r={2} fill="#5c6b4e" /><circle cx={-r * 0.35} cy={-r * 0.35} r={r * 0.25} fill="#fff" /></g>)}{i % 4 === 1 && (() => { const p = mod(t * 2 + i * 0.13), g = ss(0, 0.45, p), f = cl((p - 0.5) / 0.4); return p < 0.92 && <path d={`M0 ${20 + f * f * 560}q${-7 * g} ${12 * g} 0 ${17 * g}q${7 * g} ${-5 * g} 0 ${-17 * g}Z`} fill="#9fc0c4" stroke="#fff" strokeWidth={1} opacity={1 - f * 0.9} />; })()}</g>; })}
      <g transform={`translate(1330 196) rotate(${sw * 0.4})`}><path d="M-8 6C-50 60 -60 130 -110 190L-62 184L-46 226C-20 150 6 90 8 16ZM8 6C40 70 50 120 104 170L60 176L52 220C20 150 -4 90 -8 16Z" fill="#b8362e" /><path d="M0 0C-60 -70 -150 -66 -142 -6C-136 46 -50 40 0 0C50 40 136 46 142 -6C150 -66 60 -70 0 0Z" fill="#c9423a" /><path d="M-20 -6C-60 -44 -112 -44 -112 -8C-108 18 -56 16 -20 -6ZM20 -6C60 -44 112 -44 112 -8C108 18 56 16 20 -6Z" fill="#8a221f" /><ellipse rx={24} ry={28} fill="#d9564c" /></g>
    </Svg>
  );
};
