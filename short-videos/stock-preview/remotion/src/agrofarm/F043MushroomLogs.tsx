import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Low-poly: cendawan tiram membesar secara timelapse pada bongkah kayu dalam rumah cendawan; rumpun bergilir tumbuh dan susut. */
const sm = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * Math.min(1, Math.max(0, k)))).join(',')})`;
const NF = 11;
/** Jejaring kipas topi: gelang x sudut, dengan gangguan tetap. */
const CAPS = Array.from({length: 6}, (_, s) => { const r = mulberry32(430 + s); return {j: Array.from({length: 4 * (NF + 1)}, () => [(r() - 0.5) * 0.12, (r() - 0.5) * 0.16, r()]), b: r()}; });
const Cap: React.FC<{v: number; g: number; f: number}> = ({v, g, f}) => {
  // g pertumbuhan 0..1; topi kipas menghadap atas-hadapan
  const c = CAPS[v], R = 30 + 118 * g, sq = 0.72 + 0.1 * g, P = (ring: number, i: number): [number, number, number] => { const q = [0.12, 0.45, 0.8, 1][ring], j = c.j[ring * (NF + 1) + i], a = Math.PI * (1.06 - 1.12 * (i / NF)) + j[1] * (ring ? 0.6 : 0), rr = R * q * (1 + j[0] * (ring === 3 ? 1.5 : 1)), dome = Math.sin(q * 1.9) * 34 * g; return [rr * Math.cos(a), -rr * sq * Math.sin(a) * 1.0 - dome * 0.6 + (ring === 3 ? 7 * g : 0), j[2]]; };
  const tri: React.ReactNode[] = []; const col = (a: [number, number, number], b: [number, number, number], d: [number, number, number], ring: number, i: number) => { const x = (a[0] + b[0] + d[0]) / 3 / R, y = (a[1] + b[1] + d[1]) / 3 / R, l = 0.16 + [0.1, 0.36, 0.72][ring] - x * 0.3 + (d[2] - 0.5) * 0.26; void y; return mix(f ? [70, 80, 108] : [110, 92, 92], [248, 232, 212], l + (i % 2 ? 0.05 : -0.03)); };
  for (let ring = 0; ring < 3; ring++) for (let i = 0; i < NF; i++) { const a = P(ring, i), b = P(ring, i + 1), d = P(ring + 1, i), e = P(ring + 1, i + 1); for (const [p, q, s, k] of [[a, d, e, 0], [a, e, b, 1]] as const) { const cc = col(p, q, s, ring, i + k); tri.push(<path key={`${ring}-${i}-${k}`} d={`M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}L${s[0].toFixed(1)} ${s[1].toFixed(1)}Z`} fill={cc} stroke={cc} strokeWidth={1} />); } }
  const rim = Array.from({length: NF + 1}, (_, i) => P(3, i)), sx = 22 + 20 * g, L = 26 * g + 10;
  return <g>
    <ellipse cx={8} cy={-R * 0.12} rx={R * 1.16} ry={R * 0.86} fill="#141a2a" opacity={0.32} />
    {/* insang + batang */}
    <path d={`M${rim[0][0]} ${rim[0][1]}L${rim[0][0] * 0.72} ${22 * g}L${-sx} ${30 * g}L${-sx * 0.7} ${L + 10}L${sx * 0.7} ${L + 14}L${sx} ${30 * g}L${rim[NF][0] * 0.72} ${22 * g}L${rim[NF][0]} ${rim[NF][1]}L0 ${-8 * g}Z`} fill="#d9cdbd" /><path d={`M0 ${-8 * g}L${sx * 0.2} ${L + 12}L${sx * 0.7} ${L + 14}L${sx} ${30 * g}L${rim[NF][0] * 0.72} ${22 * g}L${rim[NF][0]} ${rim[NF][1]}Z`} fill="#a79fa6" />
    {Array.from({length: 11}, (_, i) => { const k = (i - 5) / 6.2; return <path key={i} d={`M${rim[k < 0 ? 0 : NF][0] * Math.abs(k)} ${2 * g}L${k * sx * 1.1} ${30 * g}`} stroke="#fff8ec" strokeWidth={2.600} opacity={0.6} />; })}{tri}<path d={`M${rim.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')}`} stroke="#fffaf0" strokeWidth={4} fill="none" strokeLinejoin="round" /></g>;
};
type M = {x: number; y: number; s: number; r: number; v: number; o: number; f: number};
const CL = (() => { const r = mulberry32(431), o: {x: number; y: number; p: number; m: M[]}[] = []; for (const [cx, cy, p, n, sc] of [[330, 760, 0, 7, 1], [760, 690, 0.36, 8, 1.1], [1190, 770, 0.7, 7, 1], [1600, 700, 0.18, 8, 1.080], [560, 930, 0.55, 5, 0.86], [1420, 940, 0.86, 5, 0.86]] as const) o.push({x: cx, y: cy, p, m: Array.from({length: n}, (_, i) => { const row = i < n * 0.4 ? 0 : i < n * 0.75 ? 1 : 2; return {x: (r() - 0.5) * 60 + ((i * 97) % 260) - 130, y: -38 + row * 52 + r() * 16, s: sc * (0.6 + r() * 0.34), r: (r() - 0.5) * 34, v: Math.floor(r() * 6), o: r() * 0.12 + row * 0.04, f: Math.floor(r() * 2)}; }).sort((a, b) => a.y - b.y)}); return o; })();
const facet = (seed: number, x0: number, y0: number, w: number, h: number, nx: number, ny: number, a: number[], b: number[], lit: (u: number, v: number) => number) => { const r = mulberry32(seed), P = Array.from({length: (nx + 1) * (ny + 1)}, (_, i) => { const u = (i % (nx + 1)) / nx, v = Math.floor(i / (nx + 1)) / ny, e = u > 0 && u < 1, q = v > 0 && v < 1; return [x0 + (u + (e ? (r() - 0.5) * 0.6 / nx : 0)) * w, y0 + (v + (q ? (r() - 0.5) * 0.6 / ny : 0)) * h, r()]; }); const o: {d: string; c: string}[] = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const k = j * (nx + 1) + i, A = P[k], B = P[k + 1], C = P[k + nx + 1], D = P[k + nx + 2]; for (const t3 of [[A, B, C], [B, D, C]]) o.push({d: `M${t3.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')}Z`, c: mix(a, b, lit((i + 0.5) / nx, (j + 0.5) / ny) + (t3[2][2] - 0.5) * 0.3)}); } return o; };
const WALL = facet(1, -20, -20, W + 40, 700, 16, 6, [34, 48, 70], [128, 158, 176], (u, v) => 0.95 - Math.hypot(u - 0.45, (v - 0.1) * 0.8) * 1.3);
const FLOOR = facet(2, -20, 900, W + 40, 220, 18, 3, [28, 34, 48], [92, 96, 104], (u, v) => 0.6 - Math.abs(u - 0.48) - v * 0.3);
const LOGS = [[60, 760, 560, 178, 3], [500, 700, 560, 196, 4], [930, 770, 560, 178, 5], [1350, 706, 560, 196, 6], [300, 910, 540, 160, 7], [1140, 920, 560, 160, 8]].map(([x, y, w, h, s]) => ({x, y, w, h, f: facet(s * 11, x, y, w, h, 11, 4, [52, 36, 34], [186, 134, 96], (_, v) => 1.0 - v * 1.05)}));

