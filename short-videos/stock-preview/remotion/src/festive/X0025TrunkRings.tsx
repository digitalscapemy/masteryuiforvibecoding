import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

const CX = 640, CY = 545, N = 15, RM = 400;
const wob = (a: number, r: number) => r * (1 + 0.035 * Math.sin(a * 2 + 0.6) + 0.022 * Math.sin(a * 5 + 1.3) + 0.01 * Math.sin(a * 9)) + (r / RM) * 7 * Math.sin(a * 13 + 2);
const ring = (r: number, w = 0, n = 120) => poly(seq(n).map((i) => { const a = (i / n) * TAU, q = wob(a, r) + w * (0.5 + 0.5 * Math.sin(a * 3 + r * 0.02)); return [CX + Math.cos(a) * q, CY + Math.sin(a) * q * 0.97]; }));
const BARK = rg(14, 90, (r, i) => { const a = (i / 90) * TAU, r0 = wob(a, RM) + 6, L = 34 + r() * 26, w = TAU / 90 * 0.62; return poly([[a - w, r0 - 12], [a - w * 0.8, r0 + L * 0.8], [a, r0 + L], [a + w * 0.9, r0 + L * 0.7], [a + w, r0 - 12]].map(([b, q]) => [CX + Math.cos(b) * q, CY + Math.sin(b) * q * 0.97])); });
const CR = rg(5, 7, (r, i) => { const a = (i / 7) * TAU + r() * 0.5, L = 120 + r() * 240, s = 20 + r() * 30; return poly([[a - 0.008, s], [a + 0.012, s + L * 0.5], [a + 0.004, s + L], [a - 0.004, s + L * 0.5]].map(([b, q]) => [CX + Math.cos(b) * q, CY + Math.sin(b) * q])); });
const Sprig: React.FC<{x: number; y: number; a: number; s: number}> = ({x, y, a, s}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M0 0Q150 -24 300 10" stroke="#5a3d22" strokeWidth={9} fill="none" strokeLinecap="round" />{seq(44).map((i) => { const u = i / 44, px = 10 + u * 290, py = -4 * u * (1 - u) * 24 + u * 8, k = i % 2 ? 1 : -1; return <path key={i} d={`M${px} ${py}L${px + 40 * (1 - u * 0.4)} ${py + k * (48 - u * 22)}`} stroke={['#245c3c', '#357a4d', '#4d9660'][i % 3]} strokeWidth={6.5} strokeLinecap="round" />; })}</g>;
export const X0025TrunkRings: React.FC = () => {
  const t = useT();

  const p = mod(t * 2);
  return (
    <Svg bg="#2d3a35">
      <defs><RG id="b" c={['#46574e', '#2b3833 .6', '#18211e']} x={0.55} y={0.4} r={0.85} /><RG id="w" c={['#c98d55', '#e3b57e .5', '#eec995 .86', '#d6a46a']} /><RG id="l" c={['#fff4d8 0 .5', '#fff4d8 .6 .05', '#3b2010 1 .28']} x={0.34} y={0.28} r={0.85} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{seq(8).map((i) => <path key={i} d={`M0 ${i * 150 + 30}H${W}`} stroke="#101715" strokeWidth={4} opacity={0.5} />)}{rg(3, 60, (r, i) => <path key={i} d={`M${r() * W} ${r() * H}q90 ${r() * 8 - 4} ${120 + r() * 200} 0`} stroke="#101715" strokeWidth={2} fill="none" opacity={0.25} />)}
      <ellipse cx={CX + 24} cy={CY + 34} rx={470} ry={455} fill="#0b100e" opacity={0.45} />
      {[[250, 230, -140, 1], [980, 260, -34, 1], [960, 860, 32, 1.05], [300, 860, 148, 0.95]].map(([x, y, a, s], i) => <Sprig key={i} x={x} y={y} a={a + 1.6 * wave(t, 1, i * 0.25)} s={s} />)}
      <path d={ring(RM + 26)} fill="#3b2415" />{BARK.map((d, i) => <path key={i} d={d} fill={['#5d3b24', '#6f482c', '#4d2f1c', '#80563a'][i % 4]} />)}<path d={ring(RM + 4)} fill="#8c5a33" /><path d={ring(RM - 6)} fill="url(#w)" />
      {seq(N).map((i) => { const u = (i + p) / N, r = 10 + u ** 0.88 * (RM - 16), k = Math.min(1, u * 8, (1 - u) * 16), late = (i - Math.floor(t * 2 + 1e-9) + 200) % 3; void late; return <g key={i} opacity={k}><path d={ring(r, 5)} fill="none" stroke="#9c6235" strokeWidth={4.6} /><path d={ring(r - 6, 4)} fill="none" stroke="#b67a48" strokeWidth={5} opacity={0.45} /><path d={ring(r + 5, 4)} fill="none" stroke="#f7dcae" strokeWidth={3} opacity={0.7} /></g>; })}
      <circle cx={CX} cy={CY} r={9} fill="#7d4a26" />{CR.map((d, i) => <path key={i} d={d} fill="#6b3f20" opacity={0.7} />)}{rg(8, 260, (r, i) => { const a = r() * TAU, q = 30 + Math.sqrt(r()) * 360; return <path key={i} d={`M${CX + Math.cos(a) * q} ${CY + Math.sin(a) * q}l${Math.cos(a) * 12} ${Math.sin(a) * 12}`} stroke="#8c5a33" strokeWidth={1.6} opacity={0.35} />; })}
      <path d={ring(RM + 20)} fill="url(#l)" />
      {[[228, 292], [262, 262], [262, 306], [1010, 830], [1046, 812], [1040, 852], [1000, 300], [1030, 276], [290, 816], [262, 842]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${1 + 0.05 * wave(t, 2, i * 0.13)})`}><circle cx={6} cy={9} r={20} fill="#0b100e" opacity={0.4} /><circle r={20} fill="#b9252b" /><circle cx={-4} cy={-5} r={12} fill="#e4484a" /><circle cx={-7} cy={-8} r={4} fill="#ffd9d0" /></g>)}
      <Snow t={t} n={46} s={12} r={[2, 6]} o={0.7} />
    </Svg>
  );
};
