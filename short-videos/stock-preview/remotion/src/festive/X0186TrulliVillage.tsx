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
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const TR = [[170, 620, 0.62, 0], [470, 600, 0.56, 1], [790, 620, 0.64, 2], [1120, 596, 0.56, 0], [1430, 622, 0.64, 1], [1750, 604, 0.6, 2], [320, 820, 0.95, 1], [760, 850, 1.04, 0], [1210, 838, 1, 2], [1640, 850, 1.02, 1], [60, 850, 0.9, 2], [1950, 860, 0.9, 0]] as [number, number, number, number][];
const PL = [['#ff6aa8', '#ffd25a', '#6ae0ff'], ['#5affc0', '#b08aff', '#ffe27a'], ['#ff9a4a', '#5ab4ff', '#ff7ad0']];
export const X0186TrulliVillage: React.FC = () => {
  const t = useT();

  const motif = (k: number, c: string, n: number) => { const a = (360 / n) * t; return k === 0 ? <g transform={`rotate(${a})`}>{seq(n).map((i) => <path key={i} d="M0 -12C14 -28 14 -44 0 -58C-14 -44 -14 -28 0 -12Z" transform={`rotate(${(i * 360) / n})`} fill={c} />)}<circle r={9} fill={c} /></g> : k === 1 ? <g transform={`rotate(${a})`}>{seq(n).map((i) => <path key={i} d="M0 0V-56M0 -36L-13 -50M0 -36L13 -50M0 -18L-10 -28M0 -18L10 -28" transform={`rotate(${(i * 360) / n})`} stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" />)}</g> : <g transform={`rotate(${a})`}><path d={star(0, 0, 56, 26, n)} fill="none" stroke={c} strokeWidth={7} strokeLinejoin="round" /><path d={star(0, 0, 26, 12, n)} fill={c} /></g>; };
  const Tr = ([x, y, s, k]: [number, number, number, number], i: number) => { const P = mod(t + i * 0.137), w = [0, 1, 2].map((j) => Math.max(0, Math.cos(TAU * (P - j / 3))) ** 1.2), lt = 0.5 + 0.5 * wave(t, 2, i * 0.21); return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
    <clipPath id={`c${i}`}><path d="M-178 -116C-120 -200 -60 -330 -14 -420H14C60 -330 120 -200 178 -116Z" /></clipPath><clipPath id={`w${i}`}><rect x={-170} y={-120} width={340} height={130} /></clipPath>
    <rect x={-170} y={-120} width={340} height={130} fill="#eef0fb" /><rect x={60} y={-120} width={110} height={130} fill="#c3c6e6" /><g clipPath={`url(#w${i})`}>{[0, 1, 2].map((j) => <g key={j} opacity={w[j] * 0.75}>{[-120, -40, 40, 120].map((q, m) => <g key={m} transform={`translate(${q} -56) scale(.62)`}>{motif((j + k) % 3, PL[k][j], 8)}</g>)}</g>)}</g>
    <path d="M-178 -116C-120 -200 -60 -330 -14 -420H14C60 -330 120 -200 178 -116Z" fill="#a9abc9" /><path d="M40 -116C60 -220 30 -340 4 -420H14C60 -330 120 -200 178 -116Z" fill="#8486ae" />{seq(11).map((j) => { const v = (j + 1) / 12, ww = 14 + 164 * v ** 0.86; return <path key={j} d={`M${-ww} ${-420 + 304 * v}Q0 ${-404 + 304 * v} ${ww} ${-420 + 304 * v}`} stroke="#7274a0" strokeWidth={4} fill="none" opacity={0.6} />; })}<g clipPath={`url(#c${i})`}>{[0, 1, 2].map((j) => <g key={j} opacity={w[j] * 0.95}><g transform="translate(0 -214) scale(1.25)">{motif((j + k) % 3, PL[k][j], 8)}</g>{[-104, 104].map((q) => <g key={q} transform={`translate(${q} -150) scale(.5)`}>{motif((j + k + 1) % 3, PL[k][(j + 1) % 3], 6)}</g>)}<g transform="translate(0 -338) scale(.4)">{motif((j + k + 2) % 3, PL[k][(j + 2) % 3], 6)}</g></g>)}</g>
    <path d="M-16 -414V-440H16V-414Z" fill="#fff" /><circle cy={-456} r={18} fill="#fff" /><path d="M-190 -112Q-100 -140 0 -124Q100 -140 190 -112V-100Q100 -114 0 -106Q-100 -114 -190 -100Z" fill="#fff" /><path d="M-60 -410Q-20 -440 0 -428" stroke="none" fill="none" /><path d="M-36 10V-54Q0 -94 36 -54V10Z" fill={mix('#ffb04a', '#ffe9a8', lt)} stroke="#fff" strokeWidth={9} /><path d="M0 10V-74" stroke="#a86a3a" strokeWidth={5} />{[-116, 116].map((q) => <rect key={q} x={q - 18} y={-72} width={36} height={36} rx={4} fill={mix('#ffb04a', '#ffe9a8', 1 - lt)} stroke="#fff" strokeWidth={7} />)}<path d="M-200 14Q-100 -10 0 4Q100 -12 200 14Z" fill="#fff" /></g>; };
  return (
    <Svg bg="#2a1f5c">
      <defs><LG id="s" c={['#170f42', '#3a2a7c .6', '#8a5aa8']} /></defs><rect width={W} height={H} fill="url(#s)" />{rg(3, 80, (r, i) => <circle key={i} cx={r() * W} cy={r() * 480} r={1.4 + r() * 2.5} fill="#fff" opacity={0.35 + 0.65 * (0.5 + 0.5 * wave(t, 1 + (i % 4), r()))} />)}<circle cx={1640} cy={150} r={58} fill="#fff3dc" />
      <path d="M0 620H1920V1080H0Z" fill="#6a5aa8" />{TR.slice(0, 6).map((q, i) => Tr(q, i))}<path d="M0 640Q480 612 960 632T1920 622V1080H0Z" fill="#b9b6e2" />{[[30, 690], [560, 700], [980, 690], [1420, 694], [1860, 700]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${1.5 * wave(t, 1, i * 0.2)})`}><path d="M-5 0V-60H5V0Z" fill="#4a3a6c" /><circle cx={-28} cy={-84} r={38} fill="#5f7a8a" /><circle cx={26} cy={-90} r={42} fill="#6a8896" /><circle cy={-116} r={36} fill="#7a98a4" /><path d="M-40 -116Q0 -170 44 -112Q20 -128 0 -118Q-20 -132 -40 -116Z" fill="#fff" /></g>)}{TR.slice(6).map((q, i) => Tr(q, i + 6))}<path d="M0 870Q480 838 960 862T1920 850V1080H0Z" fill="#eceafa" /><path d="M760 862Q800 960 620 1080H1100Q960 960 840 862Z" fill="#cfcbee" />{PL.flat().map((c, i) => <ellipse key={i} cx={120 + i * 210} cy={930 + (i % 2) * 60} rx={150} ry={26} fill={c} opacity={0.2 + 0.16 * wave(t, 1, i * 0.3)} />)}<Snow t={t} n={90} s={6} r={[3, 6]} />
    </Svg>
  );
};
