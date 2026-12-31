import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const seg = (t: number, a: number, b: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };

/** Sulaman atas linen: setiap bentuk diisi jahitan satin; jarum menjahit garis luar jalan, roda berpusing. */
type S4 = [number, number, number, number];
const fillS = (seed: number, poly: [number, number][], ang: number, gap: number): S4[] => { const c = Math.cos(ang), s = Math.sin(ang), q = poly.map(([x, y]) => [x * c + y * s, -x * s + y * c]), y0 = Math.min(...q.map((p) => p[1])), y1 = Math.max(...q.map((p) => p[1])), out: S4[] = [], r = mulberry32(seed); for (let y = y0 + gap / 2; y < y1; y += gap) { const xs: number[] = []; q.forEach((a, i) => { const b = q[(i + 1) % q.length]; if ((a[1] <= y) !== (b[1] <= y)) xs.push(a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }); xs.sort((a, b) => a - b); for (let i = 0; i + 1 < xs.length; i += 2) { let x = xs[i] + (r() - 0.5) * 3; while (x < xs[i + 1] - 2) { const e = Math.min(xs[i + 1] + (r() - 0.5) * 3, x + 46 + r() * 22); out.push([x * c - y * s, x * s + y * c, e * c - y * s, e * s + y * c]); x = e; } } } return out; };
const dS = (l: S4[]) => l.map((q) => `M${q.map((v) => v.toFixed(1)).join(' ').replace(/^(\S+ \S+) /, '$1L')}`).join('');
const circ = (cx: number, cy: number, r: number): [number, number][] => N(28).map((i) => [cx + r * Math.cos((i / 28) * TAU), cy + r * Math.sin((i / 28) * TAU)]);
const PTS: [string, string, string, [number, number][], number, number][] = [
  ['#fbfaf5', '#cfcabc', 'a', [[400, 420], [430, 392], [900, 392], [950, 414], [1040, 530], [1160, 560], [1190, 600], [1190, 640], [400, 640]], 0.25, 7],
  ['#d94b3d', '#9c2d26', 'b', [[400, 640], [1190, 640], [1190, 690], [400, 690]], 1.35, 7], ['#e9e4d4', '#bdb7a4', 'c', [[400, 690], [1190, 690], [1180, 740], [410, 740]], 0.1, 7],
  ['#2f5f8f', '#1d3e63', 'd', [[850, 424], [908, 424], [992, 534], [850, 534]], 1.1, 6.5], ['#2f5f8f', '#1d3e63', 'e', [[450, 430], [570, 430], [570, 520], [450, 520]], 1.1, 6.5],
  ['#2b9a72', '#1b6a4d', 'f', [[690, 430], [730, 430], [730, 482], [782, 482], [782, 522], [730, 522], [730, 574], [690, 574], [690, 522], [638, 522], [638, 482], [690, 482]], 0.78, 6.5],
  ['#f4b63c', '#b67f1e', 'g', [[1150, 566], [1192, 592], [1192, 622], [1150, 622]], 0.2, 6]];
const FL = PTS.map(([c, d, k, p, a, g], i) => ({c, d, k, s: dS(fillS(i + 3, p, a, g))})), WH = dS(fillS(20, circ(0, 0, 74), 0.4, 6.5)), WI = dS(fillS(21, circ(0, 0, 34), 1.6, 6)), BLU = dS(fillS(22, [[780, 350], [880, 350], [890, 390], [770, 390]], 0.1, 6)), CL = dS(fillS(30, [[-120, 20], [-100, -14], [-60, -20], [-30, -60], [30, -60], [60, -26], [104, -20], [124, 20]], 0.05, 7));
const ROAD = N(48).map((i) => [120 + i * 32, 838 + 12 * Math.sin(i / 5)] as [number, number]);
export const D041StitchedAmbulance: React.FC = () => {
  const t = useT(), Th: React.FC<{d: string; c: string; k: string; w?: number}> = ({d, c, k, w = 7.4}) => <g fill="none" strokeLinecap="round"><path d={d} stroke={k} strokeWidth={w} transform="translate(1.2 2.2)" /><path d={d} stroke={c} strokeWidth={w * 0.78} /><path d={d} stroke="#fff" strokeOpacity={0.22} strokeWidth={w * 0.2} transform="translate(-.6 -1.4)" /></g>;
  const p = win(t, 0.02, 0.48, 0.52, 0.98) * 47, i0 = Math.floor(p), f = p - i0, A = ROAD[Math.min(47, i0)], B = ROAD[Math.min(47, i0 + 1)], nx = A[0] + (B[0] - A[0]) * f, ny = A[1] + (B[1] - A[1]) * f, lift = 26 * Math.abs(Math.sin(Math.PI * p));
  return (
    <Sv bg="#e9dfc8">
      <defs><pattern id="ln" width={12} height={12} patternUnits="userSpaceOnUse"><rect width={12} height={12} fill="#e8ddc4" /><path d="M0 3H12M0 9H12" stroke="#cdbf9f" strokeWidth={2.2} opacity={0.6} /><path d="M3 0V12M9 0V12" stroke="#f6efdd" strokeWidth={2.4} opacity={0.7} /></pattern><R id="lt" cx={0.35} cy={0.25} r={0.95} s="0 #fffaf0 .4, .5 #fffaf0 0, 1 #6b5632 .4" /><G id="ho" d="0 0 1 1" s="0 #e0b27a, .5 #b98148, 1 #8a5a2c" /></defs>
      <rect width={W} height={H} fill="url(#ln)" /><rect width={W} height={H} fill="url(#lt)" />
      <circle cx={800} cy={560} r={720} fill="none" stroke="#5a3c1c" strokeOpacity={0.3} strokeWidth={52} transform="translate(12 18)" /><circle cx={800} cy={560} r={720} fill="none" stroke="url(#ho)" strokeWidth={48} /><circle cx={800} cy={560} r={702} fill="none" stroke="#f3cf9c" strokeWidth={5} opacity={0.7} />
      {[[330, 250, 0.9, 0], [1130, 200, 1.1, 0.4]].map(([x, y, s, q], i) => <g key={i} transform={`translate(${x + 26 * wave(t, 1, q)} ${y}) scale(${s})`}><Th d={CL} c="#8fc3dc" k="#5b8ba6" /></g>)}
      <Th d={ROAD.filter((_, i) => i % 2 === 0 && i + 1 <= p).map((q) => { const j = ROAD.indexOf(q); return `M${q.join(' ')}L${ROAD[j + 1].join(' ')}`; }).join('')} c="#5b5f6b" k="#33353e" w={12} />{ROAD.map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={2.6} fill="#8f8060" opacity={0.7} />)}
      <g transform={`translate(0 ${2.4 * wave(t, 6)})`}>{FL.map((q) => <Th key={q.k} d={q.s} c={q.c} k={q.d} />)}<Th d={BLU} c={mix('#3f7fc4', '#bfe4ff', 0.5 + 0.5 * wave(t, 10))} k="#24507f" /><path d="M400 420L430 392H900L950 414L1040 530L1160 560L1190 600V690L1180 740H410L400 690Z" fill="none" stroke="#3b3f4a" strokeWidth={5} strokeDasharray="15 6" strokeLinecap="round" /></g>
      {[560, 1050].map((x) => <g key={x} transform={`translate(${x} 752)`}><circle r={80} fill="#e2d6bb" /><g transform={`rotate(${t * 360 * 3})`}><Th d={WH} c="#3e424e" k="#22242c" /><Th d={WI} c="#d8d3c4" k="#9b9684" /></g><circle r={78} fill="none" stroke="#22242c" strokeWidth={5} strokeDasharray="14 6" /></g>)}
      <g><path d={`M${nx} ${ny}Q${nx + 90} ${ny - 210 - lift} ${nx + 260} ${ny - 190}T${nx + 700} ${ny - 380 + 30 * wave(t, 3)}`} stroke="#33353e" strokeWidth={7} fill="none" transform="translate(6 12)" opacity={0.25} /><path d={`M${nx} ${ny}Q${nx + 90} ${ny - 210 - lift} ${nx + 260} ${ny - 190}T${nx + 700} ${ny - 380 + 30 * wave(t, 3)}`} stroke="#5b5f6b" strokeWidth={6} fill="none" /><g transform={`translate(${nx} ${ny - lift * 0.4}) rotate(38)`}><path d="M0 0L-7 -150Q-8 -176 0 -178Q8 -176 7 -150Z" fill="#8a939c" transform="translate(9 8)" opacity={0.4} /><path d="M0 0L-7 -150Q-8 -176 0 -178Q8 -176 7 -150Z" fill="#dfe6ea" /><path d="M0 0L0 -178Q8 -176 7 -150Z" fill="#98a3ac" /><ellipse cy={-160} rx={2.6} ry={10} fill="#4a525a" /></g></g>
    </Sv>
  );
};
