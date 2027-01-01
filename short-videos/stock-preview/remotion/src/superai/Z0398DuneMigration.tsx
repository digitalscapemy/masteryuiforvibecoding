// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const Cv = ({draw, k = 2}) => { const r = useRef(null), t = useT(); useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(k, 0, 0, k, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; draw(g, t); }); return <canvas ref={r} width={W * k} height={H * k} style={{position: 'absolute', width: W, height: H}} />; };
let off: HTMLCanvasElement | null = null; const PAL = [[58, 24, 16], [124, 52, 28], [184, 92, 44], [222, 148, 74], [243, 206, 138], [253, 238, 198]];
const draw = (g, t) => {
  const SW = 960, SH = 540; if (!off) { off = document.createElement('canvas'); off.width = SW; off.height = SH; } const o = off.getContext('2d', {willReadFrequently: true}) as CanvasRenderingContext2D, im = o.createImageData(SW, SH), d = im.data, T = TAU * t, hf = new Float32Array((SW + 1) * (SH + 1)); const saw = (p) => { const u = p - Math.floor(p); return u < 0.74 ? 0.5 - 0.5 * Math.cos((u / 0.74) * Math.PI) : 0.5 + 0.5 * Math.cos(((u - 0.74) / 0.26) * Math.PI); };
  for (let y = 0, i = 0; y <= SH; y++) for (let x = 0; x <= SW; x++, i++) { const u = x / 960, v = y / 540, wx = 0.42 * Math.sin(v * 6.2 + 1.4 * Math.sin(u * 4.1) + 0.25 * Math.sin(T)) + 0.2 * Math.sin(v * 14.5 - u * 6 + 0.35 * Math.sin(T + 1)) + 0.1 * Math.sin(v * 31 + u * 9), am = 0.62 + 0.38 * Math.sin(u * 5.3 + 1.1 * Math.sin(v * 4.4) + 0.6), a = saw(u * 7.2 + v * 1.9 + wx - t * 2), b = saw(u * 15.5 - v * 3.4 + wx * 2.1 + 0.4 * Math.sin(v * 9) - t * 3), c = Math.sin((u * 60 + v * 26 + wx * 15) * 1.0 * 2 - T * 2 * 3); hf[i] = a * am * 1.15 + b * 0.3 * (1 - am * 0.4) + c * 0.014; }
  for (let y = 0, i = 0; y < SH; y++) for (let x = 0; x < SW; x++, i += 4) { const k = y * (SW + 1) + x, h = hf[k], dx = hf[k + 1] - h, dy = hf[k + SW + 1] - h, l = Math.max(0, Math.min(1, 0.56 + dx * 17 + dy * 9)), m = Math.max(0, Math.min(4.999, l * 4.1 + h * 0.75)), a = Math.floor(m), f = m - a, A = PAL[a], B = PAL[a + 1]; for (let z = 0; z < 3; z++) d[i + z] = A[z] + (B[z] - A[z]) * f; d[i + 3] = 255; }
  o.putImageData(im, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(off, 0, 0, W, H); const q = g.createRadialGradient(900, 480, 300, 960, 540, 1250); q.addColorStop(0, 'rgba(60,20,10,0)'); q.addColorStop(1, 'rgba(60,20,10,.45)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
};
/** Medan bukit pasir berhijrah dari orbit; rabung mengalir, gaya marbling. */
export const Z0398DuneMigration: React.FC = () => {
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
