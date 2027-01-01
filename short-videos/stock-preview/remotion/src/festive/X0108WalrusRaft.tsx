import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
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

const V: Record<string, number[]> = {a: [-390, 60], b: [-330, -60], c: [-210, -130], d: [-60, -170], e: [80, -250], f: [150, -310], g: [250, -330], h: [330, -270], i: [340, -190], j: [300, -130], k: [310, -20], l: [270, 70], m: [120, 90], n: [-60, 96], o: [-240, 92], p: [-430, 96], q: [-480, 40], r: [-180, -20], s: [-20, -40], t: [130, -80], u: [200, -210], v: [-500, 92]};
const FA = [['q', 'a', 'v'], ['a', 'p', 'v'], ['a', 'b', 'r'], ['b', 'c', 'r'], ['c', 'd', 's'], ['c', 'r', 's'], ['d', 'e', 't'], ['d', 's', 't'], ['e', 'f', 'u'], ['e', 'u', 't'], ['f', 'g', 'u'], ['g', 'h', 'u'], ['h', 'i', 'u'], ['i', 'j', 'u'], ['j', 't', 'u'], ['j', 'k', 't'], ['k', 'l', 't'], ['l', 'm', 't'], ['m', 's', 't'], ['m', 'n', 's'], ['n', 'r', 's'], ['n', 'o', 'r'], ['o', 'a', 'r'], ['o', 'p', 'a']];
const SH = [0.7, 0.9, 0.3, 0.05, 0.12, 0.42, 0.02, 0.36, 0, 0.3, 0.06, 0.16, 0.34, 0.55, 0.5, 0.62, 0.85, 0.95, 0.6, 0.88, 0.66, 0.9, 0.56, 0.84];
const ICE = [[-620, 130], [-470, 60], [-200, 78], [60, 70], [330, 62], [560, 84], [680, 140], [520, 190], [200, 206], [-120, 200], [-430, 192]];
export const X0108WalrusRaft: React.FC = () => {
  const t = useT();

  const bob = 11 * wave(t, 2), ro = 1.9 * wave(t, 2, 0.2), br = wave(t, 3), mv = (k: string) => { const [x, y] = V[k], u = cl((-y + 40) / 300), h = cl((x - 20) / 250); return [x + h * 10 * wave(t, 1) * u, y - (y < 20 ? br * 5 * (1 - h) : 0) + h * 8 * wave(t, 1, 0.2) * u]; }, bl = pulse(t, 0.3, 0.01) + pulse(t, 0.72, 0.01), hx = 10 * wave(t, 1), hy = 8 * wave(t, 1, 0.2);
  const wr = (y: number, am: number, k: number, ph: number, n: number) => seq(n + 1).map((i) => [(i / n) * W, y + am * Math.sin((i / n) * TAU * k - TAU * 2 * t + ph) + (i % 2 ? am * 0.5 : 0)]);
  const sea = (y: number, am: number, k: number, ph: number, n: number, c1: string, c2: string) => { const p = wr(y, am, k, ph, n), q = wr(y + 120, am, k, ph + 1, n); return <g>{seq(n).map((i) => <g key={i}><path d={poly([p[i], p[i + 1], q[i]])} fill={mix(c1, c2, 0.5 + 0.5 * Math.sin(i * 1.7 + TAU * t))} /><path d={poly([p[i + 1], q[i + 1], q[i]])} fill={mix(c1, c2, 0.5 + 0.5 * Math.sin(i * 2.3 + 2 + TAU * t))} /></g>)}</g>; };
  return (
    <Svg bg="#0f5a68">
      <defs><LG id="s" c={['#8fd0d6', '#d3ece6 .7', '#f8e4cf']} /></defs>
      <rect width={W} height={620} fill="url(#s)" />{[[0, 560, 180, 330, 360, 560], [180, 330, 420, 560, 360, 560], [300, 560, 560, 400, 760, 560], [1200, 560, 1400, 360, 1560, 560], [1400, 360, 1680, 560, 1560, 560], [1600, 560, 1800, 430, 1960, 560]].map((p, i) => <path key={i} d={poly([[p[0], p[1]], [p[2], p[3]], [p[4], p[5]]])} fill={['#c3e0e4', '#a5cdd6', '#b9dbe0', '#cfe8ea', '#abd2da', '#bfdee3'][i]} />)}
      {sea(548, 5, 3, 0, 24, '#2f8f9a', '#4fb0b4')}{sea(640, 8, 3, 2, 20, '#217c8a', '#3a9ca4')}{sea(740, 11, 2, 1, 16, '#176a7a', '#2a8894')}
      {[[1500, 690, 0.5, 0.3], [1790, 660, 0.34, 0.7], [1240, 640, 0.26, 0.1]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x} ${y + 7 * wave(t, 2, p)}) scale(${s})`}><path d={poly([[-180, 60], [-60, -60], [40, 70]])} fill="#f4fbfb" /><path d={poly([[-60, -60], [90, -20], [40, 70]])} fill="#cfe9ec" /><path d={poly([[90, -20], [190, 66], [40, 70]])} fill="#a9d3dc" /></g>)}
      <g transform={`translate(680 ${760 + bob}) rotate(${ro})`}>
        <path d={poly([[-640, 150], [-420, 290], [60, 330], [480, 270], [700, 156]])} fill="#3aa0aa" opacity={0.5} />{ICE.slice(0, 11).map((p, i) => { const q = ICE[(i + 1) % 11]; return <path key={i} d={poly([p, q, [20, 124]])} fill={['#ffffff', '#eef8f9', '#ffffff', '#f4fbfb', '#e3f3f5', '#cfe9ed', '#a9d3dc', '#9ccad5', '#b3d9e0', '#a5d0da', '#dcf0f2'][i]} />; })}<path d={poly([[-620, 130], [-430, 192], [-410, 250], [-560, 196]])} fill="#8fc3d0" /><path d={poly([[-430, 192], [-120, 200], [-100, 268], [-410, 250]])} fill="#7ab4c4" /><path d={poly([[-120, 200], [200, 206], [220, 268], [-100, 268]])} fill="#88bdcc" /><path d={poly([[200, 206], [520, 190], [500, 246], [220, 268]])} fill="#6ea9ba" /><path d={poly([[520, 190], [680, 140], [640, 190], [500, 246]])} fill="#80b8c8" />
        <ellipse cx={-60} cy={100} rx={430} ry={22} fill="#5f98ab" opacity={0.5} />
        {FA.map((f, i) => <path key={i} d={poly(f.map(mv))} fill={mix('#c98a6a', '#5c2f2a', SH[i])} stroke={mix('#c98a6a', '#5c2f2a', SH[i])} strokeWidth={1.2} />)}
        <path d={poly([[120, 70], [230, 40], [300, 92], [180, 128]])} fill="#7d4438" /><path d={poly([[180, 128], [300, 92], [330, 120], [240, 136]])} fill="#5c2f2a" /><path d={poly([[-20, 70], [70, 50], [110, 108], [-10, 124]])} fill="#8a4d3e" />
        <g transform={`translate(${hx} ${hy})`}><path d={poly([[262, -208], [292, -210], [270, -60]])} fill="#fffbe8" /><path d={poly([[292, -210], [284, -140], [270, -60]])} fill="#dcd0ac" /><path d={poly([[322, -206], [350, -206], [338, -66]])} fill="#fffbe8" /><path d={poly([[350, -206], [346, -140], [338, -66]])} fill="#dcd0ac" /><path d={poly([[236, -240], [300, -268], [306, -196], [256, -190]])} fill="#dba685" /><path d={poly([[300, -268], [372, -244], [356, -192], [306, -196]])} fill="#c28a6b" /><path d={poly([[284, -272], [320, -272], [304, -250]])} fill="#33191a" /><circle cx={252} cy={-276} r={9} fill="#1c0e10" transform={`translate(0 ${-276 * bl}) scale(1 ${1 - bl})`} /><circle cx={330} cy={-278} r={8} fill="#1c0e10" transform={`translate(0 ${-278 * bl}) scale(1 ${1 - bl})`} />{seq(6).map((i) => <g key={i} stroke="#fff0dc" strokeWidth={2.4} strokeLinecap="round"><path d={`M${262 + (i % 3) * 12} ${-226 + Math.floor(i / 3) * 14}l${-46} ${12 + i * 3 + 5 * wave(t, 4, i * 0.1)}`} /><path d={`M${324 + (i % 3) * 12} ${-226 + Math.floor(i / 3) * 14}l${44} ${10 + i * 3 + 5 * wave(t, 4, i * 0.1)}`} /></g>)}</g>
      </g>
      {sea(934, 13, 2, 3, 13, '#0f5a6c', '#1d7886')}{sea(1020, 14, 2, 0.5, 11, '#0b4a5c', '#16667a')}
      <Snow t={t} n={60} s={3} r={[2, 5]} />
    </Svg>
  );
};
