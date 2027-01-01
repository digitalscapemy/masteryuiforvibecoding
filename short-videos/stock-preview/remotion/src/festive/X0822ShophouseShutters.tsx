// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });

const COL = [['#8fd0c0', '#2e7d74', '#f7ead0'], ['#f4b3b0', '#b9485a', '#fff3e0'], ['#f6d27c', '#c56a2c', '#fff8e4'], ['#a9c6ea', '#3c5fa3', '#fdf1dd'], ['#d7bce2', '#7c4a93', '#fff2dd']];

const draw = (c, t) => {
st(c, 'bg', (g) => {
  re(g, 0, 0, W, H, lg(g, 0, 0, 0, 400, '#fbe7cf', '#fdf4e3')); for (let i = 0; i < 4; i++) { rr(g, 120 + i * 480, 70 + 50 * (i % 2), 260, 30, 15, '#fff'); rr(g, 180 + i * 480, 46 + 50 * (i % 2), 130, 40, 20, '#fff'); }
  COL.forEach(([a, b, m], i) => { const x = i * 384, w = 384; re(g, x, 270, w, 720, a); re(g, x, 270, w, 720, lg(g, x, 0, x + w, 0, 'rgba(255,255,255,.18)', 'rgba(255,255,255,0)', 'rgba(60,20,40,.1)'));
    pl(g, [[x - 8, 300], [x + 26, 240], [x + w - 26, 240], [x + w + 8, 300]], '#c4684a'); for (let q = 0; q < 22; q++) ln(g, x + 26 + q * 15.8, 242, x + 2 + q * 18, 298, '#9d4a36', 4);
    re(g, x, 300, w, 16, m); for (let q = 0; q < 16; q++) ci(g, x + 12 + q * 24, 326, 9, m);
    for (const px of [x + 2, x + w - 30]) { re(g, px, 316, 28, 680, m); re(g, px - 5, 340, 38, 12, b); re(g, px - 5, 640, 38, 14, b); for (let q = 0; q < 3; q++) blos(g, px + 14, 400 + q * 70, 11, q, b, a); }
    re(g, x + 30, 640, w - 60, 44, m); for (let q = 0; q < 9; q++) { blos(g, x + 56 + q * 34, 662, 14, 0.3, q % 2 ? a : b, '#fff', 4); }
    re(g, x + 30, 684, w - 60, 306, sh(a, -0.12)); rr(g, x + 138, 720, 108, 270, 4, '#40262a'); for (const s of [0, 1]) { rr(g, x + 142 + s * 52, 724, 48, 262, 2, b); rr(g, x + 150 + s * 52, 742, 32, 90, 2, sh(b, 0.25)); rr(g, x + 150 + s * 52, 852, 32, 110, 2, sh(b, -0.2)); } ci(g, x + 184, 850, 5, '#f2c14e'); ci(g, x + 202, 850, 5, '#f2c14e');
    for (const s of [56, 262]) { rr(g, x + s, 742, 66, 120, 3, '#40262a'); for (let q = 1; q < 5; q++) ln(g, x + s + q * 13.2, 744, x + s + q * 13.2, 860, m, 4); for (let r = 0; r < 2; r++) for (let q = 0; q < 2; q++) { re(g, x + s + q * 33, 884 + r * 33, 32, 32, m); blos(g, x + s + 16 + q * 33, 900 + r * 33, 15, 0.8, [b, '#e5a23c'][(q + r) % 2], '#fff', 4); } }
    for (let q = 0; q < 3; q++) { const wx = x + 46 + q * 102; rr(g, wx - 7, 386, 102, 226, [51, 51, 0, 0], m); rr(g, wx, 394, 88, 218, [44, 44, 0, 0], '#3b2a3a'); for (let e = -2; e < 3; e++) ln(g, wx + 44, 440, wx + 44 + Math.sin(e * 0.7) * 44, 440 - Math.cos(e * 0.7) * 44, m, 3); ln(g, wx, 440, wx + 88, 440, m, 6); }
  });
  re(g, 0, 986, W, 94, '#cdb4a2'); re(g, 0, 986, W, 12, '#e8d6c6'); for (let i = 0; i < 30; i++) ln(g, i * 68, 998, i * 68 - 50, 1080, 'rgba(120,80,70,.25)', 3); spk(g, 7000, 8, '#5b3040', 0.1, 2);
});
COL.forEach(([a, b, m], i) => { for (let q = 0; q < 3; q++) { const wx = i * 384 + 46 + q * 102, n = i * 3 + q, o = sm(0.15, 0.85, 0.5 - 0.5 * Math.cos(TAU * (2 * t - n / 15))), ang = o * 1.95; re(c, wx + 2, 443, 84, 167, mc('#3b2a3a', '#ffd98a', o)); if (o > 0.1) { op(c, o, () => { el(c, wx + 44, 612, 26, 12, 0, '#b9623f'); for (let e = 0; e < 5; e++) el(c, wx + 24 + e * 10, 590 - (e % 2) * 12, 9, 15, (e - 2) * 0.4, ['#3f8f5c', '#5fae6c'][e % 2]); }); }
  for (const s of [-1, 1]) { const hg = wx + 44 + s * 44, k = Math.cos(ang), ww = 44 * k, dy = 15 * Math.sin(ang); const P = (u, v) => [hg - s * ww * u, v + (v < 500 ? -dy : dy) * u * 0.6]; pl(c, [P(0, 443), P(1, 443), P(1, 611), P(0, 611)], sh(b, k > 0 ? 0.08 + 0.15 * (1 - k) : -0.12), sh(b, -0.35), 3); for (let e = 1; e < 11; e++) { const y = 443 + e * 15.3; ln(c, ...P(0.14, y), ...P(0.86, y), sh(b, k > 0 ? 0.42 : 0.18), 4); } } } });
};

/** Bidai tingkap rumah kedai Peranakan membuka dan menutup berirama. */
export const X0822ShophouseShutters: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