export const F043MushroomLogs: React.FC = () => {
  const t = useT();
  const cluster = (c: typeof CL[number], i: number) => <g key={'c' + i} transform={`translate(${c.x} ${c.y + 30})`}>{c.m.map((m, k) => { const u = (((t - c.p - m.o) % 1) + 1) % 1, g = sm(0.02, 0.52, u) * (1 - sm(0.84, 0.99, u)); return g < 0.02 ? null : <g key={k} transform={`translate(${m.x * (0.75 + 0.25 * g)} ${m.y + 40 * (1 - g)}) rotate(${m.r + 1.500 * wave(t, 2, k * 0.2)}) scale(${m.s * Math.min(1, g * 4)})`}><Cap v={m.v} g={g} f={m.f} /></g>; })}</g>;
  const log = (l: typeof LOGS[number], i: number) => <g key={'l' + i}><path d={`M${l.x - 20} ${l.y + l.h}L${l.x + l.w + 30} ${l.y + l.h}L${l.x + l.w - 30} ${l.y + l.h + 34}L${l.x + 30} ${l.y + l.h + 34}Z`} fill="#10141f" opacity={0.55} />{l.f.map((f, k) => <path key={k} d={f.d} fill={f.c} stroke={f.c} strokeWidth={1} />)}<path d={`M${l.x} ${l.y}L${l.x - 46} ${l.y + 40}L${l.x - 52} ${l.y + l.h - 44}L${l.x} ${l.y + l.h}Z`} fill="#c99a6c" /><path d={`M${l.x} ${l.y + l.h * 0.5}L${l.x} ${l.y + l.h}L${l.x - 52} ${l.y + l.h - 44}Z`} fill="#8f6444" /><path d={`M${l.x - 8} ${l.y + 40}L${l.x - 32} ${l.y + 60}L${l.x - 34} ${l.y + l.h - 60}L${l.x - 8} ${l.y + l.h - 40}Z`} fill="#e3bd8c" /></g>;
  return (
    <AbsoluteFill style={{background: '#22304a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="f43l"><stop offset="0" stopColor="#fff1cf" stopOpacity="0.75" /><stop offset="1" stopColor="#fff1cf" stopOpacity="0" /></radialGradient><linearGradient id="f43b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dfeaf2" stopOpacity="0.4" /><stop offset="1" stopColor="#dfeaf2" stopOpacity="0" /></linearGradient></defs>
        {WALL.map((f, i) => <path key={i} d={f.d} fill={f.c} stroke={f.c} strokeWidth={1.500} />)}
        <circle cx={880} cy={60} r={620} fill="url(#f43l)" opacity={0.6 + 0.08 * wave(t, 1)} />
        {/* bumbung berangka + tingkap */}
        <path d="M-20 120L960 -120L1940 120V70L960 -170L-20 70Z" fill="#1c2436" /><path d="M700 60L960 0L1220 60V190L700 190Z" fill="#dfeef2" /><path d="M700 60L960 0V190H700Z" fill="#c4dce6" /><path d="M694 54L960 -8L1226 54V196H694ZM960 0V190M700 126H1220" stroke="#1c2436" strokeWidth={13} fill="none" />
        {[-1, 0, 1].map((i) => <path key={i} d={`M${860 + i * 150} 190h190l${i * 210 + 90 + 36 * wave(t, 1, 0.3 * i)} 800h-520Z`} fill="url(#f43b)" opacity={0.42} />)}
        {FLOOR.map((f, i) => <path key={i} d={f.d} fill={f.c} stroke={f.c} strokeWidth={1.500} />)}
        {LOGS.slice(0, 4).map(log)}{CL.slice(0, 4).map(cluster)}{LOGS.slice(4).map((l, i) => log(l, i + 4))}{CL.slice(4).map((c, i) => cluster(c, i + 4))}
        {/* spora + titis kabus: segi tiga kecil */}
        {Array.from({length: 70}, (_, i) => { const u = ((1 + (i % 2)) * t + i * 0.137) % 1, x = ((i * 277) % W) + 60 * Math.sin(TAU * (u + i * 0.13)), y = 860 - 760 * u, s = (4 + (i % 4) * 2.500) * Math.sin(Math.PI * u); return <path key={i} transform={`translate(${x} ${y}) rotate(${360 * u + i * 40})`} d={`M0 ${-s}L${s} ${s * 0.7}L${-s} ${s * 0.6}Z`} fill={i % 3 ? '#f7ecd8' : '#bcd3e0'} opacity={0.62} />; })}
      </svg>
    </AbsoluteFill>
  );
};
