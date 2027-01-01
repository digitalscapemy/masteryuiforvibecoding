// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const fr = (x) => ((x % 1) + 1) % 1;
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const memo = {};
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Kanvas resolusi rendah (piksel tajam bila smooth=false). */
const pix = (c, w, h, fn, smooth = false) => { const k = `p${w}`; if (!memo[k]) { const o = document.createElement('canvas'); o.width = w; o.height = h; memo[k] = o; } const g = memo[k].getContext('2d', {willReadFrequently: true}); g.clearRect(0, 0, w, h); fn(g); c.save(); c.imageSmoothingEnabled = smooth; c.drawImage(memo[k], 0, 0, W, H); c.restore(); };



const draw = (c, t) => {
pix(c, 320, 180, (g) => { const B = ['#7a1030', '#a51c34', '#d23a3a', '#f0704a', '#f9a860', '#fbd08a']; B.forEach((f, i) => re(g, 0, i * 22, 320, 22 + (i === 5 ? 80 : 0), f)); B.slice(1).forEach((f, i) => { for (let x = 0; x < 320; x += 2) { re(g, x + (i % 2), (i + 1) * 22 - 1, 1, 1, f); re(g, x + 1, (i + 1) * 22 - 3, 1, 1, x % 4 ? f : B[i]); } }); const disc = (x, y, r, f) => { for (let j = -r; j <= r; j++) { const w = Math.round(Math.sqrt(r * r - j * j + r * 0.6)); re(g, x - w, y + j, w * 2, 1, f); } }; disc(238, 48, 25, '#f9b04a'); disc(238, 48, 23, '#ffe9a0'); disc(244, 43, 4, '#fbd27a'); disc(230, 54, 3, '#fbd27a'); disc(236, 60, 2, '#fbd27a'); for (let i = 0; i < 26; i++) { const s = wave(t, 2, hs(i, 1)); if (s > -0.2) { const x = Math.floor(hs(i, 2) * 320), y = Math.floor(hs(i, 3) * 60); re(g, x, y, 1, 1, '#ffe9c0'); if (s > 0.7) { re(g, x - 1, y, 3, 1, '#ffe9c0'); re(g, x, y - 1, 1, 3, '#ffe9c0'); } } } const cloud = (x, y, s, a, b, d) => { x = Math.round(x); for (const [u, v, r] of [[-16, 2, 7], [-4, -4, 10], [10, 0, 8], [20, 4, 5]]) disc(x + Math.round(u * s), y + Math.round(v * s), Math.round(r * s), a); re(g, x - Math.round(28 * s), y + Math.round(6 * s), Math.round(58 * s), Math.max(2, Math.round(4 * s)), a); for (const [u, v, r] of [[-16, 2, 4], [-4, -4, 6], [10, 0, 5]]) { const q = Math.round(r * s), X = x + Math.round(u * s), Y = y + Math.round(v * s); re(g, X - q, Y - q, q * 2, 1, b); re(g, X + q - 1, Y - q, 1, q * 2 - 1, b); re(g, X - q + 2, Y + q - 2, q * 2 - 2, 1, b); re(g, X - q + 2, Y - q + 3, 1, q * 2 - 5, b); re(g, X - q + 2, Y - q + 3, q, 1, b); } re(g, x - Math.round(28 * s), y + Math.round(10 * s), Math.round(58 * s), 1, d); }; for (const [p, y, s, k, C] of [[0.1, 36, 0.8, 1, 0], [0.62, 22, 0.7, 1, 0], [0.35, 74, 1.1, 1, 1], [0.85, 88, 1, 1, 1], [0.05, 104, 1.3, 2, 2], [0.55, 110, 1.4, 2, 2]]) cloud(fr(p + t * k) * 420 - 50, y, s, ['#f9c48a', '#fff0d0', '#fffaf0'][C], ['#f0905a', '#f0a060', '#e9705a'][C], ['#e9805a', '#e9a070', '#f0b090'][C]);
const WV = [[126, '#1f8a8a', '#5fd0c0', 1, 20, 4], [138, '#15707a', '#4ab8b0', -1, 26.667, 5], [151, '#0e5566', '#3a9ca0', 2, 32, 6], [165, '#093c50', '#2a7c8a', -2, 40, 6]]; WV.forEach(([y, a, b, k, per, am]) => { for (let x = 0; x < 320; x++) { const u = fr(x / per - t * k * (k % 2 ? 2 : 1)), h = Math.round(am * Math.abs(Math.sin(u * Math.PI)) ** 0.7 + 0.6 * Math.sin(TAU * t)), Y = y - h; re(g, x, Y, 1, 180 - Y, a); re(g, x, Y, 1, 2, '#e9fff4'); re(g, x, Y + 4, 1, 1, b); if (h > am * 0.5) re(g, x, Y + 7, 1, 1, b); } }); });
};

/** Awan dan ombak piksel menatal berlainan kelajuan gaya permainan retro. */
export const X0989PixelCloudScroll: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
