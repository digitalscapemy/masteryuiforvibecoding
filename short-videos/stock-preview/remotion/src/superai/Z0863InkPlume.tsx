// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const vn = (x: number, y: number) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, p = u * u * (3 - 2 * u), q = v * v * (3 - 2 * v), A = hs(a, b), B = hs(a + 1, b), C = hs(a, b + 1), D = hs(a + 1, b + 1); return A + (B - A) * p + (C - A) * q + (A - B - C + D) * p * q; };
const fbm = (x: number, y: number, n = 4) => { let s = 0, a = 0.5; for (let i = 0; i < n; i++) { s += a * vn(x, y); x = x * 2 + 17.3; y = y * 2 + 9.1; a *= 0.5; } return s; };

const N = 2, pw = W / N, ph = H / N;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const A = [fr(t), fr(t + 0.5)], wt = A.map((u) => Math.sin(Math.PI * u) ** 2);
  const off = document.createElement('canvas'); off.width = pw; off.height = ph;
  const q = off.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(pw, ph), d = im.data;
  for (let j = 0, o = 0; j < ph; j++) for (let i = 0; i < pw; i++, o += 4) {
    const x = (i + 0.5) * N, y = (j + 0.5) * N; let r = 0, g = 0, b = 0;
    let den = 0, lit = 0; const cx = 1240;
    for (let m = 0; m < 2; m++) { const u = A[m], dy = y - 60 * 0, k = y / 1080, px = (x - cx) / 430, off = m * 31 + 3; const ys = y - 260 * (u - 0.5), w1 = fbm(x / 330 + off, ys / 330, 3) - 0.44, w2 = fbm(x / 330 + off + 9, ys / 330 + 5, 3) - 0.44, xx = x + 420 * w1, yy = ys + 420 * w2, n = fbm(xx / 190 + off, yy / 190 + 2, 4), n2 = fbm(xx / 80 + n * 3, yy / 80 + off, 3);
      const sp = 0.16 + 0.62 * Math.pow(k, 0.75), sx = px + 0.9 * w1 + 0.25 * Math.sin(k * 5 + off), env = Math.exp(-((sx / sp) ** 2) * 1.15), tip = 1 - ss(0.62, 0.98, k + 0.9 * w2 + 0.12 * px * px), d = env * tip * ss(0.14, 0.62, n + 0.42 * env) * (0.55 + 0.9 * n2); den += wt[m] * d; lit += wt[m] * d * (n2 - 0.4 + 0.8 * w1); }
    const a = 1 - Math.exp(-3.1 * den), deep = cl(den * 1.1), vg = 1 - 0.1 * ((x - 900) / 1100) ** 2 - 0.05 * (y / H); const br = 246 * vg, bgc = 249 * vg, bb = 252 * vg, hl = cl(0.5 + 1.3 * lit);
    r = lp(br, lp(96, 8, deep) + 60 * hl, a); g = lp(bgc, lp(150, 28, deep) + 66 * hl, a); b = lp(bb, lp(232, 112, deep) + 50 * hl, a);
    d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = 255;
  }
  q.putImageData(im, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(off, 0, 0, W, H);

};

/** kepulan dakwat mekar dalam air: dakwat berpusar turun. */
export const Z0863InkPlume: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
