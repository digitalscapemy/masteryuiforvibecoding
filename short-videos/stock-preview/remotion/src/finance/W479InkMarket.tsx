import React, {useEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dakwat dalam air: medan kabur berpusar (domain warp) dikira pada grid kecil; dakwat merah dan indigo turun bergulung. */
const GX = 1200, GY = 675, P = 16;
const LT = (() => { const r = mulberry32(7); return Float32Array.from({length: P * P * 4}, () => r()); })();
/** hingar nilai berkala P x P, lapisan k. */
const nz = (x: number, y: number, k: number) => { const X = Math.floor(x), Y = Math.floor(y), fx = x - X, fy = y - Y, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), a = ((X % P) + P) % P, b = ((Y % P) + P) % P, a1 = (a + 1) % P, b1 = (b + 1) % P, o = k * P * P; const p = LT[o + b * P + a], q = LT[o + b * P + a1], r = LT[o + b1 * P + a], s = LT[o + b1 * P + a1]; return p + (q - p) * u + (r - p) * v + (p - q - r + s) * u * v; };
export const W479InkMarket: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), buf = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return; const c = cv.getContext('2d', {willReadFrequently: true}); if (!c) return; const K = cv.width / W; c.setTransform(K, 0, 0, K, 0, 0);
    const b = (buf.current ??= document.createElement('canvas')); b.width = GX; b.height = GY; const bc = b.getContext('2d', {willReadFrequently: true}); if (!bc) return; const im = bc.createImageData(GX, GY), D = im.data;
    const cx = 0.7 * Math.cos(TAU * t), cy = 0.7 * Math.sin(TAU * t), fall = P * t;
    for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) {
      const x = (i * 10.6667) / GX, y = (j * 6) / GY, o = (j * GX + i) * 4, bgr = 251 - 16 * (j / GY);
      let dr = 0, db = 0;
      if (x > 3.2) {
        const w1 = nz(x * 0.9 + cx, y * 0.9 + cy, 0) - 0.5, w2 = nz(x * 0.9 + 5 + cy, y * 0.9 + 3 - cx, 1) - 0.5, am = 0.35 + y * 0.42;
        const X = x + w1 * 2.6 * am, Y = y + w2 * 2.2 * am, v1 = nz(X * 2.2 + cy, Y * 2.2 - fall, 2) - 0.5, v2 = nz(X * 2.2 + 7, Y * 2.2 - fall + 5, 3) - 0.5, U = X + v1 * 0.95 * am, V = Y + v2 * 0.85 * am, f = nz(U * 5, V * 5 - fall, 1), g = nz(U * 11 + 3, V * 11, 2), rg = 1 - Math.abs(2 * f - 1), fil = 0.45 + 0.75 * rg * rg + 0.18 * (g - 0.5);
        const pl = (c0: number, w0: number, end: number) => { const q = (U - c0) / (w0 + V * 0.2), e = Math.exp(-q * q), tip = 1 / (1 + Math.exp((V - end) * 2.6)); const cp = Math.exp(-(((V - end + 0.7) / 0.62) ** 2)) * Math.exp(-(((U - c0) / 1.25) ** 2)) * 0.75; return Math.max(e * tip, cp); };
        dr = Math.max(pl(6.6, 0.24, 4.3 + 0.35 * Math.sin(TAU * t)), pl(5.4, 0.14, 2.9 + 0.3 * Math.sin(TAU * t + 2)) * 0.8) * fil * 1.55; db = Math.max(pl(8.1, 0.2, 3.7 + 0.35 * Math.sin(TAU * t + 4)), pl(9.4, 0.13, 2.5) * 0.75) * fil * 1.5;
      }
      if (x < 5.2) { const m = Math.max(0, (x - 3.2) / 2), k = m * m * (3 - 2 * m); dr *= k; db *= k; }
      const ar = Math.exp(-dr * 1.0), ab = Math.exp(-db * 1.0); // serapan cahaya (Beer-Lambert)
      D[o] = bgr * Math.pow(ar, 0.24) * Math.pow(ab, 1.9); D[o + 1] = (bgr + 2) * Math.pow(ar, 2.7) * Math.pow(ab, 1.75); D[o + 2] = (bgr + 4) * Math.pow(ar, 2.3) * Math.pow(ab, 0.62); D[o + 3] = 255;
    }
    bc.putImageData(im, 0, 0); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(b, 0, 0, W, H);
    for (let i = 0; i < 30; i++) { const u = (t * (1 + (i % 2)) + i * 0.137) % 1, x = 760 + ((i * 181) % 1080) + 20 * wave(t, 1, i * 0.2), y = H + 20 - u * (H + 40), s = 2.4 + (i % 4) * 1.8; c.strokeStyle = `rgba(120,150,180,${0.55 * Math.sin(Math.PI * u)})`; c.lineWidth = 1.8; c.beginPath(); c.arc(x, y, s, 0, TAU); c.stroke(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#f8fafb'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
