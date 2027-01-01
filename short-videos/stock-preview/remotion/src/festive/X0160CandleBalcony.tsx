import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 (a..b), kekal, 1 -> 0 (c..d). */
const hold = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const fl = (t: number, x: number, y: number, s: number, k: number, i: number) => { const w = 2.4 * wave(t, 5 + (i % 3), i * 0.37); return <g transform={`translate(${x} ${y}) scale(${s * k})`}><circle cy={-14} r={34} fill="#ffcf5a" opacity={0.25} /><path d={`M-8 0C-12 -12 ${-4 + w} -22 ${w * 1.6} ${-34 + 3 * wave(t, 7, i * 0.2)}C${5 + w} -22 12 -12 8 0Q0 6 -8 0Z`} fill="#ff9a2f" /><path d={`M-4 0C-6 -8 ${w * 0.5} -14 ${w} -20C4 -14 6 -8 4 0Q0 3 -4 0Z`} fill="#fff3b0" /></g>; };
const CAP = ['#e5483a', '#2f8fd0', '#f7c23a', '#3fa06a', '#e56aa0', '#ffffff'];
export const X0160CandleBalcony: React.FC = () => {
  const t = useT();

  const P = mod(t + 0.42), lit = (k: number) => hold(P, 0.04 + k * 0.38, 0.075 + k * 0.38, 0.82 + k * 0.1, 0.87 + k * 0.1), all = lit(0.6);
  const row = (y: number, n: number, x0: number, x1: number, s: number, ph: number, h = 40) => seq(n).map((i) => { const u = i / (n - 1), x = x0 + (x1 - x0) * u, k = lit(mod(Math.abs(u - 0.5) * 1.4 + ph)), c = CAP[(i + Math.round(ph * 10)) % 6]; return <g key={`${y}${i}`}><rect x={x - 7 * s} y={y - h * s} width={14 * s} height={h * s} rx={3} fill={c} /><rect x={x - 7 * s} y={y - h * s} width={5 * s} height={h * s} fill="#fff" opacity={0.3} /><path d={`M${x} ${y - h * s}v${-6 * s}`} stroke="#3a2420" strokeWidth={2.5} />{k > 0.02 && fl(t, x, y - h * s - 4, s, k, i + Math.round(ph * 30))}</g>; });
  const Lan = (x: number, y: number, c: string, i: number) => <g key={x} transform={`translate(${x} ${y}) rotate(${4 * wave(t, 2, i * 0.27)})`}><path d="M0 -40V0" stroke="#3a2420" strokeWidth={4} /><path d="M-30 20L0 0L30 20V74L0 96L-30 74Z" fill={mix(c, '#fff0b0', 0.25 + 0.3 * all + 0.1 * wave(t, 3, i * 0.3))} stroke="#3a2420" strokeWidth={4} /><path d="M0 24L9 42L28 46L14 58L18 76L0 66L-18 76L-14 58L-28 46L-9 42Z" fill="#fff6d0" opacity={0.85} transform="scale(.75) translate(0 14)" />{[-12, 0, 12].map((d) => <path key={d} d={`M${d} ${92 - Math.abs(d)}v26`} stroke={c} strokeWidth={5} />)}</g>;
  return (
    <Svg bg="#1f2a66">
      <defs><LG id="s" c={['#141c4c', '#3a3f94 .7', '#7a4f9c']} /><RG id="g" c={['#ffd070 0 .65', '#ffb04a .5 .25', '#ffb04a 1 0']} /></defs><rect width={W} height={360} fill="url(#s)" />{rg(3, 60, (r, i) => <circle key={i} cx={r() * W} cy={r() * 250} r={1.4 + r() * 2.5} fill="#fff" opacity={0.4 + 0.6 * (0.5 + 0.5 * wave(t, 1 + (i % 3), r()))} />)}
      <path d="M-20 330H1940V380H-20Z" fill="#8a3a2c" />{seq(41).map((i) => <path key={i} d={`M${i * 48 - 10} 380V312q24 -26 48 0V380Z`} fill={i % 2 ? '#c95a3c' : '#b84e34'} stroke="#8a3a2c" strokeWidth={3} />)}<rect y={376} width={W} height={704} fill="#f5b93a" /><rect y={376} width={W} height={22} fill="#fff6e0" /><rect y={930} width={W} height={150} fill="#2f6fb5" /><rect y={924} width={W} height={12} fill="#fff6e0" />
      {seq(16).map((i) => <g key={i} transform={`translate(${60 + i * 120} 424)`}><path d="M-14 0Q0 -22 14 0Q0 22 -14 0Z" fill={i % 2 ? '#e5483a' : '#2f8fd0'} /><circle r={4} fill="#fff" /></g>)}
      {[300, 960, 1620].map((x, j) => <g key={j} transform={`translate(${x} 0)`}><rect x={-112} y={466} width={224} height={284} fill="#fff6e0" /><rect x={-92} y={484} width={184} height={266} fill={mix('#5a3a5a', '#ffd070', 0.35 + 0.5 * all)} /><g>{[-1, 1].map((s) => <g key={s}><rect x={s > 0 ? 50 : -92} y={484} width={42} height={266} fill="#2f8a6a" />{seq(9).map((k) => <path key={k} d={`M${s > 0 ? 55 : -87} ${504 + k * 28}h32`} stroke="#1c5c48" strokeWidth={6} />)}</g>)}</g><path d="M0 484V750M-50 590H50" stroke="#2f8a6a" strokeWidth={8} /><path d="M-124 466Q0 408 124 466Z" fill="#e5483a" /><circle cx={0} cy={450} r={11} fill="#fff6e0" />{[-64, 64].map((d) => <circle key={d} cx={d} cy={456} r={6} fill="#f7c23a" />)}</g>)}
      {[630, 1290].map((x, j) => <g key={j} transform={`translate(${x} 560)`}><path d="M0 90C-4 40 0 0 0 -50M0 60C-30 40 -50 20 -54 -14M0 60C30 40 50 20 54 -14M0 20C-20 0 -30 -20 -28 -50M0 20C20 0 30 -20 28 -50" stroke="#2f8a6a" strokeWidth={8} fill="none" strokeLinecap="round" />{[[0, -60, '#e5483a', 26], [-58, -24, '#e56aa0', 21], [58, -24, '#e56aa0', 21], [-32, -60, '#2f8fd0', 15], [32, -60, '#2f8fd0', 15]].map(([a, b, c, r], k) => <g key={k} transform={`translate(${a} ${b})`}>{seq(7).map((q) => <ellipse key={q} cy={-(+r) * 0.62} rx={+r * 0.36} ry={+r * 0.5} transform={`rotate(${q * 51.4})`} fill={c as string} />)}<circle r={+r * 0.34} fill="#fff6e0" /></g>)}</g>)}
      <rect y={440} width={W} height={430} fill="url(#g)" opacity={0} />{[300, 960, 1620].map((x) => <ellipse key={x} cx={x} cy={760} rx={520} ry={220} fill="url(#g)" opacity={0.55 * all + 0.08 * wave(t, 4, x)} />)}
      <rect x={0} y={744} width={W} height={20} fill="#1c5c48" />{row(744, 29, 50, 1870, 1, 0)}<rect x={0} y={744} width={W} height={18} fill="#2f8a6a" />{seq(49).map((i) => <g key={i} transform={`translate(${i * 40} 0)`}><path d="M0 762V876" stroke="#2f8a6a" strokeWidth={11} /><path d="M-11 800L0 782L11 800L0 842Z" fill="#3fa87f" /><circle cy={819} r={4} fill="#f7c23a" /></g>)}<rect x={0} y={870} width={W} height={26} fill="#8a5434" /><path d="M0 896H1920V906H0Z" fill="#5f3824" />{seq(17).map((i) => <path key={i} d={`M${20 + i * 117} 896v46l24 -46Z`} fill="#8a5434" />)}
      {[150, 480, 810, 1110, 1440, 1770].map((x, i) => Lan(x, 540 + (i % 2) * 20, CAP[i % 5], i))}<path d="M0 1044H1920V1080H0Z" fill="#c9905a" /><path d="M0 1040H1920V1050H0Z" fill="#e9b47a" />{row(1046, 23, 70, 1850, 1.3, 0.25, 44)}
    </Svg>
  );
};
