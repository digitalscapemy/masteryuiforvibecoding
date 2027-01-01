import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** coklat panas dikisar molinillo kayu | pemutar kayu berpusing, buih naik dalam jag tanah liat | dapur Oaxaca | sisi | gouache hangat | coklat, terracotta, biru | kanan */
export const X0203MolinilloChocolate: React.FC = () => {
  const t = useT();
  const cx = 660, sp = Math.sin(TAU * 4 * t) * 2.2, lean = 3 * wave(t, 4, 0.1), bob = 10 * wave(t, 8);
  const jug = `M${cx - 150} 360Q${cx - 168} 420 ${cx - 190} 470Q${cx - 320} 560 ${cx - 300} 730Q${cx - 280} 890 ${cx - 150} 900H${cx + 150}Q${cx + 280} 890 ${cx + 300} 730Q${cx + 320} 560 ${cx + 190} 470Q${cx + 168} 420 ${cx + 150} 360Z`;
  const ridge = (y: number, w: number, h: number, n: number, c1: string, c2: string) => <g><rect x={cx - w} y={y} width={w * 2} height={h} rx={h * 0.3} fill={c1} />{N(n).map((i) => { const a = sp + (i * TAU) / n, z = Math.cos(a); return z > 0 ? <rect key={i} x={cx + Math.sin(a) * w * 0.9 - 7 * z} y={y + 4} width={14 * z} height={h - 8} rx={4} fill={c2} /> : null; })}</g>;
  const foam = N(22).map((i) => { const a = (i / 22) * TAU + t * TAU, x = cx + Math.cos(a) * 118, y = 372 + Math.sin(a) * 26, r = 22 + 9 * Math.sin(i * 2.4) + 5 * wave(t, 3, i / 7); return [x, y, r, Math.sin(a)]; });
  return <Sv bg="#254a66"><defs><G id="w" v s="0 #2f6688, .7 #2a5674, 1 #1e4059" /><G id="j" s="0 #7c3418, .25 #c9653a, .5 #dd7b48, .8 #a94a26, 1 #6d2b13" /><G id="st" v s="0 #7b4a22, 1 #a86a35" /><R id="gl" s="0 #ffd9a0 .5, 1 #ffd9a0 0" /><clipPath id="c"><path d={jug} /></clipPath></defs>
    <rect width={W} height={H} fill="url(#w)" />
    {N(13).map((i) => N(6).map((j) => <g key={`${i}${j}`} transform={tr(i * 160, j * 160 - 10)} opacity={0.16}><rect width={152} height={152} rx={4} fill="none" stroke="#bfe0ee" strokeWidth={3} /><path d="M76 20Q100 52 132 76Q100 100 76 132Q52 100 20 76Q52 52 76 20Z" fill={(i + j) % 2 ? '#bfe0ee' : '#f2b45e'} /></g>))}
    <circle cx={cx} cy={520} r={620} fill="url(#gl)" />
    <path d="M0 880H1920V1080H0Z" fill="#8c4f2a" /><path d="M0 880H1920V902H0Z" fill="#b06a3c" />{N(7).map((i) => <path key={i} d={`M0 ${922 + i * 24}Q960 ${914 + i * 24 + (i % 3) * 10} 1920 ${926 + i * 24}`} stroke="#6f3c1e" strokeWidth={3} opacity={0.5} fill="none" />)}
    <ellipse cx={cx + 50} cy={912} rx={360} ry={34} fill="#3b1c0c" opacity={0.5} />
    <path d={`M${cx + 232} 500Q${cx + 440} 500 ${cx + 420} 660Q${cx + 400} 790 ${cx + 276} 780`} stroke="#8d3b1b" strokeWidth={54} fill="none" /><path d={`M${cx + 232} 494Q${cx + 430} 496 ${cx + 411} 655Q${cx + 394} 776 ${cx + 276} 770`} stroke="#c9653a" strokeWidth={28} fill="none" />
    <path d={jug} fill="url(#j)" />
    <g clipPath="url(#c)"><path d={`M0 560Q${cx} 620 1400 560V600Q${cx} 660 0 600Z`} fill="#1f5f78" /><path d={`M0 800Q${cx} 860 1400 800V826Q${cx} 886 0 826Z`} fill="#f0c063" />
      {N(7).map((i) => { const x = cx - 270 + i * 90, y = 722 + 26 * Math.sin(Math.PI * (i / 6)) - 8, s = i % 2 ? 0.8 : 1; return <g key={i} transform={tr(x, y, s * (1 - Math.abs(i - 3) * 0.05))}>{N(8).map((k) => <ellipse key={k} rx={10} ry={24} cy={-28} transform={rot(k * 45)} fill={i % 2 ? '#fff3df' : '#f2a53c'} />)}<circle r={13} fill={i % 2 ? '#e2553b' : '#1f5f78'} /></g>; })}
      <path d={`M${cx - 250} 520Q${cx - 290} 700 ${cx - 220} 840`} stroke="#ffc9a3" strokeWidth={22} opacity={0.35} fill="none" strokeLinecap="round" /></g>
    <ellipse cx={cx} cy={362} rx={152} ry={38} fill="#5f2812" /><ellipse cx={cx} cy={370} rx={134} ry={29} fill="#4a2312" />
    {foam.filter((f) => f[3] < 0).map((f, i) => <g key={i}><circle cx={f[0]} cy={f[1]} r={f[2]} fill="#9a6138" /><circle cx={f[0] - 4} cy={f[1] - 5} r={f[2] * 0.7} fill="#c48c5b" /></g>)}
    <g transform={`translate(0 ${bob}) ${rot(lean, cx, 400)}`}><rect x={cx - 17} y={-40} width={34} height={420} fill="url(#st)" />{N(5).map((i) => <path key={i} d={`M${cx - 17} ${20 + i * 34}h34`} stroke="#5a3214" strokeWidth={5} />)}{N(3).map((i) => <rect key={i} x={cx - 15 + ((i * 12 + sp * 12 + 300) % 30)} y={0} width={3} height={210} fill="#d69a5c" opacity={0.6} />)}
      {ridge(196, 42, 30, 7, '#8a5226', '#d69a5c')}{ridge(236, 30, 16, 6, '#c9863f', '#f0c063')}{ridge(262, 56, 62, 9, '#7b4519', '#c9863f')}</g>
    {foam.filter((f) => f[3] >= 0).map((f, i) => <g key={i}><circle cx={f[0]} cy={f[1]} r={f[2]} fill="#9a6138" /><circle cx={f[0] - 4} cy={f[1] - 5} r={f[2] * 0.72} fill="#cf9a69" /><circle cx={f[0] - 8} cy={f[1] - 9} r={f[2] * 0.24} fill="#f3d2ab" /></g>)}
    <path d={`M${cx - 152} 362A152 38 0 0 0 ${cx + 152} 362L${cx + 150} 384A150 40 0 0 1 ${cx - 150} 384Z`} fill="#c9653a" />
    {[[-90, 0], [20, 0.33], [110, 0.66]].map(([x, p], i) => <path key={i} d={S(N(9).map((k) => [cx + x + 34 * Math.sin(k * 0.9 - TAU * (2 * t + p)) * (k / 8), 330 - k * 38]), false)} stroke="#fff3e0" strokeWidth={20 - i * 3} fill="none" strokeLinecap="round" opacity={0.13} />)}
    <g transform={tr(1130, 900)}><path d="M-10 0L180 -46" stroke="#7b3d18" strokeWidth={26} strokeLinecap="round" /><path d="M-10 -5L180 -51" stroke="#b56a34" strokeWidth={9} strokeLinecap="round" /><path d="M40 20L240 10" stroke="#8c4a20" strokeWidth={26} strokeLinecap="round" /><path d="M40 14L240 4" stroke="#c77a40" strokeWidth={8} strokeLinecap="round" /><path d="M60 -6h60v-30h-60z" transform="translate(190 20)" fill="#3c1b0c" /><path d="M250 -16l14 -12h60l-14 12z" fill="#6b3a1e" /></g>
  </Sv>;
};
