import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan sitrus sebagai gear yang bertaut betul (modul sama, fasa gigi dikira). Ruang teks kanan. */
const M = 12.4, K = 12; // jejari pitch = M*N, setiap gear bergerak K gigi setiap loop
type G = {x: number; y: number; N: number; s: number; rind: string; dark: string; pith: string; flesh: string; deep: string; dir: number; ph: number};
const A: [number, number, string, string, string, string, string][] = [
  [24, 12, '#f28a3a', '#c25a1e', '#ffe9cf', '#f2605a', '#d33f4c'], [20, 10, '#ff9d1f', '#d66c08', '#fff0d2', '#ffab2e', '#f07f12'], [16, 8, '#f7cf2a', '#cf9a0a', '#fffbe0', '#ffe25e', '#f0bd1f'], [12, 12, '#7dbb3a', '#4d8a22', '#f5fbdc', '#b9dc5a', '#8abf38'], [16, 8, '#ff9d1f', '#d66c08', '#fff0d2', '#ff7a3c', '#e2541c'],
];
const GEARS: G[] = (() => {
  const mk = (i: number, x: number, y: number, dir: number, ph: number): G => ({x, y, N: A[i][0], s: A[i][1], rind: A[i][2], dark: A[i][3], pith: A[i][4], flesh: A[i][5], deep: A[i][6], dir, ph});
  const out: G[] = [mk(0, 300, 760, 1, 0)];
  const add = (from: number, i: number, deg: number) => {
    const p = out[from], th = (deg / 360) * TAU, d = M * (p.N + A[i][0]), x = p.x + Math.cos(th) * d, y = p.y + Math.sin(th) * d;
    // gigi p pada arah th -> celah gear baru pada arah th+180
    const u = ((((th - p.ph) / TAU) * p.N) % 1 + 1) % 1; // kedudukan dalam pic gigi p
    const ph = th + Math.PI + ((u + 0.5) / A[i][0]) * TAU;
    out.push(mk(i, x, y, -p.dir, ph));
  };
  add(0, 1, -38); add(1, 2, -106); add(1, 3, 22); add(3, 4, 74); return out;
})();
const gearD = (N: number) => {
  const R = M * N, p = TAU / N; let d = '';
  for (let i = 0; i < N; i++) { const a = i * p, q = (r: number, o: number) => `${(Math.cos(a + o * p) * r).toFixed(2)} ${(Math.sin(a + o * p) * r).toFixed(2)}`; d += `${i ? 'L' : 'M'}${q(R - 15, -0.3)}Q${q(R + 2, -0.24)} ${q(R + 13, -0.13)}Q${q(R + 17, 0)} ${q(R + 13, 0.13)}Q${q(R + 2, 0.24)} ${q(R - 15, 0.3)}Q${q(R - 18, 0.5)} ${q(R - 15, 0.7)}`; }
  return d + 'Z';
};
const seg = (r: number, n: number) => { const h = (Math.PI / n) * 0.92, c = 22; const x = Math.cos(h), y = Math.sin(h); return `M${c + 4} 0Q${c + 8} ${-4} ${c + 22} ${-y * (c + 14)}L${(r - 18) * x} ${-(r - 18) * y}Q${r * Math.cos(h * 0.92)} ${-r * Math.sin(h * 0.92)} ${r * Math.cos(h * 0.7)} ${-r * Math.sin(h * 0.7)}A${r} ${r} 0 0 1 ${r * Math.cos(h * 0.7)} ${r * Math.sin(h * 0.7)}Q${r * Math.cos(h * 0.92)} ${r * Math.sin(h * 0.92)} ${(r - 18) * x} ${(r - 18) * y}L${c + 22} ${y * (c + 14)}Q${c + 8} 4 ${c + 4} 0Z`; };
const Gear: React.FC<{g: G; t: number; i: number}> = ({g, t, i}) => {
  const R = M * g.N, rot = ((g.ph + g.dir * (K / g.N) * TAU * t) * 360) / TAU, r = mulberry32(i + 3), f = R - 44, h = Math.PI / g.s;
  const ves = Array.from({length: Math.round(R / 7)}, () => { const d = 0.3 + r() * 0.62, a = (r() - 0.5) * 1.35 * h * Math.min(1, d + 0.15); return `M${Math.cos(a) * d * f} ${Math.sin(a) * d * f}l${Math.cos(a) * 15} ${Math.sin(a) * 15}`; }).join('');
  const D = gearD(g.N), S = seg(f, g.s);
  return (
    <g transform={`translate(${g.x} ${g.y})`}>
      <g transform={`translate(12 18) rotate(${rot})`}><path d={D} fill="#050d1c" opacity={0.45} /></g>
      <g transform={`rotate(${rot})`}>
        <path d={D} fill={g.dark} /><g transform="scale(.985)"><path d={D} fill={g.rind} /></g>
        {Array.from({length: g.N}, (_, k) => <circle key={k} cx={Math.cos((k / g.N) * TAU) * (R - 6)} cy={Math.sin((k / g.N) * TAU) * (R - 6)} r={2.6} fill={g.dark} opacity={0.6} />)}
        <circle r={R - 24} fill={g.pith} /><circle r={R - 33} fill="none" stroke={g.rind} strokeWidth={2} opacity={0.35} />
        {Array.from({length: g.s}, (_, k) => <g key={k} transform={`rotate(${(k / g.s) * 360})`}><path d={S} fill={g.flesh} /><path d={ves} stroke={g.pith} strokeWidth={3} strokeLinecap="round" opacity={0.5} /><path d={S} fill="none" stroke={g.deep} strokeWidth={3} opacity={0.65} />{g.N > 12 && <path d={`M${f * 0.3} -5q12 -8 24 0q-12 10 -24 0Z`} fill="#fff7dc" stroke={g.deep} strokeWidth={1.6} transform="translate(0 4)" />}</g>)}
      </g>
      <circle r={R - 24} fill="url(#gl)" />
      <circle r={25} cy={3} fill="#050d1c" opacity={0.4} /><circle r={24} fill="url(#bo)" /><g transform={`rotate(${rot})`}><path d="M-13 0H13" stroke="#6b5120" strokeWidth={6} strokeLinecap="round" /></g><circle r={24} fill="none" stroke="#fff0c0" strokeWidth={2} opacity={0.7} />
    </g>
  );
};

