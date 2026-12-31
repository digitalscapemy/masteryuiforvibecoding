import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Low-poly: longgokan ikatan gandum di ladang; arah cahaya menyapu, setiap segi tiga dikira semula warnanya. */
type V = [number, number, number];
const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nrm = (a: V): V => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
/** Dunia: x kanan, y atas, z ke dalam. Kamera tinggi sedikit condong. */
const CA = Math.cos(0.12), SA = Math.sin(0.12);
const pr = (p: V): [number, number, number] => { const y = p[1] - 3.9, z = p[2] + 9, yy = y * CA + z * SA, zz = z * CA - y * SA, k = 1050 / zz; return [960 + p[0] * k, 520 - yy * k, zz]; };
const R = mulberry32(12);
const hgt = (x: number, z: number) => 0.55 * Math.sin(x * 0.32 + 1) * Math.cos(z * 0.27) + 0.3 * Math.sin(x * 0.7 + z * 0.5) + Math.max(0, z - 15) * 0.06;
const NX = 30, NZ = 22;
const GRID: V[][] = Array.from({length: NZ + 1}, (_, j) => Array.from({length: NX + 1}, (_, i) => { const z = -5 + j * 1.75 + (R() - 0.5) * 0.7, w = 13 + j * 1.15, x = (i / NX * 2 - 1) * w + (R() - 0.5) * 0.7; return [x, hgt(x, z), z] as V; }));
const TER = GRID.slice(0, NZ).flatMap((row, j) => row.slice(0, NX).flatMap((a, i) => { const b = row[i + 1], c = GRID[j + 1][i], d = GRID[j + 1][i + 1]; return ((i + j) % 2 ? [[a, b, d], [a, d, c]] : [[a, b, c], [b, d, c]]) as V[][]; })).map((v) => ({v, n: nrm(cross(sub(v[2], v[0]), sub(v[1], v[0]))), j: R(), z: (v[0][2] + v[1][2] + v[2][2]) / 3})).sort((a, b) => b.z - a.z);
const SH = [[-2.3, 1.5, 1.35], [3.9, 0.2, 1.5], [7.8, 5, 1.25], [-7.6, 5.4, 1.25], [1.6, 7.4, 1.15], [-3.6, 11.5, 1.1], [6.2, 12.6, 1.1], [12.5, 11, 1.15], [-12.4, 12, 1.1], [1.4, 17.5, 1], [-8, 19, 1], [9.5, 20, 1], [-6.4, -0.4, 1.4]].map(([x, z, s], k) => {
  const r = mulberry32(k + 50), n = 11, y = hgt(x, z), ring = (rad: number, h: number, j: number): V[] => Array.from({length: n}, (_, i) => { const a = i / n * TAU + j; const q = rad * (0.86 + r() * 0.28); return [x + Math.cos(a) * q * s, y + (h + (r() - 0.5) * 0.12) * s, z + Math.sin(a) * q * s]; });
  const A = ring(0.92, 0, 0), B = ring(0.36, 1.45, 0.2), f: {v: V[]; c: number}[] = [];
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; f.push({v: [A[i], A[j], B[i]], c: 0}, {v: [A[j], B[j], B[i]], c: 0}); }
  // tangkai mengembang dari ikatan, setiap satu berhujung bulir berlian
  const at = (o: V, d: V, l: number, a: V, w: number): V => [o[0] + (d[0] * l + a[0] * w) * s, o[1] + (d[1] * l + a[1] * w) * s, o[2] + (d[2] * l + a[2] * w) * s];
  for (let q = 0; q < 34; q++) {
    const e = Math.sqrt((q + 0.5) / 34), a = q * 2.39996, d = nrm([Math.cos(a) * e * 0.82, 1, Math.sin(a) * e * 0.82]), o: V = [x + Math.cos(a) * e * 0.3 * s, y + 1.4 * s, z + Math.sin(a) * e * 0.3 * s], u = nrm(cross(d, [0.3, 0.1, 1])), w = cross(d, u), l = 0.6 + r() * 0.2;
    const Z: V = [0, 0, 0], neg = (v: V): V => [-v[0], -v[1], -v[2]];
    f.push({v: [at(o, d, 0, u, -0.05), at(o, d, 0, u, 0.05), at(o, d, l + 0.1, Z, 0)], c: 1}, {v: [at(o, d, 0, w, -0.05), at(o, d, 0, w, 0.05), at(o, d, l + 0.1, Z, 0)], c: 1});
    const lo = at(o, d, l, Z, 0), hi = at(o, d, l + 0.78, Z, 0), mid = [u, w, neg(u), neg(w)].map((k) => at(o, d, l + 0.28, k, 0.125));
    for (let k = 0; k < 4; k++) f.push({v: [lo, mid[k], mid[(k + 1) % 4]], c: 2}, {v: [mid[k], hi, mid[(k + 1) % 4]], c: 2});
  }
  const ctr: V = [x, y + 1.1 * s, z];
  return {x, z, y, s, f: f.map((q) => { let nn = nrm(cross(sub(q.v[1], q.v[0]), sub(q.v[2], q.v[0]))); const m: V = [(q.v[0][0] + q.v[1][0] + q.v[2][0]) / 3, (q.v[0][1] + q.v[1][1] + q.v[2][1]) / 3, (q.v[0][2] + q.v[1][2] + q.v[2][2]) / 3]; const o = sub(m, ctr); if (dot(nn, q.c ? [-m[0], 3.9 - m[1], -9 - m[2]] : [o[0], 0, o[2]]) < 0) nn = [-nn[0], -nn[1], -nn[2]]; return {...q, n: nn, m, j: r()}; }), band: B};
}).sort((a, b) => b.z - a.z);
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k);
const rgb = (c: number[]) => `rgb(${c.map((v) => Math.max(0, Math.min(255, v)) | 0).join(',')})`;
const SKY = (() => { const r = mulberry32(77), g = Array.from({length: 7}, (_, j) => Array.from({length: 13}, (_, i) => [i * 165 - 30 + (r() - 0.5) * 90 * +(i > 0 && i < 12), j * 86 - 20 + (r() - 0.5) * 46 * +(j > 0)])); return g.slice(0, 6).flatMap((row, j) => row.slice(0, 12).flatMap((a, i) => [[a, row[i + 1], g[j + 1][i]], [row[i + 1], g[j + 1][i + 1], g[j + 1][i]]].map((v) => ({v, k: r(), y: (v[0][1] + v[1][1] + v[2][1]) / 3, x: (v[0][0] + v[1][0] + v[2][0]) / 3})))); })();
const CLD = (() => [[330, 150, 1.1, 5], [1240, 110, 1.35, 9], [1720, 230, 0.8, 14]].map(([x, y, s, sd]) => { const r = mulberry32(sd), p = Array.from({length: 12}, (_, i) => { const a = i / 12 * TAU, q = 1 + (r() - 0.5) * 0.36; return [Math.cos(a) * 190 * q, Math.sin(a) * (Math.sin(a) > 0 ? 34 : 88) * q]; }); return {x, y, s, f: p.map((a, i) => ({v: [a, p[(i + 1) % 12], [14, -14]], a: i / 12 * TAU, j: r()}))}; }))();

