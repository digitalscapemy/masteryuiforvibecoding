import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kubis dari atas sebagai kaca patri; cahaya matahari berpusing melintasi setiap kepingan. */
type Cell = {d: string; x: number; y: number; c: string; s: number};
const CX = 1230, CY = 545, LEAD = '#15120f';
const RINGS = [
  {n: 9, r: 250, l: 400, w: 215, c: ['#5b2a86', '#7a3fa6', '#8d4bb0', '#49317f', '#2f6b57']},
  {n: 8, r: 170, l: 330, w: 190, c: ['#1f7a4a', '#2f9a58', '#176344', '#47ad5d', '#6a4aa0']},
  {n: 7, r: 95, l: 270, w: 160, c: ['#5fb54e', '#86c850', '#46a052', '#a5d65c']},
  {n: 5, r: 30, l: 210, w: 140, c: ['#b4dc68', '#d3e982', '#96cf5b', '#e6f09a']},
];
const width = (v: number) => Math.pow(Math.sin(Math.PI * Math.min(1, v * 0.86 + 0.09)), 0.72) * (1 + 0.05 * Math.sin(v * 21));
const LEAVES = RINGS.flatMap((R, ri) => { const r = mulberry32(ri * 7 + 3); return Array.from({length: R.n}, (_, i) => {
  const th = (i / R.n) * TAU + ri * 0.37, c = Math.cos(th), s = Math.sin(th), pt = (v: number, u: number) => { const a = R.r + v * R.l - Math.abs(u) * 0.07 * R.l * 0, b = u * R.w * width(v); return [CX + c * a - s * b, CY + s * a + c * b]; };
  const V = [0, 0.2, 0.42, 0.64, 0.84, 1], cells: Cell[] = [];
  for (const d of [-1, 1]) for (let k = 0; k < 5; k++) {
    const e = (v: number) => Math.min(1, v + 0.13), P = [pt(V[k], 0), ...[0.35, 0.7, 1].map((q) => pt(V[k] + (e(V[k]) - V[k]) * q, d * q)), ...[0.33, 0.66].map((q) => pt(e(V[k]) + (e(V[k + 1]) - e(V[k])) * q, d)), ...[1, 0.7, 0.35].map((q) => pt(V[k + 1] + (e(V[k + 1]) - V[k + 1]) * q, d * q)), pt(V[k + 1], 0)];
    cells.push({d: 'M' + P.map((p) => p.map((z) => z.toFixed(1)).join(' ')).join('L') + 'Z', x: P[2][0], y: P[2][1], c: R.c[Math.floor(r() * R.c.length)], s: r()});
  }
  const vein = `M${pt(0, 0)}L${pt(1, 0)}`; return {cells, vein, ri};
}); });
const PANES: Cell[] = (() => { const r = mulberry32(40), o: Cell[] = [], S = 150, j: Record<string, number[]> = {}; const g = (x: number, y: number) => (j[`${x},${y}`] ??= [x * S + (r() - 0.5) * 64 - 40, y * S + (r() - 0.5) * 64 - 40]);
  for (let y = 0; y < 9; y++) for (let x = 0; x < 14; x++) { const a = g(x, y), b = g(x + 1, y), c = g(x + 1, y + 1), d = g(x, y + 1), q = ['#f2dca0', '#f6e7bd', '#bfe0e6', '#e8c98a', '#a7d0dc', '#f3e2c4']; const tri = r() > 0.55; const cc = () => q[Math.floor(r() * q.length)]; if (tri) o.push({d: `M${a}L${b}L${c}Z`, x: b[0], y: b[1], c: cc(), s: r()}, {d: `M${a}L${c}L${d}Z`, x: d[0], y: d[1], c: cc(), s: r()}); else o.push({d: `M${a}L${b}L${c}L${d}Z`, x: a[0] + 75, y: a[1] + 75, c: cc(), s: r()}); } return o; })();

export const F166CabbageGlass: React.FC = () => {
  const t = useT();
  const glow = (c: Cell) => { const a = Math.atan2(c.y - CY, c.x - CX), d = Math.cos(a - TAU * t), e = Math.cos(2 * a + TAU * t * 2 + c.s * 5); return 0.5 + 0.38 * d + 0.12 * e + (c.s - 0.5) * 0.2; };
  const Pane = (c: Cell, i: number, w: number) => { const g = Math.max(0, Math.min(1, glow(c))); return <g key={i}><path d={c.d} fill={c.c} stroke={LEAD} strokeWidth={w} strokeLinejoin="round" /><path d={c.d} fill={g > 0.5 ? '#fffbe0' : '#0a0f24'} opacity={g > 0.5 ? (g - 0.5) * 1.05 : (0.5 - g) * 0.72} /></g>; };
  return (
    <AbsoluteFill style={{background: LEAD}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="rip" width="90" height="70" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><path d="M0 12Q22 2 45 12T90 12M0 38Q22 28 45 38T90 38M0 60Q30 52 45 60T90 58" stroke="#fff" strokeWidth="3" fill="none" opacity="0.16" /><path d="M0 18Q22 8 45 18T90 18M0 46Q22 36 45 46T90 46" stroke="#001" strokeWidth="3" fill="none" opacity="0.1" /></pattern>
          <radialGradient id="hl"><stop offset="0" stopColor="#fff9d8" stopOpacity="0.75" /><stop offset="1" stopColor="#fff2b8" stopOpacity="0" /></radialGradient>
          <radialGradient id="vg" cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0612" stopOpacity="0.6" /></radialGradient>
        </defs>
        {PANES.map((c, i) => Pane(c, i, 7))}
        {LEAVES.map((l, i) => <g key={i}>{l.cells.map((c, k) => <path key={k} d={c.d} fill={LEAD} stroke={LEAD} strokeWidth={20} strokeLinejoin="round" />)}{l.cells.map((c, k) => Pane(c, k, 7))}<path d={l.vein} stroke={LEAD} strokeWidth={15} strokeLinecap="round" /><path d={l.vein} stroke="#6f6a62" strokeWidth={3} strokeLinecap="round" /></g>)}
        <circle cx={CX} cy={CY} r={56} fill="#f4f7b8" stroke={LEAD} strokeWidth={12} /><path d={`M${CX - 56} ${CY}Q${CX} ${CY - 26} ${CX + 56} ${CY}M${CX} ${CY - 56}Q${CX + 22} ${CY} ${CX} ${CY + 56}`} stroke={LEAD} strokeWidth={7} fill="none" />
        <rect width={W} height={H} fill="url(#rip)" />
        <circle cx={CX + Math.cos(TAU * t) * 380} cy={CY + Math.sin(TAU * t) * 330} r={520} fill="url(#hl)" />
        <rect width={W} height={H} fill="url(#vg)" /><rect x={12} y={12} width={W - 24} height={H - 24} fill="none" stroke={LEAD} strokeWidth={26} /><rect x={12} y={12} width={W - 24} height={H - 24} fill="none" stroke="#5d574e" strokeWidth={4} />
      </svg>
    </AbsoluteFill>
  );
};
