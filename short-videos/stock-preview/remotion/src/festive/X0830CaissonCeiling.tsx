// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });

const oct = (r, n = 8, o = 0) => Array.from({length: n}, (_, i) => [Math.cos((i / n) * TAU + o) * r, Math.sin((i / n) * TAU + o) * r]);

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, '#0f3b46'); for (let y = 0; y < 8; y++) for (let x = 0; x < 14; x++) { const X = 30 + x * 143.3, Y = 20 + y * 148.6; rr(g, X - 66, Y - 68, 132, 136, 4, lg(g, X - 66, Y - 68, X + 66, Y + 68, '#a8432b', '#5f1c18')); rr(g, X - 54, Y - 56, 108, 112, 4, '#14565c', '#d9a441', 4); ci(g, X, Y, 38, '#1d7a78', '#e9bd5c', 4); blos(g, X, Y, 30, 0.4, '#f0cf7e', '#b23a28', 8); for (const [a, b] of [[-40, -42], [40, -42], [-40, 42], [40, 42]]) ci(g, X + a, Y + b, 7, '#e9bd5c'); } re(g, 0, 0, W, H, rg(g, 960, 540, 1150, 'rgba(0,0,0,0)', 'rgba(3,16,22,.72)')); ci(g, 960, 540, 620, rg(g, 960, 540, 620, 'rgba(0,0,0,.8)', [0.85, 'rgba(0,0,0,.75)'], 'rgba(0,0,0,0)')); });
const lay = (r0, r1, n, rot, f1, f2, orn) => tr(c, 960, 540, 0, 1, 1, () => { const o = rot + TAU / (2 * n), A = oct(r1, n, o), B = oct(r0, n, o); for (let i = 0; i < n; i++) { const j = (i + 1) % n, m = (i + 0.5) / n * TAU + o, l = 0.5 + 0.5 * Math.cos(m + 2.2); pl(c, [A[i], A[j], B[j], B[i]], sh(i % 2 ? f1 : f2, l * 0.36 - 0.24)); tr(c, 0, 0, m, 1, 1, () => orn((r0 + r1) / 2 * Math.cos(Math.PI / n), r1 * Math.sin(Math.PI / n), l)); ln(c, ...A[i], ...B[i], '#e9bd5c', 6); } pl(c, A, null, '#8d5c1c', 13); pl(c, A, null, '#f0c868', 7); pl(c, B, null, '#8d5c1c', 11); pl(c, B, null, '#f0c868', 6); });
const G = '#f0c868';
lay(440, 528, 8, (TAU / 4) * t, '#1b6f70', '#155a66', (x, w) => { for (const s of [-1, 1]) { spi(c, x, s * 66, 27, 1.5, s, G, 6, s > 0 ? -1.5 : 1.5); spi(c, x, s * 128, 20, 1.3, -s, G, 5, 0); } blos(c, x, 0, 30, 0, '#e4593b', G, 6); });
lay(330, 428, 8, (-TAU / 4) * t, '#9e3222', '#b5422a', (x, w) => { for (let i = -3; i <= 3; i++) { rr(c, x - 32, i * 38 - 12, 64, 24, 3, i % 2 ? '#1d7a78' : '#24589c', G, 3); ci(c, x + 20, i * 38, 6, G); } });
lay(240, 318, 8, (TAU / 4) * t, '#17616a', '#1f7d7a', (x) => { tr(c, x - 4, 0, Math.PI / 2, 1, 1, () => ruyi(c, 0, 8, 0.55, '#0f4650', G, 4)); });
c.save(); c.translate(960, 540); ci(c, 0, 0, 226, '#7c2519', G, 7); c.rotate((-TAU / 16) * t * 2); for (let i = 0; i < 16; i++) { c.rotate(TAU / 16); el(c, 178, 0, 40, 25, 0, i % 2 ? '#c94a2e' : '#1f7d7a', G, 4); ci(c, 190, 0, 7, G); } c.restore();
c.save(); c.translate(960, 540); const gl = 0.75 + 0.25 * wave(t, 2); ci(c, 0, 0, 132, rg(c, -30, -40, 190, '#fff0b8', '#eebb4c', '#9a611a'), '#8d5c1c', 7); c.rotate((TAU / 12) * t); for (let i = 0; i < 12; i++) { c.rotate(TAU / 12); el(c, 82, 0, 38, 15, 0, 'rgba(140,80,20,.55)', '#fbe3a0', 4); } ci(c, 0, 0, 44, rg(c, -12, -14, 60, '#fffbe2', '#f3c65c', '#b4741f')); c.restore(); ci(c, 960, 540, 330, rg(c, 960, 540, 330, `rgba(255,235,160,${0.5 * gl})`, 'rgba(255,210,110,0)'));
};

/** Siling berkubu lapan segi bertingkat berpusing mengelilingi pusat emas. */
export const X0830CaissonCeiling: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
