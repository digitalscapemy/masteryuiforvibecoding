// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });
/** Relief bercahaya: fn melukis peta tinggi kelabu sekali, normal dikira, kemudian dilorek setiap frame. shade(nx, ny, h, x, y) -> [r,g,b]. */
const relief = (c, key, w, h, fn, shade, k = 5) => { const a = 'rl' + key; if (!memo[a]) { const o = document.createElement('canvas'); o.width = w; o.height = h; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(w / W, h / H); g.lineCap = 'round'; g.lineJoin = 'round'; fn(g); const d = g.getImageData(0, 0, w, h).data, t = new Float32Array(w * h), N = new Float32Array(w * h * 3); for (let i = 0; i < w * h; i++) t[i] = d[i * 4] / 255; for (let p = 0; p < 2; p++) { const s = t.slice(); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; t[i] = (s[i] * 4 + s[i - 1] * 2 + s[i + 1] * 2 + s[i - w] * 2 + s[i + w] * 2 + s[i - w - 1] + s[i - w + 1] + s[i + w - 1] + s[i + w + 1]) / 16; } } for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, l = t[y * w + Math.max(0, x - 1)], r = t[y * w + Math.min(w - 1, x + 1)], u = t[Math.max(0, y - 1) * w + x], b = t[Math.min(h - 1, y + 1) * w + x]; N[i * 3] = (l - r) * k; N[i * 3 + 1] = (u - b) * k; N[i * 3 + 2] = t[i]; } const e = document.createElement('canvas'); e.width = w; e.height = h; memo[a] = {N, e}; } const {N, e} = memo[a], g = e.getContext('2d', {willReadFrequently: true}), im = g.createImageData(w, h), d = im.data; for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const v = shade(N[i * 3], N[i * 3 + 1], N[i * 3 + 2], (x / w) * W, (y / h) * H), p = i * 4; d[p] = v[0]; d[p + 1] = v[1]; d[p + 2] = v[2]; d[p + 3] = 255; } g.putImageData(im, 0, 0); c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(e, 0, 0, W, H); c.restore(); };



const draw = (c, t) => {
const a = TAU * t, lx = Math.cos(a), ly = Math.sin(a) * 0.8, px = 960 + 620 * Math.cos(a), py = 540 + 330 * Math.sin(a);
relief(c, 'cl', 1280, 720, (g) => { re(g, 0, 0, W, H, '#303030'); g.strokeStyle = '#4a4a4a'; for (let j = 0; j < 20; j++) for (let i = 0; i < 34; i++) { const x = i * 60 + (j % 2) * 30, y = j * 58; pl(g, [[x - 22, y + 20], [x - 22, y - 20], [x + 22, y - 20], [x + 22, y + 12], [x - 8, y + 12], [x - 8, y - 6], [x + 8, y - 6]], null, '#565656', 8, true); }
  const H1 = (v) => `rgb(${v},${v},${v})`, fl = (x, y, r) => { for (let q = 3; q > 0; q--) for (let i = 0; i < 8 + q * 2; i++) { const e = (i / (8 + q * 2)) * TAU + q * 0.3, R = (r * q) / 3; g.save(); g.translate(x + Math.cos(e) * R * 0.66, y + Math.sin(e) * R * 0.66); g.rotate(e); g.beginPath(); g.ellipse(0, 0, R * 0.42, R * 0.3, 0, 0, TAU); g.fillStyle = rg(g, -R * 0.1, 0, R * 0.45, H1(150 + (3 - q) * 34), H1(118 + (3 - q) * 34)); g.fill(); g.strokeStyle = H1(70); g.lineWidth = 3; g.stroke(); for (let w = -1; w < 2; w++) ln(g, -R * 0.2, w * R * 0.1, R * 0.34, w * R * 0.17, H1(104 + (3 - q) * 26), 2); g.restore(); } ci(g, x, y, r * 0.16, H1(245)); }, lf = (x, y, e, L) => { g.save(); g.translate(x, y); g.rotate(e); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L * 0.4, -L * 0.34, L, 0); g.quadraticCurveTo(L * 0.4, L * 0.34, 0, 0); g.fillStyle = H1(132); g.fill(); g.strokeStyle = H1(75); g.lineWidth = 4; g.stroke(); ln(g, 0, 0, L * 0.9, 0, H1(90), 5); for (let i = 1; i < 6; i++) for (const s of [-1, 1]) ln(g, (L * i) / 7, 0, (L * i) / 7 + L * 0.1, s * L * 0.11, H1(96), 3); g.restore(); };
  for (const [x, y, r, f] of [[330, 300, 1.5, 1], [1560, 820, 1.6, -1], [1120, 180, 1.1, 1], [520, 960, 1.2, -1], [1830, 250, 1.2, -1]]) { ruyi(g, x, y, r + 0.1, H1(84), null, 0, f); ruyi(g, x, y, r, H1(170), H1(96), 13, f); } for (const [x, y, n, L] of [[960, 560, 9, 320], [300, 700, 7, 230], [1560, 420, 7, 240], [1180, 960, 6, 200], [700, 150, 6, 190]]) for (let i = 0; i < n; i++) lf(x, y, (i / n) * TAU + x, L); fl(960, 560, 220); fl(300, 700, 150); fl(1560, 420, 156); fl(1180, 960, 120); fl(700, 150, 116); }, (nx, ny, h, x, y) => { const d = Math.hypot(x - px, y - py) / 1100, l = Math.max(0, 0.42 + (nx * -lx + ny * -ly) * -1.05 - d * 0.22), s = Math.max(0, (nx * lx + ny * ly) * 1.1 - 0.35) ** 2 * (1.15 - d), b = 0.28 + h * 0.6; return [Math.min(255, (250 * l + 62) * b * 1.7 + 220 * s), Math.min(255, (52 * l + 12) * b * 1.6 + 130 * s), Math.min(255, (42 * l + 12) * b * 1.5 + 90 * s)]; }, 5);
ci(c, px, py, 800, rg(c, px, py, 800, 'rgba(255,190,120,.14)', 'rgba(255,150,80,0)')); re(c, 0, 0, W, H, rg(c, 960, 540, 1180, 'rgba(0,0,0,0)', [0.55, 'rgba(0,0,0,0)'], 'rgba(20,0,2,.38)'));
};

/** Cahaya sisi mengelilingi ukiran lacquer merah dalam. */
export const X0868CarvedLacquerLight: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
