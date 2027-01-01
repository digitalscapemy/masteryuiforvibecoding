import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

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
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: Stop[]) => st(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Naik di a..b, turun di c..d (0..1..0). */
const ud = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
const GOLD: Stop[] = [[0, '#5e3a08'], [0.12, '#b9812a'], [0.26, '#ffe9a6'], [0.36, '#e0a93f'], [0.55, '#8a5614'], [0.72, '#d79b34'], [0.84, '#fff0bd'], [0.93, '#b27823'], [1, '#4c2e06']];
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

/** Kotak cincin baldu hijau membuka perlahan, batu permata memancar cahaya di atas meja marmar. */
const X = 1270, Y = 700;
const bg = (c: C) => { full(c, lg(c, 0, 0, W, H, '#20302c', '#33483f', '#18231f')); const r = mulberry32(4); for (let i = 0; i < 50; i++) { const q = 20 + r() * 60; el(c, r() * W, r() * 620, q, q, ca('#e9cf9a', 0.03 + r() * 0.05)); } glow(c, X, 480, 700, '#ffe7b8', 0.25); pf(c, 'M0 800L1920 800L1920 1080L0 1080Z', lg(c, 0, 800, 0, H, '#f4f1ea', '#c9c3b8')); for (let i = 0; i < 13; i++) { let x = r() * W; const p = [[x, 800]]; for (let y = 800; y < 1100; y += 34) { x += (r() - 0.3) * 110; p.push([x, y]); } ln(c, p, `rgba(110,110,110,${0.08 + r() * 0.16})`, 1.5 + r() * 6); } c.fillStyle = lg(c, 0, 796, 0, 840, 'rgba(0,0,0,.35)', 'rgba(0,0,0,0)'); c.fillRect(0, 796, W, 50); sh(c, X + 20, 956, 420, 46, 0.6, '#1a1a16'); };
const vel = (c: C, d: string, a: string, b: string, e: string, x0: number, x1: number) => { pf(c, d, lg(c, x0, 0, x1, 0, a, [0.14, b], [0.45, a], [0.8, e], b)); };
const draw = (c: C, t0: number) => {
  const t = fr(t0 + 0.5), o = ud(t, 0.1, 0.36, 0.72, 0.95), th = o * 1.92, hh = Math.cos(th), ins = th > 1.2;
  // tudung: engsel belakang di (Y-70). titik hadapan tudung berputar
  const yB = Y - 54, yF = Y + 20, LH = 190, back = (u: number) => [yB - Math.sin(Math.min(th, 1.92)) * 300 * u - 0, 300 + 34 * 0]; void back; const lidTop = (w: number, k: number) => `M${X - 272} ${yB}L${X - 300 + 20 * w} ${yB - k}C${X - 290 + 20 * w} ${yB - k - 40} ${X + 290 - 20 * w} ${yB - k - 40} ${X + 300 - 20 * w} ${yB - k}L${X + 272} ${yB}Z`;
  if (th > 0.5) { const k = 330 * sm(0.4, 1.9, th); vel(c, lidTop(0, k), '#0f5a40', '#1f8a62', '#0a3a2a', X - 300, X + 300); const q = k - 30; if (q > 20) pf(c, `M${X - 236} ${yB - 6}L${X - 250} ${yB - q}C${X - 240} ${yB - q - 24} ${X + 240} ${yB - q - 24} ${X + 250} ${yB - q}L${X + 236} ${yB - 6}Z`, lg(c, X - 250, 0, X + 250, 0, '#e5d3b0', '#fff8e6', '#f0dfbe', '#cbb488')); if (q > 60) for (let i = -3; i < 4; i++) ps(c, `M${X + i * 60} ${yB - 10}C${X + i * 70} ${yB - q * 0.5} ${X + i * 66} ${yB - q * 0.8} ${X + i * 64} ${yB - q - 10}`, 'rgba(150,120,70,.25)', 5); }
  // dalam
  pf(c, `M${X - 300} ${yF}L${X - 272} ${yB}L${X + 272} ${yB}L${X + 300} ${yF}Z`, '#0a3a2a'); pf(c, `M${X - 270} ${yF + 6}L${X - 246} ${yB + 8}L${X + 246} ${yB + 8}L${X + 270} ${yF + 6}Z`, lg(c, X - 260, 0, X + 260, 0, '#d9c49a', '#fff6e0', '#e9d6ae', '#c2a877'));
  // cincin
  if (th > 0.3) { c.save(); c.beginPath(); c.rect(0, 0, W, Y - 8); c.clip(); glow(c, X, Y - 170, 330, '#fff0c8', 0.6 * o); const P = cam(0, 0.12, 1500, 1500, X, Y - 66); torus(c, 160, 104, 15, rxy(0.34 * wave(t0, 1), 0, 0), P, GR).sort((p, q) => q.z - p.z).forEach((s) => s.d()); const gx = X + 0 * o; ln(c, [[gx - 24, Y - 166], [gx - 36, Y - 200]], '#d9a84a', 8); ln(c, [[gx + 24, Y - 166], [gx + 36, Y - 200]], '#fbe3a0', 8); gem(c, gx, Y - 226, 1.3, t0); c.restore(); pf(c, `M${X - 60} ${Y - 10}C${X - 50} ${Y - 30} ${X + 50} ${Y - 30} ${X + 60} ${Y - 10}C${X + 50} ${Y + 4} ${X - 50} ${Y + 4} ${X - 60} ${Y - 10}Z`, '#b9a070');
    c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + 0.12 * wave(t0, 1), w = 0.03 + 0.02 * (i % 3); c.fillStyle = rg(c, X, Y - 226, 430, ca('#fff2d0', 0.34 * o), ca('#ffd98a', 0)); c.beginPath(); c.moveTo(X, Y - 226); c.arc(X, Y - 226, 430, a - w, a + w); c.fill(); } c.restore(); spk(c, X - 18, Y - 256, 130, '#ffffff', o * (0.5 + 0.5 * pulse(fr(t0 * 2), 0.2, 0.1))); }
  // badan hadapan
  const fb = `M${X - 306} ${yF}L${X + 306} ${yF}L${X + 290} ${Y + 236}C${X + 200} ${Y + 262} ${X - 200} ${Y + 262} ${X - 290} ${Y + 236}Z`; vel(c, fb, '#0f5a40', '#2a9a70', '#0b4230', X - 306, X + 306); c.fillStyle = lg(c, 0, yF, 0, Y + 250, 'rgba(255,255,255,.14)', 'rgba(0,20,10,.5)'); c.fill(new Path2D(fb)); rr(c, X - 310, yF - 6, 620, 18, 6, lg(c, X - 310, 0, X + 310, 0, ...GOLD));
  if (th < 1.35) { const k = hh, h1 = LH * k, yy = yF - 10 - 120 * Math.sin(th); const f = `M${X - 306} ${yy}L${X + 306} ${yy}C${X + 306} ${yy - h1 * 1.0} ${X + 240} ${yy - h1 - 60 * (1 - 0.4 * o)} ${X} ${yy - h1 - 70}C${X - 240} ${yy - h1 - 60 * (1 - 0.4 * o)} ${X - 306} ${yy - h1} ${X - 306} ${yy}Z`; if (yF - yy > 6) { pf(c, `M${X - 296} ${yy}L${X + 296} ${yy}L${X + 290} ${yy + 20 * Math.sin(th)}L${X - 290} ${yy + 20 * Math.sin(th)}Z`, '#e5d3b0'); } vel(c, f, '#12664a', '#2fa379', '#0b4634', X - 306, X + 306); c.fillStyle = lg(c, 0, yy - h1 - 70, 0, yy, 'rgba(255,255,255,.26)', 'rgba(0,20,10,.28)'); c.fill(new Path2D(f)); rr(c, X - 310, yy - 8, 620, 16, 6, lg(c, X - 310, 0, X + 310, 0, ...GOLD)); el(c, X, yy, 26, 22, lg(c, X - 26, 0, X + 26, 0, ...GOLD)); }
  void ins; for (let i = 0; i < 22; i++) { const u = fr(t0 * (1 + (i % 2)) + i * 0.618); spk(c, X + Math.sin(i * 2.4) * 420, Y + 60 - 640 * u, 16 + (i % 4) * 6, '#ffe7b0', o * 0.85 * Math.sin(Math.PI * u)); }
};
export const C0453RingBoxVelvet: React.FC = () => <Cv draw={draw} bg={bg} />;
