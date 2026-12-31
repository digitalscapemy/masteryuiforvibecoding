import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Kolaj kertas dari atas: dua barisan kereta membuka laluan, ambulans mara di celah tengah. */
const COL = ['#e8798c', '#8fa3b0', '#f0c9b8', '#5d7382', '#d7dfe2', '#c65a72'];
const Car: React.FC<{c: string; k: number}> = ({c, k}) => (
  <g><path d="M-44 -86Q-44 -100 -28 -100H28Q44 -100 44 -86V88Q44 102 28 102H-28Q-44 102 -44 88Z" fill="#2a3036" opacity={0.28} transform="translate(9 11)" /><path d="M-44 -86Q-44 -100 -28 -100H28Q44 -100 44 -86V88Q44 102 28 102H-28Q-44 102 -44 88Z" fill={c} />
    <path d="M-35 -44Q0 -62 35 -44L29 -16H-29Z" fill="#2f3d47" /><path d="M-29 58H29L34 80Q0 92 -34 80Z" fill="#2f3d47" /><path d="M-29 -10H29V52H-29Z" fill="#fff" opacity={0.28} />{k % 2 === 0 && <path d="M-20 -4h12v50h-12zM8 -4h12v50h-12z" fill="#2f3d47" opacity={0.35} />}<path d="M-38 -96h16v8h-16zM22 -96h16v8h-16z" fill="#fff6d8" /><path d="M-38 92h16v7h-16zM22 92h16v7h-16z" fill="#a8253f" /></g>
);
export const D008TrafficParting: React.FC = () => {
  const t = useT(), n = 7, gap = 250, ay = 560 + 26 * wave(t, 1), b = 0.5 + 0.5 * wave(t, 10);
  const spread = (y: number) => { const d = y - ay; return 118 * (1 / (1 + Math.exp((-d - 420) / -70))) ** 1 * 0 + 118 * (1 / (1 + Math.exp(-(d + 430) / 60))) * (1 / (1 + Math.exp((d - 470) / 70))); };
  return (
    <Sv bg="#d8dcdc">
      <defs><pattern id="gr" width={90} height={90} patternUnits="userSpaceOnUse">{L(26, 7, (r, i) => <rect key={i} x={r() * 90} y={r() * 90} width={2 + r() * 5} height={1.3} fill={r() > 0.5 ? '#fff' : '#1d2a30'} opacity={0.12} transform={`rotate(${r() * 90} 45 45)`} />)}</pattern><R id="bl" s="0 #6cc0ff .8, 1 #6cc0ff 0" /></defs>
      <rect width={W} height={H} fill="#f3e6df" />
      {[0, 1].map((s) => N(5).map((i) => { const y = mod(i / 5 + t * 1) * 1500 - 200, x = s ? 1700 : 60; return <g key={`${s}${i}`} transform={`translate(${x + (i % 2) * 70} ${y})`}><path d="M-60 0Q-74 -56 -20 -64Q12 -104 54 -66Q104 -56 88 -4Q94 52 38 56Q-6 92 -38 54Q-84 46 -60 0Z" fill="#4d7b6d" opacity={0.3} transform="translate(9 12)" /><path d="M-60 0Q-74 -56 -20 -64Q12 -104 54 -66Q104 -56 88 -4Q94 52 38 56Q-6 92 -38 54Q-84 46 -60 0Z" fill={i % 2 ? '#8fc0a3' : '#6ba78c'} /><path d="M-24 -4Q-30 -36 6 -40Q44 -36 44 -4Q40 26 8 26Q-20 24 -24 -4Z" fill="#fff" opacity={0.22} /></g>; }))}
      <path d="M250 0H1626V1080H250Z" fill="#1d2a30" opacity={0.2} transform="translate(12 0)" /><path d="M256 0H1620L1626 270L1618 540L1624 820L1620 1080H252L260 780L250 520L258 240Z" fill="#6c7a82" />
      <path d="M286 0h12v1080h-12zM1578 0h12v1080h-12z" fill="#fff" />
      {[620, 1256].map((x) => N(6).map((i) => <path key={`${x}${i}`} d={`M${x} ${mod(i / 6 + t * 5) * 1320 - 160}h14v110h-14z`} fill="#fff" opacity={0.9} />))}
      <ellipse cx={938} cy={ay - 60} rx={330} ry={430} fill="url(#bl)" opacity={0.2 + 0.35 * b} />
      {[[-1, 0], [1, 0], [-2, 0.5], [2, 0.5]].map(([s, o], q) => N(n).map((i) => { const y = mod((i + o) / n + (Math.abs(s) === 1 ? t : t * 1)) * n * gap - 260, sp = spread(y), x = 938 + Math.sign(s) * (Math.abs(s) === 1 ? 108 + sp * 1.05 : 390 + sp * 0.95), dx = (spread(y + 20) - sp) * Math.sign(s); return <g key={`${q}${i}`} transform={`translate(${x} ${y}) rotate(${dx * 0.9})`}><Car c={COL[(i * 2 + q) % 6]} k={i + q} /></g>; }))}
      <g transform={`translate(${938 + 5 * wave(t, 2)} ${ay}) rotate(${1.2 * wave(t, 2, 0.25)})`}>
        <path d="M-60 -150Q-58 -172 -36 -174H36Q58 -172 60 -150V150H-60Z" fill="#1d2a30" opacity={0.35} transform="translate(12 15)" /><path d="M-60 -150Q-58 -172 -36 -174H36Q58 -172 60 -150V150H-60Z" fill="#fffdf8" />
        <path d="M-48 -128Q0 -146 48 -128L42 -84H-42Z" fill="#2f3d47" /><path d="M-60 -66H60V-48H-60ZM-60 126H60V150H-60Z" fill="#2aa583" /><path d={plus(0, 36, 44)} fill="#2aa583" /><rect x={-50} y={-76} width={42} height={18} rx={4} fill={mix('#3a78c9', '#b9e6ff', b)} /><rect x={8} y={-76} width={42} height={18} rx={4} fill={mix('#b9e6ff', '#3a78c9', b)} /><path d="M-50 -170h20v10h-20zM30 -170h20v10h-20z" fill="#ffe9a8" />
      </g>
      <rect width={W} height={H} fill="url(#gr)" />
    </Sv>
  );
};
