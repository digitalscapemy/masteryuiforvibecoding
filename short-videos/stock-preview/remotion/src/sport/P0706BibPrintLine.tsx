import React from 'react';
import {TAU, useT, W, wave} from '../lib';
import {Box, clamp, ease, fr, G, iso, lerp, pl, seq, Sv} from './P0601StartCorral';

const p = iso(1040, 480, 90), COL = ['#ff6f5c', '#3f9be0', '#ffc247', '#4fc08d'];
/** Bib kosong keluar mesin pencetak isometrik, jatuh tersusun. */
export const P0706BibPrintLine: React.FC = () => {
  const t = useT(), N = 8, tk = t * N + 0.4, k = fr(tk), id = Math.floor(tk) % 4;
  const Bib = ({x, y, z, c, rx = 0}: {x: number; y: number; z: number; c: string; rx?: number}) => { const P = (u: number, v: number) => p(x + u * 1.5, y + v * 1.15, z + rx * Math.sin(Math.PI * u) * 0.25); const s = (v0: number, v1: number, f: string, o = 1) => <path d={pl([...seq(7, (i) => P(i / 6, v0)), ...seq(7, (i) => P(1 - i / 6, v1))])} fill={f} opacity={o} />; return <g><path d={pl([P(0, 1), P(1, 1), [P(1, 1)[0], P(1, 1)[1] + 4], [P(0, 1)[0], P(0, 1)[1] + 4]])} fill="#cfd6dd" />{s(0, 1, '#fff')}{s(0, 0.2, c)}{s(0.88, 1, c, 0.75)}{[[0.07, 0.1], [0.93, 0.1], [0.07, 0.93], [0.93, 0.93]].map(([u, v], i) => { const q = P(u, v); return <ellipse key={i} cx={q[0]} cy={q[1]} rx={4} ry={2.5} fill="#8e9aa6" />; })}</g>; };
  const hgt = 1.5;
  return (
    <Sv>
      <defs><G id="b" a={[0, 0, 1, 1]} s={[[0, '#ffe5df'], [1, '#ffc2b6']]} /></defs>
      <rect width={W} height={1080} fill="url(#b)" />{seq(14, (i) => <g key={i}><path d={pl([p(-14 + i * 2, -8), p(-14 + i * 2, 14)], false)} stroke="#fff" strokeWidth={3} opacity={0.4} /><path d={pl([p(-16, -8 + i * 2), p(16, -8 + i * 2)], false)} stroke="#fff" strokeWidth={3} opacity={0.4} /></g>)}
      <path d={pl([p(-3.6, 2.4), p(0.8, 2.4), p(1.7, 3.1), p(-2.7, 3.1)])} fill="#8c3d33" opacity={0.18} />
      {/* meja + mesin */}
      <Box p={p} a={[-3.6, -0.6, 0]} s={[4.4, 3, 1.1]} c={['#eef2f6', '#a9b5c2', '#cbd4dd']} /><Box p={p} a={[-3.4, -0.4, 1.1]} s={[4, 2.6, 1.5]} c={['#ffffff', '#c9d2dc', '#e4eaf0']} /><Box p={p} a={[-3.1, -0.1, 2.6]} s={[2.1, 2, 0.28]} c={['#ff8f7e', '#c9503f', '#e86a58']} />
      <path d={pl([p(0.6, 0, 1.35), p(0.6, 2, 1.35), p(0.6, 2, 1.95), p(0.6, 0, 1.95)])} fill="#33404e" /><path d={pl([p(-2.9, 2.2, 1.5), p(-0.9, 2.2, 1.5), p(-0.9, 2.2, 2.3), p(-2.9, 2.2, 2.3)])} fill="#33404e" />{COL.map((c, i) => { const q = p(-2.5 + i * 0.42, 2.2, 1.9), h = 12 + 12 * (0.5 + 0.5 * wave(t, 2 + (i % 2), i * 0.3)); return <path key={i} d={`M${q[0] - 9} ${q[1] + 12}l18 10v${-h * 1.6}l-18 -10Z`} fill={c} />; })}{seq(3, (i) => { const q = p(-0.5 + i * 0.3, 2.2, 2.05); return <circle key={i} cx={q[0]} cy={q[1]} r={7} fill={i === Math.floor(tk * 3) % 3 ? '#4fc08d' : '#9aa7b4'} />; })}
      {/* kertas gulung di belakang */}
      {(() => { const c0 = p(-4.9, 2, 1.35), c1 = p(-4.9, -0.1, 1.35), R = 88; return <g><path d={`M${c1[0]} ${c1[1] - R}L${c0[0]} ${c0[1] - R}A${R * 0.6} ${R} 0 0 0 ${c0[0]} ${c0[1] + R}L${c1[0]} ${c1[1] + R}Z`} fill="#e4eaf0" /><ellipse cx={c0[0]} cy={c0[1]} rx={R * 0.62} ry={R} fill="#fff" />{[0.75, 0.55, 0.36].map((q) => <ellipse key={q} cx={c0[0]} cy={c0[1]} rx={R * 0.62 * q} ry={R * q} fill="none" stroke="#cbd4dd" strokeWidth={4} />)}<ellipse cx={c0[0]} cy={c0[1]} rx={R * 0.14} ry={R * 0.22} fill="#8e9aa6" /><path d={`M${c0[0]} ${c0[1]}l${Math.cos(TAU * t * 4) * R * 0.5} ${Math.sin(TAU * t * 4) * R * 0.8}`} stroke="#ff8f7e" strokeWidth={6} /></g>; })()}
      {/* palet timbunan */}
      <Box p={p} a={[2.5, 0, 0]} s={[2.1, 2, 0.35]} c={['#e8b987', '#a97746', '#c8935c']} />
      {seq(12, (i) => <Bib key={i} x={2.75 + 0.05 * Math.sin(i * 2.4)} y={0.42 + 0.05 * Math.cos(i * 1.7)} z={0.4 + i * 0.07 - (k > 0.0 ? 0.07 * (1 - clamp((k - 0.9) / 0.1) * 0) * 0 : 0)} c={COL[(i + id + 8) % 4]} />)}
      {/* bib keluar: meluncur, kemudian jatuh */}
      {(() => { const s1 = clamp(k / 0.5), s2 = clamp((k - 0.5) / 0.5), x = lerp(-0.9, 1.5, ease(s1)) + 1.25 * ease(s2), z = hgt - 0.1 - (hgt - 0.1 - 1.24) * s2 * s2 + 0.35 * Math.sin(Math.PI * s2), clip = s1 < 1; return <g>{clip && <clipPath id="q"><path d={pl([p(0.6, -6, 1.4), p(0.6, 8, 1.4), p(12, 8, 1.4), p(12, -6, 1.4)])} /></clipPath>}<g clipPath={clip ? 'url(#q)' : undefined}><Bib x={x} y={0.42} z={z} c={COL[(id + 12 + 8) % 4]} rx={0.5 * Math.sin(Math.PI * s2)} /></g></g>; })()}
      {/* kotak di kiri bawah */}
      {[[-2.4, 5.2, 0], [-0.7, 5.2, 0], [-1.6, 5.2, 1]].map(([x, y, z], i) => <g key={i}><Box p={p} a={[x, y, z]} s={[1.5, 1.3, 0.95]} c={['#f0c795', '#b98450', '#d6a069']} /><path d={pl([p(x + 0.6, y, z + 0.95), p(x + 0.9, y, z + 0.95), p(x + 0.9, y + 1.3, z + 0.95), p(x + 0.6, y + 1.3, z + 0.95)])} fill="#fff" opacity={0.55} /></g>)}
    </Sv>
  );
};
