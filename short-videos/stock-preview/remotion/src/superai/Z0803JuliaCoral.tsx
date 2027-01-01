// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };

const N = 2, pw = W / N, ph = H / N;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const ca = -0.79 + 0.028 * Math.cos(TAU * t), cb = 0.15 + 0.03 * Math.sin(TAU * t), M = 110, rot = 0.45, cr = Math.cos(rot), sr = Math.sin(rot);
  const off = document.createElement('canvas'); off.width = pw; off.height = ph;
  const q = off.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(pw, ph), d = im.data;
  for (let j = 0, o = 0; j < ph; j++) for (let i = 0; i < pw; i++, o += 4) {
    const x = (i + 0.5) * N, y = (j + 0.5) * N; let r = 0, g = 0, b = 0;
    const u = (x - 960) / 560, v = (y - 540) / 560;
    let a = u * cr - v * sr, e = u * sr + v * cr, n = 0, m = 0, tr = 9;
    for (; n < M; n++) { const A = a * a, E = e * e; m = A + E; if (m > 64) break; if (m < tr) tr = m; e = 2 * a * e + cb; a = A - E + ca; }
    const s = n >= M ? 1 : cl((n + 1 - Math.log2(Math.log2(m) * 0.5)) / 62), k = Math.pow(s, 0.8), rim = Math.exp(-(((k - 0.5) / 0.2) ** 2)), hot = ss(0.55, 1, k), vg = 1 - 0.35 * (u * u + v * v) * 0.4;
    r = (4 + 20 * k + 235 * rim * k + 255 * hot) * vg; g = (22 + 130 * k + 30 * rim - 20 * hot + 60 * hot * (1 - Math.sqrt(tr))) * vg; b = (38 + 130 * k + 60 * rim + 30 * hot) * vg;
    d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = 255;
  }
  q.putImageData(im, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(off, 0, 0, W, H);

};

/** set Julia bermetamorfosis seperti karang: parameter mengelilingi bulatan. */
export const Z0803JuliaCoral: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
