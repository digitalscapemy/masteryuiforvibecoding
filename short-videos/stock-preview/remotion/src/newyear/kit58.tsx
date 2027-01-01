import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Alat lukis kanvas untuk unit newyear-05..08: digit 2028 sebagai path sendiri, 3D ringkas, glow, noise. Tiada font. */
export type C = CanvasRenderingContext2D;
export type P2 = [number, number];
export type P3 = [number, number, number];
export type M = (x: number, y: number, z: number) => P3;
export const PI = Math.PI, {sin, cos, abs, min, max, floor, hypot, atan2, sqrt, round, exp, pow} = Math;
export const cl = (x: number, a = 0, b = 1) => min(b, max(a, x));
export const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
export const fr = (x: number) => x - floor(x);
export const win = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) * (1 - ss(c, d, t));
export const lp = (a: number, b: number, k: number) => a + (b - a) * k;
export const R = (s: number) => mulberry32(s);
export const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

const rgbC: Record<string, P3> = {};
const rgb = (h: string): P3 => (rgbC[h] ??= (h.length === 4 ? [1, 2, 3].map((i) => parseInt(h[i] + h[i], 16)) : [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))) as P3);
const hx = (v: number) => cl(round(v), 0, 255).toString(16).padStart(2, '0');
export const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), j = cl(k); return '#' + [0, 1, 2].map((i) => hx(lp(p[i], q[i], j))).join(''); };
export const sh = (c: string, k: number) => (k <= 1 ? mix('#000000', c, k) : mix(c, '#ffffff', k - 1));
export const al = (c: string, a: number) => { const p = rgb(c); return `rgba(${p[0]},${p[1]},${p[2]},${cl(a)})`; };
export const hsl = (h: number, s: number, l: number) => { const f = (n: number) => { const k = (n + fr(h) * 12) % 12; return 255 * (l - s * min(l, 1 - l) * max(-1, min(k - 3, 9 - k, 1))); }; return '#' + hx(f(0)) + hx(f(8)) + hx(f(4)); };
export const ramp = (cs: string[], k: number) => { const u = cl(k) * (cs.length - 1), i = min(cs.length - 2, floor(u)); return mix(cs[i], cs[i + 1], u - i); };

export const cv = (w: number, h: number, f: (c: C) => void, s = 2) => {
  const e = document.createElement('canvas'); e.width = round(w * s); e.height = round(h * s);
  const c = e.getContext('2d', {willReadFrequently: true})!; c.scale(s, s); f(c); return e;
};
/** Scene kanvas: bg dilukis sekali (cache), draw setiap frame, top = lapisan pegun di atas. */
export const mk = (draw: (c: C, t: number) => void, bg?: (c: C) => void, top?: (c: C) => void): React.FC => {
  let b: HTMLCanvasElement | null = null, u: HTMLCanvasElement | null = null;
  return () => {
    const t = useT(), ref = useRef<HTMLCanvasElement>(null);
    useLayoutEffect(() => {
      const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
      if (bg && !b) b = cv(W, H, bg);
      if (top && !u) u = cv(W, H, top);
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      if (b) c.drawImage(b, 0, 0); else c.clearRect(0, 0, 2 * W, 2 * H);
      c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round';
      c.save(); draw(c, t); c.restore();
      if (u) { c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(u, 0, 0); }
    }, [t]);
    return <AbsoluteFill><canvas ref={ref} width={2 * W} height={2 * H} style={{width: W, height: H}} /></AbsoluteFill>;
  };
};
/** Nilai malas: dikira sekali dalam browser. */
export const lazy = <T,>(f: () => T) => { let v: T | undefined; return () => (v ??= f()); };

