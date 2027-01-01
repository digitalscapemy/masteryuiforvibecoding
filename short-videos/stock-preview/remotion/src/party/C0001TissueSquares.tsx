import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/* Paip canvas + matematik lukisan untuk unit party-01..04 (bukan susun atur atau objek). */
export type X = CanvasRenderingContext2D;
export const mod = (a: number, b = 1) => ((a % b) + b) % b;
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const sm = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const pc = new Map<string, number[]>();
const P = (s: string) => { if (s[0] !== '#') return s.slice(5, -1).split(',').slice(0, 3).map(Number); let v = pc.get(s); if (!v) { const h = s.length === 4 ? [...s.slice(1)].map((q) => q + q).join('') : s.slice(1); v = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); pc.set(s, v); } return v; };
/** Campur dua warna hex; k 0..1, al = alfa. */
export const mix = (a: string, b: string, k: number, al = 1) => { const p = P(a), q = P(b); return `rgba(${p.map((v, i) => Math.round(lerp(v, q[i], cl(k)))).join(',')},${al})`; };
/** Gelap (-1) atau cerah (+1). */
export const sh = (c: string, k: number, al = 1) => mix(c, k < 0 ? '#000000' : '#ffffff', Math.abs(k), al);
const stops = (g: CanvasGradient, s: string[]) => { s.forEach((c, i) => g.addColorStop(i / (s.length - 1), c)); return g; };
export const lg = (c: X, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
export const rg = (c: X, x: number, y: number, r: number, ...s: string[]) => stops(c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)), s);
/** Canvas 4K yang dilukis semula setiap frame dalam unit 1920x1080. */
export const Cv: React.FC<{d: (c: X, t: number) => void}> = ({d}) => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineCap = 'round'; c.lineJoin = 'round'; d(c, t); });
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const lc = new Map<string, HTMLCanvasElement>();
/** Lapisan pegun: dilukis sekali, disimpan, kemudian ditampal. */
export const put = (c: X, key: string, d: (c: X) => void, x = 0, y = 0, w = W, h = H) => {
  let v = lc.get(key);
  if (!v) { v = document.createElement('canvas'); v.width = w * 2; v.height = h * 2; const k = v.getContext('2d', {willReadFrequently: true})!; k.scale(2, 2); k.lineCap = 'round'; k.lineJoin = 'round'; d(k); lc.set(key, v); }
  c.drawImage(v, x, y, w, h);
};
/** Butir halus untuk lapisan pegun. */
export const grain = (c: X, a: number, w = W, h = H, seed = 5) => { const r = mulberry32(seed); for (let i = 0; i < (w * h) / 45; i++) { c.fillStyle = r() < 0.5 ? `rgba(0,0,0,${a * r()})` : `rgba(255,255,255,${a * r()})`; c.fillRect(r() * w, r() * h, 1 + r() * 1.6, 1 + r() * 1.6); } };
export const fillAll = (c: X, s: string | CanvasGradient) => { c.fillStyle = s; c.fillRect(0, 0, W, H); };
export const el = (c: X, x: number, y: number, rx: number, ry = rx, f?: string | CanvasGradient, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } };
export const rr = (c: X, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } };
export const poly = (c: X, p: number[][], f?: string | CanvasGradient) => { c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); if (f) { c.fillStyle = f; c.fill(); } };
/** Lengkung licin melalui titik. */
export const curve = (c: X, p: number[][], close = false) => {
  const n = p.length, g = (i: number) => (close ? p[mod(i, n)] : p[cl(i, 0, n - 1)]);
  c.beginPath(); c.moveTo(p[0][0], p[0][1]);
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), d = g(i + 1), e = g(i + 2); c.bezierCurveTo(b[0] + (d[0] - a[0]) / 6, b[1] + (d[1] - a[1]) / 6, d[0] - (e[0] - b[0]) / 6, d[1] - (e[1] - b[1]) / 6, d[0], d[1]); }
  if (close) c.closePath();
};
export const star = (c: X, n: number, R: number, r: number, rot = -Math.PI / 2) => poly(c, Array.from({length: n * 2}, (_, i) => { const q = i % 2 ? r : R, a = rot + (i * Math.PI) / n; return [q * Math.cos(a), q * Math.sin(a)]; }));
export const heart = (c: X, s: number) => { c.beginPath(); c.moveTo(0, s * 0.9); c.bezierCurveTo(-s * 1.5, -s * 0.1, -s * 0.75, -s * 1.15, 0, -s * 0.4); c.bezierCurveTo(s * 0.75, -s * 1.15, s * 1.5, -s * 0.1, 0, s * 0.9); c.closePath(); };
/** Kepingan rata berguling 3D (Euler z-x-z, unjuran ortografik). */
export const flip = (c: X, x: number, y: number, rz: number, a: number, r2: number, s: number, d: () => void) => { c.save(); c.translate(x, y); c.rotate(rz); c.scale(s, s * (Math.abs(Math.cos(a)) < 0.04 ? 0.04 : Math.cos(a))); c.rotate(r2); d(); c.restore(); };
export const at = (c: X, x: number, y: number, rot: number, s: number, d: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); d(); c.restore(); };
export const shd = (c: X, x: number, y: number, rx: number, ry: number, a: number, col = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); el(c, 0, 0, rx, rx, rg(c, 0, 0, rx, mix(col, col, 0, a), mix(col, col, 0, a * 0.55), mix(col, col, 0, 0))); c.restore(); };
export const ball = (c: X, x: number, y: number, r: number, col: string) => { const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r); stops(g, [sh(col, 0.65), col, sh(col, -0.12), sh(col, -0.42)]); el(c, x, y, r, r, g); };
/** Nilai rawak berat ke tepi: 0..1, tengah lengang. */
export const edge = (u: number, k = 0.5) => (u < 0.5 ? 0.5 - 0.5 * (1 - u * 2) ** k : 0.5 + 0.5 * (u * 2 - 1) ** k);

