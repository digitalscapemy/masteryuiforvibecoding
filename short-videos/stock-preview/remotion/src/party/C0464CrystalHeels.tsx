import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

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
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
/** Jaring segi tiga berjitter: [[x,y]×3, hingar, cx, cy]. */
const tris = (x0: number, y0: number, w: number, h: number, nx: number, ny: number, seed: number) => { const r = mulberry32(seed), P = arr((nx + 1) * (ny + 1), (i) => { const a = i % (nx + 1), b = Math.floor(i / (nx + 1)); return [x0 + ((a + (b % 2) * 0.5 + (r() - 0.5) * 0.55) * w) / nx, y0 + ((b + (r() - 0.5) * 0.55) * h) / ny]; }), o: {p: number[][]; n: number; x: number; y: number}[] = []; for (let b = 0; b < ny; b++) for (let a = 0; a < nx; a++) { const i = b * (nx + 1) + a, q = [P[i], P[i + 1], P[i + nx + 1], P[i + nx + 2]]; for (const p of b % 2 ? [[q[0], q[1], q[3]], [q[0], q[3], q[2]]] : [[q[0], q[1], q[2]], [q[1], q[3], q[2]]]) o.push({p, n: r(), x: (p[0][0] + p[1][0] + p[2][0]) / 3, y: (p[0][1] + p[1][1] + p[2][1]) / 3}); } return o; };
const clip = (c: C, d: string, f: () => void) => { c.save(); c.clip(new Path2D(d)); f(); c.restore(); };
/** Berlian tampak sisi: faset berkelip. */
const gem = (c: C, x: number, y: number, s: number, t: number, ph = 0) => at(c, x, y, 0, s, () => { const T = [[-46, -22], [-24, -42], [0, -46], [24, -42], [46, -22]], G = [[-50, -18], [-26, -14], [0, -12], [26, -14], [50, -18]], k = (i: number) => 0.5 + 0.5 * Math.sin(i * 2.4 + TAU * (t * 2 + ph)); const cl = (i: number) => mx(mx('#5fa8dc', '#eafaff', k(i)), i % 5 === 0 ? '#ffd6ea' : '#ffffff', k(i + 3) * 0.5); pg(c, [T[1], T[2], T[3], G[3], G[2], G[1]], cl(0)); pg(c, [T[1], T[0], G[0], G[1]], cl(1)); pg(c, [T[3], T[4], G[4], G[3]], cl(2)); for (let i = 0; i < 4; i++) pg(c, [G[i], G[i + 1], [0, 46]], cl(3 + i)); pg(c, [[-13, -13], [0, -12], [0, 46]], cl(7)); pg(c, [[0, -12], [13, -13], [0, 46]], cl(8)); ln(c, G, 'rgba(255,255,255,.8)', 1.6); ln(c, [...T, G[4], [0, 46], G[0], T[0]], 'rgba(255,255,255,.75)', 1.6); });
/** Medan warna halus: f(x,y) → [r,g,b] atau [r,g,b,a] pada grid kecil, dibesarkan licin. */
const fld = (f: (x: number, y: number) => number[], gw = 480, gh = 270) => { const k = document.createElement('canvas'); k.width = gw; k.height = gh; const q = k.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(gw, gh), d = im.data; for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const v = f(((i + 0.5) / gw) * W, ((j + 0.5) / gh) * H), o = (j * gw + i) * 4; d[o] = v[0]; d[o + 1] = v[1]; d[o + 2] = v[2]; d[o + 3] = v[3] ?? 255; } q.putImageData(im, 0, 0); return k; };

