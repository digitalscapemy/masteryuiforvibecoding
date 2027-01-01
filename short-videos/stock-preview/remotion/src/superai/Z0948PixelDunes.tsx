// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const SC = [[250, 214, 140], [238, 188, 108], [214, 150, 84], [176, 112, 72], [126, 74, 66]];
const N = 6, pw = W / N, ph = H / N;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const st = Math.floor(t * 120) / 120, ct = Math.cos(TAU * st), s1 = Math.sin(TAU * st), DN = (x, k) => [700 - 70 * Math.sin(x * 0.0033 + 1.2 + TAU * st * 0) - 34 * Math.sin(x * 0.0071 - 0.4) , 800 - (110 + 46 * s1) * Math.exp(-(((x - 620) / 330) ** 2)) - (96 - 46 * s1) * Math.exp(-(((x - 1370) / 300) ** 2)) - 18 * Math.sin(x * 0.006 + 2), 960 - 50 * Math.sin(x * 0.0042 + 2.6) - 20 * Math.sin(x * 0.011)][k];
  const off = document.createElement('canvas'); off.width = pw; off.height = ph;
  const q = off.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(pw, ph), d = im.data;
  for (let j = 0, o = 0; j < ph; j++) for (let i = 0; i < pw; i++, o += 4) {
    const x = (i + 0.5) * N, y = (j + 0.5) * N; let r = 0, g = 0, b = 0;
    const gi = Math.floor(x / 6), gj = Math.floor(y / 6), dt = ((gi + gj) % 2) * 0.5; const k0 = cl(y / 760) * 6, kk = Math.floor(k0 + dt * 0.9), SKY = [[18, 66, 84], [24, 92, 104], [44, 124, 124], [96, 160, 142], [168, 194, 150], [236, 214, 156], [250, 206, 140], [250, 206, 140]][kk]; r = SKY[0]; g = SKY[1]; b = SKY[2];
    const sd = Math.hypot(x - 1450, y - 300); if (sd < 84) { r = 255; g = 240; b = 196; } else if (sd < 120 && dt) { r = 232; g = 220; b = 170; } if (hs(gi, gj) > 0.9985 && y < 330) { const tw = Math.sin(TAU * (st * 3 + hs(gj, gi))); if (tw > -0.3) { r = 255; g = 252; b = 226; } }
    for (let m = 0; m < 3; m++) { const d = DN(x, m), q = y - d; if (q >= 0) { const sl = (DN(x + 14, m) - DN(x - 14, m)) / 28, rp = Math.sin(q * 0.16 + x * 0.018 * (1 + m * 0.4) - TAU * st * 2) * 0.5; let v = 1.1 + sl * 3.2 + rp * 0.7 + (m === 0 ? 1.1 : m === 1 ? 0.2 : 0.9) + q / 260 + dt * 0.8; v = Math.max(0, Math.min(4, Math.floor(v))); const S0 = SC[v]; r = S0[0]; g = S0[1]; b = S0[2]; if (q < 6) { r = 255; g = 232; b = 168; } } }
    d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = 255;
  }
  q.putImageData(im, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(off, 0, 0, W, H);
  c.imageSmoothingEnabled = false; const sq = (x, y, k) => { c.fillStyle = k; c.fillRect(Math.floor(x / 6) * 6, Math.floor(y / 6) * 6, 6, 6); }; for (const [cx, n, sg] of [[620, 260, 1], [1370, 260, -1]]) for (let i = 0; i < n; i++) { const on = 0.5 + 0.5 * sg * Math.sin(TAU * st); if (hs(i, 7 + cx) > on * 1.1 - 0.1) continue; const u = fr(st * (3 + i % 2) + hs(i, 1 + cx)), sp = (hs(i, 2 + cx) - 0.5), x = cx + sp * (34 + 190 * u * u) + 10 * Math.sin(u * 9 + i), y = -20 + 860 * Math.pow(u, 1.4); if (y < DN(x, 1)) sq(x, y, i % 3 ? '#fad68c' : '#fff0c4'); } for (let i = 0; i < 150; i++) { const u = fr(st * (1 + i % 2) + hs(i, 21)), x = -40 + 2000 * u, y = DN(Math.min(1919, Math.max(0, x)), 1) - 8 - 60 * hs(i, 22) * Math.sin(Math.PI * fr(u * 3 + hs(i, 23))); sq(x, y, i % 3 ? '#eebc6c' : '#fad68c'); if (i % 4 === 0) sq(x - 6, y, '#eebc6c'); }
};

/** piksel jatuh membina bukit pasir lalu hanyut: piksel jatuh dan hanyut. */
export const Z0948PixelDunes: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
