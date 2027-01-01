// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const B0 = rg(8, (i) => [hs(i, 1), hs(i, 2), 92 + 80 * hs(i, 3), i % 2 ? 1 : -1, 1 + (i % 3 === 0 ? 1 : 0)]);
const bgc = (x, y, c1, s1, o) => { const a = x / W, b = y / H, p = 0.5 + 0.5 * Math.sin(2.6 * a + 1.8 * b + 0.9 * c1), q = 0.5 + 0.5 * Math.sin(3.1 * b - 2.2 * a + 1.1 * s1 + 1), w = 0.5 + 0.5 * Math.cos(4 * a - 2 * b + s1); o[0] = lp(lp(255, 176, p), 226, q * 0.4) + 10 * w; o[1] = lp(lp(206, 208, p), 196, q * 0.5) + 16 * w; o[2] = lp(lp(184, 250, p), 244, q * 0.6); };
const N = 2, pw = W / N, ph = H / N;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const c1 = Math.cos(TAU * t), s1 = Math.sin(TAU * t), O = [0, 0, 0], BL = B0.map(([a, b, R, d, k], i) => [960 + 760 * Math.cos(TAU * (d * t + a)) * (0.3 + 0.7 * b), 540 + 330 * Math.sin(TAU * (d * t + a) + i) * (0.5 + 0.5 * hs(i, 7)), R * 1.02]);
  const off = document.createElement('canvas'); off.width = pw; off.height = ph;
  const q = off.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(pw, ph), d = im.data;
  for (let j = 0, o = 0; j < ph; j++) for (let i = 0; i < pw; i++, o += 4) {
    const x = (i + 0.5) * N, y = (j + 0.5) * N; let r = 0, g = 0, b = 0;
    let f = 0, gx = 0, gy = 0, fs = 0; for (let n = 0; n < 8; n++) { const dx = x - BL[n][0], dy = y - BL[n][1], R2 = BL[n][2] ** 2, d2 = dx * dx + dy * dy + 400, v = R2 / d2, e = v * v; f += e; gx -= 4 * e * dx / d2; gy -= 4 * e * dy / d2; const ex = dx - 24, ey = dy - 50, v2 = R2 / (ex * ex + ey * ey + 400); fs += v2 * v2; }
    bgc(x, y, c1, s1, O); const sh = ss(0.45, 1.3, fs) * 0.17; r = O[0] * (1 - sh * 1.1); g = O[1] * (1 - sh); b = O[2] * (1 - sh * 0.5);
    const a = ss(0.96, 1.04, f); if (a > 0) { const gl = Math.hypot(gx, gy) + 1e-6, dist = 130 * (1 - Math.pow(f, -0.25)), e = Math.exp(-Math.max(0, dist) / 34), nx = -gx / gl * e, ny = -gy / gl * e; bgc(x + nx * 620 + 60, y + ny * 620, c1, s1, O); const L = -(nx * 0.6 + ny * 0.8), sp = Math.pow(cl(L), 5) * 1.3, rm = Math.exp(-Math.max(0, dist) / 7), bk = Math.pow(cl(-L), 3) * 0.55; let R = O[0] * 0.96 + 12, G = O[1] * 0.98 + 10, B = O[2] + 6; R += 210 * sp + 90 * rm * (0.35 + 0.65 * cl(0.5 + L)) + 120 * bk; G += 210 * sp + 90 * rm * (0.35 + 0.65 * cl(0.5 + L)) + 70 * bk; B += 210 * sp + 96 * rm + 90 * bk; r = lp(r, R, a); g = lp(g, G, a); b = lp(b, B, a); }
    d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = 255;
  }
  q.putImageData(im, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(off, 0, 0, W, H);

};

/** gumpalan kaca lutsinar pastel bercantum: blob bergerak dan melebur. */
export const Z0868GlassBlobs: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
