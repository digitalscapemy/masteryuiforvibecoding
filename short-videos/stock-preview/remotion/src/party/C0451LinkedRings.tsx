import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const mk = (f: (c: C) => void, w = W, h = H, s = 2) => { const k = document.createElement('canvas'); k.width = w * s; k.height = h * s; const c = k.getContext('2d', {willReadFrequently: true})!; c.scale(s, s); f(c); return k; };
const Cv: React.FC<{draw: (c: C, t: number) => void; bg?: (c: C) => void}> = ({draw, bg}) => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), base = useMemo(() => (bg ? mk(bg) : null), [bg]);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true, alpha: false})! as C;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    if (base) c.drawImage(base, 0, 0);
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.save(); draw(c, t); c.restore();
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
type Stop = string | [number, string];
const st = (g: CanvasGradient, s: Stop[]) => { s.forEach((q, i) => (typeof q === 'string' ? g.addColorStop(s.length > 1 ? i / (s.length - 1) : 0, q) : g.addColorStop(q[0], q[1]))); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
/** Kamera 3D: yaw, pitch, jarak, fokus, pusat skrin → [x, y, skala, kedalaman]. */
const cam = (yaw: number, pitch: number, dist: number, f: number, cx: number, cy: number) => { const a = Math.cos(yaw), b = Math.sin(yaw), p = Math.cos(pitch), q = Math.sin(pitch); return (x: number, y: number, z: number) => { const X = a * x + b * z, Z = -b * x + a * z, Y = p * y - q * Z, D = q * y + p * Z + dist, s = f / D; return [cx + X * s, cy - Y * s, s, D]; }; };
/** Warna logam dari k 0..1 melalui senarai hentian. */
const ramp = (s: string[], k: number) => { const q = Math.max(0, Math.min(0.9999, k)) * (s.length - 1), i = Math.floor(q); return mx(s[i], s[i + 1], q - i); };
/** Segmen gelang 3D: R jejari, hw separuh lebar jalur, th tebal; rot = matriks titik; prj = kamera. Pulangkan {z, d()} untuk disusun ikut kedalaman. */
const torus = (c: C, n: number, R: number, hw: number, rot: (p: number[]) => number[], prj: (x: number, y: number, z: number) => number[], col: string[], lx = 0.5, ly = 0.75) => arr(n, (i) => { const f = (k: number, o: number, r: number) => { const a = (k / n) * TAU, p = rot([Math.cos(a) * r, Math.sin(a) * r, o]); return prj(p[0], p[1], p[2]); }, a = ((i + 0.5) / n) * TAU, m = rot([Math.cos(a), Math.sin(a), 0]), ax = rot([0, 0, 1]), A = f(i - 0.06, -hw, R), B = f(i + 1.06, -hw, R), D = f(i + 1.06, hw, R), E = f(i - 0.06, hw, R), G = f(i - 0.06, hw, R * 0.87), I = f(i + 1.06, hw, R * 0.87), J = f(i - 0.06, -hw, R * 0.87), L = f(i + 1.06, -hw, R * 0.87), face = m[2] < 0; return {z: (A[3] + D[3]) / 2, d: () => { const k = 0.5 + 0.5 * Math.sin(m[0] * lx * 5 + m[1] * ly * 4 + m[2] * 2.2), rim = ax[2] < 0 ? [E, D, I, G] : [A, B, L, J], k2 = 0.45 + 0.5 * Math.sin(m[0] * 3.2 - m[1] * 2.2 + 1); if (face) { pg(c, rim, ramp(col, k2), ramp(col, k2), 0.8); pg(c, [A, B, D, E], ramp(col, k), ramp(col, k), 0.8); const q = (p: number[], r: number[], u: number) => [p[0] + (r[0] - p[0]) * u, p[1] + (r[1] - p[1]) * u]; pg(c, [q(A, E, 0.18), q(B, D, 0.18), q(B, D, 0.34), q(A, E, 0.34)], ca('#ffffff', 0.55 * k * k)); } else { pg(c, [J, L, I, G], ramp(col, 0.15 + 0.6 * (1 - k)), ramp(col, 0.15 + 0.6 * (1 - k)), 0.8); pg(c, rim, ramp(col, k2), ramp(col, k2), 0.8); } }}; });
const GR = ['#4c2c06', '#8f5b14', '#d39a34', '#ffe29a', '#fff8dc', '#e8b14a', '#9a6418'];
const rxy = (a: number, b: number, g = 0) => { const ca1 = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cg = Math.cos(g), sg = Math.sin(g); return (p: number[]) => { const x = p[0] * cg - p[1] * sg, y = p[0] * sg + p[1] * cg, z = p[2], X = x * ca1 + z * sa, Z = -x * sa + z * ca1; return [X, y * cb - Z * sb, y * sb + Z * cb]; }; };
/** Berlian tampak sisi: faset berkelip. */
const gem = (c: C, x: number, y: number, s: number, t: number, ph = 0) => at(c, x, y, 0, s, () => { const T = [[-46, -22], [-24, -42], [0, -46], [24, -42], [46, -22]], G = [[-50, -18], [-26, -14], [0, -12], [26, -14], [50, -18]], k = (i: number) => 0.5 + 0.5 * Math.sin(i * 2.4 + TAU * (t * 2 + ph)); const cl = (i: number) => mx(mx('#5fa8dc', '#eafaff', k(i)), i % 5 === 0 ? '#ffd6ea' : '#ffffff', k(i + 3) * 0.5); pg(c, [T[1], T[2], T[3], G[3], G[2], G[1]], cl(0)); pg(c, [T[1], T[0], G[0], G[1]], cl(1)); pg(c, [T[3], T[4], G[4], G[3]], cl(2)); for (let i = 0; i < 4; i++) pg(c, [G[i], G[i + 1], [0, 46]], cl(3 + i)); pg(c, [[-13, -13], [0, -12], [0, 46]], cl(7)); pg(c, [[0, -12], [13, -13], [0, 46]], cl(8)); ln(c, G, 'rgba(255,255,255,.8)', 1.6); ln(c, [...T, G[4], [0, 46], G[0], T[0]], 'rgba(255,255,255,.75)', 1.6); });
/** Medan warna halus: f(x,y) → [r,g,b] atau [r,g,b,a] pada grid kecil, dibesarkan licin. */
const fld = (f: (x: number, y: number) => number[], gw = 480, gh = 270) => { const k = document.createElement('canvas'); k.width = gw; k.height = gh; const q = k.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(gw, gh), d = im.data; for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const v = f(((i + 0.5) / gw) * W, ((j + 0.5) / gh) * H), o = (j * gw + i) * 4; d[o] = v[0]; d[o + 1] = v[1]; d[o + 2] = v[2]; d[o + 3] = v[3] ?? 255; } q.putImageData(im, 0, 0); return k; };
const hx = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };

