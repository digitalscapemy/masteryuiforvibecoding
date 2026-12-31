import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kerbau low-poly di atas jubin sawah: jubin berputar penuh, padi beralun, air beriak, burung kecil di belakang kerbau. */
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
const G = '#5f6b78', GD = '#48535f', GL = '#7a8794';
const BUF: Tri[] = [
  ...ell([-20, -168, 0], [172, 84, 88], G, 12, 7, 0.05, 3), ...ell([110, -190, 0], [92, 78, 76], GL, 9, 6, 0.06, 5), ...ell([-120, -176, 0], [76, 78, 74], G, 8, 5, 0.06, 8),
  ...rod([150, -196, 0], [226, -196, 0], 62, 42, G, 8), ...ell([246, -196, 0], [52, 42, 40], GL, 8, 5, 0.03, 9), ...rod([252, -190, 0], [316, -160, 0], 36, 30, G, 7), ...ell([316, -160, 0], [24, 26, 32], '#39424c', 7, 4, 0.02, 4),
  ...[-1, 1].flatMap((s) => [...rod([232, -226, s * 20], [220, -236, s * 76], 17, 16, '#d8cba8', 6), ...rod([220, -236, s * 76], [178, -244, s * 124], 16, 12, '#d8cba8', 6), ...rod([178, -244, s * 124], [128, -266, s * 132], 12, 7, '#c4b48c', 5), ...rod([128, -266, s * 132], [92, -296, s * 118], 7, 1, '#8a7a58', 5),
    ...ell([222, -204, s * 62], [16, 12, 34], GD, 6, 4, 0.02, 2), ...ell([274, -200, s * 33], [8, 9, 6], '#10151a', 6, 3, 0, 1), ...ell([276, -203, s * 37], [3, 3, 3], '#ffffff', 5, 3, 0, 1),
    ...[-120, 92].flatMap((x) => [...rod([x, -120, s * 48], [x + (x < 0 ? -8 : 6), -52, s * 50], 32, 19, GD, 6), ...rod([x + (x < 0 ? -8 : 6), -52, s * 50], [x, 4, s * 50], 18, 20, '#39424c', 6)])]),
  ...ell([-10, -262, 6], [20, 13, 12], '#fdf6e6', 6, 4, 0, 1), ...ell([12, -276, 6], [10, 9, 9], '#fdf6e6', 6, 4, 0, 1), ...rod([20, -276, 6], [38, -273, 6], 4, 1, '#f0a02c', 4), ...rod([-28, -262, 6], [-46, -256, 6], 6, 2, '#e3d6bd', 4)];
