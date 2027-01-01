// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const PX = 1920, EV = rg(30, (i) => [hs(i, 1) * PX, 0.08 + 0.6 * hs(i, 2), 70 + 260 * hs(i, 3), (hs(i, 4) - 0.5) * 0.5, 2 + Math.floor(hs(i, 5) * 4), hs(i, 6)]);
const PAL = [[8, 4, 24], [52, 14, 92], [130, 28, 120], [214, 62, 84], [250, 140, 44], [254, 224, 116], [255, 252, 224]];
const N = 2, pw = W / N, ph = H / N;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const sh = t * PX;
  const off = document.createElement('canvas'); off.width = pw; off.height = ph;
  const q = off.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(pw, ph), d = im.data;
  for (let j = 0, o = 0; j < ph; j++) for (let i = 0; i < pw; i++, o += 4) {
    const x = (i + 0.5) * N, y = (j + 0.5) * N; let r = 0, g = 0, b = 0;
    const f = 1 - y / H, X0 = ((x + sh) % PX + PX) % PX, cx = Math.floor(X0 / 10) * 10 + 5, fy = Math.floor(f * 180) / 180; let v = 0.1 * Math.pow(1 - fy, 2) + 0.1 * hs(Math.floor(X0 / 10), Math.floor(f * 180)) * (1 - 0.6 * fy);
    for (let n = 0; n < 30; n++) { const E = EV[n]; let d = cx - E[0]; if (d > PX / 2) d -= PX; if (d < -PX / 2) d += PX; const u = d / E[2]; if (u < -0.15 || u > 1.15) continue; const en = ss(-0.1, 0.12, u) * (1 - ss(0.6, 1.1, u)), b0 = E[1] * 0.26 + E[3] * 0.18 * u + 0.012 * Math.sin(u * 26 + n); for (let h = 1; h <= E[4]; h++) { const q = (fy - b0 * h) / (0.007 + 0.002 * h); v += en * Math.exp(-q * q) * (1.05 - 0.15 * h); } if (E[5] > 0.72) { const q = u / 0.1; v += 0.55 * Math.exp(-q * q) * (1 - fy) * (0.6 + 0.4 * hs(n, Math.floor(f * 180))); } }
    v *= 1 - ss(0.66, 0.95, f) * 0.85; const k = cl(v, 0, 0.999) * 6, i0 = Math.floor(k), e = k - i0, A = PAL[i0], B = PAL[i0 + 1], gd = (X0 % 10 < 1.2 || (f * 180) % 1 < 0.14) ? 0.86 : 1; r = lp(A[0], B[0], e) * gd; g = lp(A[1], B[1], e) * gd; b = lp(A[2], B[2], e) * gd;
    d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = 255;
  }
  q.putImageData(im, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(off, 0, 0, W, H);
  c.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 1; i < 7; i++) c.fillRect(0, H - i * 130, 26, 3); c.fillStyle = lgr(c, 0, 0, 0, 380, [[0, 'rgba(8,4,24,.9)'], [1, 'rgba(8,4,24,0)']]); c.fillRect(0, 0, W, 380);
};

/** spektrogram panas bergulir: jalur frekuensi bergerak kiri. */
export const Z0925SpectrogramScroll: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
