// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const memo = {};
/** Medan warna resolusi rendah, dibesarkan licin. */
const fd = (c, w, h, fn, x = 0, y = 0, ww = W, hh = H, smooth = true) => { const k = `f${w}x${h}`; if (!memo[k]) { const o = document.createElement('canvas'); o.width = w; o.height = h; memo[k] = o; } const o = memo[k], g = o.getContext('2d', {willReadFrequently: true}), im = g.createImageData(w, h), d = im.data; for (let j = 0, i = 0; j < h; j++) for (let q = 0; q < w; q++, i += 4) { const v = fn(q / (w - 1), j / (h - 1)); d[i] = v[0]; d[i + 1] = v[1]; d[i + 2] = v[2]; d[i + 3] = v[3] === undefined ? 255 : v[3]; } g.putImageData(im, 0, 0); c.save(); c.imageSmoothingEnabled = smooth; c.imageSmoothingQuality = 'high'; c.drawImage(o, x, y, ww, hh); c.restore(); };



const draw = (c, t) => {
const a = TAU * t, B = [[0.66, 0.5, 0.15, 0.1, 0.08, 1, 0], [0.78, 0.36, 0.115, 0.1, 0.12, 1, 2.2], [0.82, 0.68, 0.13, 0.09, 0.11, -1, 4], [0.6, 0.74, 0.085, 0.13, 0.08, 1, 5.2], [0.9, 0.48, 0.075, 0.12, 0.17, -1, 1.1], [0.62, 0.26, 0.07, 0.11, 0.1, -1, 3.1], [0.74, 0.86, 0.06, 0.12, 0.07, 1, 0.6]].map(([x, y, r, p, q, d, s]) => [(x + p * 0.55 * Math.cos(d * a + s)) * 1.777, y + q * Math.sin(d * a + s * 1.7), r]), CC = [[226, 48, 46], [255, 176, 142], [244, 178, 56], [226, 48, 46], [255, 176, 142], [244, 178, 56], [226, 48, 46]]; fd(c, 768, 432, (u, v) => { const x = u * 1.777, y = v; let s = 0, gx = 0, gy = 0, R = 0, G = 0, Q = 0, w = 0, so = 0; for (let i = 0; i < 7; i++) { const [bx0, by, r] = B[i], dx = x - bx0, dy = y - by, d2 = dx * dx + dy * dy + 1e-5, f = (r * r) / d2, g = f * f; s += f; gx += (-2 * f / d2) * dx; gy += (-2 * f / d2) * dy; w += g; R += CC[i][0] * g; G += CC[i][1] * g; Q += CC[i][2] * g; const sx = dx - 0.035, sy = dy - 0.075; so += (r * r * 1.15) / (sx * sx + sy * sy + 1e-4); } const k = 1 - 0.1 * v, bg0 = [255 * (1 - 0.02 * v), 234 * k, 218 * k], sd = 0.26 * sm(0.55, 1.5, so), e = sm(1.16, 1.2, s), bR = bg0[0] * (1 - sd * 0.55), bG = bg0[1] * (1 - sd), bB = bg0[2] * (1 - sd); if (e <= 0) return [bR, bG, bB]; const h = Math.sqrt(cl(1 - 1.18 / s)), l = Math.hypot(gx, gy) + 1e-6, sl = Math.sqrt(1 - Math.min(1, h * h)), nx = -gx / l * sl, ny = -gy / l * sl, nz = h, di = cl(0.52 + 0.6 * (-nx * 0.45 - ny * 0.68 + nz * 0.35)), hx3 = -0.25 * nx - 0.45 * ny + 0.86 * nz, sp = Math.max(0, hx3) ** 42 * 0.55, rim = (1 - nz) ** 3 * 0.22, C0 = [R / w, G / w, Q / w], sh1 = 0.56 + 0.52 * di; return [0, 1, 2].map((m) => mx([bR, bG, bB][m], Math.min(255, C0[m] * sh1 + 255 * sp + [255, 190, 160][m] * rim), e)); });
};

/** Gumpalan lembut 3D bercantum dan berpisah seperti tanah liat. */
export const X0994SoftBlobMerge: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
