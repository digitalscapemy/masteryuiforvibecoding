import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;

const CX = 960, K = '#17151a', P = '#f2e7cf';
const TIER = [[250, 430, 120], [350, 560, 180], [460, 700, 245], [580, 850, 320]];
const edge = (y0: number, y1: number, w: number, s: number) => { const r = mulberry32(s), L: number[][] = [], R: number[][] = []; const n = 5; for (let i = 1; i <= n; i++) { const u = i / n, x = w * u; L.push([-x - 10 - r() * 10, y0 + (y1 - y0) * u + 10], [-x + 20 + r() * 8, y0 + (y1 - y0) * u - 4]); R.push([x + 10 + r() * 10, y0 + (y1 - y0) * u + 10], [x - 20 - r() * 8, y0 + (y1 - y0) * u - 4]); } const bot = seq(9).map((i) => [w * 0.9 - (i + 0.5) * (w * 1.8 / 9), y1 + (i % 2 ? -16 : 12)]); return [[0, y0], ...R, ...bot, ...L.reverse()].map(([x, y]) => [x + CX, y]); };
const cuts = (y0: number, y1: number, w: number, s: number) => rg(s, 46, (r) => { const u = 0.2 + r() * 0.72, x = (r() * 2 - 1) * w * u * 0.8, y = y0 + (y1 - y0) * u, L = 14 + r() * 26, a = (x / w) * 0.9; return `M${(CX + x).toFixed(1)} ${y.toFixed(1)}q${(a * L * 0.5 + 3).toFixed(1)} ${(L * 0.5).toFixed(1)} ${(a * L).toFixed(1)} ${L.toFixed(1)}q${(-a * L * 0.5 - 4).toFixed(1)} ${(-L * 0.45).toFixed(1)} ${(-a * L).toFixed(1)} ${(-L).toFixed(1)}Z`; }).join('');
const TP = TIER.map(([a, b, w], i) => ({d: poly(edge(a, b, w, i + 2)), c: cuts(a, b, w, i + 20), s: `M${CX - w * 0.9} ${b + 4}Q${CX - w * 0.4} ${b + 34} ${CX} ${b + 22}Q${CX + w * 0.5} ${b + 36} ${CX + w * 0.9} ${b + 4}Q${CX} ${b - 30} ${CX - w * 0.9} ${b + 4}Z`}));
const HL = (y: number, a: number, k: number, ph: number, n: number) => seq(n).map((j) => { const f = (x: number) => y + j * (15 + j * 1.6) + Math.sin(x / k + ph) * a * (1 - j / n); const top = seq(49).map((i) => [i * 40, f(i * 40)]), bt = seq(49).reverse().map((i) => [i * 40, f(i * 40) + (5 + j * 0.5) * (0.35 + 0.65 * Math.abs(Math.sin(i * 1.7 + j * 2.3)))]); return poly([...top, ...bt]); }).join('');
const h1 = HL(770, 50, 260, 1, 9), h2 = HL(880, 34, 330, 3.4, 10);
const fillH = (y: number, a: number, k: number, ph: number) => poly([[0, H], ...seq(49).map((i) => [i * 40, y + Math.sin((i * 40) / k + ph) * a]), [W, H]]);
export const X0023LinocutFir: React.FC = () => {
  const t = useT();

  return (
    <Svg bg={K}>
      <g transform={`translate(${CX} 180) rotate(${t * (360 / 36)})`}>{seq(72).map((i) => { const a = (i / 72) * TAU, r0 = 120 + (i % 2) * 40, r1 = 1500, w = i % 2 ? 0.0085 : 0.0155, p = (r: number, q: number) => [Math.cos(a + q) * r, Math.sin(a + q) * r]; return <path key={i} d={poly([p(r0, 0), p(420, w), p(430, w * 0.3), p(r1, w * 1.1), p(r1, -w), p(420, -w * 1.1)])} fill={P} opacity={0.92} />; })}</g>
      <circle cx={CX} cy={180} r={116} fill={K} /><circle cx={CX} cy={180} r={104 + 3 * wave(t, 2)} fill="none" stroke={P} strokeWidth={4} strokeDasharray="14 9" />
      <path d={fillH(752, 50, 260, 1)} fill={K} stroke={P} strokeWidth={9} /><path d={h1} fill={P} />
      {[[300, 760, 0.42], [470, 800, 0.56], [1480, 770, 0.5], [1650, 740, 0.38], [150, 820, 0.6], [1800, 810, 0.62]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) translate(${-CX} -850)`}>{TP.map((q, k) => <g key={k}><path d={q.d} fill={K} stroke={P} strokeWidth={11} /><path d={q.c} fill={P} /></g>).reverse()}</g>)}
      <path d={fillH(872, 34, 330, 3.4)} fill={K} stroke={P} strokeWidth={10} /><path d={h2} fill={P} />
      <path d={`M${CX - 26} 850L${CX - 40} 956H${CX + 40}L${CX + 26} 850Z`} fill={K} stroke={P} strokeWidth={8} /><path d={`M${CX - 12} 880V940M${CX + 4} 876V944M${CX + 18} 884V938`} stroke={P} strokeWidth={4} />
      {[...TP].reverse().map((q, i) => <g key={i} transform={`rotate(${0.5 * wave(t, 1, i * 0.12)} ${CX} 900)`}><path d={q.d} fill={K} stroke={P} strokeWidth={9} strokeLinejoin="round" /><path d={q.c} fill={P} /><path d={q.s} fill={P} /></g>)}
      {[[-60, 400], [70, 530], [-120, 545], [0, 650], [150, 690], [-190, 700], [90, 810], [-90, 800], [240, 845], [-260, 840]].map(([x, y], i) => <g key={i} transform={`translate(${CX + x} ${y})`}><circle r={19} fill={K} /><circle r={15} fill="#c8342b" /><path d="M-8 -4Q-4 -10 3 -9" stroke={P} strokeWidth={3.5} fill="none" strokeLinecap="round" /></g>)}
      <g transform={`translate(${CX} 180)`}>{seq(8).map((i) => <g key={i} transform={`rotate(${i * 45}) scale(${i % 2 ? 0.6 : 1})`}><path d="M0 0L-15 -30L0 -94Z" fill="#c8342b" /><path d="M0 0L15 -30L0 -94Z" fill={P} /></g>)}</g>
      {rg(7, 120, (r, i) => { const s = 5 + r() * 9, k = i % 3 ? 1 : 2; return <path key={i} transform={`translate(${r() * W + 16 * wave(t, 1, r())} ${mod(r() + k * t) * 1120 - 20}) rotate(${r() * 90})`} d={`M${-s} 0L0 ${-s * 0.5}L${s} 0L0 ${s * 0.6}Z`} fill={P} stroke={K} strokeWidth={3} />; })}
      <path d={`M0 0H${W}V${H}H0ZM30 27L${W - 33} 34L${W - 26} ${H - 30}L36 ${H - 26}Z`} fill={P} fillRule="evenodd" />
    </Svg>
  );
};