const PL = (() => { const r = mulberry32(6), o: {x: number; z: number; h: number; p: number}[] = []; for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) { const x = i * 58 + (r() - 0.5) * 12, z = j * 58 + (r() - 0.5) * 12; if (Math.abs(z) < 130 && x > -240 && x < 350) continue; o.push({x, z, h: 60 + r() * 34, p: r()}); } return o; })();
const box = (h: number, y0: number, y1: number, c: string): Tri[] => { const q = hex3(c), v = (x: number, y: number, z: number): V3 => [x * h, y, z * h], f = (a: V3, b: V3, d: V3, e: V3): Tri[] => [{v: [a, b, d], c: q}, {v: [a, d, e], c: q}]; return [[1, 1, 1, -1], [1, -1, -1, -1], [-1, -1, -1, 1], [-1, 1, 1, 1]].flatMap(([a, b, d, e]) => f(v(a, y0, b), v(d, y0, e), v(d, y1, e), v(a, y1, b))); };
const top = (h: number, y: number, c: string): Tri[] => { const q = hex3(c); return [{v: [[-h, y, -h], [h, y, -h], [h, y, h]], c: q}, {v: [[-h, y, -h], [h, y, h], [-h, y, h]], c: q}]; };
export const K066PolyBuffalo: React.FC = () => {
  const t = useT(), yaw = t * TAU + 0.55, X = 1220, Y = 580, S = 1.16, P = 0.44, L: V3 = [-0.55, -1, -0.6];
  const pr = (x: number, y: number, z: number): [number, number, number] => { const a = x * Math.cos(yaw) + z * Math.sin(yaw), b = -x * Math.sin(yaw) + z * Math.cos(yaw), c = y * Math.cos(P) - b * Math.sin(P), d = y * Math.sin(P) + b * Math.cos(P), k = 1400 / (1400 + d); return [X + a * S * k, Y + c * S * k, d]; };
  const D = (tr: Tri[], amb = 0.5) => shade(tr, yaw, P, L, X, Y, S, amb, [255, 245, 220]).map((f, i) => <path key={i} d={f.d} fill={f.f} stroke={f.f} strokeWidth={0.8} />);
  const nod = tr(BUF, t);
  const items: [number, React.ReactNode][] = PL.map((p, i) => { const s = wave(t, 2, -(p.x + p.z) / 900 + p.p * 0.1) * 13, b = pr(p.x, 14, p.z); return [b[2], <g key={'p' + i}>{[[-16, 0, 0], [12, 8, 1], [0, -12, 2], [6, 14, 3]].map(([dx, dz, k]) => { const a = pr(p.x + dx * 0.4 - 4, 14, p.z + dz * 0.4), c = pr(p.x + dx * 0.4 + 4, 14, p.z + dz * 0.4), e = pr(p.x + dx * 1.5 + s, 14 - p.h * (1 - k * 0.09), p.z + dz * 1.5); return <path key={k} d={`M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${e[0].toFixed(1)} ${e[1].toFixed(1)}L${c[0].toFixed(1)} ${c[1].toFixed(1)}Z`} fill={['#7fc241', '#5fa836', '#a3d95a', '#4c9130'][k]} stroke={['#7fc241', '#5fa836', '#a3d95a', '#4c9130'][k]} strokeWidth={1.5} />; })}</g>]; });
  items.push([0, <g key="b"><path d={'M' + Array.from({length: 24}, (_, i) => { const a = (i / 24) * TAU, q = pr(30 + Math.cos(a) * 230, 13, Math.sin(a) * 110); return `${q[0].toFixed(1)} ${q[1].toFixed(1)}`; }).join('L') + 'Z'} fill="#1c4a52" opacity={0.34} />{D(nod)}</g>]);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e9f3c9" /><stop offset=".6" stopColor="#b9dfa8" /><stop offset="1" stopColor="#7fbf9a" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#1f4a3a" stopOpacity=".55" /><stop offset="1" stopColor="#1f4a3a" stopOpacity="0" /></radialGradient><radialGradient id="sp"><stop offset="0" stopColor="#fff" stopOpacity=".6" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={1120} cy={420} r={760} fill="url(#sp)" />
        {Array.from({length: 9}, (_, i) => { const x = ((i * 0.117 + t) % 1) * 2300 - 200, y = 90 + ((i * 131) % 380), s = 30 + (i % 3) * 16; return <g key={i} opacity={0.55}><polygon points={`${x},${y} ${x + s * 1.2},${y - s} ${x + s * 2.6},${y - s * 0.7} ${x + s * 3.6},${y}`} fill="#fff" /><polygon points={`${x + s * 1.2},${y - s} ${x + s * 2.6},${y - s * 0.7} ${x + s * 1.7},${y}`} fill="#e3f0dc" /></g>; })}
        <ellipse cx={X + 30} cy={Y + 260} rx={720} ry={150} fill="url(#sh)" />
        {D(box(360, 22, 96, '#a8683a'))}{D(box(360, -2, 22, '#7fae4a'))}
        {D(top(360, -2, '#8fc25a'), 0.7)}
        {/* permukaan air di dalam batas */}
        <path d={'M' + [[-326, -326], [326, -326], [326, 326], [-326, 326]].map(([x, z]) => { const q = pr(x, -1, z); return `${q[0].toFixed(1)} ${q[1].toFixed(1)}`; }).join('L') + 'Z'} fill="#5a7a3a" /><path d={'M' + [[-316, -316], [316, -316], [316, 316], [-316, 316]].map(([x, z]) => { const q = pr(x, 13, z); return `${q[0].toFixed(1)} ${q[1].toFixed(1)}`; }).join('L') + 'Z'} fill="#6fc4cf" />
        {[0, 1, 2, 3].flatMap((k) => [[-120, 50], [92, -50]].map(([x, z], j) => { const u = (t * 4 + k / 4 + j * 0.13) % 1, r = 24 + u * 120; return <path key={k + '-' + j} d={'M' + Array.from({length: 24}, (_, i) => { const a = (i / 24) * TAU, q = pr(Math.max(-314, Math.min(314, x + Math.cos(a) * r)), 12, Math.max(-314, Math.min(314, z + Math.sin(a) * r))); return `${q[0].toFixed(1)} ${q[1].toFixed(1)}`; }).join('L') + 'Z'} fill="none" stroke="#e9fbff" strokeWidth={5 * (1 - u)} opacity={(1 - u) * Math.min(1, u * 6) * 0.85} />; }))}
        {items.sort((a, b) => b[0] - a[0]).map((x) => x[1])}
      </svg>
    </AbsoluteFill>
  );
};
/** Kepala mengangguk perlahan: titik di hadapan leher diputar sedikit. */
function tr(f: Tri[], t: number): Tri[] { const a = wave(t, 2) * 0.06, c = Math.cos(a), s = Math.sin(a); return f.map((q) => ({...q, v: q.v.map(([x, y, z]): V3 => { if (x < 150 && Math.abs(z) < 100) return [x, y, z]; if (y > -120) return [x, y, z]; const X = x - 160, Y = y + 196, k = Math.max(0, Math.min(1, (x - 150) / 60 + (Math.abs(z) > 100 ? 1 : 0))); return [x + (X * c - Y * s - X) * k, y + (X * s + Y * c - Y) * k, z]; })})); }
