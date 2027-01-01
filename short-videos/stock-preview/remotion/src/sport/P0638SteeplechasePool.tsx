import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {cam, fr, G, lerp, pl, seq, Sv} from './P0601StartCorral';

const C = cam({x: -4.6, y: 4.6, z: -8.2, yaw: 0.42, pitch: 0.34, f: 1620, cy: 420}), r = mulberry32(201);
const Y = (z: number) => -0.7 * (1 - z / 3.66), DR = seq(26, () => ({x: (r() - 0.5) * 3, z: 0.5 + r() * 2, v: 0.8 + r() * 1.3, vx: (r() - 0.5) * 1.6, vz: (r() - 0.5) * 1.6, p: r() * 0.1}));
/** Kolam lompat air halangan: palang, riak, percikan berkala. */
export const P0638SteeplechasePool: React.FC = () => {
  const t = useT(), q = (x: number, y: number, z: number) => C(x, y, z), hw = 1.83, wl = -0.06;
  const poly = (a: number[][], f: string, o = 1) => <path d={pl(a.map(([x, y, z]) => q(x, y, z)))} fill={f} opacity={o} />;
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#9fd3ec'], [0.5, '#e9f5f4']]} /><G id="w" a={[0, 0, 1, 1]} s={[[0, '#1e86b8'], [0.6, '#4fc0dc'], [1, '#a6e6ec']]} /><G id="tr" s={[[0, '#d27a5a'], [1, '#b2472f']]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />
      {poly([[-60, 0, 70], [90, 0, 70], [90, 0, 24], [-60, 0, 24]], '#7cb872')}{seq(46, (i) => { const b = q(-40 + i * 2.6, 0, 46), s = b[2]; return <g key={i}><circle cx={b[0]} cy={b[1] - s * (1.6 + (i % 3) * 0.3)} r={s * (1.9 + (i % 4) * 0.3)} fill={i % 2 ? '#4f9a63' : '#5fab6f'} /></g>; })}
      {poly([[-60, 0, 46], [90, 0, 46], [90, 0, -5.5], [-60, 0, -5.5]], '#8cc77c')}
      {poly([[-8, 0, 60], [6.5, 0, 60], [6.5, 0, -7.8], [-8, 0, -7.8]], 'url(#tr)')}
      {[-8, -5.8, -3.9, 3.9, 6.4].map((x) => <React.Fragment key={x}>{poly([[x, 0.01, 60], [x + 0.1, 0.01, 60], [x + 0.1, 0.01, -7.6], [x, 0.01, -7.6]], '#fff6ee', 0.85)}</React.Fragment>)}
      {seq(8, (i) => { const u = fr(t + i / 8), z = lerp(46, 6, u); return <React.Fragment key={i}>{poly([[-0.5, 0.01, z], [0, 0.01, z - 1.1], [0.5, 0.01, z], [0.5, 0.01, z - 0.4], [0, 0.01, z - 1.5], [-0.5, 0.01, z - 0.4]], '#fff', Math.sin(Math.PI * u) * 0.5)}</React.Fragment>; })}
      {/* kolam: dinding, lantai condong, air */}
      {poly([[-hw - 0.16, 0.02, -0.1], [hw + 0.16, 0.02, -0.1], [hw + 0.16, 0.02, 3.86], [-hw - 0.16, 0.02, 3.86]], '#f3f0ea')}
      {poly([[-hw, 0, 3.66], [hw, 0, 3.66], [hw, 0, 0], [-hw, 0, 0]], '#2b6f92')}{poly([[hw, Y(0) * 0.4, 0], [hw, 0, 0], [hw, 0, 3.66]], '#c9dfe6')}{poly([[-hw, wl, 3.35], [hw, wl, 3.35], [hw, wl, 0], [-hw, wl, 0]], 'url(#w)', 0.94)}
      {seq(14, (i) => { const z = 0.15 + i * 0.235, n = 16; return <path key={i} d={pl(seq(n, (k) => { const x = -hw + 0.06 + (k / (n - 1)) * (2 * hw - 0.12); return q(x, wl + 0.02 * Math.sin(TAU * (x * 0.5 + 2 * t + i * 0.31)), z + 0.05 * Math.sin(TAU * (x * 0.7 - 3 * t + i * 0.2))); }), false)} stroke={i % 3 ? '#dcfbff' : '#157099'} strokeWidth={4} opacity={0.42} fill="none" strokeLinecap="round" strokeDasharray="60 34" />; })}
      {[0, 0.5].map((o, j) => seq(3, (k) => { const u = fr(t * 2 + o * 0 + j * 0.5 - k * 0.07), x = j ? 0.5 : -0.5, z = j ? 1.5 : 2.1; return <path key={`${j}${k}`} d={pl(seq(28, (i) => q(x + Math.cos((i / 28) * TAU) * u * 1.2, wl + 0.01, z + Math.sin((i / 28) * TAU) * u * 1.2)))} fill="none" stroke="#fff" strokeWidth={5 * (1 - u)} opacity={(1 - u) * 0.9} />; }))}
      {[0, 1].map((j) => DR.map((d, i) => { const u = fr(t * 2 + j * 0.5) * 1.9 - d.p, x0 = j ? 0.5 : -0.5, z0 = j ? 1.5 : 2.1, y = d.v * 1.5 * u - 2.6 * u * u; if (u < 0 || y < -0.05) return null; const a = q(x0 + d.vx * u * 0.7, y, z0 + d.vz * u * 0.7); return <ellipse key={`${j}${i}`} cx={a[0]} cy={a[1]} rx={a[2] * 0.032} ry={a[2] * 0.045} fill="#f2feff" stroke="#3ba2c8" strokeWidth={1.5} />; }))}
      {/* palang */}
      {poly([[-hw - 0.1, 0, -0.16], [hw + 0.5, 0, -0.16], [hw + 1, 0, -1.2], [-hw + 0.2, 0, -1.2]], '#6b2718', 0.25)}
      {[-hw + 0.25, hw - 0.25].map((x) => <React.Fragment key={x}>{poly([[x - 0.09, 0, -0.14], [x + 0.09, 0, -0.14], [x + 0.09, 0.78, -0.14], [x - 0.09, 0.78, -0.14]], '#2f4d63')}{poly([[x - 0.09, 0, -0.14], [x - 0.09, 0.78, -0.14], [x - 0.09, 0.1, -0.7], [x - 0.09, 0, -0.7]], '#213748')}</React.Fragment>)}
      {seq(9, (i) => { const a = -hw - 0.12 + i * 0.433, b = a + 0.433, f = i % 2 ? '#1d5fa8' : '#fff'; return <g key={i}>{poly([[a, 0.78, 0], [b, 0.78, 0], [b, 0.91, 0], [a, 0.91, 0]], f)}{poly([[a, 0.78, -0.18], [b, 0.78, -0.18], [b, 0.91, -0.18], [a, 0.91, -0.18]], i % 2 ? '#1d5fa8' : '#f3f3f0')}{poly([[a, 0.91, -0.18], [b, 0.91, -0.18], [b, 0.91, 0], [a, 0.91, 0]], i % 2 ? '#3f86d0' : '#fff')}</g>; })}
      {[[-2.5, 0], [-2.5, 3.9], [2.5, 3.9]].map(([x, z], i) => { const b = q(x, 0, z), s = b[2], w = s * 0.07 * wave(t, 3, i * 0.3); return <g key={i}><path d={`M${b[0]} ${b[1]}v${-s * 1.5}`} stroke="#fff" strokeWidth={s * 0.05} /><path d={`M${b[0]} ${b[1] - s * 1.5}Q${b[0] + s * 0.3} ${b[1] - s * 1.55 + w} ${b[0] + s * 0.62} ${b[1] - s * 1.32 + w}L${b[0]} ${b[1] - s * 1.08}Z`} fill="#e0452f" /></g>; })}
      {[[1400, 50, 0.7], [420, 40, 0.6]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 30 * wave(t, 1, i * 0.4)} ${y}) scale(${s})`} fill="#fff" opacity={0.9}><ellipse rx={130} ry={22} /><circle cx={-36} cy={-18} r={38} /><circle cx={30} cy={-26} r={48} /></g>)}
    </Sv>
  );
};
