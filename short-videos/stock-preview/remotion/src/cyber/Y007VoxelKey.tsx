import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const ss = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
const MAP = ['..XXX.............', '.XX.XX............', 'XX...XX...........', 'X.....XXXXXXXXXXXX', 'X.....XXXXXXXXXXXX', 'XX...XX....XX..XX.', '.XX.XX.....XX..XX.', '..XXX......XX.....'];
const S = 40, ax = [S * 0.866, S * 0.5], ay = [-S * 0.866, S * 0.5];
const r = mulberry32(31);
type V = {x: number; y: number; z: number; dx: number; dy: number; dz: number; p: number; c: number};
const VOX: V[] = [];
MAP.forEach((row, j) => [...row].forEach((c, i) => { if (c === 'X') for (const y of [0, 1]) VOX.push({x: i, y, z: 7 - j, dx: (r() - 0.5) * 14, dy: (r() - 0.5) * 12, dz: 7 + r() * 13, p: i * 0.006 + r() * 0.024, c: Math.floor(r() * 3)}); }));
VOX.sort((a, b) => a.x + a.y + a.z * 0.01 - (b.x + b.y + b.z * 0.01) || a.z - b.z);
const COL = [['#ffb59c', '#ff7a5c', '#d94f3d'], ['#ffc4a8', '#ff8767', '#dd5a45'], ['#ffd2b4', '#fa9170', '#cf4838']];

/** Kunci voxel: kiub jatuh bercantum jadi kunci, kekal seketika, kemudian terurai naik. */
export const Y007VoxelKey: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const OX = 800, OY = 440;
  const pr = (x: number, y: number, z: number) => [OX + x * ax[0] + y * ay[0], OY + x * ax[1] + y * ay[1] - z * S];
  return (
    <AbsoluteFill style={{background: '#f6ead9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fdf6ea" /><stop offset="0.6" stopColor="#f3e0c8" /><stop offset="1" stopColor="#e2c5a4" /></linearGradient>
          <radialGradient id="sp"><stop offset="0" stopColor="#fff" stopOpacity="0.95" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={1120} cy={420} r={720} fill="url(#sp)" opacity={0.7} />
        {/* pentas teal */}
        {[[0, '#1d6f73', '#2b9a9a', '#155156'], [1, '#237f82', '#4fc4bd', '#1a6266']].map(([k, a, top, b]) => {
          const e = 3.4 - (k as number) * 1.2, z = -1.6 + (k as number) * 0.8, p = (x: number, y: number, zz: number) => pr(x, y, zz).map((v) => v.toFixed(1)).join(' ');
          return <g key={k as number}><path d={`M${p(-e, 2 + e, z)}L${p(18 + e, 2 + e, z)}L${p(18 + e, 2 + e, z - 0.8)}L${p(-e, 2 + e, z - 0.8)}Z`} fill={a as string} /><path d={`M${p(18 + e, 2 + e, z)}L${p(18 + e, -e, z)}L${p(18 + e, -e, z - 0.8)}L${p(18 + e, 2 + e, z - 0.8)}Z`} fill={b as string} /><path d={`M${p(-e, -e, z)}L${p(18 + e, -e, z)}L${p(18 + e, 2 + e, z)}L${p(-e, 2 + e, z)}Z`} fill={top as string} /></g>;
        })}
        {VOX.filter((v) => v.y === 0).map((v, i) => { const k = ss((t - 0.03 - v.p) / 0.2) - ss((t - 0.68 - v.p) / 0.2), [x, y] = pr(v.x, 0.6, -0.8); return <path key={i} d={`M${x} ${y}l${ax[0]} ${ax[1]}l${ay[0]} ${ay[1]}l${-ax[0]} ${-ax[1]}Z`} fill="#0e4448" opacity={0.13 * k} />; })}
        {VOX.map((v, i) => {
          const a = ss((t - 0.03 - v.p) / 0.2), b = ss((t - 0.68 - v.p) / 0.2), k = a - b, u = 1 - k, fl = wave(t, 1, 0) * 0.3;
          const [x, y] = pr(v.x + v.dx * u, v.y + v.dy * u, v.z + v.dz * u + fl), s = 0.02 + 0.98 * Math.min(1, k * 1.8), c = COL[v.c];
          if (k < 0.01) return null;
          return <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(3)})`}><path d={`M0 ${-S}l${ax[0]} ${ax[1]}l${ay[0]} ${ay[1]}l${-ax[0]} ${-ax[1]}Z`} fill={c[0]} /><path d={`M${ay[0]} ${ay[1] - S}l${ax[0]} ${ax[1]}v${S}l${-ax[0]} ${-ax[1]}Z`} fill={c[1]} /><path d={`M0 ${S - S + S}l${ax[0]} ${-ax[1]}v${-S}l${-ax[0]} ${ax[1]}Z`} fill={c[2]} stroke={c[2]} strokeWidth={0.6} /></g>;
        })}
        {Array.from({length: 26}, (_, i) => { const u = (i * 0.137 + t * (1 + (i % 2))) % 1, x = 560 + ((i * 211) % 1240), y = 880 - u * 760, q = 9 * Math.sin(Math.PI * u); return <g key={i} transform={`translate(${x} ${y})`} opacity={0.8}><path d={`M0 ${-q}l${q} ${q / 2}l${-q} ${q / 2}l${-q} ${-q / 2}Z`} fill="#7ad6cf" /><path d={`M${-q} ${-q / 2}l${q} ${q / 2}v${q}l${-q} ${-q / 2}Z`} fill="#2f9f9e" /><path d={`M${q} ${-q / 2}l${-q} ${q / 2}v${q}l${q} ${-q / 2}Z`} fill="#1d7579" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
