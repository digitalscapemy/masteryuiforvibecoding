// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };

const N = 2, pw = W / N, ph = H / N;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const S1 = [720 + 40 * Math.sin(TAU * t), 540], S2 = [1200 - 40 * Math.sin(TAU * t), 540], K = TAU / 92, w = TAU * 8 * t;
  const off = document.createElement('canvas'); off.width = pw; off.height = ph;
  const q = off.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(pw, ph), d = im.data;
  for (let j = 0, o = 0; j < ph; j++) for (let i = 0; i < pw; i++, o += 4) {
    const x = (i + 0.5) * N, y = (j + 0.5) * N; let r = 0, g = 0, b = 0;
    const d1 = Math.hypot(x - S1[0], y - S1[1]), d2 = Math.hypot(x - S2[0], y - S2[1]), a1 = 1 / (1 + d1 / 420), a2 = 1 / (1 + d2 / 420), p1 = K * d1 - w, p2 = K * d2 - w; const q1 = a1 * Math.cos(p1) / (d1 + 8), q2 = a2 * Math.cos(p2) / (d2 + 8), gx = q1 * (x - S1[0]) + q2 * (x - S2[0]), gy = q1 * (y - S1[1]) + q2 * (y - S2[1]), h0 = a1 * Math.sin(p1) + a2 * Math.sin(p2);
    const L = 0.5 + 0.62 * (gx * -0.55 + gy * -0.83), foc = Math.pow(cl(0.5 + 0.42 * h0), 5) * 1.5, sp = Math.pow(cl(L - 0.3), 7) * 5, vg = 1 - 0.3 * (((x - 960) / 1200) ** 2 + ((y - 540) / 800) ** 2);
    r = (8 + 46 * L + 110 * foc + 190 * sp) * vg; g = (62 + 110 * L + 120 * foc + 190 * sp) * vg; b = (128 + 110 * L + 90 * foc + 150 * sp) * vg;
    d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = 255;
  }
  q.putImageData(im, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(off, 0, 0, W, H);
  for (const [x, s] of [[S1[0], 1], [S2[0], -1]]) { const z = 4 * Math.sin(w); c.fillStyle = 'rgba(0,20,50,.35)'; c.beginPath(); c.ellipse(x + 26, 572, 36, 26, 0, 0, TAU); c.fill(); c.fillStyle = rgr(c, x, 540, 2, 32 + z, [[0, '#ffffff'], [0.4, '#ffd08a'], [1, '#c2661c']], x - 9, 530); c.beginPath(); c.arc(x, 540, 29 + z, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 3; c.beginPath(); c.arc(x, 540, 38 + z, 0, TAU); c.stroke(); }
};

/** dua punca riak berinterferens: gelombang bersilang. */
export const Z0911RippleTank: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