// ---------- bentuk asas ----------
export const poly = (c: C, p: readonly (readonly number[])[], f?: string | CanvasGradient | null, close = true, s?: string | CanvasGradient, lw = 1) => {
  c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath();
  if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); }
};
export const line = (c: C, p: readonly (readonly number[])[], s: string | CanvasGradient, lw: number, close = false) => poly(c, p, null, close, s, lw);
export const circ = (c: C, x: number, y: number, r: number, f?: string | CanvasGradient | null, s?: string, lw = 1) => { c.beginPath(); c.arc(x, y, max(0, r), 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
export const ell = (c: C, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string, lw = 1, a = 0) => { c.beginPath(); c.ellipse(x, y, max(0, rx), max(0, ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
export const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | null, s?: string, lw = 1) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
export const pt = (c: C, d: string, f?: string | CanvasGradient | null, s?: string, lw = 1) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(p); } };
export const at = (c: C, x: number, y: number, rot: number, sc: number | P2, f: () => void) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); if (typeof sc === 'number') c.scale(sc, sc); else c.scale(sc[0], sc[1]); f(); c.restore(); };
export const lg = (c: C, x0: number, y0: number, x1: number, y1: number, cs: (string | [number, string])[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); cs.forEach((q, i) => (typeof q === 'string' ? g.addColorStop(i / (cs.length - 1), q) : g.addColorStop(q[0], q[1]))); return g; };
export const rg = (c: C, x: number, y: number, r: number, cs: (string | [number, string])[], fx = x, fy = y) => { const g = c.createRadialGradient(fx, fy, 0, x, y, r); cs.forEach((q, i) => (typeof q === 'string' ? g.addColorStop(i / (cs.length - 1), q) : g.addColorStop(q[0], q[1]))); return g; };
export const fill = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
export const sky = (c: C, cs: (string | [number, string])[], y1 = H) => fill(c, lg(c, 0, 0, 0, y1, cs));
export const star = (x: number, y: number, r: number, n = 5, k = 0.45, a = -PI / 2): P2[] => N(n * 2, (i) => [x + cos(a + (i * PI) / n) * r * (i % 2 ? k : 1), y + sin(a + (i * PI) / n) * r * (i % 2 ? k : 1)]);
export const vig = (c: C, a = 0.4, col = '#000000', r = 1150) => fill(c, rg(c, W / 2, H / 2, r, [[0, al(col, 0)], [0.55, al(col, 0)], [1, al(col, a)]]));
/** Bintik halus pegun (guna dalam bg/top sahaja). */
export const grain = (c: C, a = 0.05, seed = 5, sz = 1) => { const r = R(seed), e = cv(480, 480, (q) => { for (let i = 0; i < 52000; i++) { q.fillStyle = r() > 0.5 ? `rgba(255,255,255,${r()})` : `rgba(0,0,0,${r()})`; q.fillRect(r() * 480, r() * 480, 0.5 + r() * sz, 0.5 + r() * sz); } }); c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(e, 'repeat')!; c.scale(0.5, 0.5); c.fillRect(0, 0, 2 * W, 2 * H); c.restore(); };
const GL: Record<string, HTMLCanvasElement> = {};
/** Cahaya lembut (sprite jejarian), komposit lighter. */
export const glow = (c: C, x: number, y: number, r: number, col: string, a = 1, ry = r, op: GlobalCompositeOperation = 'lighter') => {
  if (a <= 0.003 || r <= 0) return;
  const s = (GL[col] ??= cv(128, 128, (q) => { q.fillStyle = rg(q, 64, 64, 64, [[0, al(col, 1)], [0.12, al(col, 0.72)], [0.3, al(col, 0.33)], [0.55, al(col, 0.1)], [1, al(col, 0)]]); q.fillRect(0, 0, 128, 128); }));
  const g = c.globalAlpha, o = c.globalCompositeOperation; c.globalAlpha = g * cl(a); c.globalCompositeOperation = op; c.drawImage(s, x - r, y - ry, 2 * r, 2 * ry); c.globalAlpha = g; c.globalCompositeOperation = o;
};
export const add = (c: C, f: () => void) => { c.save(); c.globalCompositeOperation = 'lighter'; f(); c.restore(); };
/** Bebola berlorek. */
export const ball = (c: C, x: number, y: number, r: number, col: string, hi = 0.75, dark = 0.45) => circ(c, x, y, r, rg(c, x, y, r, [[0, mix(col, '#ffffff', hi)], [0.25, mix(col, '#ffffff', hi * 0.3)], [0.65, col], [1, sh(col, dark)]], x - r * 0.35, y - r * 0.4));

