import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {cam, clamp, fr, G, lerp, mix, pl, seq, Sv} from './P0601StartCorral';

const C = cam({y: 1.7, f: 860, cy: 640}), r = mulberry32(231);
const PR = (z: number, j: number) => seq(15, (k) => { const a = Math.PI * (1.06 - (k / 14) * 1.12), q = 1 + 0.09 * Math.sin(k * 2.3 + j * 1.7) + 0.05 * Math.sin(k * 5.1 + j); return [Math.cos(a) * 6.4 * q, Math.max(-0.05, Math.sin(a) * 7.2 * q), z]; });
const Z = seq(12, (j) => 2.2 * 1.36 ** j), RS = Z.map((z, j) => PR(z, j));
const FAC = RS.slice(0, -1).flatMap((a, j) => seq(14, (k) => { const b = RS[j + 1], m = 0.5 + 0.5 * Math.cos(((k - 3.5) / 14) * TAU), d = j / 11; return {p: pl([a[k], a[k + 1], b[k + 1], b[k]].map(([x, y, z]) => C(x, y, z))), c: mix(mix('#3a3134', '#c9a27c', m * 0.45 + r() * 0.35), '#ffcf8e', d * 0.35), j}; })).reverse();
const CRY = seq(60, () => { const a = (r() * 0.9 + 0.05) * Math.PI, z = 3 + r() * 30; return {p: C(Math.cos(a) * 5.9, Math.sin(a) * 6.6, z), o: r(), s: r()}; });
/** Dewan lombong garam bawah tanah dengan lampu laluan berlari. */
export const P0641SaltMineRun: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#171013">
      <defs><G id="e" r s={[[0, '#fff1cf', 1], [0.2, '#ffcf82', 0.75], [1, '#ff9a3c', 0]]} /><G id="v" r a={[0.5, 0.58, 0.72]} s={[[0.25, '#0c0709', 0], [1, '#0c0709', 0.88]]} /><G id="fl" s={[[0, '#e8c194'], [0.3, '#8f6b56'], [1, '#2c2023']]} /><G id="lp" r s={[[0, '#ffe3ab', 0.85], [1, '#ffab4a', 0]]} /></defs>
      {FAC.map((f, i) => <path key={i} d={f.p} fill={f.c} stroke={f.c} strokeWidth={1} />)}
      {FAC.filter((_, i) => i % 3 === 0).map((f, i) => <path key={i} d={f.p} fill="none" stroke="#fff3dc" strokeWidth={1.5} opacity={0.12} />)}
      <path d={pl([C(-6.5, 0, 48), C(6.5, 0, 48), C(6.5, 0, 1.6), C(-6.5, 0, 1.6)])} fill="url(#fl)" /><path d={pl([C(-1.6, 0.01, 48), C(1.6, 0.01, 48), C(1.6, 0.01, 1.6), C(-1.6, 0.01, 1.6)])} fill="#f3e2c8" opacity={0.28} />
      <circle cx={960} cy={625} r={330 + 14 * wave(t, 2)} fill="url(#e)" />
      {/* anak panah cahaya di lantai */}
      {seq(9, (i) => { const z = lerp(2.4, 34, 1 - fr(i / 9 + t * 1)), o = clamp((34 - z) / 10) * clamp((z - 2.2) / 1); return <path key={i} d={pl([C(-0.9, 0.02, z), C(0, 0.02, z + 0.9), C(0.9, 0.02, z), C(0.9, 0.02, z + 0.45), C(0, 0.02, z + 1.35), C(-0.9, 0.02, z + 0.45)])} fill="#ffc15c" opacity={o * 0.85} />; })}
      {/* tali lampu kedua sisi */}
      {[-1, 1].map((d) => { const P = (z: number, y: number) => C(d * 4.9, y, z), zs = [3.2, 5.2, 8, 12, 18, 27]; return <g key={d}>{zs.slice(1).map((z, i) => { const a = zs[i], n = 9; return <g key={i}><path d={pl(seq(n, (k) => P(lerp(a, z, k / (n - 1)), 3.6 - 0.9 * 4 * (k / (n - 1)) * (1 - k / (n - 1)))), false)} stroke="#2b1a17" strokeWidth={Math.max(2, P(a, 0)[2] * 0.03)} fill="none" />{seq(n - 1, (k) => { const u = k / (n - 1), q = P(lerp(a, z, u), 3.6 - 0.9 * 4 * u * (1 - u) - 0.1), on = 0.35 + 0.65 * Math.max(0, Math.sin(TAU * (2 * t - (i * 8 + k) / 10))) ** 2; return <g key={k}><circle cx={q[0]} cy={q[1]} r={q[2] * 0.42} fill="url(#lp)" opacity={on * 0.75} /><circle cx={q[0]} cy={q[1]} r={q[2] * 0.07} fill={mix('#ffb55a', '#fffbe9', on)} /></g>; })}</g>; }).reverse()}{zs.map((z, i) => { const q = P(z, 0), e = P(z, 3.7); return <path key={i} d={`M${q[0]} ${q[1]}L${e[0]} ${e[1]}`} stroke="#3a241d" strokeWidth={Math.max(2, q[2] * 0.09)} />; })}</g>; })}
      {/* chandelier garam */}
      {[7, 15].reverse().map((z, k) => { const c = C(0, 5.3, z), s = c[2], a = 0.05 * wave(t, 1, k * 0.3); return <g key={k} transform={`rotate(${a * 57} ${c[0]} ${C(0, 7.2, z)[1]})`}><path d={`M${c[0]} ${C(0, 7.3, z)[1]}V${c[1]}`} stroke="#2b1a17" strokeWidth={s * 0.05} /><circle cx={c[0]} cy={c[1]} r={s * 1.9} fill="url(#lp)" opacity={0.55} />{[1.15, 0.72].map((R, j) => <g key={j}><ellipse cx={c[0]} cy={c[1] + j * s * 0.5} rx={s * R} ry={s * R * 0.2} fill="none" stroke="#8d5f3d" strokeWidth={s * 0.07} />{seq(12, (i) => { const q = (i / 12) * TAU + t * TAU / 12, x = c[0] + Math.cos(q) * s * R, y = c[1] + j * s * 0.5 + Math.sin(q) * s * R * 0.2; return <g key={i}><path d={`M${x} ${y}l${s * 0.05} ${s * 0.16}l${-s * 0.05} ${s * 0.2}l${-s * 0.05} ${-s * 0.2}Z`} fill="#fff" opacity={0.8} /><circle cx={x} cy={y - s * 0.06} r={s * 0.055} fill="#fff6d8" /></g>; })}</g>)}</g>; })}
      {CRY.map((c, i) => { const k = Math.max(0, wave(t, 2 + (i % 3), c.o)) ** 4, s = (4 + c.s * 9) * k + 1.5; return <path key={i} d={`M${c.p[0]} ${c.p[1] - s * 1.6}L${c.p[0] + s * 0.3} ${c.p[1]}L${c.p[0]} ${c.p[1] + s * 1.6}L${c.p[0] - s * 0.3} ${c.p[1]}ZM${c.p[0] - s * 1.6} ${c.p[1]}L${c.p[0]} ${c.p[1] - s * 0.3}L${c.p[0] + s * 1.6} ${c.p[1]}L${c.p[0]} ${c.p[1] + s * 0.3}Z`} fill="#fff8e6" opacity={0.3 + 0.7 * k} />; })}
      <rect width={W} height={H} fill="url(#v)" />
    </Sv>
  );
};
