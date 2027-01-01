// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const vn = (x: number, y: number) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, p = u * u * (3 - 2 * u), q = v * v * (3 - 2 * v), A = hs(a, b), B = hs(a + 1, b), C = hs(a, b + 1), D = hs(a + 1, b + 1); return A + (B - A) * p + (C - A) * q + (A - B - C + D) * p * q; };
const fbm = (x: number, y: number, n = 4) => { let s = 0, a = 0.5; for (let i = 0; i < n; i++) { s += a * vn(x, y); x = x * 2 + 17.3; y = y * 2 + 9.1; a *= 0.5; } return s; };
const CX = 1290, CY = 590, R = 320;
const rdg = (x: number, s: number, a: number, b: number) => b - a * (fbm(x * 0.0022 * s + s * 7, s * 3.1, 4) - 0.25);
const N = 2, pw = W / N, ph = H / N;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const ct = Math.cos(TAU * t), st = Math.sin(TAU * t), o3 = [0, 0, 0];
  const M = rg(4200, (i) => { const x = i - 1100; return [rdg(x, 1, 420, 560), rdg(x, 1.8, 330, 590)]; });
  const bg = (x, y) => { const HZ = 610; let yy = y, rf = 0; if (y > HZ) { yy = 2 * HZ - y + 9 * Math.sin(y * 0.11 - TAU * t * 2 + Math.sin(x * 0.006) * 2) * (y - HZ) / 200; rf = 1; } const k = cl(yy / HZ), m = M[Math.max(0, Math.min(4199, Math.round(x + 1100)))]; let r = lp(46, 255, Math.pow(k, 1.3)), g = lp(52, 176, Math.pow(k, 1.5)), b = lp(112, 112, k) + 40 * Math.sin(Math.PI * k);
    const cn = fbm(x * 0.0016 + 3 + ct * 0.1, yy * 0.006 + st * 0.12, 4), cv = ss(0.48, 0.68, cn) * (1 - 0.5 * k); r = lp(r, 255, cv * 0.75); g = lp(g, 150, cv * 0.7); b = lp(b, 140, cv * 0.7);
    const sd = Math.hypot(x - 560, yy - 500); const sg = Math.exp(-sd / 130); r += 120 * sg; g += 110 * sg; b += 60 * sg; if (sd < 46) { r = 255; g = 244; b = 206; }
    if (yy > m[0]) { const h = cl((yy - m[0]) / 200); r = lp(112, 190, h); g = lp(70, 110, h); b = lp(112, 110, h); } if (yy > m[1]) { const h = cl((yy - m[1]) / 160); r = lp(48, 110, h); g = lp(34, 62, h); b = lp(74, 86, h); }
    if (rf) { r = r * 0.78 + 8; g = g * 0.76 + 12; b = b * 0.8 + 24; } o3[0] = r; o3[1] = g; o3[2] = b; };
  const off = document.createElement('canvas'); off.width = pw; off.height = ph;
  const q = off.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(pw, ph), d = im.data;
  for (let j = 0, o = 0; j < ph; j++) for (let i = 0; i < pw; i++, o += 4) {
    const x = (i + 0.5) * N, y = (j + 0.5) * N; let r = 0, g = 0, b = 0;
    const dx = (x - CX) / R, dy = (y - CY) / R, q2 = dx * dx + dy * dy;
    if (y > 880 && q2 > 1) { const n = fbm(x * 0.012, y * 0.03, 4), l = (1 - ss(880, 1080, y) * 0.55), ed = y < 888 ? 50 : 0, sh = Math.exp(-(((x - CX) / 330) ** 2) - ((y - 912) / 26) ** 2), ca = Math.exp(-(((x - CX - 190) / 120) ** 2) - ((y - 935) / 20) ** 2) * (0.9 + 0.1 * ct); r = (40 + 46 * n + ed) * l * (1 - 0.8 * sh) + 190 * ca; g = (30 + 34 * n + ed * 0.6) * l * (1 - 0.8 * sh) + 120 * ca; b = (44 + 34 * n + ed * 0.5) * l * (1 - 0.8 * sh) + 60 * ca; }
    else if (q2 > 1) { bg(x, y); r = o3[0]; g = o3[1]; b = o3[2]; }
    else { const z = Math.sqrt(1 - q2), k = 1 / (0.42 + 0.58 * z), ix = 860 - dx * 760 * k, iy = 590 - dy * 470 * k; bg(ix, iy); const fr2 = Math.pow(1 - z, 3.2); r = o3[0] * (1.04 - 0.5 * fr2); g = o3[1] * (1.02 - 0.5 * fr2); b = o3[2] * (1.04 - 0.4 * fr2); const hx2 = (dx + 0.42) / 0.2, hy = (dy + 0.5) / 0.13, c = Math.cos(0.7), s = Math.sin(0.7), u = hx2 * c - hy * 0.65 * s, v = hx2 * s * 0.65 + hy * c, hl = Math.exp(-(u * u + v * v) * 1.4); r += 190 * hl; g += 180 * hl; b += 170 * hl; const rim = ss(0.9, 1, q2) * (0.5 + 0.5 * dx) * 120; r += rim; g += rim * 0.7; b += rim * 0.5; const aa = cl((1 - Math.sqrt(q2)) * R / 2.2); if (aa < 1) { bg(x, y); r = lp(o3[0], r, aa); g = lp(o3[1], g, aa); b = lp(o3[2], b, aa); } }
    d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = 255;
  }
  q.putImageData(im, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(off, 0, 0, W, H);

};

/** sfera kaca membias landskap senja terbalik: awan dan cahaya bergerak dalam bola. */
export const Z0851GlassSphereDusk: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