// ---------- noise ----------
const PM = (() => { const r = R(99), a = N(256, (i) => i); for (let i = 255; i > 0; i--) { const j = floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return Uint8Array.from([...a, ...a]); })();
const fd = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
/** Value noise 2D 0..1. */
export const ns = (x: number, y = 0) => { const i = floor(x), j = floor(y), u = fd(x - i), v = fd(y - j), a = i & 255, b = j & 255, q = (m: number, n: number) => PM[PM[m & 255] + (n & 255)] / 255; return lp(lp(q(a, b), q(a + 1, b), u), lp(q(a, b + 1), q(a + 1, b + 1), u), v); };
export const fbm = (x: number, y = 0, o = 4) => { let s = 0, a = 0.5, n = 0; for (let i = 0; i < o; i++) { s += a * ns(x, y); n += a; a *= 0.5; x = x * 2.03 + 17.1; y = y * 2.03 + 9.7; } return s / n; };
/** Shader per piksel pada kanvas kecil, dibesarkan licin. f(x,y) dalam koordinat 1920x1080 → [r,g,b,a 0..255]. */
export const pix = (c: C, w: number, f: (x: number, y: number, o: number[]) => void, x0 = 0, y0 = 0, pw = W, ph = H) => {
  const h = round((w * ph) / pw), e = document.createElement('canvas'); e.width = w; e.height = h; const q = e.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(w, h), o = [0, 0, 0, 255];
  for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k += 4) { o[3] = 255; f(x0 + ((i + 0.5) / w) * pw, y0 + ((j + 0.5) / h) * ph, o); im.data[k] = o[0]; im.data[k + 1] = o[1]; im.data[k + 2] = o[2]; im.data[k + 3] = o[3]; }
  q.putImageData(im, 0, 0); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(e, x0, y0, pw, ph);
};
export const RGB = rgb;
/** Rabung/bukit: isi bawah garis noise. */
export const ridge = (c: C, y: number, amp: number, f: number, seed: number, col: string | CanvasGradient, o = 4, off = 0) => { const p: P2[] = [[-10, H + 10]]; for (let x = -10; x <= W + 10; x += 6) p.push([x, y - (fbm((x + off) * f + seed * 13.7, seed, o) - 0.5) * 2 * amp]); p.push([W + 10, H + 10]); poly(c, p, col); };

