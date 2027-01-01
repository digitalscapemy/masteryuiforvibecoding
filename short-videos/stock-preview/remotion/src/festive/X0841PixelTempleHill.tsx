// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const memo = {};
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const fb = (x, y) => 0.53 * vn(x, y) + 0.27 * vn(x * 2.1 + 7, y * 2.1) + 0.2 * vn(x * 4.3, y * 4.3 + 9);
/** Kanvas resolusi rendah (piksel tajam bila smooth=false). */
const pix = (c, w, h, fn, smooth = false) => { const k = `p${w}`; if (!memo[k]) { const o = document.createElement('canvas'); o.width = w; o.height = h; memo[k] = o; } const g = memo[k].getContext('2d', {willReadFrequently: true}); g.clearRect(0, 0, w, h); fn(g); c.save(); c.imageSmoothingEnabled = smooth; c.drawImage(memo[k], 0, 0, W, H); c.restore(); };



const draw = (c, t) => {
pix(c, 320, 180, (g) => { const R = (x, y, w, h, f) => re(g, Math.round(x), Math.round(y), Math.round(w), Math.round(h), f), T = ['#2b1d4f', '#4a2a6b', '#7a3a7c', '#b34d78', '#e36b63', '#f59a5a', '#fcc86b'];
  for (let y = 0; y < 180; y++) { const v = y / 24, i = Math.min(6, Math.floor(v)), f = v - i; for (let x = 0; x < 320; x += 1) { if (f > 0.5 && i < 6 && ((x + y) % 2 === 0 || (f > 0.8 && x % 2 === 0))) R(x, y, 1, 1, T[i + 1]); else if (x === 0 || 1) { if (x % 320 === 0) R(0, y, 320, 1, T[i]); } } }
  for (let y = -26; y <= 26; y++) { const w = Math.round(Math.sqrt(26 * 26 - y * y)); R(232 - w, 84 + y, w * 2, 1, y > 6 && y % 4 === 0 ? '#f59a5a' : '#ffe9a8'); }
  for (let i = 0; i < 26; i++) if (wave(t, 1 + (i % 3), hs(i, 3)) > -0.3) R(hs(i, 1) * 320, hs(i, 2) * 50, 1, 1, '#ffe9c8');
  const cl3 = (sp, y, n, f, f2, s) => { for (let i = 0; i < n; i++) { const x = Math.floor(fr(i / n + hs(i, y) * 0.12 + t * sp) * 420) - 70, yy = y + Math.floor(hs(y, i) * 14); for (const [a, b, w, h] of [[0, 0, 46, 5], [6, -4, 26, 5], [14, -8, 12, 5], [-8, 3, 30, 3]]) { R(x + a * s, yy + b * s, w * s, h * s, f); R(x + a * s, yy + b * s, w * s, 1, f2); } } };
  cl3(1, 42, 4, '#c7628a', '#f08f93', 1);
  const M = (k, b, a, f, f2) => { for (let x = 0; x < 320; x++) { const y = Math.round(b - a * fb(x * k, b)); R(x, y, 1, 180 - y, f); R(x, y, 1, 2, f2); } }; M(0.022, 128, 60, '#6b3a78', '#9a4f86'); cl3(2, 84, 3, '#e58f8f', '#ffc7a0', 1.2); M(0.03, 150, 50, '#472b66', '#6b3a78');
  for (let y = 88; y < 180; y++) { const w = 34 + (y - 88) * 1.25 + 4 * Math.floor(Math.sin(y * 0.5) * 2); R(104 - w, y, w * 2, 1, y % 7 < 2 ? '#2f7d63' : '#256a58'); for (let q = 0; q < 6; q++) R(104 - w + hs(y, q) * w * 2, y, 2, 1, '#4fa873'); R(104 - w, y, 2, 1, '#7fd08a'); }
  for (let j = 0; j < 23; j++) { const w = 9 + j * 0.55; R(104 - w, 88 + j * 4, w * 2, 2, '#f2dcb0'); R(104 - w, 90 + j * 4, w * 2, 2, '#b98a72'); R(104 - w - 3, 86 + j * 4, 2, 5, '#d9483a'); R(104 + w + 1, 86 + j * 4, 2, 5, '#d9483a'); }
  const tier = (y, w, h, r) => { R(104 - w, y, w * 2, h, '#f6e3b8'); for (let i = 0; i <= 6; i++) R(104 - w + (i * (w * 2 - 2)) / 6, y, 2, h, '#c83a33'); for (let i = 0; i < 6; i += 1) if (i !== 2 && i !== 3) R(104 - w + 4 + (i * (w * 2 - 2)) / 6, y + 3, Math.max(2, w / 3 - 5), h - 5, '#5a2450'); R(100, y + 2, 8, h - 2, wave(t, 2, y) > 0 ? '#ffd76b' : '#ffbf55'); for (let q = 0; q < 6; q++) R(104 - w - r + q * 3 + (q ? 2 : 0), y - 1 - q, (w + r - q * 3 - (q ? 2 : 0)) * 2, 1, q % 2 ? '#1f8a8a' : '#2fb0a0'); R(104 - w - r - 1, y - 3, 2, 2, '#ffd76b'); R(104 + w + r - 1, y - 3, 2, 2, '#ffd76b'); };
  R(66, 84, 76, 5, '#8a6a7c'); R(66, 84, 76, 1, '#d8c0b0'); tier(66, 30, 18, 8); tier(47, 22, 13, 7); tier(32, 14, 10, 6); R(103, 18, 2, 9, '#ffd76b'); R(102, 21, 4, 2, '#ffd76b');
  for (const [x, y] of [[52, 92], [156, 92], [40, 116], [170, 118]]) { R(x, y, 1, 24, '#3a2040'); const f = Math.floor(t * 30 + x) % 3; for (let q = 0; q < 10; q++) R(x + 1, y + q, 5 + ((q + f) % 3 === 0 ? 1 : 0), 1, q % 5 === 4 ? '#ffd76b' : '#e0453c'); }
  for (const [x, y, s] of [[20, 168, 1.4], [196, 170, 1.3], [6, 176, 1.6], [226, 178, 1.5], [300, 174, 1.6], [270, 180, 1.3]]) for (let q = 0; q < 4; q++) for (let h = 0; h < 7; h++) R(x - (h + 2) * s, y - (q + 1) * 8 * s + h * 1.6 * s, (h + 2) * 2 * s, 2 * s, h > 4 ? '#143f48' : '#1d5a58');
  for (let i = 0; i < 3; i++) { const x = Math.floor(fr(t + i * 0.05) * 380) - 30, y = 62 + i * 7, f = Math.floor(t * 40 + i) % 2; R(x, y, 2, 1, '#2b1d4f'); R(x - 2, y - (f ? 1 : -1), 2, 1, '#2b1d4f'); R(x + 2, y - (f ? 1 : -1), 2, 1, '#2b1d4f'); } });
};

/** Kuil di puncak tangga bukit gaya pixel art dengan awan parallax. */
export const X0841PixelTempleHill: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
