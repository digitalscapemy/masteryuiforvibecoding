import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Masjid voxel di pulau terapung: kubus terangkat mengikut gelombang bulat dan jatuh semula tersusun. */
const U = 21, CX = 960, CY = 610;
type Vx = {x: number; y: number; z: number; c: number[]};
const SA = [240, 208, 150], WH = [252, 243, 224], TQ = [38, 170, 168], TD = [28, 132, 140], GO = [248, 190, 70], GR = [122, 186, 92], GL = [98, 160, 78], DI = [150, 98, 62], ST = [112, 74, 58], WA = [92, 196, 226], BR = [140, 88, 50], LF = [58, 150, 88], DK = [70, 48, 74];
const key = (x: number, y: number, z: number) => `${x},${y},${z}`;
const VOX: Vx[] = (() => {
  const m = new Map<string, Vx>(), put = (x: number, y: number, z: number, c: number[]) => m.set(key(x, y, z), {x, y, z, c});
  for (let x = -15; x <= 15; x++) for (let y = -15; y <= 15; y++) { const r = Math.hypot(x, y) + 0.9 * Math.sin(x * 1.3) * Math.cos(y * 1.1); if (r > 14.6) continue; const pool = x > 8 && x < 12 && y > -5 && y < 6; put(x, y, 0, pool ? WA : (x + y) % 2 ? GR : GL); const dep = Math.round((14.6 - r) * 0.75); for (let z = 1; z <= Math.min(8, dep); z++) put(x, y, -z, z < 2 ? DI : ST); }
  for (let q = 7; q <= 14; q++) for (let w = -1; w <= 1; w++) if (Math.hypot(w, q) < 14) put(w, q, 0, (q + w) % 2 ? SA : WH);
  // badan 13×13
  for (let x = -6; x <= 6; x++) for (let y = -6; y <= 6; y++) { const e = Math.max(Math.abs(x), Math.abs(y)); for (let z = 1; z <= 7; z++) if (e === 6) { const s = x === 6 || x === -6 ? y : x, door = y === 6 && Math.abs(x) <= 1 && z <= 4 - (Math.abs(x) ? 1 : 0), win = !door && Math.abs(Math.abs(s) - 4) < 0.5 && z >= 3 && z <= 5; put(x, y, z, door ? DK : win ? GO : z === 7 || z === 1 ? SA : WH); } put(x, y, 8, e === 6 ? TQ : SA); if (e === 6 && (x + y) % 2 === 0) put(x, y, 9, WH); }
  // kubah
  const R = [4.6, 4.9, 4.9, 4.6, 4.0, 3.2, 2.2, 1.3, 0.4]; R.forEach((r, i) => { for (let x = -5; x <= 5; x++) for (let y = -5; y <= 5; y++) if (Math.hypot(x, y) <= r) put(x, y, 9 + i, i === 0 ? GO : (Math.round(Math.atan2(y, x) * 2.6) % 2 ? TQ : TD)); }); put(0, 0, 18, GO); put(0, 0, 19, GO); put(1, 0, 20, GO); put(-1, 0, 20, GO); put(-1, 0, 21, GO); put(-1, 0, 22, GO); put(0, 0, 23, GO);
  // empat menara
  for (const [a, b] of [[-9, -9], [9, -9], [-9, 9], [9, 9]]) { for (let z = 1; z <= 16; z++) for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) if (Math.abs(x) + Math.abs(y) < 2 || z <= 2) put(a + x, b + y, z, z % 6 === 0 ? TQ : z === 14 ? GO : WH); for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) { put(a + x, b + y, 12, SA); put(a + x, b + y, 17, TQ); if (Math.abs(x) + Math.abs(y) < 2) put(a + x, b + y, 18, TD); } put(a, b, 19, TQ); put(a, b, 20, GO); }
  // pokok kurma
  for (const [a, b] of [[12, 9], [-4, 12], [5, 11], [-12, 3], [2, -12]]) { if (Math.hypot(a, b) > 14) continue; for (let z = 1; z <= 5; z++) put(a, b, z, BR); for (let q = 1; q <= 2; q++) { put(a + q, b, 6 - (q - 1), LF); put(a - q, b, 6 - (q - 1), LF); put(a, b + q, 6 - (q - 1), LF); put(a, b - q, 6 - (q - 1), LF); } put(a, b, 6, LF); }
  // buang voxel yang tertutup sepenuhnya dari kamera (jiran atas, +x, +y wujud) kecuali atas tanah
  return [...m.values()].filter((v) => !(m.has(key(v.x, v.y, v.z + 1)) && m.has(key(v.x + 1, v.y, v.z)) && m.has(key(v.x, v.y + 1, v.z))) || (v.z > 0 && Math.max(Math.abs(v.x), Math.abs(v.y)) === 6 && false)).sort((a, b) => a.x + a.y + a.z - (b.x + b.y + b.z) || a.z - b.z);
})();
const sh = (c: number[], k: number) => `rgb(${c.map((v) => Math.round(Math.min(255, v * k))).join(' ')})`;
const FC = VOX.map((v) => { const n = 1 + (((v.x * 7 + v.y * 13 + v.z * 5) % 5) - 2) * 0.012; return [sh(v.c, 1.05 * n), sh(v.c, 0.84 * n), sh(v.c, 0.62 * n)]; });
const A = U * 0.866, B = U * 0.5;
const E = 0.5;

