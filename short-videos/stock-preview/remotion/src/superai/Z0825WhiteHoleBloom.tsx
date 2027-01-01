// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const vn = (x: number, y: number) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, p = u * u * (3 - 2 * u), q = v * v * (3 - 2 * v), A = hs(a, b), B = hs(a + 1, b), C = hs(a, b + 1), D = hs(a + 1, b + 1); return A + (B - A) * p + (C - A) * q + (A - B - C + D) * p * q; };
const fbm = (x: number, y: number, n = 4) => { let s = 0, a = 0.5; for (let i = 0; i < n; i++) { s += a * vn(x, y); x = x * 2 + 17.3; y = y * 2 + 9.1; a *= 0.5; } return s; };

const N = 2, pw = W / N, ph = H / N;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const C = Math.cos(TAU * t), S = Math.sin(TAU * t);
  const off = document.createElement('canvas'); off.width = pw; off.height = ph;
  const q = off.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(pw, ph), d = im.data;
  for (let j = 0, o = 0; j < ph; j++) for (let i = 0; i < pw; i++, o += 4) {
    const x = (i + 0.5) * N, y = (j + 0.5) * N; let r = 0, g = 0, b = 0;
    const dx = (x - 960) / 540, dy = (y - 540) / 540, R = Math.sqrt(dx * dx + dy * dy) + 1e-4, a = Math.atan2(dy, dx), l = Math.log(R), ux = dx / R, uy = dy / R;
    const w1 = fbm(ux * 2.2 + 9, uy * 2.2 + 4 + l * 0.7, 3) - 0.45, p = Math.sin(6 * a + 2.1 * l + 3.2 * w1 + TAU * t), q = Math.sin(TAU * (-l * 1.15 - 0 + 2 * t * -1 * -1 * -1 + 0.24 * p + 0.3 * w1)), s = Math.sin(9 * a - 3 * l - TAU * t + 5 * w1);
    const pet = 0.5 + 0.5 * p, wv = 0.5 + 0.5 * q, k = Math.pow(wv, 2.2) * (0.4 + 0.6 * pet), core = Math.exp(-R * R * 26), hal = Math.exp(-R * 2.1), ed = ss(0.3, 1.9, R), fil = Math.pow(0.5 + 0.5 * s, 8) * 0.35 * hal;
    r = 82 + 150 * hal + 130 * k * (1 - ed * 0.4) - 40 * ed * (1 - pet) + 255 * core + 120 * fil; g = 112 + 110 * hal + 62 * k - 45 * ed + 255 * core + 110 * fil + 12 * pet; b = 205 + 40 * hal - 40 * k * (1 - ed) - 20 * ed + 255 * core + 90 * fil;
    d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = 255;
  }
  q.putImageData(im, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(off, 0, 0, W, H);

};

/** lohong putih memancar kelopak warna: kelopak cahaya mengembang keluar. */
export const Z0825WhiteHoleBloom: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