export const F225WheatShocks: React.FC = () => {
  const t = useT(), az = Math.sin(TAU * t) * 1.05, L = nrm([Math.sin(az), 0.44 + 0.08 * Math.cos(TAU * t), -Math.cos(az) * 0.55]), warm = 0.5 + 0.5 * Math.cos(TAU * t);
  const tri = (v: V[]) => 'M' + v.map((p) => { const q = pr(p); return `${q[0].toFixed(1)} ${q[1].toFixed(1)}`; }).join('L') + 'Z';
  return (
    <AbsoluteFill style={{background: '#9a8fd0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        {SKY.map((s, i) => { const k = Math.min(1, s.y / 430), d = Math.abs(s.x - (960 + L[0] * 900)) / 1300, c = mix(mix([104, 92, 176], [250, 176, 150], k), [255, 226, 168], Math.max(0, 1 - d) * 0.55 * k + (s.k - 0.5) * 0.12); return <path key={i} d={'M' + s.v.map((p) => p.join(' ')).join('L') + 'Z'} fill={rgb(c)} stroke={rgb(c)} strokeWidth={1.4} />; })}
        {CLD.map((c, i) => <g key={i} transform={`translate(${c.x + Math.sin(TAU * (t + i * 0.3)) * 60} ${c.y}) scale(${c.s})`}>{c.f.map((q, j) => { const l = 0.55 + 0.45 * Math.max(0, Math.cos(q.a) * L[0] - Math.sin(q.a) * 0.75) + (q.j - 0.5) * 0.1, k = rgb(mix([186, 158, 206], [255, 246, 226], l)); return <path key={j} d={'M' + q.v.map((p) => p.join(' ')).join('L') + 'Z'} fill={k} stroke={k} strokeWidth={1.2} />; })}</g>)}
        {TER.map((q, i) => { const l = Math.max(0, dot(q.n, L)), far = Math.max(0, Math.min(1, (q.z - 6) / 26)), stripe = Math.sin(q.v[0][0] * 2.2) > 0 ? 0.05 : 0, c = mix(mix([88, 58, 110], [252, 204, 92], Math.min(1, l * 1.02 + (q.j - 0.5) * 0.13 + stripe)), [226, 158, 160], far * 0.72), f = rgb(c); return <path key={i} d={tri(q.v)} fill={f} stroke={f} strokeWidth={1.3} strokeLinejoin="round" />; })}
        {SH.map((s, k) => {
          const len = 2.2 * s.s / Math.max(0.3, L[1]) * 0.95, dx = -L[0] * len, dz = -L[2] * len, base = 1.0 * s.s, h = Math.hypot(dx, dz), px = -dz / h * base, pz = dx / h * base, G = (x: number, z: number): V => [x, hgt(x, z) + 0.03, z];
          const poly: V[] = [G(s.x + px, s.z + pz), G(s.x + dx * 0.5 + px * 0.5, s.z + dz * 0.5 + pz * 0.5), G(s.x + dx * 0.85 + px * 0.85, s.z + dz * 0.85 + pz * 0.85), G(s.x + dx * 1.1, s.z + dz * 1.1), G(s.x + dx * 0.85 - px * 0.85, s.z + dz * 0.85 - pz * 0.85), G(s.x + dx * 0.5 - px * 0.5, s.z + dz * 0.5 - pz * 0.5), G(s.x - px, s.z - pz)];
          const far = Math.max(0, Math.min(1, (s.z - 6) / 26));
          return (
            <g key={k}><path d={tri(poly)} fill="#4a2f6b" opacity={0.42 * (1 - far * 0.6)} />
              {s.f.filter((q) => dot(q.n, nrm(sub([0, 3.9, -9], q.m))) > -0.05).sort((a, b) => pr(b.m)[2] - pr(a.m)[2]).map((q, i) => { const l = Math.max(0, dot(q.n, L)), lo = [[122, 66, 92], [140, 78, 84], [160, 92, 76]][q.c], hi = [[250, 196, 84], [255, 214, 104], [255, 236, 150]][q.c], f = rgb(mix(mix(lo, hi, Math.min(1, l * 1.05 + 0.12 + (q.j - 0.5) * 0.22)), [226, 158, 160], far * 0.6)); return <path key={i} d={tri(q.v)} fill={f} stroke={f} strokeWidth={1} strokeLinejoin="round" />; })}
              {(() => { const b = s.band.map(pr), xs = b.map((p) => p[0]), y = b.reduce((a, p) => a + p[1], 0) / b.length, x0 = Math.min(...xs), x1 = Math.max(...xs), w = (x1 - x0); return <path d={`M${x0} ${y - w * 0.07}Q${(x0 + x1) / 2} ${y + w * 0.32} ${x1} ${y - w * 0.07}V${y + w * 0.08}Q${(x0 + x1) / 2} ${y + w * 0.47} ${x0} ${y + w * 0.08}Z`} fill={rgb(mix([150, 62, 70], [226, 158, 160], far * 0.6))} />; })()}
            </g>
          );
        })}
        <rect width={W} height={H} fill="#ffcf8a" opacity={0.05 + warm * 0.05} />
      </svg>
    </AbsoluteFill>
  );
};