/** Dua cincin emas bertaut berputar perlahan dalam 3D di atas latar sutera merah jambu. */
const bg = (c: C) => { const A = hx('#c98a86'), B = hx('#f6d6cf'), D = hx('#fffaf5'); c.drawImage(fld((x, y) => { const u = x * 0.0024 + y * 0.0052 + 0.7 * Math.sin(x * 0.0016 + 1) + 0.35 * Math.sin(y * 0.006 + x * 0.002), v = 0.5 + 0.5 * Math.sin(u * 3.1), w = Math.max(0, v ** 2.2 - 0.25 * (0.5 + 0.5 * Math.sin(u * 7.3 + 1))), e = Math.exp(-(((x - 1260) / 620) ** 2) - ((y - 520) / 460) ** 2); const k = Math.min(1, w * (1 - 0.55 * e) + 0.45 * e); return A.map((a, q) => (k < 0.5 ? a + (B[q] - a) * k * 2 : B[q] + (D[q] - B[q]) * (k - 0.5) * 2)); }), 0, 0, W, H); sh(c, 1260, 930, 520, 50, 0.3, '#7a3434'); };
const draw = (c: C, t: number) => {
  const a = TAU * t, P = cam(0, 0, 1700, 1500, 1260, 520 + 12 * wave(t, 1)), A = rxy(0.5 + a, 0.35, 0), B = rxy(0.5 + a + Math.PI / 2, 0.35, 0), off = rxy(0.5 + a, 0.35, 0), d = 150;
  const mv = (f: (p: number[]) => number[], s: number) => (p: number[]) => { const q = f(p), o = off([s * d, 0, 0]); return [q[0] + o[0], q[1] + o[1], q[2] + o[2]]; };
  const S1 = torus(c, 220, 300, 46, mv(A, -1), P, GR), S2 = torus(c, 220, 262, 30, mv(B, 1), P, GR, 0.6, 0.6); const gp = mv(B, 1)([0, 262, 0]), gq = mv(B, 1)([0, 330, 0]), g0 = P(gp[0], gp[1], gp[2]), g1 = P(gq[0], gq[1], gq[2]);
  [...S1, ...S2, {z: g0[3] - 20, d: () => { ln(c, [[g0[0] - 22, g0[1]], [g1[0] - 34, g1[1] - 6]], '#d9a84a', 9); ln(c, [[g0[0] + 22, g0[1]], [g1[0] + 34, g1[1] - 6]], '#f5d78a', 9); gem(c, g1[0], g1[1] - 28, 1.25, t); }}].sort((p, q) => q.z - p.z).forEach((s) => s.d());
  spk(c, g1[0] - 16, g1[1] - 60, 96, '#ffffff', 0.35 + 0.6 * pulse(fr(t * 2), 0.3, 0.09)); for (let i = 0; i < 10; i++) { const u = fr(t + i * 0.618); glow(c, 760 + ((i * 197) % 1000), 980 - 940 * u, 20 + (i % 4) * 8, '#fff2e0', 0.3 * Math.sin(Math.PI * u)); } for (let i = 0; i < 5; i++) spk(c, 1260 + Math.cos(i * 1.9) * 330, 520 + Math.sin(i * 2.6) * 290, 46, '#fff0c0', pulse(fr(t * 2), i / 5, 0.05));
};
export const C0451LinkedRings: React.FC = () => <Cv draw={draw} bg={bg} />;