/** Cebisan asas berguling: 0 segi empat, 1 bulat, 2 jalur, 3 tiga segi. */
export const bit = (c: X, x: number, y: number, rz: number, a: number, s: number, col: string, k = 0, al = 1) => { if (al <= 0.01 || s <= 0.05) return; c.globalAlpha = al; flip(c, x, y, rz, a, 0, s, () => { c.fillStyle = sh(col, Math.abs(Math.cos(a)) * 0.34 - 0.2); if (k === 1) { c.beginPath(); c.arc(0, 0, 0.85, 0, TAU); c.fill(); } else if (k === 2) c.fillRect(-1.5, -0.34, 3, 0.68); else if (k === 3) { c.beginPath(); c.moveTo(0, -1.1); c.lineTo(1, 0.7); c.lineTo(-1, 0.7); c.fill(); } else c.fillRect(-1, -0.64, 2, 1.28); }); c.globalAlpha = 1; };
export const mk = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
/** Unjuran isometrik dan kotak berlorek. */
export const iso = (ox: number, oy: number, u: number) => (x: number, y: number, z = 0): number[] => [ox + (x - y) * u * 0.866, oy + (x + y) * u * 0.5 - z * u];
export const ibox = (c: X, I: ReturnType<typeof iso>, x: number, y: number, z: number, a: number, b: number, h: number, col: string, top = sh(col, 0.2)) => { poly(c, [I(x, y, z + h), I(x + a, y, z + h), I(x + a, y + b, z + h), I(x, y + b, z + h)], top); poly(c, [I(x, y + b, z + h), I(x + a, y + b, z + h), I(x + a, y + b, z), I(x, y + b, z)], sh(col, -0.05)); poly(c, [I(x + a, y, z + h), I(x + a, y + b, z + h), I(x + a, y + b, z), I(x + a, y, z)], sh(col, -0.22)); };
/** Badan silinder tegak: sisi sahaja (tambah muka atas dengan el). */
export const cyl = (c: X, x: number, y: number, rx: number, h: number, k: number, f: string | CanvasGradient, rb = rx) => { c.beginPath(); c.moveTo(x - rx, y); c.lineTo(x - rb, y + h); c.ellipse(x, y + h, rb, rb * k, 0, Math.PI, 0, true); c.lineTo(x + rx, y); c.ellipse(x, y, rx, rx * k, 0, 0, Math.PI, false); c.closePath(); c.fillStyle = f; c.fill(); };

