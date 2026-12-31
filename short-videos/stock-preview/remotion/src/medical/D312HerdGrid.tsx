import React from 'react';
import {H, mulberry32, useT, W} from '../lib';

/** Visual data: gelombang jangkitan merambat di medan nod dan terpesong oleh kelompok nod berperisai (heksagon hijau). */
const r = mulberry32(312);
const SX = 58, SY = 50.2, NX = 34, NY = 22;
type Nd = {x: number; y: number; im: boolean; d: number; i: number};
const N: Nd[] = [];
for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const x = i * SX + (j % 2) * SX / 2 - 6, y = j * SY + 12, dens = 0.1 + 0.62 * Math.max(0, Math.min(1, (x - 620) / 560)); N.push({x, y, im: r() < dens, d: 1e9, i: N.length}); }
const id = (i: number, j: number) => (i < 0 || j < 0 || i >= NX || j >= NY ? -1 : j * NX + i);
const nb = (k: number) => { const j = Math.floor(k / NX), i = k % NX, o = j % 2; return [id(i - 1, j), id(i + 1, j), id(i - 1 + o, j - 1), id(i + o, j - 1), id(i - 1 + o, j + 1), id(i + o, j + 1)].filter((q) => q >= 0); };
const S0 = id(13, 11); for (let j = 9; j < 14; j++) for (let i = 11; i < 16; i++) N[id(i, j)].im = false;
N[S0].d = 0; { const Q = [S0]; const lim: number[] = []; while (Q.length) { const k = Q.shift()!; nb(k).forEach((q) => { if (!N[q].im && N[q].d > 1e8) { N[q].d = N[k].d + 1; Q.push(q); } else if (N[q].im) lim.push(q); }); } }
const MAX = 21;
const EDG: [Nd, Nd][] = []; N.forEach((n) => nb(n.i).forEach((q) => { if (q > n.i) EDG.push([n, N[q]]); }));
const base = EDG.map(([a, b]) => `M${a.x} ${a.y}L${b.x} ${b.y}`).join('');
const HX = (s: number) => Array.from({length: 6}, (_, k) => `${(Math.sin((k * Math.PI) / 3) * s).toFixed(1)},${(-Math.cos((k * Math.PI) / 3) * s).toFixed(1)}`).join(' ');
const H1 = HX(23), H2 = HX(12);
const SM = (u: number) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };

export const D312HerdGrid: React.FC = () => {
  const t = useT(), front = t * 30;
  // setiap nod: dijangkiti bila front lalu, pulih selepas 7 unit; fasa berkala
  const inf = (d: number) => { if (d > MAX) return 0; return SM((front - d) / 1.4) * (1 - SM((front - d - 5.5) / 3)); };
  const lines = new Map<number, string>();
  EDG.forEach(([a, b]) => { const v = Math.min(inf(a.d), inf(b.d)); if (v > 0.12) { const k = Math.round(v * 4); lines.set(k, (lines.get(k) ?? '') + `M${a.x} ${a.y}L${b.x} ${b.y}`); } });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="a" cx="0.4" cy="0.5" r="0.85"><stop offset="0" stopColor="#1b2c5c" /><stop offset="1" stopColor="#0a1230" /></radialGradient>
        <radialGradient id="g"><stop offset="0" stopColor="#ff5a4d" stopOpacity="0.65" /><stop offset="1" stopColor="#ff5a4d" stopOpacity="0" /></radialGradient>
        <linearGradient id="f"><stop offset="0" stopColor="#0a1230" stopOpacity="0.96" /><stop offset="0.2" stopColor="#0a1230" stopOpacity="0.8" /><stop offset="0.36" stopColor="#0a1230" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#a)" />
      <path d={base} stroke="#38508f" strokeWidth={2} opacity={0.5} />
      {[...lines].map(([k, d]) => <path key={k} d={d} stroke="#ff6a57" strokeWidth={5} opacity={k / 4} />)}
      {N.map((n) => {
        if (n.im) { const hit = Math.max(0, ...nb(n.i).map((q) => inf(N[q].d))); return <g key={n.i} transform={`translate(${n.x} ${n.y}) scale(${1 + 0.24 * hit})`}><polygon points={H1} fill="#123c48" stroke={hit > 0.1 ? '#7dffc9' : '#2fae8a'} strokeWidth={3 + 3 * hit} /><polygon points={H2} fill={hit > 0.1 ? '#a6ffdc' : '#2fae8a'} /></g>; }
        const v = inf(n.d);
        return <g key={n.i} transform={`translate(${n.x} ${n.y})`}>{v > 0.05 && <circle r={44 * v} fill="url(#g)" />}<circle r={9 + 6 * v} fill={v > 0.02 ? `rgb(${Math.round(142 + 113 * v)},${Math.round(163 - 73 * v)},${Math.round(214 - 137 * v)})` : '#8ea3d6'} /></g>;
      })}
      <rect width={W} height={H} fill="url(#f)" />
    </svg>
  );
};
