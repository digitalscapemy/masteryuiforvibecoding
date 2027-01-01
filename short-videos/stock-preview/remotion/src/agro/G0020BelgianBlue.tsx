import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Low-poly 3D dikira sendiri: lembu Belgian Blue berotot berputar 360 atas alas bercahaya. */
type V = number[];
/** Jejaring gelung sepanjang garis tengah: [x,y,z,rA,rB] dengan rA arah tegak, rB arah sisi; seg = bilangan sisi. */
export const loft = (p: V[], seg: number, col: (u: number, a: number) => string, ref: V = [0, 0, 1], bump?: (i: number, j: number) => number) => {
  const cr = (a: V, b: V) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nm = (a: V) => { const m = Math.hypot(...a) || 1; return a.map((v) => v / m); };
  const rings = p.map((q, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], T = nm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), U = nm(cr(ref, T)), Z = cr(T, U); return Array.from({length: seg}, (_, j) => { const an = (j / seg) * TAU, k = bump ? bump(i, j) : 1, c = Math.cos(an) * q[3] * k, s = Math.sin(an) * q[4] * k; return [q[0] + U[0] * c + Z[0] * s, q[1] + U[1] * c + Z[1] * s, q[2] + U[2] * c + Z[2] * s]; }); });
  const F: {v: V[]; c: string}[] = [];
  for (let i = 0; i < p.length - 1; i++) for (let j = 0; j < seg; j++) { const A = rings[i][j], B = rings[i][(j + 1) % seg], C = rings[i + 1][j], D = rings[i + 1][(j + 1) % seg], c = col(i / (p.length - 1), j / seg); F.push({v: [A, B, C], c}, {v: [B, D, C], c}); }
  F.push({v: rings[0], c: col(0, 0)}, {v: rings[p.length - 1], c: col(1, 0)});
  return F;
};
/** Putar, susun ikut kedalaman, teduh. Pulangkan poligon SVG sedia lukis. */
export const shade = (F: {v: V[]; c: string}[], ay: number, ax: number, s: number, cx: number, cy: number, L: V = [-0.45, 0.75, 0.5], rim = '#bfe4ff') => F.map((f) => { const v = f.v.map((q) => rot(q, ay, ax)), a = v[0], b = v[1], c = v[2], n = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])], m = Math.hypot(...n) || 1, z = v.reduce((q, w) => q + w[2], 0) / v.length, sg = n[2] < 0 ? -1 : 1, l = ((n[0] * L[0] + n[1] * L[1] + n[2] * L[2]) / m) * sg, r = 1 - Math.abs(n[2] / m); return {z, c: l > 0 ? mix(mix(f.c, '#0d1626', 0.42), mix(f.c, '#ffffff', 0.3), l) : mix(mix(f.c, '#0d1626', 0.42), mix('#0d1626', rim, r * r * 0.5), -l), d: 'M' + v.map((q) => `${(cx + q[0] * s).toFixed(1)} ${(cy - q[1] * s).toFixed(1)}`).join('L') + 'Z'}; }).sort((a, b) => a.z - b.z);
const blotch = (u: number, a: number, k: number) => Math.sin(u * 9 + k) * Math.cos(a * TAU * 2 + k * 2) > 0.25 ? '#4f6f92' : '#dfe7ee';
const leg = (x: number, z: number, h: boolean) => loft([[x, 0.5, z, h ? 0.42 : 0.3, 0.2], [x + (h ? -0.06 : 0.04), 0.05, z * 1.05, h ? 0.3 : 0.2, 0.17], [x + (h ? -0.14 : 0), -0.3, z, 0.12, 0.11], [x + (h ? -0.06 : 0), -0.66, z, 0.09, 0.09], [x, -0.86, z, 0.12, 0.11], [x + 0.03, -1, z, 0.14, 0.12]], 7, (u) => u > 0.82 ? '#3a3f4a' : u < 0.3 ? '#7f9bb8' : '#dfe7ee', [0, 0, 1]);
const COW = [
  ...loft([[-1.42, 0.62, 0, 0.2, 0.2], [-1.3, 0.6, 0, 0.5, 0.48], [-1, 0.56, 0, 0.6, 0.58], [-0.6, 0.55, 0, 0.5, 0.46], [-0.1, 0.5, 0, 0.55, 0.47], [0.4, 0.52, 0, 0.58, 0.5], [0.75, 0.62, 0, 0.58, 0.48], [1.05, 0.78, 0, 0.42, 0.32], [1.3, 0.96, 0, 0.32, 0.22]], 11, (u, a) => blotch(u, a, 1.3), [0, 0, 1], (i, j) => 1 + 0.06 * Math.sin(i * 2.1 + j * 1.7)),
  ...loft([[1.22, 1.06, 0, 0.26, 0.2], [1.42, 1.12, 0, 0.27, 0.23], [1.64, 0.98, 0, 0.21, 0.18], [1.84, 0.82, 0, 0.16, 0.15], [1.94, 0.74, 0, 0.14, 0.14]], 8, (u) => u > 0.7 ? '#3f4654' : '#dfe7ee'),
  ...leg(-1.05, 0.34, true), ...leg(-1.05, -0.34, true), ...leg(0.72, 0.3, false), ...leg(0.72, -0.3, false),
  ...[1, -1].flatMap((s) => [...loft([[1.36, 1.26, s * 0.18, 0.06, 0.06], [1.34, 1.38, s * 0.3, 0.045, 0.045], [1.4, 1.5, s * 0.3, 0.01, 0.01]], 5, () => '#f3e3bd', [1, 0, 0]), ...loft([[1.3, 1.16, s * 0.2, 0.05, 0.09], [1.24, 1.15, s * 0.36, 0.03, 0.12], [1.2, 1.1, s * 0.52, 0.01, 0.03]], 5, () => '#4f6f92', [1, 0, 0]), ...loft([[1.54, 1.12, s * 0.2, 0.05, 0.02], [1.57, 1.1, s * 0.225, 0.03, 0.02]], 6, () => '#0b0f18', [0, 1, 0])]),
  ...loft([[-1.44, 0.95, 0, 0.05, 0.05], [-1.58, 0.6, 0, 0.035, 0.035], [-1.56, 0.1, 0, 0.03, 0.03], [-1.58, -0.14, 0, 0.09, 0.07], [-1.57, -0.34, 0, 0.02, 0.02]], 5, (u) => u > 0.6 ? '#4f6f92' : '#dfe7ee'),
];
export const G0020BelgianBlue: React.FC = () => {
  const t = useT(), P = shade(COW, t * TAU + 0.5, 0.16, 310, 1210, 610);
  return (
    <AbsoluteFill style={{background: '#101a2c'}}><Svg>
      <defs>{rg('b', [[0, '#3b6a96'], [0.5, '#1d3453'], [1, '#0c1422']], 0.63, 0.45, 0.65)}{rg('pl', [[0, '#9fd2f5', 0.5], [0.6, '#4f8fc0', 0.25], [1, '#4f8fc0', 0]])}</defs>
      <rect width={W} height={H} fill="url(#b)" />{R(3, 40, (r, i) => { const x = r() * W, y = r() * 900, s = 50 + r() * 130, q = r(); return <path key={i} d={`M${x} ${y}l${s} ${s * (q - 0.5)}l${-s * 0.4} ${s * 0.8}Z`} fill={q > 0.5 ? '#8fc4ea' : '#05101f'} opacity={0.03 + 0.05 * (0.5 + 0.5 * wave(t, 1, q))} />; })}
      <ellipse cx={1210} cy={940} rx={690} ry={130} fill="url(#pl)" />{[0, 1, 2].map((i) => <ellipse key={i} cx={1210} cy={940} rx={560 - i * 70} ry={104 - i * 14} fill={i ? 'none' : '#1a2f4c'} stroke="#8fc4ea" strokeWidth={4 - i} opacity={0.7 - i * 0.2} strokeDasharray={i === 1 ? '40 26' : undefined} strokeDashoffset={-t * 66 * 8} />)}<ellipse cx={1210} cy={936} rx={430} ry={62} fill="#050a14" opacity={0.5} />
      {P.map((f, i) => <path key={i} d={f.d} fill={f.c} stroke={f.c} strokeWidth={1.2} strokeLinejoin="round" />)}
    </Svg></AbsoluteFill>
  );
};