/** Ubah lapisan pegun jadi sapuan berus: sampel warna, lukis semula sebagai lejang. ang(x,y) = arah berus. */
export const oil = (k: X, n: number, seed: number, len: number, wd: number, ang: (x: number, y: number) => number, w = W, h = H) => { const m = document.createElement('canvas'); m.width = w / 4; m.height = h / 4; const q = m.getContext('2d', {willReadFrequently: true})!; q.drawImage(k.canvas, 0, 0, m.width, m.height); const D = q.getImageData(0, 0, m.width, m.height).data, r = mulberry32(seed); for (let i = 0; i < n; i++) { const e = 1 - (i / n) * 0.62, x = r() * w, y = r() * h, o = (Math.min(m.height - 1, Math.floor(y / 4)) * m.width + Math.min(m.width - 1, Math.floor(x / 4))) * 4, v = (r() - 0.5) * 34, a = ang(x, y) + (r() - 0.5) * 0.7, l = len * e * (0.5 + r()); for (const [d, g, al] of [[0, 0, 0.82], [wd * 0.22, 16, 0.3]] as const) { k.strokeStyle = `rgba(${D[o] + v + g},${D[o + 1] + v + g},${D[o + 2] + v + g},${al})`; k.lineWidth = wd * e * (d ? 0.25 : 1); k.beginPath(); k.moveTo(x - (l / 2) * Math.cos(a), y - (l / 2) * Math.sin(a) - d); k.quadraticCurveTo(x, y + (r() - 0.5) * 8 - d, x + (l / 2) * Math.cos(a), y + (l / 2) * Math.sin(a) - d); k.stroke(); } } };

/** Api lilin: lidah berlapis + cahaya gradient. fk = kelipan (fasa), s = tinggi px. */
export const flame = (c: X, x: number, y: number, s: number, t: number, fk = 0, glow = 1) => { const w = 0.09 * wave(t, 7, fk) + 0.05 * wave(t, 13, fk * 3), h = s * (1 + 0.07 * wave(t, 11, fk * 2)); if (glow) el(c, x, y - h * 0.5, s * 2.4, s * 2.4, rg(c, x, y - h * 0.5, s * 2.4, `rgba(255,200,90,${0.34 * glow})`, `rgba(255,170,60,${0.1 * glow})`, 'rgba(255,170,60,0)')); for (const [k, f] of [[1, '#ff9a2e'], [0.72, '#ffd04f'], [0.42, '#fff6cf']] as const) { c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x - s * 0.34 * k, y - h * 0.18 * k, x - s * 0.26 * k, y - h * 0.55 * k, x + w * s * k * 1.6, y - h * k); c.bezierCurveTo(x + s * 0.3 * k, y - h * 0.5 * k, x + s * 0.34 * k, y - h * 0.16 * k, x, y); c.fillStyle = f; c.fill(); } };

/** Kertas tisu lutsinar bertindih, warna bercampur secara multiply. */
const C = ['#ff6f61', '#ffc93c', '#7cc8f2', '#ff9fb2', '#9ad7c2'];
const r = mulberry32(11), A = Array.from({length: 74}, (_, i) => ({x: edge(r(), 0.34), y: r(), k: 1, s: 70 + r() * 130, h: 0.75 + r() * 0.5, p: r(), q: r(), d: r() < 0.5 ? 1 : -1, c: C[i % 5], a: r() * TAU, f: Array.from({length: 4}, () => r())}));
export const C0001TissueSquares: React.FC = () => <Cv d={(c, t) => {
  put(c, 'bg1', (k) => { fillAll(k, lg(k, 0, 0, W, H, '#fffdf7', '#fbf3e4')); grain(k, 0.05); });
  for (const o of A) {
    const y = mod(o.y + t) * (H + 480) - 240, x = o.x * (W + 160) - 80 + 60 * wave(t, 2, o.p), tl = 0.75 * wave(t, 1, o.q), w = o.s, h = o.s * o.h;
    c.globalCompositeOperation = 'multiply';
    flip(c, x, y, o.a + 0.5 * wave(t, 2, o.p + 0.25), tl, o.d * 0.3 * wave(t, 1, o.p), 1, () => {
      const b = 14 * wave(t, 2, o.q), e = (g: number) => [[-w, -h], [-w * 0.1, -h + b * g], [w, -h * 0.98], [w - b * g, 0], [w * 0.98, h], [0, h - b * g], [-w, h * 0.97], [-w + b * g, 0]];
      c.beginPath(); const p = e(1); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < 9; i += 2) c.quadraticCurveTo(p[i][0], p[i][1], p[(i + 1) % 8][0], p[(i + 1) % 8][1]); c.closePath();
      c.fillStyle = lg(c, -w, -h, w, h, mix(o.c, '#ffffff', 0.28, 0.62), mix(o.c, '#ffffff', 0, 0.68), mix(o.c, '#ffffff', 0.18, 0.6)); c.fill();
      c.lineWidth = 1.4; c.strokeStyle = sh(o.c, -0.12, 0.35);
      for (let i = 0; i < 4; i++) { const u = (o.f[i] * 2 - 1) * w * 0.8; c.beginPath(); c.moveTo(u, -h * 0.9); c.quadraticCurveTo(u + b * 1.4, 0, u * 0.7, h * 0.9); c.stroke(); }
    });
  }
  c.globalCompositeOperation = 'source-over';
}} />;
void H;
