// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const fb = (x, y) => 0.53 * vn(x, y) + 0.27 * vn(x * 2.1 + 7, y * 2.1) + 0.2 * vn(x * 4.3, y * 4.3 + 9);
/** Pantulan air: lapisan st() dibalikkan pada garis y0, dihiris dan digoyang. */
const refl = (c, key, y0, h, t, amp, alpha = 0.6, k = 2, sq = 1) => { const o = memo[key], s = 5; c.save(); for (let y = 0; y < h; y += s) { const src = y0 - y / sq - s / sq; if (src < 0) break; c.globalAlpha = alpha * (1 - (0.55 * y) / h); const q = y / h, dx = amp * (0.25 + q) * (Math.sin(y * 0.16 + TAU * k * t) + 0.5 * Math.sin(y * 0.067 - TAU * t)); c.drawImage(o, 0, src * 2, W * 2, (s / sq) * 2, dx, y0 + y, W, s + 0.5); } c.restore(); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, 660, lg(g, 0, 0, 0, 660, '#5f8fc9', '#a9c6e6', '#f6d3c6', '#fbe9dc')); ci(g, 1180, 560, 560, rg(g, 1180, 560, 560, 'rgba(255,236,206,.95)', 'rgba(255,220,190,0)')); ci(g, 1180, 560, 52, '#fffaf0'); const p = []; for (let x = 0; x <= W; x += 14) p.push([x, 650 - 120 * fb(x * 0.004, 5)]); pl(g, [...p, [W, 680], [0, 680]], 'rgba(170,186,216,.75)'); });
st(c, 'tree', (g) => { const r = mulberry32(31), br = (x, y, a, l, w, d, dr2) => { if (d > 8 || l < 5) return; const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; ln(g, x, y, X, Y, d < 3 ? '#6b7596' : '#a9b6d2', w); ln(g, x - w * 0.16, y - w * 0.28, X - w * 0.1, Y - w * 0.24, '#ffffff', Math.max(1.5, w * 0.62)); if (d > 2) for (let i = 0; i < 4; i++) { const u = r(), px = mx(x, X, u), py = mx(y, Y, u), b = a + (r() - 0.5) * 2.6; ln(g, px, py, px + Math.cos(b) * 9, py + Math.sin(b) * 9, 'rgba(255,255,255,.85)', 1.8); } const n = d < 2 ? 3 : 2; for (let i = 0; i < n; i++) br(X, Y, a + (i - (n - 1) / 2) * (0.62 + 0.3 * r()) + 0.2 * (r() - 0.5) + dr2 * Math.cos(a) * (d > 3 ? 0.14 : 0), l * (0.68 + 0.16 * r()), w * 0.66, d + 1, dr2); }; for (const [x, y, l, w] of [[150, 690, 150, 30], [420, 680, 105, 20], [620, 672, 74, 13], [1790, 690, 165, 32], [1540, 680, 112, 21], [1350, 672, 70, 12], [-20, 690, 120, 22]]) br(x, y, -Math.PI / 2 + 0.12 * (r() - 0.5), l, w, 0, 1); const q = []; for (let x = 0; x <= W; x += 20) q.push([x, 672 - 16 * Math.sin(x * 0.012) - 10 * Math.sin(x * 0.037) + (x > 560 && x < 1400 ? 9 : -6)]); pl(g, [...q, [W, 700], [0, 700]], lg(g, 0, 650, 0, 700, '#ffffff', '#d3e0f2')); });
re(c, 0, 696, W, 384, lg(c, 0, 696, 0, 1080, '#f4d6ca', '#9fb9da', '#47699c')); refl(c, 'tree', 696, 384, t, 8, 0.55, 2, 0.8); tr(c, 1180, 860, 0, 1, 3.2, () => ci(c, 0, 0, 74, rg(c, 0, 0, 74, 'rgba(255,244,224,.75)', 'rgba(255,230,200,0)')));
for (let i = 0; i < 46; i++) { const y = 712 + 360 * hs(i, 1) ** 1.3, x = W * hs(i, 2) + 18 * wave(t, 1, hs(i, 3)); op(c, 0.34 + 0.3 * wave(t, 2, hs(i, 4)), () => rr(c, x, y, 40 + 150 * hs(i, 5), 3, 2, '#ffffff')); } for (let i = 0; i < 54; i++) { const q = fr(hs(i, 11) + t * (1 + (i % 2))), x = W * hs(i, 12) + 120 * q, y = 730 - 190 * q + 60 * hs(i, 13), r = 50 + 130 * q; op(c, 0.5 * Math.sin(q * Math.PI), () => tr(c, x, y, 0, 1.3, 0.8, () => ci(c, 0, 0, r, rg(c, 0, 0, r, 'rgba(255,248,244,.75)', 'rgba(255,248,244,0)')))); }
for (let i = 0; i < 110; i++) { const q = fr(hs(i, 21) + t * (1 + (i % 2))), x = fr(hs(i, 22) + 0.03 * wave(t, 1, hs(i, 23))) * W, y = -20 + q * 1000, tw = Math.abs(Math.sin(q * 30 + i)), s = 3 + 9 * hs(i, 24); op(c, tw * Math.sin(q * Math.PI), () => { ln(c, x - s, y, x + s, y, '#fff', 1.8); ln(c, x, y - s, x, y + s, '#fff', 1.8); ci(c, x, y, s * 0.28, '#fffbe8'); }); }
};

/** Pokok bersalut rim di tepi sungai berwap, kristal gugur berkilau. */
export const X0946RimeTreesRiver: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