/** Realistik: sepasang kasut tumit kristal di tangga marmar, kilauan bergerak dan kelopak jatuh. */
const bg = (c: C) => {
  c.drawImage(fld((x, y) => { const k = Math.exp(-(((x - 1100) / 900) ** 2) - ((y - 320) / 520) ** 2), b = 0.5 + 0.5 * Math.sin(x * 0.011 + Math.sin(x * 0.003) * 2); return [96 + 130 * k + 12 * b, 120 + 116 * k + 12 * b, 160 + 84 * k + 10 * b]; }), 0, 0, W, H); const r = mulberry32(3); for (let i = 0; i < 40; i++) { const q = 20 + r() * 60; el(c, r() * W, r() * 560, q, q, `rgba(255,255,255,${0.03 + r() * 0.07})`); }
  for (let k = 0; k < 3; k++) { const y = 690 + k * 150, x0 = 0; c.fillStyle = lg(c, 0, y, 0, y + 54, '#ffffff', '#eef2f7'); c.fillRect(x0, y, W, 54); c.fillStyle = lg(c, 0, y + 54, 0, y + 150, '#aebccd', '#dbe3ec', '#c5d0dd'); c.fillRect(x0, y + 54, W, 96); for (let i = 0; i < 9; i++) { let x = r() * W; const p = [[x, y]]; for (let q = 1; q < 6; q++) { x += (r() - 0.4) * 130; p.push([x, y + q * 26]); } ln(c, p, `rgba(110,125,150,${0.08 + r() * 0.16})`, 1.5 + r() * 5); } rr(c, 0, y + 50, W, 6, 0, 'rgba(70,90,120,.3)'); }
};
const SHO = 'M-330 20C-336 2 -310 -10 -262 -14C-170 -24 -96 -70 -10 -150C60 -214 140 -286 214 -302C250 -306 268 -290 268 -262C268 -232 262 -214 256 -196C262 -130 262 -60 258 22L238 22C236 -50 226 -110 204 -152C150 -110 92 -54 30 -10C-30 28 -120 34 -200 32C-260 32 -326 36 -330 20Z';
const FC = tris(-340, -310, 620, 350, 22, 12, 12);
const shoe = (c: C, x: number, y: number, s: number, t: number, a: number) => at(c, x, y, 0, s, () => {
  sh(c, -60, 26, 320, 20, 0.45, '#2a3a5a'); sh(c, 250, 26, 40, 9, 0.5, '#2a3a5a'); pf(c, 'M40 -120C100 -180 160 -250 222 -284C214 -220 196 -180 150 -130C110 -92 60 -90 40 -120Z', 'rgba(70,90,130,.55)'); clip(c, SHO, () => { c.fillStyle = lg(c, -330, -200, 270, 40, '#f4f9ff', '#a9c0e0', '#e9f2ff', '#8fa8cf'); c.fillRect(-340, -310, 620, 350); FC.forEach((q) => { const k = 0.5 + 0.5 * Math.sin(q.n * 40 + q.x * 0.02 - TAU * t * (1 + Math.floor(q.n * 3)) + a), v = k ** 3; pg(c, q.p, q.n > 0.86 ? ca('#ffd6ec', 0.35 + 0.5 * v) : q.n < 0.14 ? ca('#bfe8ff', 0.35 + 0.5 * v) : ca(mx('#5f7db0', '#ffffff', k), 0.28 + 0.55 * v)); }); ps(c, 'M-310 2C-170 -14 -60 -60 40 -150C110 -214 170 -270 230 -288', 'rgba(255,255,255,.85)', 7); }); ps(c, SHO, 'rgba(255,255,255,.9)', 3); ps(c, 'M-10 -150C40 -110 100 -96 150 -130C196 -176 214 -220 222 -284', 'rgba(255,255,255,.9)', 5);
  gem(c, -120, -58, 0.8, t, a); for (let i = 0; i < 9; i++) { const b = (i / 9) * TAU; el(c, -120 + Math.cos(b) * 54, -60 + Math.sin(b) * 48, 9, 9, rg(c, -122 + Math.cos(b) * 54, -63 + Math.sin(b) * 48, 11, '#ffffff', '#c4d6f0', '#7f98c4')); } });
const draw = (c: C, t: number) => {
  shoe(c, 1330, 824, 1.0, t, 1.7); shoe(c, 1120, 972, 1.34, t, 0); for (let i = 0; i < 26; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618), q = FC[(i * 37) % FC.length]; const x = 1120 + q.x * 1.34, y = 972 + q.y * 1.34; if (q.y > -150 - q.x * 0.55 - 60 && q.y < -q.x * 0.3 + 30) spk(c, x, y, 54, '#e9f4ff', pulse(u, 0.5, 0.08)); }
  for (let i = 0; i < 24; i++) { const u = fr(t + i * 0.618), x = ((i * 283) % W) + 70 * Math.sin(u * 6 + i), y = -50 + 1180 * u, s = 0.7 + (i % 4) * 0.28; at(c, x, y, u * 7 + i, s, () => { c.scale(1, 0.35 + 0.65 * Math.abs(Math.sin(u * 9 + i))); pf(c, 'M0 -26C24 -20 26 16 0 28C-26 16 -24 -20 0 -26Z', lg(c, 0, -26, 0, 28, '#ffffff', i % 2 ? '#f6cfd6' : '#dfe8f8')); }); }
  for (const [x, y, r] of [[350, 838, 0.3], [520, 986, 1.3], [200, 992, 2], [700, 700, 0.8], [1750, 850, 2.4]]) at(c, x, y, r, 1, () => { el(c, 4, 6, 24, 10, 'rgba(50,70,110,.25)'); pf(c, 'M-26 0C-18 -14 18 -14 28 0C16 10 -18 10 -26 0Z', '#f9dbe0'); });
};
export const C0464CrystalHeels: React.FC = () => <Cv draw={draw} bg={bg} />;
