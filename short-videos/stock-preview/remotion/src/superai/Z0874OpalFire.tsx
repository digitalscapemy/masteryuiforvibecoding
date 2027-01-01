// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const vn = (x: number, y: number) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, p = u * u * (3 - 2 * u), q = v * v * (3 - 2 * v), A = hs(a, b), B = hs(a + 1, b), C = hs(a, b + 1), D = hs(a + 1, b + 1); return A + (B - A) * p + (C - A) * q + (A - B - C + D) * p * q; };
const fbm = (x: number, y: number, n = 4) => { let s = 0, a = 0.5; for (let i = 0; i < n; i++) { s += a * vn(x, y); x = x * 2 + 17.3; y = y * 2 + 9.1; a *= 0.5; } return s; };
const CS = 74;
const N = 2, pw = W / N, ph = H / N;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const la = TAU * t;
  const off = document.createElement('canvas'); off.width = pw; off.height = ph;
  const q = off.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(pw, ph), d = im.data;
  for (let j = 0, o = 0; j < ph; j++) for (let i = 0; i < pw; i++, o += 4) {
    const x = (i + 0.5) * N, y = (j + 0.5) * N; let r = 0, g = 0, b = 0;
    const w1 = fbm(x / 260 + 2, y / 260, 3), w2 = fbm(x / 260 + 9, y / 260 + 4, 3), X0 = (x + 150 * (w1 - 0.45)) / CS, Y0 = (y + 150 * (w2 - 0.45)) / CS, I0 = Math.floor(X0), J0 = Math.floor(Y0); let d1 = 9, d2 = 9, ci = 0, cj = 0;
    for (let a = -1; a < 2; a++) for (let e = -1; e < 2; e++) { const u = I0 + a + 0.15 + 0.7 * hs(I0 + a, J0 + e), v = J0 + e + 0.15 + 0.7 * hs(J0 + e + 40, I0 + a), q = (X0 - u) ** 2 + (Y0 - v) ** 2; if (q < d1) { d2 = d1; d1 = q; ci = I0 + a; cj = J0 + e; } else if (q < d2) d2 = q; }
    const h1 = hs(ci, cj), h2 = hs(ci + 9, cj + 3), h3 = hs(ci + 21, cj + 8), fa = h2 * TAU, st = 0.5 + 0.5 * Math.sin((x * Math.cos(fa) + y * Math.sin(fa)) * 0.16 + h3 * 9), al = 0.5 + 0.5 * Math.cos(la - fa + (x * 0.4 + y * 0.3) / 420), fire = Math.pow(al, 1.25) * (0.66 + 0.34 * st) * (0.45 + 0.55 * ss(0, 0.07, Math.sqrt(d2) - Math.sqrt(d1))), hue = fr(0.28 + 0.62 * h1 * h1 + 0.16 * al + 0.1 * (w1 - 0.5)), K = h3 > 0.1 ? 1 : 0.4;
    const R = cl(Math.abs(fr(hue) * 6 - 3) - 1), G = cl(2 - Math.abs(hue * 6 - 2)), B = cl(2 - Math.abs(hue * 6 - 4)), m = fbm(x / 420 + 4, y / 420 + 8, 4), mk = 0.72 + 0.5 * (m - 0.45), F = fire * K;
    r = (14 + 46 * (mk - 0.5)) * (1 - 0.5 * F) + 250 * F * (0.06 + 0.94 * R * R); g = (30 + 74 * (mk - 0.5)) * (1 - 0.5 * F) + 245 * F * (0.1 + 0.86 * G * G); b = (62 + 110 * (mk - 0.5)) * (1 - 0.5 * F) + 250 * F * (0.12 + 0.8 * B * B); const sp = Math.pow(cl(1 - Math.abs(fr((x * 0.6 + y) / 2600 - t) - 0.5) * 7), 3) * 34; r += sp; g += sp; b += sp;
    d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = 255;
  }
  q.putImageData(im, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(off, 0, 0, W, H);

};

/** permukaan batu opal dengan kilat warna: tompok warna bertukar mengikut sudut. */
export const Z0874OpalFire: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
