import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Anak biri-biri low-poly berputar di atas alas pameran; unjuran 3D dikira sendiri. x = hadapan. */
type V3 = [number, number, number];
type Tri = {v: V3[]; c: [number, number, number]};
const hex3 = (h: string): V3 => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as V3;
/** Elipsoid berfaset (sedikit rawak supaya nampak low-poly). */
const ell = (o: V3, r: V3, c: string, n = 8, m = 5, jit = 0.06, seed = 1): Tri[] => {
  const R = mulberry32(seed), g = Array.from({length: m + 1}, (_, i) => Array.from({length: n}, (_, j): V3 => { const a = (i / m) * Math.PI, b = ((j + (i % 2) / 2) / n) * TAU, k = 1 + (R() - 0.5) * 2 * jit * (i % m ? 1 : 0); return [o[0] + r[0] * k * Math.sin(a) * Math.cos(b), o[1] - r[1] * k * Math.cos(a), o[2] + r[2] * k * Math.sin(a) * Math.sin(b)]; })), t: Tri[] = [], q = hex3(c);
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const k = (j + 1) % n, od = i % 2, [a, b, d, e] = [g[i][j], g[i][k], g[i + 1][j], g[i + 1][k]]; if (od) { if (i) t.push({v: [a, b, e], c: q}); if (i < m - 1) t.push({v: [a, e, d], c: q}); } else { if (i) t.push({v: [a, b, d], c: q}); if (i < m - 1) t.push({v: [b, e, d], c: q}); } }
  return t;
};
/** Batang tirus dari a ke b. */
const rod = (a: V3, b: V3, ra: number, rb: number, c: string, n = 6): Tri[] => {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d), u = d.map((x) => x / L), s = Math.abs(u[1]) > 0.8 ? [1, 0, 0] : [0, 1, 0];
  const x = [u[1] * s[2] - u[2] * s[1], u[2] * s[0] - u[0] * s[2], u[0] * s[1] - u[1] * s[0]], l = Math.hypot(...x), p = x.map((v) => v / l), w = [u[1] * p[2] - u[2] * p[1], u[2] * p[0] - u[0] * p[2], u[0] * p[1] - u[1] * p[0]];
  const ring = (o: V3, r: number) => Array.from({length: n}, (_, i): V3 => { const h = (i / n) * TAU; return [0, 1, 2].map((k) => o[k] + r * (Math.cos(h) * p[k] + Math.sin(h) * w[k])) as V3; }), A = ring(a, ra), B = ring(b, rb), q = hex3(c), t: Tri[] = [];
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; t.push({v: [A[i], A[j], B[j]], c: q}, {v: [A[i], B[j], B[i]], c: q}, {v: [a, A[j], A[i]], c: q}, {v: [b, B[i], B[j]], c: q}); }
  return t;
};
/** Putar yaw, condong pitch, unjur perspektif, isih kedalaman, lorek rata. y ke bawah. */
const shade = (t: Tri[], yaw: number, pitch: number, L: V3, cx: number, cy: number, s: number, amb = 0.45, tint: V3 = [255, 255, 255]) => {
  const [a, b, c, d] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)], l = Math.hypot(...L);
  return t.map((f) => {
    const v = f.v.map(([x, y, z]): V3 => { const X = x * a + z * b, Z = -x * b + z * a; return [X, y * c - Z * d, y * d + Z * c]; });
    const e = [0, 1, 2].map((i) => v[1][i] - v[0][i]), g = [0, 1, 2].map((i) => v[2][i] - v[0][i]);
    let n = [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]]; const q = Math.hypot(...n) || 1; if (n[2] > 0) n = n.map((k) => -k);
    const i = Math.max(0, (n[0] * L[0] + n[1] * L[1] + n[2] * L[2]) / q / l), k = amb + (1 - amb) * i;
    return {z: v[0][2] + v[1][2] + v[2][2], d: 'M' + v.map(([x, y, z]) => { const p = 1400 / (1400 + z); return `${(cx + x * s * p).toFixed(1)} ${(cy + y * s * p).toFixed(1)}`; }).join('L') + 'Z', f: `rgb(${f.c.map((h, j) => Math.round(Math.min(255, h * k * (0.7 + 0.3 * tint[j] / 255) + i * i * 26))).join(',')})`};
  }).sort((p, q) => q.z - p.z);
};
const LAMB: Tri[] = (() => {
  const w = '#fbf7ff', d = '#f0e4f6', f = '#5a4a72', t: Tri[] = [];
  t.push(...ell([-6, -150, 0], [118, 80, 82], w, 11, 7, 0.07, 3), ...ell([86, -196, 0], [58, 56, 52], w, 8, 5, 0.09, 5));
  [[-60, -196, 34], [-10, -214, -22], [30, -206, 36], [-84, -150, -44], [-30, -206, 16], [10, -130, 72], [-50, -128, 66], [30, -140, -72], [-40, -130, -74], [-104, -170, 12]].forEach(([x, y, z], i) => t.push(...ell([x, y, z], [40, 34, 38], i % 2 ? w : d, 6, 4, 0.12, 20 + i)));
  t.push(...ell([128, -222, 0], [54, 44, 40], f, 8, 5, 0.03, 7), ...ell([166, -206, 0], [28, 24, 26], '#78669a', 7, 4, 0.03, 8), ...ell([112, -262, 0], [40, 26, 38], w, 7, 4, 0.1, 9));
  [-1, 1].forEach((s) => { t.push(...ell([108, -224, s * 58], [16, 13, 34], '#6d5b8a', 6, 4, 0.02, 11), ...ell([112, -222, s * 56], [12, 6, 22], '#ff9fb8', 5, 4, 0.02, 12), ...ell([156, -232, s * 27], [9, 11, 7], '#ffffff', 6, 4, 0, 1), ...ell([163, -231, s * 29], [5, 7, 5], '#1f1730', 6, 4, 0, 1));
    [-62, 54].forEach((x) => { t.push(...rod([x, -96, s * 38], [x, -22, s * 40], 19, 15, f, 6), ...rod([x, -22, s * 40], [x + 3, 0, s * 40], 17, 20, '#2f2444', 6)); }); });
  t.push(...ell([-128, -160, 0], [30, 34, 28], w, 6, 4, 0.1, 15), ...rod([88, -168, 0], [94, -154, 0], 64, 66, '#ffb347', 10), ...ell([132, -138, 0], [15, 17, 15], '#ffd76b', 7, 5, 0, 1));
  return t;
})();
const BASES: Tri[][] = [rod([0, 34, 0], [0, 74, 0], 268, 268, '#ffffff', 20), rod([0, 0, 0], [0, 34, 0], 236, 236, '#9fd6b4', 20), Array.from({length: 16}, (_, i): Tri[] => { const a = (i / 16) * TAU + 0.2, r = 196 + (i % 3) * 13, x = Math.cos(a) * r, z = Math.sin(a) * r; return i % 2 ? [...rod([x, 0, z], [x + 4, -26 - (i % 4) * 6, z + 2], 7, 1, '#5fb58a', 4)] : [...rod([x, 0, z], [x, -20, z], 2, 2, '#5fb58a', 4), ...ell([x, -26, z], [10, 8, 10], ['#ff8fa8', '#ffd76b', '#ffffff', '#b79cff'][(i / 2) % 4], 6, 3, 0, 1)]; }).flat()];
export const K009PolyLambTable: React.FC = () => {
  const t = useT(), yaw = -t * TAU + 0.5, X = 1240, Y = 790, L: [number, number, number] = [-0.6, -0.9, -0.7], hop = Math.abs(wave(t, 2)) ** 0.8 * 0;
  const b = BASES.flatMap((q) => shade(q, yaw, 0.3, L, X, Y, 1.5, 0.52, [255, 235, 255])), m = shade(LAMB.map((f) => ({...f, v: f.v.map(([x, y, z]): V3 => [x, y * (1 + wave(t, 4) * 0.008) - hop, z + (y < -200 ? wave(t, 2) * 4 : 0)])})), yaw, 0.3, L, X, Y, 1.5, 0.5, [255, 235, 255]);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9c8ff" /><stop offset=".55" stopColor="#b9a2f0" /><stop offset="1" stopColor="#8f78d8" /></linearGradient><radialGradient id="sp"><stop offset="0" stopColor="#fff" stopOpacity=".6" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient><radialGradient id="sh"><stop offset="0" stopColor="#3b2a78" stopOpacity=".6" /><stop offset=".65" stopColor="#3b2a78" stopOpacity=".35" /><stop offset="1" stopColor="#3b2a78" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <circle cx={X - 60} cy={470} r={720} fill="url(#sp)" />
        {Array.from({length: 26}, (_, i) => { const r = mulberry32(i + 40), x = r() * W, y = r() * 900, s = 24 + r() * 60, a = r() * 360 + t * 360 * (i % 2 ? 1 : -1), p = [0, 1, 2].map((k) => { const q = ((a + k * (110 + r() * 20)) * Math.PI) / 180; return `${(x + Math.cos(q) * s).toFixed(1)} ${(y + wave(t, 1, i * 0.13) * 22 + Math.sin(q) * s).toFixed(1)}`; }); return <path key={i} d={`M${p.join('L')}Z`} fill="#fff" opacity={0.1 + (i % 4) * 0.04} />; })}
        <ellipse cx={X + 40} cy={Y + 130} rx={560} ry={120} fill="url(#sh)" />
        {b.map((f, i) => <path key={i} d={f.d} fill={f.f} stroke={f.f} strokeWidth={0.8} />)}
        <ellipse cx={X + 14} cy={Y + 4} rx={230} ry={62} fill="#2d6b55" opacity={0.28} />
        {m.map((f, i) => <path key={i} d={f.d} fill={f.f} stroke={f.f} strokeWidth={0.8} />)}
      </svg>
    </AbsoluteFill>
  );
};
