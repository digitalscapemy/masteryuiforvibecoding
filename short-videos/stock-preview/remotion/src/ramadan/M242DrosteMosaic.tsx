import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU} from '../lib';
import {clamp, mixc, P3, Px, rgb} from './M201CompassConstruct';

/** Zum tanpa henti ke dalam mozek pilin: koordinat log-kutub, enam sel setiap loop. */
const N = 24, K = N / TAU, CX = 960, CY = 540, SH = 6;
const COL = ['#0f7f8c', '#f4ead6', '#c9552d', '#12475e', '#f4ead6', '#e0a13a'].map(rgb), GRT = rgb('#e9dcc2');
const fl = (x: number) => x - Math.floor(x), md = (a: number, n: number) => ((a % n) + n) % n;
const f = (px: number, py: number, t: number, o: Float32Array) => {
  const dx = px - CX, dy = py - CY, r = Math.hypot(dx, dy) + 0.01, th = Math.atan2(dy, dx), u = Math.log(r / 100) * K - t * SH, v = th * K, a = (u + v) / 2, b = (u - v) / 2; // sel wajik
  const ia = Math.floor(a), ib = Math.floor(b), fa = a - ia, fb = b - ib, s = (r * TAU) / N * Math.SQRT2, aa = 0.9 / s; // s = sisi wajik dlm px
  let c: P3 = COL[md(ia, 3) + (md(ia - ib, 2) ? 3 : 0)];
  // bintang dalam sel gelap
  const x = fa - 0.5, y = fb - 0.5, ax = Math.abs(x), ay = Math.abs(y), d = Math.min(Math.max(ax, ay), (ax + ay) / Math.SQRT2), inn = clamp(0.5 - (d - 0.24) / aa), alt = COL[md(md(ia, 3) + (md(ia - ib, 2) ? 3 : 0) + 1, 6)]; c = mixc(c, alt, inn); c = mixc(c, rgb0, clamp(0.5 - (d - 0.1) / aa));
  // tessera 5x5 dengan sengkang
  const q = 5, sa = fl(fa * q), sb = fl(fb * q), e = Math.min(sa, 1 - sa, sb, 1 - sb) / q, h = Math.sin((Math.floor(fa * q) + md(ia, 3) * 7) * 12.9898 + (Math.floor(fb * q) + md(ia - ib, 24) * 7) * 78.233) * 43758.5453, rn = h - Math.floor(h);
  const E = Math.min(fa, 1 - fa, fb, 1 - fb), gw = 0.012, small = clamp((s - 26) / 60), g2 = clamp(0.5 - (e - gw * 0.75) / aa) * small, g1 = clamp(0.5 - (E - gw * 1.8) / aa);
  const br = 1 + (rn - 0.5) * 0.3 * small, lit = clamp(0.5 - (Math.min(sa, sb) / q - 0.026) / aa) * 0.3 * small; c = [c[0] * br + 255 * lit * 0.5, c[1] * br + 250 * lit * 0.5, c[2] * br + 235 * lit * 0.5];
  const sp = Math.pow(0.5 + 0.5 * Math.cos(TAU * (rn * 3 + t * (1 + Math.floor(rn * 2)))), 18) * 0.35 * small; c = mixc(c, [255, 252, 240], sp); c = mixc(c, GRT, Math.max(g1, g2) * 0.92);
  const w = 1 - Math.exp(-((r / 330) ** 2)); c = mixc([255, 249, 234], c, clamp(w * 1.22 - 0.06)); const vg = 1 - 0.42 * clamp((r - 560) / 620); o[0] = c[0] * vg; o[1] = c[1] * vg; o[2] = c[2] * vg;
};
const rgb0: P3 = [250, 240, 216];
export const M242DrosteMosaic: React.FC = () => <AbsoluteFill><Px f={f} res={1.5} /></AbsoluteFill>;
