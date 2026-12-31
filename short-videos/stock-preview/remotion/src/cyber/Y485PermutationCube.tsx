import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kiub blok sifer 5x5x5 voxel: lapisan berputar 90 darjah bergilir (enam langkah: tiga paksi, kemudian songsang) lalu kembali. */
const N = 5, S = 74, sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
type V3 = [number, number, number];
const CELL = (() => { const r = mulberry32(41), o: {p: V3; c: number[]}[] = []; for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) for (let z = 0; z < N; z++) if (Math.max(Math.abs(x - 2), Math.abs(y - 2), Math.abs(z - 2)) === 2) { const q = r(); o.push({p: [x - 2, y - 2, z - 2], c: q > 0.86 ? [255, 138, 58] : q > 0.5 ? [86, 142, 240] : q > 0.3 ? [150, 192, 255] : [244, 248, 255]}); } return o; })();
/** [paksi, lapisan, arah] */
const MV: [number, number[], number][] = [[1, [-2, 1], 1], [0, [0, 2], -1], [2, [-1, 2], 1], [2, [-1, 2], -1], [0, [0, 2], 1], [1, [-2, 1], -1]];
const rot = (v: V3, ax: number, a: number): V3 => { const c = Math.cos(a), s = Math.sin(a), [x, y, z] = v; return ax === 0 ? [x, y * c - z * s, y * s + z * c] : ax === 1 ? [x * c + z * s, y, -x * s + z * c] : [x * c - y * s, x * s + y * c, z]; };
const FC: [V3, V3[]][] = ([[0, 1], [0, -1], [1, 1], [1, -1], [2, 1], [2, -1]] as [number, number][]).map(([a, s]) => { const n: V3 = [0, 0, 0]; n[a] = s; const b = (a + 1) % 3, c = (a + 2) % 3; return [n, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => { const p: V3 = [0, 0, 0]; p[a] = s * 0.47; p[b] = u * 0.47; p[c] = v * 0.47; return p; })]; });
export const Y485PermutationCube: React.FC = () => {
  const t = (useT() + 0.07) % 1, e = t * 6, st = Math.floor(e), f = sm(((e % 1) - 0.15) / 0.65), yaw = 0.72 + 0.1 * wave(t, 1), pit = 0.56, CX = 690, CY = 540;
  const L: V3 = [-0.42, -0.8, 0.44], pr = (v: V3): [number, number, number] => { const a = rot(rot(v, 1, yaw), 0, -pit); return [CX + a[0] * S, CY + a[1] * S, a[2]]; };
  const faces: {d: string; z: number; c: string}[] = [];
  for (const q of CELL) {
    let p = q.p, R: [number, number][] = []; for (let k = 0; k <= Math.min(5, st); k++) { const [ax, ly, dr] = MV[k], g = k < st ? 1 : f; if (ly.some((l) => Math.abs(p[ax] - l) < 0.1)) { const a = (dr * Math.PI * g) / 2; p = rot(p, ax, a); if (g === 1) p = p.map((v) => Math.round(v)) as V3; R.push([ax, a]); } }
    for (const [n, cs] of FC) { let m = n; for (const [ax, a] of R) m = rot(m, ax, a); const mv = rot(rot(m, 1, yaw), 0, -pit); if (mv[2] < 0.02) continue; const pts = cs.map((c) => { let w = c; for (const [ax, a] of R) w = rot(w, ax, a); return pr([p[0] + w[0], p[1] + w[1], p[2] + w[2]]); }), li = 0.56 + 0.5 * Math.max(0, m[0] * L[0] + m[1] * L[1] + m[2] * L[2]) + (mv[0] < 0 ? 0.08 : -0.04); faces.push({d: 'M' + pts.map((v) => `${v[0].toFixed(1)} ${v[1].toFixed(1)}`).join('L') + 'Z', z: pts.reduce((s, v) => s + v[2], 0), c: `rgb(${q.c.map((v) => Math.min(255, Math.round(v * li)))})`}); }
  }
  faces.sort((a, b) => a.z - b.z);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#dce7fb'}}>
      <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f8fbff" /><stop offset="0.6" stopColor="#d5e2fa" /><stop offset="1" stopColor="#a9c1f0" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#22386e" stopOpacity="0.55" /><stop offset="1" stopColor="#22386e" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" />{Array.from({length: 27}, (_, i) => <path key={i} d={`M${i * 150 - 1000} 1080l1250 -722M${i * 150 - 1000} 358l1250 722`} stroke="#fff" strokeWidth={2.4} opacity={0.55} />)}
      <ellipse cx={CX} cy={908} rx={360} ry={74} fill="url(#sh)" />
      {/* cengkerang dalam gelap supaya celah tidak lutsinar */}
      {faces.map((q, i) => <path key={i} d={q.d} fill={q.c} stroke="#2a4588" strokeWidth={3.4} strokeLinejoin="round" />)}
      {Array.from({length: 16}, (_, i) => { const u = (t * (1 + (i % 2)) + i / 16) % 1, a = i * 2.4, x = CX + (340 + 110 * (i % 3) * 0.6) * Math.cos(a), y = CY + 380 - u * 760, s = 11 + (i % 3) * 6; return <g key={i} transform={`translate(${x} ${y}) scale(${Math.sin(Math.PI * u)})`}><path d={`M0 ${-s}L${s * 0.87} ${-s * 0.5}L0 0L${-s * 0.87} ${-s * 0.5}Z`} fill="#fff" /><path d={`M${-s * 0.87} ${-s * 0.5}L0 0V${s}L${-s * 0.87} ${s * 0.5}Z`} fill={i % 4 ? '#7fa6f4' : '#ff9a4a'} /><path d={`M${s * 0.87} ${-s * 0.5}L0 0V${s}L${s * 0.87} ${s * 0.5}Z`} fill={i % 4 ? '#4f7ad8' : '#d9692a'} /></g>; })}
    </svg>
  );
};