// ---------- digit ----------
/** Garis tengah digit dalam kotak w×1 (y ke bawah). 8 = satu gelung angka lapan bersambung. */
export const DG = (d: number, w = 0.6): P2[] => {
  const p: P2[] = [], r = w / 2;
  if (d === 0) for (let i = 0; i < 160; i++) { const a = -PI / 2 + (i / 160) * TAU, s = pow(abs(cos(a)), 0.86) * Math.sign(cos(a)); p.push([r + r * s, 0.5 + 0.5 * sin(a)]); }
  else if (d === 2) {
    for (let i = 0; i <= 60; i++) { const a = PI * 1.04 + (i / 60) * PI * 1.14; p.push([r + r * cos(a), 0.3 + 0.3 * sin(a)]); }
    const [ax, ay] = p[p.length - 1], tx = -sin(PI * 2.18) * r, ty = cos(PI * 2.18) * 0.3, L = 0.9;
    for (let i = 1; i <= 50; i++) { const u = i / 50, v = 1 - u, bx = ax + tx * L, by = ay + ty * L; p.push([v * v * ax + 2 * u * v * bx * 0.98 + u * u * 0, v * v * ay + 2 * u * v * (by * 0.5 + 0.34) + u * u]); }
    for (let i = 1; i <= 30; i++) p.push([(i / 30) * w, 1]);
  } else {
    const a1 = 0.235, b1 = 0.265, k = 0.86;
    for (let i = 0; i < 80; i++) { const a = PI / 2 - (i / 80) * TAU; p.push([r + r * k * cos(a), a1 + a1 * sin(a)]); }
    for (let i = 0; i < 80; i++) { const a = -PI / 2 + (i / 80) * TAU; p.push([r + r * cos(a), 1 - b1 + b1 * sin(a)]); }
  }
  return p;
};
export const closed = (i: number) => i === 1 || i === 3;
export const plen = (p: P2[], close = false) => { let s = 0; for (let i = 1; i < p.length; i++) s += hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return close ? s + hypot(p[0][0] - p[p.length - 1][0], p[0][1] - p[p.length - 1][1]) : s; };
/** n titik sama jarak [x,y,sudut]. */
export const res = (p: P2[], n: number, close = false): P3[] => { const q = close ? [...p, p[0]] : p, L = plen(q), o: P3[] = []; let i = 1, s = 0; for (let k = 0; k < n; k++) { const d = (L * k) / (close ? n : max(1, n - 1)); for (;;) { const e = hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]); if (s + e >= d || i >= q.length - 1) { const u = e ? cl((d - s) / e) : 0; o.push([lp(q[i - 1][0], q[i][0], u), lp(q[i - 1][1], q[i][1], u), atan2(q[i][1] - q[i - 1][1], q[i][0] - q[i - 1][0])]); break; } s += e; i++; } } return o; };
export const YS = [2, 0, 2, 8];
/** Empat garis tengah 2028 berpusat (cx,cy), tinggi h, jarak g×h. */
export const Y4 = (cx: number, cy: number, h: number, g = 0.3, w = 0.6): P2[][] => { const tw = (4 * w + 3 * g) * h; return YS.map((d, i) => DG(d, w).map(([x, y]) => [cx - tw / 2 + (i * (w + g) + x) * h, cy + (y - 0.5) * h] as P2)); };
/** Jarak (x,y) ke garis tengah terdekat. */
export const dist = (Y: P2[][], x: number, y: number) => { let m = 1e9; for (let k = 0; k < Y.length; k++) { const p = Y[k], n = p.length, e = closed(k) ? n : n - 1; for (let i = 0; i < e; i++) { const a = p[i], b = p[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy, u = L ? cl(((x - a[0]) * dx + (y - a[1]) * dy) / L) : 0, q = (x - a[0] - u * dx) ** 2 + (y - a[1] - u * dy) ** 2; if (q < m) m = q; } } return sqrt(m); };
/** Medan jarak pra-kira (grid s px) + sampel bilinear: untuk pix(). */
export const field = (Y: P2[][], s = 8) => { const w = floor(W / s) + 2, h = floor(H / s) + 2, a = new Float32Array(w * h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) a[j * w + i] = dist(Y, i * s, j * s); return (x: number, y: number) => { const u = cl(x / s, 0, w - 1.01), v = cl(y / s, 0, h - 1.01), i = floor(u), j = floor(v), k = j * w + i; return lp(lp(a[k], a[k + 1], u - i), lp(a[k + w], a[k + w + 1], u - i), v - j); }; };
export const yline = (c: C, Y: P2[][], s: string | CanvasGradient, lw: number) => Y.forEach((p, i) => line(c, p, s, lw, closed(i)));
/** Bitmap 5×7. */
const B57: Record<number, string> = {2: '01110100010000100010001000100011111', 0: '01110100011000110001100011000101110', 8: '01110100011000101110100011000101110'};
/** Sel [kolum,baris,digit] 2028 dalam grid 23×7. */
export const BITS = YS.flatMap((d, k) => [...B57[d]].flatMap((b, i) => (b === '1' ? [[(i % 5) + k * 6, floor(i / 5), k] as P3] : [])));
/** Kontur digit (kotak w×1, y bawah) untuk ekstrusi: blok atau bulat. */
export const GL2 = (d: number, th = 0.2, w = 0.62, rd = false): P2[][] => {
  const q = (x0: number, y0: number, x1: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  if (!rd) {
    if (d === 0) return [q(0, 0, w, 1), q(th, th, w - th, 1 - th).reverse()];
    if (d === 8) return [q(0, 0, w, 1), q(th, th, w - th, 0.5 - th / 2).reverse(), q(th, 0.5 + th / 2, w - th, 1 - th).reverse()];
    const a = 0.5 - th / 2, b = 0.5 + th / 2; return [[[0, 0], [w, 0], [w, b], [th, b], [th, 1 - th], [w, 1 - th], [w, 1], [0, 1], [0, a], [w - th, a], [w - th, th], [0, th]]];
  }
  const e = (cx: number, cy: number, rx: number, ry: number, n = 56): P2[] => N(n, (i) => [cx + rx * cos((i / n) * TAU), cy + ry * sin((i / n) * TAU)]), r = w / 2;
  if (d === 0) return [e(r, 0.5, r, 0.5), e(r, 0.5, r - th, 0.5 - th).reverse()];
  if (d === 8) {
    const a: [number, number, number, number] = [r, 0.27, r * 0.9, 0.27], b: [number, number, number, number] = [r, 0.71, r, 0.29], ins = (p: P2, o: number[]) => ((p[0] - o[0]) / o[2]) ** 2 + ((p[1] - o[1]) / o[3]) ** 2 < 1;
    const A = N(90, (i): P2 => { const t = PI / 2 + (i / 90) * TAU; return [a[0] + a[2] * cos(t), a[1] + a[3] * sin(t)]; }).filter((p) => !ins(p, b)), B = N(90, (i): P2 => { const t = -PI / 2 + (i / 90) * TAU; return [b[0] + b[2] * cos(t), b[1] + b[3] * sin(t)]; }).filter((p) => !ins(p, a));
    return [[...A, ...B], e(r, 0.27, r * 0.9 - th, 0.27 - th * 0.86).reverse(), e(r, 0.71, r - th, 0.29 - th * 0.9).reverse()];
  }
  const s = res(DG(2, w - th).map(([x, y]) => [x + th / 2, th / 2 + y * (1 - th)] as P2), 90), L: P2[] = [], Rr: P2[] = [];
  const kn = s.findIndex((p, i) => i > 50 && abs(p[2]) < 0.02);
  s.forEach(([x, y, g], i) => { const nx = -sin(g) * th / 2, ny = cos(g) * th / 2; if (i < kn - 1) { if (y + ny < 1 - th) L.push([x + nx, y + ny]); if (true) Rr.push([x - nx, min(y - ny, 1 - th)]); } });
  const o2: P2[] = [...Rr.reverse().filter((p, i, z) => !(p[1] >= 1 - th && i + 1 < z.length && z[i + 1][1] >= 1 - th)), ...L, [0, 1 - th * 0.95], [0, 1], [w, 1], [w, 1 - th]]; let A = 0; o2.forEach((p, i) => { const b = o2[(i + 1) % o2.length]; A += p[0] * b[1] - b[0] * p[1]; });
  return [A > 0 ? o2 : o2.reverse()];
};
/** Path2D kontur digit ke-i daripada 2028, kiri x, atas y, tinggi h. */
export const gp = (k: P2[][], x: number, y: number, h: number) => { const p = new Path2D(); k.forEach((q) => { q.forEach((a, i) => (i ? p.lineTo(x + a[0] * h, y + a[1] * h) : p.moveTo(x + a[0] * h, y + a[1] * h))); p.closePath(); }); return p; };

// ---------- 3D ----------
export const tr = (a: number, b: number, d: number): M => (x, y, z) => [x + a, y + b, z + d];
export const rX = (a: number): M => { const s = sin(a), k = cos(a); return (x, y, z) => [x, y * k - z * s, y * s + z * k]; };
export const rY = (a: number): M => { const s = sin(a), k = cos(a); return (x, y, z) => [x * k + z * s, y, -x * s + z * k]; };
export const rZ = (a: number): M => { const s = sin(a), k = cos(a); return (x, y, z) => [x * k - y * s, x * s + y * k, z]; };
export const sc = (a: number, b = a, d = a): M => (x, y, z) => [x * a, y * b, z * d];
/** comp(f,g,h): h dahulu, kemudian g, kemudian f. */
export const comp = (...f: M[]): M => (x, y, z) => f.reduceRight<P3>((p, m) => m(...p), [x, y, z]);
export const ID: M = (x, y, z) => [x, y, z];
export type Cam = {yaw?: number; pitch?: number; d?: number; f?: number; t?: P3; cx?: number; cy?: number; ortho?: number};
/** Dunia: x kanan, y ATAS, z ke arah kamera. */
export class S3 {
  q: [number, (c: C) => void][] = []; L: P3; pr: (p: P3) => P3; amb: number; cam: M;
  constructor(o: Cam, L: P3 = [-0.45, 0.8, 0.5], amb = 0.42) {
    const {yaw = 0, pitch = 0, d = 1500, f = 1500, t = [0, 0, 0], cx = W / 2, cy = H / 2, ortho} = o, a = rY(yaw), b = rX(pitch), n = hypot(...L);
    this.L = [L[0] / n, L[1] / n, L[2] / n]; this.amb = amb; this.cam = comp(b, a, tr(-t[0], -t[1], -t[2]));
    this.pr = (p) => { const v = this.cam(...p), k = ortho ?? f / max(20, d - v[2]); return [cx + v[0] * k, cy - v[1] * k, v[2]]; };
  }
  s(z: number) { return z; }
  add(p: P3, fn: (c: C, s: P3) => void, bias = 0) { const s = this.pr(p); this.q.push([s[2] + bias, (c) => fn(c, s)]); }
  lit(a: P3, b: P3, d: P3) { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], k = hypot(n[0], n[1], n[2]) || 1; return this.amb + (1.08 - this.amb) * max(0, (n[0] * this.L[0] + n[1] * this.L[1] + n[2] * this.L[2]) / k); }
  /** Poligon CCW dilihat dari luar. cull = buang muka belakang. */
  face(p: P3[], col: string, cull = true, bias = 0, flat = 0) {
    const s = p.map(this.pr); let A = 0; for (let i = 0; i < s.length; i++) { const a = s[i], b = s[(i + 1) % s.length]; A += a[0] * b[1] - b[0] * a[1]; }
    if (cull && A >= 0) return; const k = flat || this.lit(p[0], p[1], p[2]), f = sh(col, k > 1 ? 1 + (k - 1) * 2 : k); let z = 0; s.forEach((v) => (z += v[2]));
    this.q.push([z / s.length + bias, (c) => poly(c, s, f, true, f, 0.7)]);
  }
  box(m: M, x: number, y: number, z: number, w: number, h: number, d: number, col: string | string[], bias = 0) {
    const v = (i: number, j: number, k: number) => m(x + i * w, y + j * h, z + k * d), K = (i: number) => (typeof col === 'string' ? col : col[i % col.length]);
    this.face([v(0, 1, 1), v(1, 1, 1), v(1, 1, 0), v(0, 1, 0)], K(0), true, bias); this.face([v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1)], K(1), true, bias); this.face([v(1, 0, 1), v(1, 0, 0), v(1, 1, 0), v(1, 1, 1)], K(2), true, bias);
    this.face([v(0, 0, 0), v(0, 0, 1), v(0, 1, 1), v(0, 1, 0)], K(2), true, bias); this.face([v(1, 0, 0), v(0, 0, 0), v(0, 1, 0), v(1, 1, 0)], K(1), true, bias); this.face([v(0, 0, 0), v(1, 0, 0), v(1, 0, 1), v(0, 0, 1)], K(0), true, bias);
  }
  /** Silinder/kon paksi y dari y0 ke y1. */
  cyl(m: M, r0: number, r1: number, y0: number, y1: number, col: string, n = 24, top: string | null = col, bias = 0) {
    const a = N(n, (i) => [cos((i / n) * TAU), -sin((i / n) * TAU)]);
    for (let i = 0; i < n; i++) { const p = a[i], q = a[(i + 1) % n]; this.face([m(p[0] * r0, y0, p[1] * r0), m(q[0] * r0, y0, q[1] * r0), m(q[0] * r1, y1, q[1] * r1), m(p[0] * r1, y1, p[1] * r1)], col, true, bias); }
    if (top) { this.face(a.map((p) => m(p[0] * r1, y1, p[1] * r1)), top, true, bias + 0.5); this.face(a.map((p) => m(p[0] * r0, y0, p[1] * r0)).reverse(), top, true, bias); }
  }
  ball(p: P3, r: number, col: string, hi = 0.75, dark = 0.45, bias = 0) { const s = this.pr(p), e = this.pr([p[0], p[1] + 1, p[2]]), k = hypot(e[0] - s[0], e[1] - s[1]), u = this.pr([p[0] + 1, p[1], p[2]]), k2 = max(k, hypot(u[0] - s[0], u[1] - s[1])); this.q.push([s[2] + bias, (c) => ball(c, s[0], s[1], r * k2, col, hi, dark)]); }
  /** Ekstrusi kontur (y bawah 0..1) → m(x*h, -y*h, 0..dep). Muka depan z=dep. Satu objek. */
  ext(m: M, ks: P2[][], h: number, dep: number, face: string | ((c: C, s: P3[][]) => void), side: string, bias = 0) {
    const sub: [number, P3[], string][] = [];
    ks.forEach((k) => k.forEach((a, i) => { const b = k[(i + 1) % k.length], p = [m(a[0] * h, -a[1] * h, 0), m(a[0] * h, -a[1] * h, dep), m(b[0] * h, -b[1] * h, dep), m(b[0] * h, -b[1] * h, 0)], s = p.map(this.pr), A = (s[1][0] - s[0][0]) * (s[2][1] - s[0][1]) - (s[1][1] - s[0][1]) * (s[2][0] - s[0][0]), B = (s[2][0] - s[0][0]) * (s[3][1] - s[0][1]) - (s[2][1] - s[0][1]) * (s[3][0] - s[0][0]); if (A + B >= 0) return; const l = this.lit(p[0], p[1], p[2]); sub.push([(s[0][2] + s[2][2]) / 2, s, sh(side, l > 1 ? 1 + (l - 1) * 2 : l)]); }));
    sub.sort((a, b) => a[0] - b[0]);
    const fz = (z: number) => ks.map((k) => k.map((a) => this.pr(m(a[0] * h, -a[1] * h, z)))), F = fz(dep), a = F[0], o = this.cam(...m(0, 0, dep)), ix = this.pr(m(0, 0, dep)), iy = this.pr(m(1, 0, dep)), iz = this.pr(m(0, 1, dep)), front = (iy[0] - ix[0]) * (iz[1] - ix[1]) - (iy[1] - ix[1]) * (iz[0] - ix[0]) < 0, G = front ? F : fz(0);
    const lf = front ? this.lit(m(0, 0, dep), m(1, 0, dep), m(0, 1, dep)) : this.lit(m(0, 0, 0), m(0, 1, 0), m(1, 0, 0)); void a; void o;
    this.q.push([this.pr(m(ks[0][0][0] * h + 0.3 * h, -0.5 * h, dep / 2))[2] + bias, (c) => { sub.forEach((s) => poly(c, s[1], s[2], true, s[2], 0.8)); if (typeof face !== 'string' && front) return face(c, G); c.beginPath(); G.forEach((k) => { k.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); }); c.fillStyle = sh(typeof face === 'string' ? face : side, lf > 1 ? 1 + (lf - 1) * 2 : lf); c.fill('evenodd'); }]);
  }
  flush(c: C) { this.q.sort((a, b) => a[0] - b[0]); this.q.forEach((i) => i[1](c)); this.q = []; }
}
/** Posisi kiri setiap digit (berpusat 0) bagi kontur lebar w, jarak g, tinggi h. */
export const LX = (h: number, w = 0.62, g = 0.2) => N(4, (i) => (i * (w + g) - (4 * w + 3 * g) / 2) * h);
/** Jejak 2D berbentuk kontur gear. */
export const gear = (r: number, n: number, d: number, a = 0): P2[] => N(n * 4, (i) => { const u = a + ((i + 0.5) / (n * 4)) * TAU, k = i % 4, q = k === 0 || k === 3 ? r - d : r; return [q * cos(u), q * sin(u)]; });
/** Kitaran muncul-hilang zarah. */
export const life = (u: number, a = 0.12, b = 0.75) => ss(0, a, u) * (1 - ss(b, 1, u));
/** Salji/zarah jatuh berkala: k pusingan integer. */
export const fall = (c: C, n: number, seed: number, t: number, col: string, r0: number, r1: number, sp: number, a = 0.9, drift = 40) => { const r = R(seed); c.fillStyle = col; for (let i = 0; i < n; i++) { const x = r() * (W + 200) - 100, y0 = r(), s = r0 + r() * r() * (r1 - r0), k = max(1, round(sp * (0.5 + s / r1))), p = r(), y = fr(y0 + k * t) * (H + 60) - 30; c.globalAlpha = a * (0.45 + 0.55 * r()); c.beginPath(); c.arc(x + sin(TAU * (t * (1 + (i % 2)) + p)) * drift, y, s, 0, TAU); c.fill(); } c.globalAlpha = 1; };
export {H, pulse, TAU, W};
/** Kepala skru/cakera logam. */
export const ring58 = (c: C, x: number, y: number, r: number, col: string) => { circ(c, x + 2, y + 4, r, '#00000066'); circ(c, x, y, r, lg(c, x - r, y - r, x + r, y + r, [sh(col, 1.6), col, sh(col, 0.4)])); circ(c, x, y, r * 0.78, lg(c, x + r, y + r, x - r, y - r, [sh(col, 1.4), col, sh(col, 0.5)])); };
/** Denyut Gauss tanpa pusingan. */
export const pulse58 = (x: number, c: number, w: number) => exp(-(((x - c) / w) ** 2));
/** Topeng raster 2028: grid nx×ny sel, digit blok/bulat, kembalikan fungsi dalam-digit. */
export const grid58 = (nx: number, ny: number, h: number, th = 0.22, w = 0.64, g = 0.2, rd = false, dy = 0) => { const e = cv(nx, ny, (c) => { c.fillStyle = '#fff'; YS.forEach((d, i) => c.fill(gp(GL2(d, th, w, rd), nx / 2 + LX(h, w, g)[i], ny / 2 - h / 2 + dy, h), 'evenodd')); }, 1), d = e.getContext('2d')!.getImageData(0, 0, nx, ny).data; return (i: number, j: number) => i >= 0 && j >= 0 && i < nx && j < ny && d[(j * nx + i) * 4 + 3] > 127; };