export const M498VoxelMosque: React.FC = () => {
  const t = useT(), bob = 12 * wave(t, 1);
  const cube = (X: number, Y: number, f: string[], k: string, s = 1) => { const a = A * s, b = B * s, u = U * s; return <g key={k}><path d={`M${X} ${Y - b}L${X + a + E} ${Y}L${X} ${Y + b}L${X - a - E} ${Y}Z`} fill={f[0]} /><path d={`M${X - a - E} ${Y}L${X} ${Y + b}V${Y + b + u + E}L${X - a - E} ${Y + u + E}Z`} fill={f[1]} /><path d={`M${X + a + E} ${Y}L${X} ${Y + b}V${Y + b + u + E}L${X + a + E} ${Y + u + E}Z`} fill={f[2]} /></g>; };
  const cloud = (x: number, y: number, s: number, p: number, k: string) => <g key={k} transform={`translate(${x + 60 * wave(t, 1, p)} ${y})`}>{[[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, -1], [2, -1]].sort((a, b) => a[0] + a[1] - b[0] - b[1]).map(([a, b], i) => cube((a - b) * A * s, (a + b) * B * s, ['#ffffff', '#e2ecf7', '#c3d3ea'], `${i}`, s))}{[[1, 0], [2, 0]].map(([a, b], i) => cube((a - b) * A * s, (a + b) * B * s - U * s, ['#ffffff', '#e2ecf7', '#c3d3ea'], `t${i}`, s))}</g>;
  return (
    <AbsoluteFill style={{background: '#9ed8ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6cbfe6" /><stop offset=".6" stopColor="#b9e6ee" /><stop offset="1" stopColor="#ffe6c4" /></linearGradient><radialGradient id="gl"><stop offset="0" stopColor="#fff" stopOpacity=".7" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={CX} cy={480} r={700} fill="url(#gl)" />
        {cloud(250, 260, 1.5, 0, 'a')}{cloud(1590, 180, 1.8, 0.4, 'b')}
        <ellipse cx={CX} cy={1040} rx={330 - bob * 2} ry={26} fill="#c99a6a" opacity={0.25} />
        <g transform={`translate(${CX * 0.12} ${112 + bob}) scale(.88)`}>
          {VOX.map((v, i) => {
            const d = Math.hypot(v.x, v.y), w = (((t * 2 - d * 0.021 - Math.max(0, v.z) * 0.006) % 1) + 1) % 1, q = w < 0.3 ? Math.sin((w / 0.3) * Math.PI) ** 2 : 0, z = v.z > 0 ? q * (26 + v.z * 7.5) : v.z === 0 ? q * 15 : 0;
            return cube(CX + (v.x - v.y) * A, CY + (v.x + v.y) * B - v.z * U - z, FC[i], `${i}`);
          })}
        </g>
        {cloud(330, 800, 2.1, 0.7, 'c')}{cloud(1560, 850, 1.7, 0.2, 'd')}
      </svg>
    </AbsoluteFill>
  );
};
