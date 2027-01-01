import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

type Sc = {x: number; y: number; w: number; h: number; a: number; e: number};
const cone = (HH: number, RM: number): Sc[] => { const o: (Sc & {r: number; u: number})[] = [], n = 11; for (let r = 0; r < n; r++) { const v = r / (n - 1), R = RM * Math.sin(0.28 + v * 2.05), w = RM * (0.34 + 0.24 * Math.sin(v * 2.6)), m = Math.max(2, Math.round((R * 2.4) / w)) + (r % 2); for (let i = 0; i < m; i++) { const u = Math.sin(((i / (m - 1)) * 2 - 1) * 1.4); o.push({x: u * R, y: -HH + v * HH * 0.92 - Math.abs(u) * 14, w, h: w * 0.9, a: u * -26, e: 0.45 + 0.55 * Math.sqrt(1 - u * u), r, u}); } if (r < 3) o.push({x: 0, y: -HH + v * HH * 0.92 - 12 + r * 4, w: w * 1.15, h: w * 1.1, a: 0, e: 1, r, u: 0}); } return o.sort((a, b) => a.r - b.r || Math.abs(b.u) - Math.abs(a.u)); };
const CN = [cone(400, 150), cone(520, 190), cone(350, 138)];
const PL = [[560, 890, -7], [960, 905, 2], [1350, 895, 9]];
const sd = (w: number, h: number) => `M${-w * 0.22} ${-h * 0.6}C${-w * 0.3} ${-h * 0.1} ${-w * 0.72} ${h * 0.1} ${-w * 0.55} ${h * 0.5}Q0 ${h * 1.02} ${w * 0.55} ${h * 0.5}C${w * 0.72} ${h * 0.1} ${w * 0.3} ${-h * 0.1} ${w * 0.22} ${-h * 0.6}Z`;
const Cone: React.FC<{k: number; g: boolean; t: number}> = ({k, g, t}) => <g>{CN[k].map((s, i) => { const sh = g ? pulse(t, mod(s.y / 700 + s.x / 900 + 0.2), 0.05) + pulse(t, mod(s.y / 700 + s.x / 900 + 0.7), 0.05) : 0; return <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a}) scale(${s.e} 1)`}><path d={sd(s.w, s.h)} fill={g ? '#5c3a08' : '#2b160b'} transform="translate(3 10) scale(1.05)" opacity={0.8} /><path d={sd(s.w, s.h)} fill={g ? mix('#c98f2a', '#fff3c0', Math.min(0.9, sh * 0.8 + 0.1 * (i % 3))) : ['#8a5632', '#7a4a2a', '#96603a'][i % 3]} /><path d={`M${-s.w * 0.56} ${s.h * 0.42}Q0 ${s.h * 0.86} ${s.w * 0.56} ${s.h * 0.42}Q${s.w * 0.5} ${s.h * 0.6} 0 ${s.h * 0.84}Q${-s.w * 0.5} ${s.h * 0.6} ${-s.w * 0.56} ${s.h * 0.42}Z`} fill={g ? '#fff0b0' : '#d29a62'} /><path d={`M${-s.w * 0.1} ${s.h * 0.5}L0 ${s.h * 0.36}L${s.w * 0.1} ${s.h * 0.5}L0 ${s.h * 0.74}Z`} fill={g ? '#8a5c12' : '#4a2814'} /></g>; })}</g>;
export const X0055GildedPinecones: React.FC = () => {
  const t = useT();

  const lv = [0, 1, 2].map((i) => 0.5 - 0.46 * Math.cos(TAU * (t + i * 0.16))), HT = [400, 520, 350];
  const edge = (k: number) => { const y = -lv[k] * (HT[k] + 60) + 30; return `M-320 80V${y}` + seq(17).map((i) => `L${-320 + i * 40} ${y + 12 * Math.sin(i * 1.1 + TAU * t) + 7 * Math.sin(i * 2.3 - TAU * 2 * t)}`).join('') + 'V80Z'; };
  return (
    <Svg bg="#d9d2c0">
      <defs><RG id="b" c={['#f3eee0', '#dcd4bf .55', '#a99f86']} y={0.4} r={0.8} /><LG id="tb" c={['#8fa08c', '#5f7466']} />{[0, 1, 2].map((k) => <clipPath key={k} id={`c${k}`}><path d={edge(k)} /></clipPath>)}<RG id="g" c={['#fff6cf 0 .9', '#ffe08a .4 .3', '#ffe08a 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{rg(2, 26, (r, i) => <path key={i} d={`M${r() * W - 200} ${r() * 820}q200 ${r() * 30 - 15} ${400 + r() * 400} 0`} stroke="#fff" strokeWidth={24 + r() * 40} opacity={0.12} fill="none" strokeLinecap="round" />)}
      <rect y={850} width={W} height={230} fill="url(#tb)" /><path d={`M0 850H${W}`} stroke="#c4cfb8" strokeWidth={4} opacity={0.6} />
      {[[240, 960, -14, 1.1], [1700, 950, 192, 1.1], [760, 985, 176, 0.9], [1130, 990, 6, 0.95]].map(([x, y, a, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 1.2 * wave(t, 1, i * 0.25)}) scale(${s})`}><path d="M0 0Q160 -24 320 8" stroke="#5a4028" strokeWidth={10} fill="none" strokeLinecap="round" />{seq(50).map((j) => { const u = j / 50, q = j % 2 ? 1 : -1; return <path key={j} d={`M${8 + u * 306} ${-4 - 20 * u * (1 - u) * 3 + u * 9}l${40 - u * 12} ${q * (54 - u * 26)}`} stroke={['#2b5a40', '#3f7a58', '#5f9a74'][j % 3]} strokeWidth={7} strokeLinecap="round" />; })}</g>)}
      {PL.map(([x, y, a], k) => <g key={k}><ellipse cx={x + 22} cy={y + 24} rx={[190, 240, 176][k]} ry={28} fill="#24352c" opacity={0.45} /><ellipse cx={x} cy={y + 14} rx={[170, 214, 158][k] * (0.5 + 0.5 * lv[k])} ry={20} fill="#e0a93a" opacity={0.85} /><g transform={`translate(${x} ${y}) rotate(${a})`}><Cone k={k} g={false} t={t} /><g clipPath={`url(#c${k})`}><Cone k={k} g t={t} /></g></g></g>)}
      {rg(9, 30, (r, i) => { const p = mod(r() - t), x = 360 + r() * 1200, k = Math.sin(p * Math.PI) * (0.5 + 0.5 * wave(t, 3, r())); return <g key={i} transform={`translate(${x + 20 * wave(t, 1, r())} ${180 + p * 760})`} opacity={k}><circle r={18} fill="url(#g)" /><path d={star(0, 0, 9, 2.5, 4)} fill="#fffbe6" /></g>; })}
    </Svg>
  );
};
