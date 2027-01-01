import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const CX = 1290, TI = [{y: 250, R: 250, n: 12, sp: 37}, {y: 390, R: 330, n: 14, sp: 40}, {y: 540, R: 400, n: 16, sp: 43}];
const Fan: React.FC<{R: number; n: number; sp: number; o: number; i: number}> = ({R, n, sp, o, i}) => {
  const a = (sp * (0.16 + 0.84 * o) * Math.PI) / 180, dep = 1 - 0.45 * o, c = ['#8fd3b6', '#5fb896', '#3b9878'][i];
  return <g>{seq(n).map((k) => { const p = (j: number) => { const b = -a + (2 * a * j) / n, r = R * (j % 2 ? 1 - 0.07 * dep : 1); return [Math.sin(b) * r, Math.cos(b) * r]; }; const m = (k + 0.5) / n; return <path key={k} d={poly([[0, 0], p(k), p(k + 1)])} fill={k % 2 ? mix(c, '#123f35', 0.25 + 0.3 * dep + m * 0.12) : mix(c, '#f4fff4', 0.38 - m * 0.3)} stroke={mix(c, '#0f3b31', 0.3)} strokeWidth={1} />; })}</g>;
};
export const X0004OrigamiTree: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#efe4d0">
      <defs><RG id="b" c={['#fffaf0', '#f2e6d0 .55', '#d8c3a2']} x={0.35} y={0.25} r={0.9} /><LG id="tb" c={['#e6d3b3', '#c9ae86']} /><RG id="s" c={['#5c4426 0 .55', '#5c4426 .6 .18', '#5c4426 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><rect y={900} width={W} height={180} fill="url(#tb)" /><path d={`M0 900H${W}`} stroke="#fff6e2" strokeWidth={4} />
      {seq(9).map((i) => <path key={i} d={`M${960 + (i - 4) * 260} 900L${960 + (i - 4) * 460} 1080`} stroke="#b4956a" strokeWidth={2} opacity={0.35} />)}
      {rg(6, 9, (r, i) => { const x = [180, 330, 560, 760, 880, 1690, 1790, 1850, 90][i], y = 950 + r() * 90; return <path key={i} transform={`translate(${x} ${y}) rotate(${r() * 180}) skewX(-20)`} d="M-26 -14L30 -10L22 18L-20 14Z" fill={['#ec6a5a', '#8fd3b6', '#f6c667', '#fff8ea'][i % 4]} opacity={0.95} />; })}
      <ellipse cx={CX + 60} cy={962} rx={420} ry={40} fill="url(#s)" />
      <path d={poly([[CX - 26, 860], [CX + 2, 860], [CX + 2, 962], [CX - 38, 954]])} fill="#b98a5c" /><path d={poly([[CX + 2, 860], [CX + 28, 860], [CX + 44, 952], [CX + 2, 962]])} fill="#8b6140" />
      {[2, 1, 0].map((i) => { const T = TI[i], o = 1 - 0.95 * pulse(t, 0.28 + (2 - i) * 0.16, 0.075) - 0.95 * 0, br = 1 + 0.01 * wave(t, 2, i * 0.2); return <g key={i} transform={`translate(${CX} ${T.y}) scale(${br})`}><g transform="translate(16 20)" opacity={0.16}><path d={(() => { const a = (T.sp * (0.16 + 0.84 * o) * Math.PI) / 180; return poly([[0, 0], ...seq(13).map((k) => { const b = -a + (2 * a * k) / 12; return [Math.sin(b) * T.R, Math.cos(b) * T.R]; })]); })()} fill="#27432f" /></g><Fan R={T.R} n={T.n} sp={T.sp} o={o} i={i} /></g>; })}
      <g transform={`translate(${CX} 232) rotate(${72 * t})`}>{seq(5).map((i) => <g key={i} transform={`rotate(${i * 72})`}><path d="M0 0L-19 -26L0 -66Z" fill="#ffd873" /><path d="M0 0L19 -26L0 -66Z" fill="#e39a35" /></g>)}</g>
      {[[310, 250, 0.9, 0], [640, 520, 0.6, 0.4], [250, 660, 0.5, 0.7]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x} ${y + 22 * wave(t, 1, p)}) scale(${s})`}><path d={poly([[0, 0], [-110, -50 - 46 * wave(t, 3, p)], [-34, 26]])} fill="#f6efe2" /><path d={poly([[0, 0], [90, -66 - 46 * wave(t, 3, p)], [40, 26]])} fill="#ddd0b8" /><path d={poly([[-34, 26], [0, 0], [40, 26], [4, 50]])} fill="#cdbd9f" /><path d={poly([[40, 26], [112, -18], [62, 30]])} fill="#f6efe2" /><path d={poly([[-34, 26], [-96, 10], [-124, 30], [-94, 22], [-30, 38]])} fill="#e8dcc6" /></g>)}
    </Svg>
  );
};
