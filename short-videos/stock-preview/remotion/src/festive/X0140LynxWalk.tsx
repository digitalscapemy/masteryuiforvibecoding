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
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

const V: Record<string, number[]> = {a: [-210, -60], b: [-190, -130], c: [-110, -156], d: [-20, -146], e: [70, -150], f: [140, -170], g: [190, -130], h: [170, -60], i: [110, -20], j: [20, -10], k: [-70, -8], l: [-160, -12], m: [-120, -80], n: [-30, -76], o: [60, -84], p: [130, -100]};
const FC = ['abm', 'bcm', 'cdn', 'cmn', 'den', 'eon', 'efp', 'eop', 'fgp', 'ghp', 'hip', 'iop', 'ijo', 'jno', 'jkn', 'kmn', 'klm', 'lam'];
const SH = [0.35, 0.12, 0.06, 0.22, 0.04, 0.2, 0.08, 0.24, 0.16, 0.44, 0.5, 0.42, 0.62, 0.48, 0.7, 0.52, 0.74, 0.6];
const tree = (s: number, n: number, y: number, h0: number, h1: number, c1: string, c2: string) => { const r = mulberry32(s); return seq(n).map((i) => { const x = ((i + r() * 0.8) / n) * W, h = h0 + r() * (h1 - h0), w = h * 0.2; return [0, W].map((o) => <g key={`${i}${o}`} transform={`translate(${x + o} ${y})`}>{[0, 1, 2].map((k) => { const a = -h + k * h * 0.26, b = a + h * (0.36 + k * 0.06), q = w * (0.6 + k * 0.3); return <g key={k}><path d={poly([[0, a], [-q, b], [0, b + 10]])} fill={c1} /><path d={poly([[0, a], [q, b], [0, b + 10]])} fill={c2} /><path d={poly([[0, a], [-q * 0.5, a + (b - a) * 0.5], [0, a + (b - a) * 0.42], [q * 0.45, a + (b - a) * 0.52]])} fill="#f2f8fc" /></g>; })}<rect x={-h * 0.02} y={-h * 0.08} width={h * 0.04} height={h * 0.1} fill="#2f3f5c" /></g>); }); };
const T1 = tree(4, 13, 700, 220, 360, '#8fb0cf', '#7a9dbf'), T2 = tree(8, 7, 790, 400, 620, '#4f7ba6', '#3f6790'), T3 = tree(12, 6, 1100, 110, 190, '#1f3f66', '#173153');
export const X0140LynxWalk: React.FC = () => {
  const t = useT();

  const q = TAU * 8 * t, bob = 5 * Math.sin(q * 2), st = (o: number) => Math.sin(q + o);
  const leg = (x: number, y: number, o: number, f: boolean, d: number) => { const a = Math.sin(q + o), l = Math.max(0, Math.cos(q + o)), kx = x + a * 34 + (f ? 4 : -14), ky = y + 66 - l * 12, fx = x + a * 66 - (f ? 0 : 6), fy = y + 136 - l * 26, c1 = mix('#d9a06a', '#4a3a5c', d), c2 = mix('#b87f4f', '#4a3a5c', d), w = f ? 32 : 46; return <g><path d={poly([[x - w, y - 10], [x + w, y - 14], [kx + 18, ky], [kx - 18, ky]])} fill={c1} /><path d={poly([[x + 2, y - 12], [x + w, y - 14], [kx + 18, ky], [kx, ky]])} fill={c2} /><path d={poly([[kx - 18, ky - 4], [kx + 18, ky - 4], [fx + 15, fy], [fx - 15, fy]])} fill={c1} /><path d={poly([[fx - 20, fy - 14], [fx + 16, fy - 16], [fx + 42, fy + 4], [fx - 22, fy + 4]])} fill={mix('#f0d3b0', '#4a3a5c', d)} /><path d={poly([[x - 8, y + 16], [x + 4, y + 12], [x - 2, y + 26]])} fill={mix('#5c3f34', '#4a3a5c', d)} /></g>; };
  return (
    <Svg bg="#c3d9ea">
      <defs><LG id="s" c={['#a9c8e2', '#dbe9f3 .6', '#f6e9de']} /></defs>
      <rect width={W} height={H} fill="url(#s)" /><path d={poly([[0, 640], [260, 420], [420, 540], [700, 330], [980, 600], [1260, 440], [1560, 620], [1920, 470], [1920, 800], [0, 800]])} fill="#b3cee3" /><path d={poly([[700, 330], [620, 400], [690, 392], [740, 440], [800, 430]])} fill="#f6fbfe" />
      <g transform={`translate(${-mod(t) * W} 0)`}>{T1}</g><path d="M0 690L400 676L900 700L1400 680L1920 692V1080H0Z" fill="#dbe9f4" /><g transform={`translate(${-mod(t * 2) * W} 0)`}>{T2}</g>
      <path d="M0 790L500 770L1100 796L1920 774V1080H0Z" fill="#eef6fb" /><g transform={`translate(${-mod(t * 3) * W} 0)`}>{[0, W].map((o) => seq(8).map((i) => <path key={`${o}${i}`} d={poly([[o + i * 240, 880 + (i % 3) * 40], [o + i * 240 + 150, 850 + (i % 3) * 40], [o + i * 240 + 290, 886 + (i % 3) * 40]])} fill={i % 2 ? '#d3e4f1' : '#ffffff'} />))}</g>
      <ellipse cx={920} cy={898} rx={290} ry={22} fill="#8fb0d0" opacity={0.6} />
      <g transform={`translate(930 ${722 + bob}) scale(1.3)`}>{leg(-150, -10, 1.9, false, 0.42)}{leg(140, -14, 5.1, true, 0.42)}
        <path d={poly([[-196, -128], [-236, -150 + 6 * st(1)], [-262, -128 + 9 * st(1)], [-240, -108 + 8 * st(1)], [-200, -84]])} fill="#c98f5c" /><path d={poly([[-236, -150 + 6 * st(1)], [-262, -128 + 9 * st(1)], [-240, -108 + 8 * st(1)]])} fill="#33283a" />
        {FC.map((f, i) => <path key={i} d={poly(f.split('').map((k) => [V[k][0], V[k][1] + (k === 'e' || k === 'f' ? 4 * st(0.6) : k === 'b' || k === 'c' ? -4 * st(0.6) : 0)]))} fill={mix('#edc08c', '#9c6440', SH[i])} stroke={mix('#edc08c', '#9c6440', SH[i])} strokeWidth={1.2} />)}{[[-150, -110], [-100, -124], [-60, -104], [-20, -118], [30, -116], [-130, -66], [-80, -60], [-30, -50], [20, -60], [80, -120], [110, -70], [60, -44], [-170, -80]].map(([x, y], i) => <path key={i} d={poly([[x - 8, y], [x + 2, y - 8], [x + 9, y + 2], [x - 1, y + 8]])} fill="#5c3f34" />)}
        {leg(-168, -14, 0.3, false, 0)}{leg(124, -18, 3.5, true, 0)}
        <g transform={`translate(206 ${-176 + 5 * st(0.3)}) rotate(${2.4 * st(0.3)})`}><path d={poly([[-60, 30], [-30, -40], [30, -46], [70, -10], [60, 50], [10, 74], [-40, 70]])} fill="#dfaa74" /><path d={poly([[-44, -20], [-52, -84], [-14, -46]])} fill="#c98f5c" /><path d={poly([[4, -46], [22, -92], [42, -36]])} fill="#dfaa74" /><path d={poly([[10, -46], [22, -78], [34, -40]])} fill="#8a5a44" /><path d="M-58 -66L-60 -112L-40 -70ZM12 -72L24 -122L34 -66Z" fill="#33283a" /><path d={poly([[-44, 20], [-66, 64], [-50, 104], [-18, 78], [0, 70]])} fill="#f4e0c6" /><path d={poly([[-50, 104], [-40, 78], [-18, 78]])} fill="#4a3a44" /><path d={poly([[30, 20], [84, 10], [88, 34], [60, 54], [20, 60]])} fill="#fbf0e0" /><path d={poly([[72, 2], [92, 8], [84, 22]])} fill="#6b3a3a" /><path d={poly([[14, -18], [38, -24], [52, -8], [36, 6], [20, 2]])} fill="#33283a" /><circle cx={35} cy={-9} r={8.5} fill="#e8cf4a" /><circle cx={37} cy={-9} r={4.2} fill="#1a1420" /><path d={poly([[-30, -40], [30, -46], [0, -10]])} fill="#edc08c" /><path d="M60 44L86 36M-10 -30L-4 -14M10 -34L10 -18M-20 10L10 20M-22 30L8 36" stroke="#5c3f34" strokeWidth={4.5} strokeLinecap="round" /></g></g>
      <g transform={`translate(${-mod(t * 5) * W} 0)`}>{T3}</g><g transform={`translate(${-mod(t * 4) * 960} 0)`}>{seq(4).map((i) => <path key={i} d={poly([[i * 960 - 40, 1090], [i * 960 + 160, 990], [i * 960 + 420, 1030], [i * 960 + 700, 980], [i * 960 + 960, 1090]])} fill={i % 1 ? '#fff' : '#fbfdff'} />)}</g>
      <Snow t={t} n={90} s={6} r={[3, 7]} />
    </Svg>
  );
};
