// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const memo = {};
/** Medan warna resolusi rendah, dibesarkan licin. */
const fd = (c, w, h, fn, x = 0, y = 0, ww = W, hh = H, smooth = true) => { const k = `f${w}x${h}`; if (!memo[k]) { const o = document.createElement('canvas'); o.width = w; o.height = h; memo[k] = o; } const o = memo[k], g = o.getContext('2d', {willReadFrequently: true}), im = g.createImageData(w, h), d = im.data; for (let j = 0, i = 0; j < h; j++) for (let q = 0; q < w; q++, i += 4) { const v = fn(q / (w - 1), j / (h - 1)); d[i] = v[0]; d[i + 1] = v[1]; d[i + 2] = v[2]; d[i + 3] = v[3] === undefined ? 255 : v[3]; } g.putImageData(im, 0, 0); c.save(); c.imageSmoothingEnabled = smooth; c.imageSmoothingQuality = 'high'; c.drawImage(o, x, y, ww, hh); c.restore(); };



const draw = (c, t) => {
const a = TAU * t; fd(c, 480, 270, (u, v) => { const x = u * 1.777, y = (v + 0.25) * (1 + v * 0.3); let gx = 0, gy = 0; for (const [cx, cy, k, p, A] of [[0.42, 0.95, 24, 0, 0.8], [1.34, 0.72, 27, 0.37, 0.7], [0.95, 1.5, 22, 0.7, 0.65]]) { const dx = x - cx, dy = (y - cy) * 1.7, r = Math.hypot(dx, dy) + 1e-4, ph = r * k - a * 3 - p * TAU, e = A * Math.exp(-r * 1.25) * (1 - Math.exp(-r * 30)), d = Math.cos(ph) * e; gx += d * dx / r; gy += d * dy / r; } gx += 0.11 * Math.sin(y * 5 + a) + 0.07 * Math.sin(x * 7 - a * 1 + y * 3); gy += 0.1 * Math.cos(x * 4 - a) + 0.06 * Math.sin(y * 9 + a * 2 + x * 2); const fade = sm(0.0, 0.5, v), nx = gx * (0.35 + 0.65 * fade), ny = gy * (0.35 + 0.65 * fade), ry = v * 0.9 - 0.2 + ny * 1.15, rx = u - 0.5 + nx * 0.9; const s1 = Math.exp(-(((ry - 0.02) / 0.055) ** 2)) * sm(0.62, 0.35, Math.abs(rx)), s2 = Math.exp(-(((ry - 0.78) / 0.05) ** 2)) * sm(0.55, 0.25, Math.abs(rx + 0.12)), b = cl(0.42 + nx * 0.55 - ny * 0.6 - v * 0.12), hi = cl(s1 * 0.85 + s2 * 0.6), R = mx(mx(74, 226, b), 255, hi), G = mx(mx(3, 30, b), 236, hi), B = mx(mx(12, 40, b), 226, hi); return [R, G, B]; });
re(c, 0, 0, W, H, lg(c, 0, 0, 0, H, 'rgba(120,6,20,.45)', 'rgba(120,6,20,0)', 'rgba(0,0,0,0)'));
};

/** Permukaan lacquer merah cair beriak bulat dan bersilang dengan pantulan putih. */
export const X0977LiquidMercuryRipples: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
