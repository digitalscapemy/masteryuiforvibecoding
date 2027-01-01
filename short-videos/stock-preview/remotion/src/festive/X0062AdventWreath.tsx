import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 (a..b), kekal, 1 -> 0 (c..d). */
const hold = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const CX = 960, CY = 640, A = 520, B = 232;
const ND = rg(7, 620, (r, i) => { const a = (i / 620) * TAU * 3, q = 0.72 + r() * 0.42, x = Math.cos(a) * A * q, y = Math.sin(a) * B * q, b = a + (r() - 0.5) * 2.2, L = 46 + r() * 46; return {x, y, dx: Math.cos(b) * L, dy: Math.sin(b) * L * 0.55 - 20 - r() * 14, c: ['#1d4a34', '#2b6547', '#3d8059', '#17392a'][Math.floor(r() * 4)], z: y}; }).sort((a, b) => a.z - b.z);
const DE = rg(3, 34, (r, i) => { const a = (i / 34) * TAU + r() * 0.1, q = 0.84 + r() * 0.3; return {x: Math.cos(a) * A * q, y: Math.sin(a) * B * q - 22, k: i % 3, s: 0.8 + r() * 0.5}; }).sort((a, b) => a.y - b.y);
const CA = [[-250, -150, 196], [250, -150, 190], [-400, 100, 220], [400, 100, 226]];
const Deco = (d: {x: number; y: number; k: number; s: number}, i: number) => <g key={i} transform={`translate(${CX + d.x} ${CY + d.y}) scale(${d.s})`}>{d.k === 0 ? <>{[[-14, 4], [14, 2], [0, -14]].map(([x, y], j) => <g key={j}><circle cx={x} cy={y} r={14} fill="#a81f2a" /><circle cx={x - 4} cy={y - 5} r={5} fill="#ff9a8a" opacity={0.8} /></g>)}</> : d.k === 1 ? <>{seq(5).map((j) => seq(5 - Math.abs(j - 2)).map((q) => <path key={`${j}${q}`} d={`M${(q - (4 - Math.abs(j - 2)) / 2) * 17 - 11} ${-26 + j * 12}q11 20 22 0q-11 -8 -22 0Z`} fill={['#8a5a36', '#6b4226', '#a06c42'][(j + q) % 3]} stroke="#2f1a0e" strokeWidth={1.5} />))}</> : <><circle r={22} fill="#c9973a" /><circle cx={-7} cy={-8} r={7} fill="#fff3c0" opacity={0.85} /></>}</g>;
const Candle: React.FC<{x: number; y: number; h: number; on: number; t: number; i: number}> = ({x, y, h, on, t, i}) => <g transform={`translate(${CX + x} ${CY + y})`}><circle cy={-h - 46} r={270} fill="url(#g)" opacity={on * (0.75 + 0.1 * wave(t, 5, i * 0.3))} /><path d={`M-34 0V${-h}H34V0Q0 16 -34 0Z`} fill={i === 1 ? 'url(#c2)' : 'url(#c1)'} /><ellipse cy={-h} rx={34} ry={9} fill={mix(i === 1 ? '#c9798f' : '#5f4496', '#ffe9b0', 0.25 + 0.5 * on)} /><path d={`M-34 ${-h}q4 30 8 34q5 -4 6 -26M14 ${-h + 7}q2 40 8 44q6 -6 6 -46`} fill={i === 1 ? '#d993a6' : '#7d63b5'} /><path d={`M0 ${-h}v-16`} stroke="#2a1a14" strokeWidth={4} />{on > 0.02 && <g transform={`translate(0 ${-h - 12}) scale(${on})`}><path d={`M0 0C-20 -22 ${-9 + 5 * wave(t, 5, i * 0.2)} -58 ${6 * wave(t, 4, i * 0.3)} -92C${14 + 4 * wave(t, 6, i * 0.1)} -56 20 -22 0 0Z`} fill="#ffb347" /><path d={`M0 -2C-10 -18 -4 -40 ${3 * wave(t, 4, i * 0.3)} -60C8 -38 10 -16 0 -2Z`} fill="#fff6d0" /></g>}{on < 0.5 && on > 0 && null}</g>;
export const X0062AdventWreath: React.FC = () => {
  const t = useT();

  const on = [0, 1, 2, 3].map((i) => 1 - hold(t, 0.42 + i * 0.012, 0.46 + i * 0.012, 0.52 + i * 0.1, 0.55 + i * 0.1)), all = (on[0] + on[1] + on[2] + on[3]) / 4;
  return (
    <Svg bg="#1b1420">
      <defs><RG id="b" c={['#4a3140', '#261a2b .5', '#0e0a12']} y={0.52} r={0.75} /><RG id="g" c={['#ffdf98 0 .95', '#ffb65a .2 .4', '#ff9a4a 1 0']} /><LG id="c1" h c={['#3c2868', '#8d72c6 .3', '#5f4496 .6', '#2f1e54']} /><LG id="c2" h c={['#9a4c62', '#eeb0bf .3', '#cf8096 .6', '#7d3a4e']} /><LG id="tb" c={['#4b2f26', '#1c100e']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><path d="M0 470H1920V1080H0Z" fill="url(#tb)" />{seq(7).map((i) => <path key={i} d={`M0 ${490 + i * i * 13 + i * 8}H1920`} stroke="#140a09" strokeWidth={3} opacity={0.5} />)}<path d="M0 470H1920" stroke="#8a5a44" strokeWidth={3} opacity={0.5} />
      <ellipse cx={CX} cy={CY + 50} rx={690} ry={290} fill="#0a0506" opacity={0.55} /><ellipse cx={CX} cy={CY} rx={700} ry={330} fill="url(#g)" opacity={0.16 * all} /><ellipse cx={CX} cy={CY} rx={A * 0.94} ry={B * 0.94} fill="none" stroke="#123023" strokeWidth={120} />
      {ND.filter((n) => n.z < 0).map((n, i) => <path key={i} d={`M${CX + n.x} ${CY + n.y}l${n.dx} ${n.dy}`} stroke={n.c} strokeWidth={7} strokeLinecap="round" />)}
      {CA.slice(0, 2).map(([x, y, h], i) => <Candle key={i} x={x} y={y} h={h} on={on[i]} t={t} i={i} />)}
      {ND.filter((n) => n.z >= 0).map((n, i) => <path key={i} d={`M${CX + n.x} ${CY + n.y}l${n.dx} ${n.dy}`} stroke={n.c} strokeWidth={8} strokeLinecap="round" />)}
      {DE.filter((d) => d.y < -10).map(Deco)}{CA.slice(2).map(([x, y, h], i) => <Candle key={i} x={x} y={y} h={h} on={on[i + 2]} t={t} i={i + 2} />)}
      {DE.filter((d) => d.y >= -10).map(Deco)}
      {[0, 1, 2, 3].map((i) => { const s = hold(t, 0.44 + i * 0.012, 0.48 + i * 0.012, 0.56, 0.66), q = mod(t * 2); return s > 0 && <path key={i} d={poly(seq(14).map((k) => [CX + CA[i][0] + Math.sin(k * 0.6 - q * TAU) * (3 + k * 1.3), CY + CA[i][1] - CA[i][2] - 16 - k * 13]), false)} stroke="#d9cfd8" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.3 * s} />; })}
    </Svg>
  );
};
