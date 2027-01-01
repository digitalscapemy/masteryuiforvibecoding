// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
/** Kamera 3D: [x,y,z] y ke atas -> [sx, sy, kedalaman]. */
const cam = (yaw, pitch, dist, f = 1500, cx = 960, cy = 540) => { const a = Math.cos(yaw), b = Math.sin(yaw), p = Math.cos(pitch), q = Math.sin(pitch); return (v) => { const x = v[0] * a - v[2] * b, z0 = v[0] * b + v[2] * a, y = v[1] * p - z0 * q, z = v[1] * q + z0 * p, d = Math.max(1, dist - z); return [cx + (x * f) / d, cy - (y * f) / d, d, x, y, z]; }; };
/** Titik contoh pada lengkung Bezier. */
const bz = (a, b, d, e, n = 24) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((q) => v * v * v * a[q] + 3 * v * v * u * b[q] + 3 * v * u * u * d[q] + u * u * u * e[q]); });

const TK = (() => { const P = [], a = (x, y, z) => P.push([x, y, z]); const R = 1.35, rows = [-5.4, -2.7, 0, 2.7, 5.4]; rows.forEach((z, k) => { const d = k % 2 ? -1 : 1, x0 = -7 * d; for (let i = 0; i <= 40; i++) a(x0 + d * 14 * (i / 40), 0, z); if (k < 4) for (let i = 1; i < 16; i++) { const q = -Math.PI / 2 + (i / 16) * Math.PI; a(7 * d + d * R * Math.cos(q), 0, z + R + R * Math.sin(q)); } }); const O = P.map(([x, , z], i) => [x, 1.5 - 3.6 * (i / (P.length - 1)) + 0.34 * Math.sin(i * 0.155), z]), D = [0]; for (let i = 1; i < O.length; i++) D.push(D[i - 1] + Math.hypot(...[0, 1, 2].map((q) => O[i][q] - O[i - 1][q]))); return [O, D]; })();

const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, 0, H, '#ffe6d2', '#fbc4a6', '#f29a80')); const K = cam(0.62 , 0.62, 40, 2350, 960, 530), [O, D] = TK, T = D[D.length - 1], F = [], n = O.length, sd = (i) => { const a = O[Math.max(0, i - 1)], b = O[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[2] - a[2]); return [-(b[2] - a[2]) / l, (b[0] - a[0]) / l]; }, w = 0.62; const SH = []; for (let i = 0; i < n; i++) { const [sx, sz] = sd(i); SH.push([K([O[i][0] + sx * w, -3.3, O[i][2] + sz * w]), K([O[i][0] - sx * w, -3.3, O[i][2] - sz * w])]); } c.save(); for (let i = 1; i < n; i++) pl(c, [SH[i - 1][0], SH[i - 1][1], SH[i][1], SH[i][0]].map((p) => [p[0] + 26, p[1] + 20]), 'rgba(170,50,40,.28)', 'rgba(170,50,40,.28)', 1); c.restore();
const IT = []; for (let i = 1; i < n; i++) { const A = O[i - 1], B = O[i], [ax, az] = sd(i - 1), [bx2, bz] = sd(i), z = K([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2])[2]; IT.push([z + 0.35, () => { const q = (P, s, y) => K([P[0][0] + P[1] * s, P[0][1] + y, P[0][2] + P[2] * s]), PA = [A, ax, az], PB = [B, bx2, bz], face = (s1, y1, s2, y2, f) => { const P = [q(PA, s1, y1), q(PB, s1, y1), q(PB, s2, y2), q(PA, s2, y2)]; pl(c, P, f, f, 1.4); }; const near = K([A[0] + ax, A[1], A[2] + az])[2] < K([A[0] - ax, A[1], A[2] - az])[2] ? 1 : -1; face(-w * near, 0.34, -w * near, -0.3, '#8f101c'); face(-w * near, 0.34, -0.46 * near, 0.34, '#f4685a'); face(-0.46 * near, 0.34, -0.3 * near, 0, '#a5161f'); face(-0.3, 0, 0.3, 0, '#c9262c'); face(0.3 * near, 0, 0.46 * near, 0.34, '#dd3a38'); face(0.46 * near, 0.34, w * near, 0.34, '#f4685a'); face(w * near, 0.34, w * near, -0.3, i % 12 < 1 ? '#f2c04c' : '#b81a24'); }]); } for (let i = 6; i < n; i += 11) { const P = O[i]; IT.push([K([P[0], -2, P[2]])[2] + 1.2, () => { const a = K([P[0], P[1] - 0.3, P[2]]), b = K([P[0], -3.3, P[2]]); ln(c, a[0], a[1], b[0], b[1], '#9c6618', 13); ln(c, a[0] - 2, a[1], b[0] - 2, b[1], '#f2c65a', 5); ci(c, b[0], b[1], 11, '#b57c20'); }]); }
const nb = 15; for (let k = 0; k < nb; k++) { const s = ((k + fr(t * 2)) / nb) * T; let i = 1; while (i < n - 1 && D[i] < s) i++; const v = (s - D[i - 1]) / (D[i] - D[i - 1]), p = [0, 1, 2].map((q) => mx(O[i - 1][q], O[i][q], v)), ed = Math.min(1, s / 1.4, (T - s) / 1.4), P = K([p[0], p[1] + 0.4, p[2]]); IT.push([P[2] - 0.5, () => { const r = (2350 / P[2]) * 0.43 * ed; if (r < 1) return; ci(c, P[0], P[1], r, rg(c, P[0] - r * 0.35, P[1] - r * 0.45, r * 1.5, '#fffbe0', [0.25, '#f9d878'], [0.65, '#d08f24'], '#7d4f10')); ci(c, P[0] - r * 0.35, P[1] - r * 0.42, r * 0.2, 'rgba(255,255,255,.9)'); }]); } IT.sort((a, b) => b[0] - a[0]).forEach((e) => e[1]()); void F; for (const e of [O[0], O[n - 1]]) void e;
};

/** Bola emas bergolek tanpa henti di landasan merah berliku gaya diorama. */
export const X0980RollingSphereTracks: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
