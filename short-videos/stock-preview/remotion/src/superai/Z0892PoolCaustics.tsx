// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };

const N = 2, pw = W / N, ph = H / N;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const TT = rg(5, (n) => TAU * t * [1, -1, 2, -1, 1][n] + n * 2.1);
  const off = document.createElement('canvas'); off.width = pw; off.height = ph;
  const q = off.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(pw, ph), d = im.data;
  for (let j = 0, o = 0; j < ph; j++) for (let i = 0; i < pw; i++, o += 4) {
    const x = (i + 0.5) * N, y = (j + 0.5) * N; let r = 0, g = 0, b = 0;
    const w1 = Math.sin(x * 0.006 + y * 0.004 + TT[0]) + Math.sin(y * 0.009 - x * 0.003 + TT[1]), w2 = Math.sin(y * 0.007 - x * 0.005 + TT[2]) + Math.sin(x * 0.008 + TT[3]), X0 = x + 9 * w1, Y0 = y + 9 * w2;
    const px = x / 250, py = y / 250; let ix = px, iy = py, cs = 0; for (let n = 0; n < 4; n++) { const q = TT[n], jx = px + Math.cos(q - ix) + Math.sin(q + iy), jy = py + Math.sin(q - iy) + Math.cos(q + ix); ix = jx; iy = jy; const u = (Math.sin(ix + q)), v = (Math.cos(iy + q)); const A = (px - 250) * 0.005 / (u || 1e-4), B = (py - 250) * 0.005 / (v || 1e-4); cs += 1 / Math.sqrt(A * A + B * B + 1e-9); }
    let L = Math.pow(cl(1.13 - Math.pow(cs / 4, 1.3) * 1.25), 9) * 0.85;
    const tx = fr(X0 / 120), ty = fr(Y0 / 120), ed = Math.min(tx, 1 - tx, ty, 1 - ty), gr = ss(0.018, 0.05, ed), sh = hs(Math.floor(X0 / 120), Math.floor(Y0 / 120)), dp = 1 - 0.25 * (y / H) - 0.1 * (x / W);
    const bR = lp(176, 20 + 42 * sh, gr), bG = lp(226, 166 + 34 * sh, gr), bB = lp(232, 190 + 24 * sh, gr), ld = 0.82 + 0.1 * w1 * 0.5; r = bR * dp * ld + 235 * L; g = bG * dp * ld + 190 * L; b = bB * dp * ld + 150 * L;
    d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = 255;
  }
  q.putImageData(im, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(off, 0, 0, W, H);

};

/** corak kaustik air di lantai jubin: jaring cahaya beralun. */
export const Z0892PoolCaustics: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
