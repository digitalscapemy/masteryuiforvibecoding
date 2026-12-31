import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Molekul oksigen berkembar mengalir melalui injap keratan; kelajuan bertambah di leher injap. */
const MO = L(54, 7, (r) => ({p: r(), y: (r() - 0.5) * 2, k: 1 + Math.floor(r() * 2), a: r(), s: 0.75 + r() * 0.5, m: r() > 0.5 ? 1 : -1}));
export const D091OxygenMolecules: React.FC = () => {
  const t = useT(), gap = 74 + 26 * wave(t, 2), hh = (x: number) => { const u = (x - 960) / 210; return 300 - (300 - gap) * Math.exp(-u * u); };
  const wall = (s: number) => { let d = `M-20 ${540 + s * 620}`; for (let x = -20; x <= 1940; x += 20) d += `L${x} ${540 + s * hh(x)}`; return d + `L1940 ${540 + s * 620}Z`; };
  const tx = (p: number) => { const u = p * 2 - 1; return 960 + 1120 * (0.35 * u + 0.65 * u * u * u) * 1.02; };
  const it = MO.map((m) => { const p = mod(m.p + t * m.k), x = tx(p), y = 540 + m.y * (hh(x) - 46) * 0.94 + 9 * wave(t, 3, m.a), sq = Math.min(1, 0.55 + (hh(x) / 300) * 0.5); return {...m, x, y, sq, an: 360 * (m.a + t * m.m * 2)}; }).sort((a, b) => a.s - b.s);
  return (
    <Sv bg="#0e3b5c">
      <defs><G id="bg" s="0 #0f3f66, .5 #2b8fbd, 1 #0f4a70" /><R id="o" cx={0.36} cy={0.3} r={0.75} s="0 #ffe3dc, .25 #ff8a7a, .65 #e63b3b, 1 #7d1320" /><R id="gl" s="0 #d9f6ff .75, 1 #d9f6ff 0" /><G id="mt" v s="0 #6b7f90, .3 #e9f1f6, .6 #a5b6c4, 1 #51647a" /><G id="m2" v s="0 #51647a, .4 #a5b6c4, .7 #e9f1f6, 1 #6b7f90" /><pattern id="ht" width={26} height={26} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V26" stroke="#3f5468" strokeWidth={5} opacity={0.4} /></pattern></defs>
      <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={960} cy={540} rx={620} ry={300} fill="url(#gl)" opacity={0.65 + 0.2 * wave(t, 2)} />
      {N(16).map((i) => { const p = mod(i / 16 + t * 3), v = ((i * 0.37) % 1) * 1.8 - 0.9, x0 = tx(Math.max(0, p - 0.05)), x1 = tx(p); return <path key={i} d={`M${x0} ${540 + v * hh(x0) * 0.85}L${x1} ${540 + v * hh(x1) * 0.85}`} stroke="#d9f6ff" strokeWidth={5} strokeLinecap="round" opacity={0.45 * Math.sin(Math.PI * p)} />; })}
      {it.map((m, i) => <g key={i} transform={`translate(${m.x} ${m.y}) rotate(${m.an}) scale(${m.s * m.sq})`}><circle cx={-24} r={37} fill="url(#o)" transform={`rotate(${-m.an} -24 0)`} /><path d="M-6 -20H6V20H-6Z" fill="#a51d2a" opacity={0.7} /><circle cx={25} r={37} fill="url(#o)" transform={`rotate(${-m.an} 25 0)`} /></g>)}
      <path d={wall(-1)} fill="url(#mt)" /><path d={wall(1)} fill="url(#m2)" /><path d={wall(-1) + wall(1)} fill="url(#ht)" /><path d={wall(-1) + wall(1)} fill="none" stroke="#f4fbff" strokeWidth={7} opacity={0.7} />
      <g transform={`translate(960 ${-20 + (74 - gap) * 0})`}><rect x={-46} y={-20} width={92} height={150} fill="#c9883a" /><rect x={-46} y={-20} width={28} height={150} fill="#ffdc9c" opacity={0.6} />{N(6).map((i) => <path key={i} d={`M-46 ${8 + i * 22 + gap * 0.12}L46 ${22 + i * 22 + gap * 0.12}`} stroke="#7a4c14" strokeWidth={6} />)}</g>
      <g transform="translate(960 1010)"><circle r={54} fill="#26394a" /><circle r={43} fill="#f4fbff" /><path d={plus(0, 0, 25)} fill="#1f9d86" /></g>
    </Sv>
  );
};
