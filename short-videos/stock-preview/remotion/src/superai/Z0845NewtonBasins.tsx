// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;

const N = 2, pw = W / N, ph = H / N;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const ar = 1.12 + 0.42 * Math.cos(TAU * t), ai = 0.46 * Math.sin(TAU * t), ro = 0.3, cR = Math.cos(ro), sR = Math.sin(ro), RT = [[1, 0], [-0.5, 0.8660254], [-0.5, -0.8660254]], COLS = [[240, 104, 84], [22, 128, 134], [250, 232, 200]], DK = [[150, 36, 52], [6, 52, 72], [214, 160, 112]];
  const off = document.createElement('canvas'); off.width = pw; off.height = ph;
  const q = off.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(pw, ph), d = im.data;
  for (let j = 0, o = 0; j < ph; j++) for (let i = 0; i < pw; i++, o += 4) {
    const x = (i + 0.5) * N, y = (j + 0.5) * N; let r = 0, g = 0, b = 0;
    const X0 = (x - 960) / 430, Y0 = (y - 540) / 430; let a = X0 * cR - Y0 * sR, e = X0 * sR + Y0 * cR, n = 0, k = 0, m = 9, sm2 = 0;
    for (; n < 42; n++) { const a2 = a * a - e * e, e2 = 2 * a * e, fr0 = a2 * a - e2 * e - 1, fi = a2 * e + e2 * a, d0 = 3 * a2, d1 = 3 * e2, D = d0 * d0 + d1 * d1 + 1e-9, qr = (fr0 * d0 + fi * d1) / D, qi = (fi * d0 - fr0 * d1) / D; a -= ar * qr - ai * qi; e -= ar * qi + ai * qr; m = qr * qr + qi * qi; sm2 += Math.exp(-m * 12 - 0.0); if (m < 1e-5) break; }
    let bd = 1e9; for (let i2 = 0; i2 < 3; i2++) { const dd = (a - RT[i2][0]) ** 2 + (e - RT[i2][1]) ** 2; if (dd < bd) { bd = dd; k = i2; } }
    const v = cl((n - sm2 * 0.75) / 9), w = 0.5 + 0.5 * Math.sin(n * 0.9 + 0.6), s = cl(v * 1.15 + 0.12 * w), C = COLS[k], K = DK[k], hi = cl((v - 0.75) * 3);
    r = lp(C[0], K[0], s) + 40 * hi; g = lp(C[1], K[1], s) + 30 * hi; b = lp(C[2], K[2], s) + 20 * hi;
    d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = 255;
  }
  q.putImageData(im, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(off, 0, 0, W, H);

};

/** fraktal lembangan Newton tiga akar: akar beredar, sempadan berubah. */
export const Z0845NewtonBasins: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
