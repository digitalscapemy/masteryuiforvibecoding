// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const memo = {};
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const fb = (x, y) => 0.53 * vn(x, y) + 0.27 * vn(x * 2.1 + 7, y * 2.1) + 0.2 * vn(x * 4.3, y * 4.3 + 9);
/** Medan warna resolusi rendah, dibesarkan licin. */
const fd = (c, w, h, fn, x = 0, y = 0, ww = W, hh = H, smooth = true) => { const k = `f${w}x${h}`; if (!memo[k]) { const o = document.createElement('canvas'); o.width = w; o.height = h; memo[k] = o; } const o = memo[k], g = o.getContext('2d', {willReadFrequently: true}), im = g.createImageData(w, h), d = im.data; for (let j = 0, i = 0; j < h; j++) for (let q = 0; q < w; q++, i += 4) { const v = fn(q / (w - 1), j / (h - 1)); d[i] = v[0]; d[i + 1] = v[1]; d[i + 2] = v[2]; d[i + 3] = v[3] === undefined ? 255 : v[3]; } g.putImageData(im, 0, 0); c.save(); c.imageSmoothingEnabled = smooth; c.imageSmoothingQuality = 'high'; c.drawImage(o, x, y, ww, hh); c.restore(); };

const PAL = (() => { const r = mulberry32(5), cs = [[122, 14, 28], [196, 36, 40], [240, 96, 52], [255, 214, 150], [226, 148, 50], [255, 246, 226], [168, 24, 38], [90, 8, 22], [232, 70, 48], [250, 180, 90]], o = [], e = []; let p = 0; while (p < 1) { const w = 0.018 + 0.07 * r(); e.push([p, cs[Math.floor(r() * cs.length)]]); p += w; } for (let i = 0; i < 1024; i++) { const q = i / 1024; let k = 0; while (k < e.length - 1 && e[k + 1][0] <= q) k++; const A = e[k][1], B = e[(k + 1) % e.length][1], a0 = e[k][0], a1 = k < e.length - 1 ? e[k + 1][0] : 1, v = sm(0.72, 1, (q - a0) / (a1 - a0)), dk = 1 - 0.18 * Math.exp(-(((q - a0) / 0.003) ** 2)); o.push([0, 1, 2].map((m) => mx(A[m], B[m], v) * dk)); } return o; })();

const draw = (c, t) => {
const ca = Math.cos(TAU * t), sa = Math.sin(TAU * t); fd(c, 768, 432, (u, v) => { const x = (u - 0.56) * 1.777, y = v - 0.52, an = Math.atan2(y, x), r0 = Math.hypot(x * 0.82, y), w = 0.055 * Math.sin(an * 3 + 1) + 0.035 * Math.sin(an * 5 + 2.3 + 0.35 * ca) + 0.02 * Math.sin(an * 9 + 0.6 * sa), n = 0.03 * (fb(x * 3 + 5 + 0.06 * ca, y * 3 + 5 + 0.06 * sa) - 0.5) * 4, r = r0 * (1 - 0.0) + (w + n) * sm(0.02, 0.5, r0) + 0.006 * Math.sin(x * 40 + y * 30), R0 = 0.15; if (r < R0) { const k0 = an / TAU + 0.5, rg0 = Math.floor((r0 + 0.012 * Math.abs(fr(k0 * 19) - 0.5)) / 0.042), n1 = 7 + rg0 * 6, s = k0 * n1 + hs(rg0, 3), f = fr(s), h = hs(((Math.floor(s) % n1) + n1) % n1, rg0 + 90), tw = 0.5 + 0.5 * Math.sin(TAU * (t * 2 + h)), e = sm(R0, R0 - 0.02, r), rd = fr(r0 / 0.042), b = cl(0.3 + 0.35 * (f < 0.45 + 0.2 * (h - 0.5) ? 1 : 0) + 0.3 * h * (0.4 + 0.6 * tw) + 0.25 * rd - 0.1); return [mx(255, mx(176, 255, b), e), mx(236, mx(66, 244, b), e), mx(206, mx(58, 228, b), e)]; } const q = fr(Math.log(r + 0.12) * 0.85 + t), P = PAL[Math.floor(q * 1024) % 1024], g = 0.9 + 0.2 * fb(x * 9 + 2, y * 9 + 7); return [P[0] * g, P[1] * g, P[2] * g]; }); const sx = fr(t) * 3400 - 740; re(c, 0, 0, W, H, lg(c, sx - 360, 0, sx + 360, 240, 'rgba(255,255,255,0)', 'rgba(255,255,255,.22)', 'rgba(255,255,255,0)')); re(c, 0, 0, W, H, rg(c, 1075, 560, 1300, 'rgba(0,0,0,0)', [0.5, 'rgba(0,0,0,0)'], 'rgba(50,0,10,.45)'));
};

/** Jalur hirisan batu akik mengalir dari luar ke hablur di tengah. */
export const X0990AgateSliceBands: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
