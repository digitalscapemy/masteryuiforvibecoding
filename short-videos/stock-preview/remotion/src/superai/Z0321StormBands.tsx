// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const Cv = ({draw, k = 2}) => { const r = useRef(null), t = useT(); useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(k, 0, 0, k, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; draw(g, t); }); return <canvas ref={r} width={W * k} height={H * k} style={{position: 'absolute', width: W, height: H}} />; };
const PAL = [[74, 30, 20], [128, 56, 30], [186, 98, 52], [232, 178, 120], [250, 228, 190], [214, 140, 86], [150, 72, 40], [244, 212, 168], [196, 112, 62], [96, 40, 26]].map((c) => c), BW = 480, BH = 270; const ST = [[330, 158, 74, 34, 1], [96, 84, 26, 12, -1], [212, 206, 22, 10, 1], [440, 66, 20, 9, -1]];
let off: HTMLCanvasElement | null = null;
const draw = (g, t) => {
  const SW = 960, SH = 540; if (!off) { off = document.createElement('canvas'); off.width = SW; off.height = SH; } const o = off.getContext('2d', {willReadFrequently: true}) as CanvasRenderingContext2D, im = o.createImageData(SW, SH), d = im.data, TT = TAU * t;
  for (let y = 0, i = 0; y < SH; y++) for (let x = 0; x < SW; x++, i += 4) {
    let u = x / 2, v = y / 2, cr = 0;
    for (const [sx, sy, rx, ry, s] of ST) { let dx = u - sx; if (dx > 240) dx -= 480; if (dx < -240) dx += 480; const q = (dx / rx) ** 2 + ((v - sy) / ry) ** 2; if (q < 6) { const f = Math.exp(-q * 0.9), a = s * f * 3.6, e = rx / ry, ex = dx, ey = (v - sy) * e, ca = Math.cos(a), sa = Math.sin(a); u += (ex * ca - ey * sa - ex) ; v += (ex * sa + ey * ca) / e - (v - sy); cr = Math.max(cr, Math.exp(-q * 2.2) * (rx > 50 ? 1 : 0.7)); } }
    const X = (u / 480) * TAU, b = v / 27, k = Math.floor(b), dir = (j) => (j % 2 ? 1 : -1);
    const w = 0.34 * Math.sin(X * 3 + v * 0.05 - dir(k) * TT) + 0.2 * Math.sin(X * 7 + v * 0.12 + dir(k) * TT * 2 + 1.3) + 0.12 * Math.sin(X * 13 - v * 0.2 + TT * 2), vv = v + w * 15, sh = Math.sin((vv / 270) * 19) * 0.9;
    const f = Math.sin(vv * 0.34 + 1.5 * Math.sin(X * 4 + sh * TAU * 0.3 - TT * (Math.sin(vv * 0.05) > 0 ? 1 : 1))) * 0.5 + 0.5, fine = Math.sin(vv * 1.7 + 2.2 * Math.sin(X * 6 + vv * 0.08 + TT) + Math.sin(X * 11 - TT * 2)) * 0.5 + 0.5;
    let c = (vv / 270) * 7.5 + f * 1.15 + fine * 0.42; c = ((c % 9) + 9) % 9; const a = Math.floor(c), m = c - a, e = m * m * (3 - 2 * m), A = PAL[a], B = PAL[a + 1], li = 0.9 + 0.14 * fine; const cc = cr * 0.72;
    for (let z = 0; z < 3; z++) d[i + z] = ((A[z] + (B[z] - A[z]) * e) * (1 - cc) + [222, 84, 40][z] * cc) * li; d[i + 3] = 255;
  }
  o.putImageData(im, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(off, 0, 0, W, H);
  const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, 'rgba(40,12,6,.45)'); q.addColorStop(0.3, 'rgba(40,12,6,0)'); q.addColorStop(0.75, 'rgba(40,12,6,0)'); q.addColorStop(1, 'rgba(40,12,6,.5)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
};
/** Jalur awan planet gas gergasi mengalir berlawanan arah dengan ribut berpusar, gaya marbling. */
export const Z0321StormBands: React.FC = () => {
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
