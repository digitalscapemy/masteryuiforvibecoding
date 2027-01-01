// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const TR = 300, tr = 118;
const strp = (x, y, t, o) => { const u = (x * 0.94 + y * 0.34) / 96 + 2 * t, f = u - Math.floor(u), e = 0.018, k = ss(0, e, f) * (1 - ss(0.5, 0.5 + e, f)), red = ((Math.floor(u) % 4) + 4) % 4 === 3; o[0] = k ? lp(244, red ? 216 : 18, k) : 244; o[1] = k ? lp(240, red ? 40 : 18, k) : 240; o[2] = k ? lp(232, red ? 44 : 22, k) : 232; };
const N = 2, pw = W / N, ph = H / N;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const O3 = [0, 0, 0], a = TAU * t, b = 0.62 + 0.35 * Math.sin(TAU * t), ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), T8 = t * 2;
  const M = [[ca, sa * sb, -sa * cb], [0, cb, sb], [sa, -ca * sb, ca * cb]], sd = (x, y, z) => { const X0 = M[0][0] * x + M[0][1] * y + M[0][2] * z, Y0 = M[1][1] * y + M[1][2] * z, Z0 = M[2][0] * x + M[2][1] * y + M[2][2] * z, q = Math.sqrt(X0 * X0 + Y0 * Y0) - TR; return Math.sqrt(q * q + Z0 * Z0) - tr; };
  const nor = (x, y, z, n) => { const e = 1.5, d = sd(x, y, z); n[0] = sd(x + e, y, z) - d; n[1] = sd(x, y + e, z) - d; n[2] = sd(x, y, z + e) - d; const l = Math.sqrt(n[0] * n[0] + n[1] * n[1] + n[2] * n[2]) || 1; n[0] /= l; n[1] /= l; n[2] /= l; }, N1 = [0, 0, 0], N2 = [0, 0, 0];
  const off = document.createElement('canvas'); off.width = pw; off.height = ph;
  const q = off.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(pw, ph), d = im.data;
  for (let j = 0, o = 0; j < ph; j++) for (let i = 0; i < pw; i++, o += 4) {
    const x = (i + 0.5) * N, y = (j + 0.5) * N; let r = 0, g = 0, b = 0;
    const X1 = x - 960, Y1 = y - 540; let hit = 0, z = 430, mn = 99; strp(x, y, T8, O3); r = O3[0]; g = O3[1]; b = O3[2];
    const rr = Math.sqrt(X1 * X1 + Y1 * Y1); if (rr < TR + tr + 60) { const ds = sd(X1 - 26, Y1 - 44, 0); const shd = ds < 0 ? 0.3 : 0.3 * Math.exp(-ds / 40); r *= 1 - shd; g *= 1 - shd; b *= 1 - shd; }
    if (rr < TR + tr + 2) { for (let n = 0; n < 34; n++) { const d = sd(X1, Y1, z); if (d < mn) mn = d; if (d < 0.6) { hit = 1; break; } z -= d; if (z < -430) break; }
      if (hit) { nor(X1, Y1, z, N1); const co = N1[2], eta = 0.7, k = Math.sqrt(1 - eta * eta * (1 - co * co)), q = eta * co - k; let dx = q * N1[0], dy = q * N1[1], dz = -eta + q * N1[2], px = X1 + dx * 8, py = Y1 + dy * 8, pz = z + dz * 8; for (let n = 0; n < 16; n++) { const d = -sd(px, py, pz); if (d < 0.8) break; px += dx * d; py += dy * d; pz += dz * d; }
        nor(px, py, pz, N2); const c2 = -(dx * N2[0] + dy * N2[1] + dz * N2[2]), et = 1 / eta, k2 = 1 - et * et * (1 - c2 * c2); let ex = dx, ey = dy, ez = dz; if (k2 > 0) { const w = et * -c2 * -1 - Math.sqrt(k2) * -1; ex = et * dx + (et * c2 + Math.sqrt(k2)) * N2[0]; ey = et * dy + (et * c2 + Math.sqrt(k2)) * N2[1]; ez = et * dz + (et * c2 + Math.sqrt(k2)) * N2[2]; } if (ez > -0.25) ez = -0.25; const s = (pz + 560) / -ez; strp(px + ex * s + 960, py + ey * s + 540, T8, O3);
        const fr2 = Math.pow(1 - Math.abs(co), 3), hl = Math.pow(cl(N1[0] * -0.45 + N1[1] * -0.6 + N1[2] * 0.66), 46), h2 = Math.pow(cl(N1[0] * 0.5 + N1[1] * 0.6 + N1[2] * 0.62), 20) * 0.35; r = O3[0] * (0.95 - 0.45 * fr2) + 90 * fr2 + 255 * hl + 90 * h2; g = O3[1] * (0.97 - 0.4 * fr2) + 100 * fr2 + 255 * hl + 90 * h2; b = O3[2] * (1 - 0.34 * fr2) + 112 * fr2 + 255 * hl + 96 * h2; } }
    d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = 255;
  }
  q.putImageData(im, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(off, 0, 0, W, H);

};

/** torus kaca membias jalur latar: berputar, jalur melengkung. */
export const Z0898GlassTorus: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
