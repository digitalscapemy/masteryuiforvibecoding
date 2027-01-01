import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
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

const SN = rg(23, 11, (r, i) => { const a = (i / 11) * TAU + 0.28 + (r() - 0.5) * 0.16; return {x: 960 + Math.cos(a) * 640, y: 838 + Math.sin(a) * 118, h: 150 + r() * 110, w: 84 + r() * 44, l: (r() - 0.5) * 22, k: r(), j: seq(5).map(() => r())}; }).sort((a, b) => a.y - b.y);
export const X0150SolsticeStones: React.FC = () => {
  const t = useT();

  const P = mod(t + 0.5), sx = -160 + P * 2240, el = Math.sin(P * Math.PI), sy = 760 - el * 250, day = ss(0, 0.5, el);
  const shp = (s: (typeof SN)[0], k: number) => poly([[-s.w * 0.56, 8], [-s.w * 0.5 + s.l * 0.3, -s.h * 0.4 * k], [-s.w * (0.44 + s.j[0] * 0.06) + s.l * 0.7, -s.h * 0.82 * k], [-s.w * 0.42 + s.l, -s.h * (0.88 + 0.12 * s.j[1]) * k], [s.w * 0.36 + s.l, -s.h * (0.84 + s.j[2] * 0.16) * k], [s.w * (0.44 + s.j[3] * 0.06) + s.l * 0.7, -s.h * 0.72 * k], [s.w * 0.52 + s.l * 0.2, -s.h * 0.3 * k], [s.w * 0.58, 8]]);
  return (
    <Svg bg="#2f2350">
      <defs><LG id="n" c={['#1a1640', '#3a2a66 .5', '#7a4476']} /><LG id="dy" c={['#4a3a80', '#b8608a .45', '#f2935a .75', '#ffc978']} /><RG id="g" c={['#fff6d0 0 1', '#ffd98a .12 .85', '#ff9a4a .4 .35', '#ff9a4a 1 0']} /><LG id="sn" c={['#8a78b0', '#5f5490 .4', '#3a3268']} /><LG id="sd" c={['#ffd0a0', '#e29aa0 .35', '#8a78b8']} /></defs>
      <rect width={W} height={800} fill="url(#n)" />{rg(5, 90, (r, i) => <circle key={i} cx={r() * W} cy={r() * 560} r={1 + r() * 2} fill="#fff" opacity={(1 - day) * (0.5 + 0.5 * wave(t, 2 + (i % 3), r()))} />)}<rect width={W} height={800} fill="url(#dy)" opacity={day} />
      <circle cx={sx} cy={sy} r={620} fill="url(#g)" opacity={0.25 + 0.75 * day} /><circle cx={sx} cy={sy} r={62} fill="#fff8dc" />
      {rg(8, 13, (r, i) => { const x = mod(r() + t * (i % 2 ? 1 : 1)) * 2700 - 390, y = 190 + i * 38, w = 150 + r() * 220, lit = mix('#5a3f78', '#ffb98a', day * (0.35 + 0.65 * (i / 13))); return <path key={i} d={`M${x - w} ${y}C${x - w * 0.6} ${y - 20} ${x - w * 0.2} ${y - 26} ${x} ${y - 18}C${x + w * 0.4} ${y - 30} ${x + w * 0.7} ${y - 8} ${x + w} ${y}C${x + w * 0.5} ${y + 12} ${x - w * 0.5} ${y + 14} ${x - w} ${y}Z`} fill={lit} opacity={0.6} />; })}
      <path d="M0 740C260 700 520 742 820 716C1160 690 1500 738 1920 706V830H0Z" fill={mix('#3a2f66', '#8a5a8a', day)} /><path d="M0 768C400 744 900 774 1300 750C1600 738 1800 756 1920 750V1080H0Z" fill="url(#sn)" /><path d="M0 768C400 744 900 774 1300 750C1600 738 1800 756 1920 750V1080H0Z" fill="url(#sd)" opacity={day} />
      <path d={`M${sx - 60} 764L${sx - 330} 1080H${sx + 330}L${sx + 60} 764Z`} fill="#ffe6b0" opacity={0.3 * day} />
      {SN.map((s, i) => { const dx = s.x - sx, L = (1.5 + 2.1 * (1 - el)) * s.h, D = Math.hypot(dx, 420), ux = (dx / D) * L * 1.5, uy = (420 / D) * L * 0.52; return <path key={i} d={poly([[s.x - s.w * 0.56, s.y + 2], [s.x + s.w * 0.56, s.y + 6], [s.x + s.w * 0.4 + ux, s.y + uy], [s.x - s.w * 0.36 + ux, s.y + uy]])} fill="#2c2458" opacity={0.5 * day} />; })}
      {rg(3, 34, (r, i) => { const y = 800 + r() ** 1.4 * 260; return <path key={i} d={`M${r() * W - 100} ${y}q90 -12 ${160 + r() * 160} 0`} stroke={mix('#9a8ac0', '#fff0d8', day)} strokeWidth={3 + (y - 800) / 70} fill="none" strokeLinecap="round" opacity={0.5} />; })}
      {SN.map((s, i) => { const d = s.y > 838 ? 1 : 0.72, rim = Math.sign(sx - s.x) || 1; return <g key={i} transform={`translate(${s.x} ${s.y})`}><path d={shp(s, 1)} fill={mix('#4a3a70', '#1a1434', d)} /><path d={poly([[rim * s.w * 0.57, 6], [rim * s.w * 0.5 + s.l * 0.3, -s.h * 0.34], [rim * s.w * 0.4 + s.l * 0.7, -s.h * 0.74]], false)} stroke="#ffc07a" strokeWidth={6} fill="none" strokeLinecap="round" opacity={day * cl(Math.abs(sx - s.x) / 160)} /><path d={poly([[-s.w * 0.45 + s.l, -s.h * (0.88 + 0.12 * s.j[1]) + 4], [-s.w * 0.3 + s.l, -s.h * (0.88 + 0.12 * s.j[1]) - 9], [s.w * 0.26 + s.l, -s.h * (0.84 + s.j[2] * 0.16) - 10], [s.w * 0.39 + s.l, -s.h * (0.84 + s.j[2] * 0.16) + 5]])} fill={mix('#b9add8', '#fff0e0', day)} /><path d={`M${-s.w * 0.9} 12Q0 -18 ${s.w * 0.9} 12Q0 22 ${-s.w * 0.9} 12Z`} fill={mix('#8a78b0', '#f6c8b0', day)} /></g>; })}
      {seq(7).map((i) => { const p = mod(t + i * 0.03 + 0.1), x = p * 2300 - 190, y = 330 + (i % 3) * 34 + 26 * Math.sin(p * 12), f = 12 * Math.sin(TAU * (t * 16 + i * 0.3)); return <path key={i} d={`M${x - 24} ${y - f}Q${x - 10} ${y - 10} ${x} ${y}Q${x + 10} ${y - 10} ${x + 24} ${y - f}`} stroke="#1a1434" strokeWidth={4.6} fill="none" strokeLinecap="round" />; })}<Snow t={t} n={60} s={4} r={[2, 5]} o={0.7} />
    </Svg>
  );
};
