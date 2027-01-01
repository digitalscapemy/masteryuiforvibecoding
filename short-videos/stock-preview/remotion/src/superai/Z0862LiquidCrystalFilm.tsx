// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const vn = (x: number, y: number) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, p = u * u * (3 - 2 * u), q = v * v * (3 - 2 * v), A = hs(a, b), B = hs(a + 1, b), C = hs(a, b + 1), D = hs(a + 1, b + 1); return A + (B - A) * p + (C - A) * q + (A - B - C + D) * p * q; };
const fbm = (x: number, y: number, n = 4) => { let s = 0, a = 0.5; for (let i = 0; i < n; i++) { s += a * vn(x, y); x = x * 2 + 17.3; y = y * 2 + 9.1; a *= 0.5; } return s; };
const PALT = [[226, 52, 128], [246, 156, 62], [248, 226, 138], [56, 168, 132], [62, 88, 190]];
const DF = rg(11, (i) => [140 + hs(i, 1) * 1640, 90 + hs(i, 2) * 900, i % 2 ? 1 : -1, hs(i, 3), 60 + 70 * hs(i, 4)]);
const N = 2, pw = W / N, ph = H / N;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const Dn = DF.map(([x, y, s, p, a]) => [x + a * Math.cos(TAU * (s * t + p)), y + a * 0.8 * Math.sin(TAU * (s * t + p)), s]), c1 = Math.cos(TAU * t), s1 = Math.sin(TAU * t);
  const off = document.createElement('canvas'); off.width = pw; off.height = ph;
  const q = off.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(pw, ph), d = im.data;
  for (let j = 0, o = 0; j < ph; j++) for (let i = 0; i < pw; i++, o += 4) {
    const x = (i + 0.5) * N, y = (j + 0.5) * N; let r = 0, g = 0, b = 0;
    let th = 0.0007 * x + 0.0005 * y; for (let n = 0; n < 11; n++) th += Dn[n][2] * Math.atan2(y - Dn[n][1], x - Dn[n][0]) * (n < 7 ? 1 : 0.5) * 1;
    const w = fbm(x / 300 + 0.3 * c1, y / 300 + 0.3 * s1, 3), f2 = fbm(x / 60 + 5 + w * 3, y / 60, 3); th += 1.1 * (w - 0.45) + 0.16 * (f2 - 0.5) + TAU * t * 0.5; const q = Math.sin(2 * th), I = q * q, rt = 0.5 + 0.62 * w + 0.1 * f2 + 0.14 * Math.sin(th * 2 + TAU * t), h = rt * 2.3;
    const R = 0.5 + 0.5 * Math.cos(TAU * (h + 0.02)) , L = Math.pow(I, 0.62);
    const pq = fr(rt * 1.35 + 0.08 * R) * 5, pi = Math.floor(pq), pf = pq - pi, u3 = pf * pf * (3 - 2 * pf), C = PALT[pi], D = PALT[(pi + 1) % 5]; r = 12 + L * lp(C[0], D[0], u3); g = 8 + L * lp(C[1], D[1], u3); b = 22 + L * lp(C[2], D[2], u3);
    d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = 255;
  }
  q.putImageData(im, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(off, 0, 0, W, H);

};

/** filem hablur cecair di bawah polarisasi: warna birefringens berpusar. */
export const Z0862LiquidCrystalFilm: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
