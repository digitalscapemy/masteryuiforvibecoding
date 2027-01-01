// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const vn = (x: number, y: number) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, p = u * u * (3 - 2 * u), q = v * v * (3 - 2 * v), A = hs(a, b), B = hs(a + 1, b), C = hs(a, b + 1), D = hs(a + 1, b + 1); return A + (B - A) * p + (C - A) * q + (A - B - C + D) * p * q; };
const fbm = (x: number, y: number, n = 4) => { let s = 0, a = 0.5; for (let i = 0; i < n; i++) { s += a * vn(x, y); x = x * 2 + 17.3; y = y * 2 + 9.1; a *= 0.5; } return s; };

const N = 2, pw = W / N, ph = H / N;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const c1 = Math.cos(TAU * t), s1 = Math.sin(TAU * t), KR = TAU / 0.65, KG = TAU / 0.53, KB = TAU / 0.45;
  const off = document.createElement('canvas'); off.width = pw; off.height = ph;
  const q = off.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(pw, ph), d = im.data;
  for (let j = 0, o = 0; j < ph; j++) for (let i = 0; i < pw; i++, o += 4) {
    const x = (i + 0.5) * N, y = (j + 0.5) * N; let r = 0, g = 0, b = 0;
    const u = x / 560, v = y / 560, a = fbm(u * 1.1 + 0.34 * c1 + 4, v * 1.7 + 0.34 * s1 + 2, 3), b2 = fbm(u * 1.3 - 0.3 * s1 + 11, v * 1.1 + 0.3 * c1 + 7, 3), e = fbm(u * 0.9 + 2.6 * a + 1, v * 1.5 + 2.6 * b2 + 0.2 * c1, 4), f = fbm(u * 2.2 + 3.2 * e, v * 2.2 + 2 * a - 0.24 * s1, 3);
    const th = 0.1 + 1.05 * Math.pow(y / H, 1.15) * 0.75 + 0.62 * (e - 0.42) + 0.2 * (f - 0.45) + 0.16, T2 = Math.max(0.02, th) * 2.66, dk = ss(0.02, 0.2, th);
    const am = Math.exp(-th * 0.35) * 0.5; const R = 0.5 - am * Math.cos(KR * T2), G = 0.5 - am * Math.cos(KG * T2), B = 0.5 - am * Math.cos(KB * T2), sp = Math.pow(cl(1.2 - Math.abs(f - 0.46) * 9), 6) * 0.16;
    r = 255 * dk * (0.06 + 0.94 * Math.pow(R, 1.25) + sp); g = 255 * dk * (0.04 + 0.9 * Math.pow(G, 1.3) + sp); b = 255 * dk * (0.1 + 0.9 * Math.pow(B, 1.15) + sp); const lm = (r + g + b) / 3 + 26 * dk; r = lp(lm, r, 0.62); g = lp(lm, g, 0.56); b = lp(lm, b, 0.66);
    d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = 255;
  }
  q.putImageData(im, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(off, 0, 0, W, H);

};

/** filem sabun berwarna interferens: jalur warna mengalir. */
export const Z0856SoapFilm: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