export const F111CitrusGears: React.FC = () => {
  const t = useT();
  const mesh = [[0, 1], [1, 2], [1, 3], [3, 4]].map(([a, b]) => { const p = GEARS[a], q = GEARS[b], f = p.N / (p.N + q.N); return [p.x + (q.x - p.x) * f, p.y + (q.y - p.y) * f]; });
  return (
    <AbsoluteFill style={{background: '#15294a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.36" cy="0.42" r="0.95"><stop offset="0" stopColor="#2f5488" /><stop offset="0.5" stopColor="#1c365f" /><stop offset="1" stopColor="#0d1b34" /></radialGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.36" /><stop offset="0.4" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#3a1000" stopOpacity="0.2" /></linearGradient>
          <radialGradient id="bo" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff3c8" /><stop offset="0.5" stopColor="#d9aa4c" /><stop offset="1" stopColor="#7a5a1f" /></radialGradient>
          <pattern id="ho" width="56" height="56" patternUnits="userSpaceOnUse"><circle cx="28" cy="29.5" r="6" fill="#4d78b0" opacity="0.45" /><circle cx="28" cy="28" r="6" fill="#0b1830" /></pattern>
          <linearGradient id="fa" x1="0" y1="0" x2="1" y2="0"><stop offset="0.4" stopColor="#fff" /><stop offset="0.72" stopColor="#000" /></linearGradient><mask id="fm"><rect width={W} height={H} fill="url(#fa)" /></mask>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><g mask="url(#fm)"><rect width={W} height={H} fill="url(#ho)" opacity={0.75} /></g>
        {GEARS.map((g, i) => <Gear key={i} g={g} t={t} i={i} />)}
        {/* titisan jus di titik taut */}
        {mesh.map(([x, y], j) => Array.from({length: 5}, (_, i) => { const u = (t * 3 + i / 5 + j * 0.13) % 1, vx = ((i * 37 + j * 17) % 11 - 5) * 13, s = Math.sin(u * Math.PI); return <path key={`${j}-${i}`} d="M0 -11C7 -2 8 8 0 9C-8 8 -7 -2 0 -11Z" transform={`translate(${x + vx * u} ${y - 60 * u + 250 * u * u}) scale(${s * (0.8 + (i % 3) * 0.3)})`} fill={['#ffb14a', '#ffe25e', '#d9ef7a', '#ffa04a'][j]} />; }))}
        <rect width={W} height={H} fill="#fff" opacity={0.012 + 0.012 * wave(t, 1)} />
      </svg>
    </AbsoluteFill>
  );
};
