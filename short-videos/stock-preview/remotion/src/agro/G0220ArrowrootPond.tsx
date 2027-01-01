import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0220ArrowrootPond: React.FC = () => {
  const t = useT(), P = (x: number, y: number, z = 0): [number, number] => [960 + (x - y) * 0.866, 575 + (x + y) * 0.5 - z];
  const B = ({x, y, w, d, z0 = 0, h, c}: {x: number; y: number; w: number; d: number; z0?: number; h: number; c: string[]}) => { const f = (p: [number, number][]) => 'M' + p.map((v) => v.join(' ')).join('L') + 'Z', z = z0 + h; return <g strokeLinejoin="round" strokeWidth={10}><path d={f([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z0), P(x, y + d, z0)])} fill={c[1]} stroke={c[1]} /><path d={f([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z0), P(x + w, y, z0)])} fill={c[2]} stroke={c[2]} /><path d={f([P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z)])} fill={c[0]} stroke={c[0]} /></g>; };
  const Tub = ({x, y, ph}: {x: number; y: number; ph: number}) => { const k = hold(t + ph, 0.0, 0.1, 0.35, 0.95), [a, b] = P(x, y, 84), sp = (t + ph) * 720; return <g transform={`translate(${a} ${b})`}><ellipse cx={10} cy={92} rx={158} ry={76} fill="#3a7f78" opacity={0.35} /><path d="M-140 0V80A140 68 0 0 0 140 80V0Z" fill="#b5673d" /><path d="M-140 18A140 68 0 0 0 140 18V36A140 68 0 0 1 -140 36Z" fill="#7d4429" /><path d="M-140 52A140 68 0 0 0 140 52V66A140 68 0 0 1 -140 66Z" fill="#7d4429" /><ellipse rx={140} ry={68} fill="#d98f5c" /><ellipse cy={4} rx={122} ry={57} fill={mix('#63c9c2', '#ffffff', k * 0.85)} /><ellipse cy={10} rx={92} ry={40} fill="#fff" opacity={0.3 + 0.5 * (1 - k)} /><g transform="translate(0 4) scale(1 .467)">{R(3).map((i) => <path key={i} d="M18 0C40 -50 96 -30 104 20" transform={`rotate(${i * 120 + sp})`} stroke={mix('#d9fbf6', '#ffffff', k)} strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.35 + k * 0.6} />)}</g></g>; };
  const Plant = ({x, y, s, ph}: {x: number; y: number; s: number; ph: number}) => { const [a, b] = P(x, y); return <g transform={`translate(${a} ${b}) scale(${s})`}><ellipse rx={56} ry={26} fill="#4f9a68" />{R(6).map((i) => <g key={i} transform={`rotate(${(i - 2.5) * 21 + wave(t, 2, ph + i * 0.12) * 5})`}><path d={leaf(170 + (i % 2) * 30, 48)} fill={['#52b27a', '#3a9769', '#74cb8c'][i % 3]} /><path d="M0 0V-150" stroke="#c9f0b8" strokeWidth={5} strokeLinecap="round" /></g>)}</g>; };
  return (
    <Svg>
      <defs><Lg id="b" c={['#bfe9e2', '#8fd6cf']} /></defs><rect width={W} height={H} fill="url(#b)" />
      <ellipse cx={960} cy={830} rx={880} ry={230} fill="#5bb5ae" opacity={0.5} />
      <B x={-430} y={-430} w={860} d={860} z0={-60} h={56} c={['#8fd08a', '#5fa56b', '#4d9160']} />
      <B x={-340} y={-130} w={700} d={250} h={6} z0={-4} c={['#f0d6a8', '#d4b27e', '#c49d68']} />
      {[[-380, -370], [-230, -390], [-80, -380], [70, -390], [220, -380], [360, -390], [-390, -230]].map(([x, y], i) => <Plant key={i} x={x} y={y} s={0.95} ph={i * 0.13} />)}
      <Tub x={-230} y={0} ph={0} /><Tub x={10} y={0} ph={0.33} /><Tub x={250} y={0} ph={0.66} />
      {[-340, -110, 120].map((x, i) => <g key={x}><B x={x} y={190} w={200} d={150} z0={26} h={12} c={['#c98a58', '#9a5f38', '#7d4a2c']} /><B x={x + 14} y={204} w={172} d={122} z0={38} h={6 + 8 * (0.5 + 0.5 * wave(t, 1, i / 3))} c={['#ffffff', '#e9e6dc', '#d9d5c8']} />{R(7).map((j) => { const [a, b] = P(x + 34 + j * 22, 240 + (j % 3) * 30, 54); return <circle key={j} cx={a} cy={b} r={5} fill="#e4e0d3" />; })}</g>)}
      <g>{R(7).map((i) => { const [a, b] = P(-300 + (i % 4) * 58, -210 + Math.floor(i / 4) * 40, 10 + (i % 2) * 12); return <g key={i} transform={`translate(${a} ${b}) rotate(${28 + i * 4})`}><path d="M-60 0C-60 -22 -20 -24 20 -18C50 -14 70 -6 78 0C70 6 50 14 20 18C-20 24 -60 22 -60 0Z" fill="#fbf3dc" />{[-34, -8, 18, 42].map((q) => <path key={q} d={`M${q} -18q9 18 0 36`} stroke="#d7b98a" strokeWidth={5} fill="none" />)}</g>; })}</g>
      <g transform={`translate(${P(360, 290)[0]} ${P(360, 290)[1]})`}><path d="M-52 -76C-70 -20 -60 10 0 18C60 10 70 -20 52 -76Z" fill="#f3e6c8" /><path d="M-52 -76Q0 -50 52 -76Q0 -108 -52 -76Z" fill="#fff" /><path d="M-40 -66Q0 -46 40 -66" stroke="#c98a58" strokeWidth={9} fill="none" /></g>
    </Svg>
  );
};
