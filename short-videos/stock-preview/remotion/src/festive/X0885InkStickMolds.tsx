// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const cp = (c, shape, fn) => { c.save(); c.beginPath(); shape(); c.clip(); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });
/** Kanvas luar sekali lukis, saiz w x h (2x). */
const oc = (key, w, h, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = w * 2; o.height = h * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineCap = 'round'; g.lineJoin = 'round'; fn(g); memo[key] = o; } return memo[key]; };
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };

const face = (i, w, h) => oc('fc' + i, w, h, (g) => { const G = '#dca944'; re(g, 0, 0, w, h, lg(g, 0, 0, w, h, '#2b2a31', '#17161b')); rr(g, 12, 12, w - 24, h - 24, 10, null, G, 4); g.save(); g.beginPath(); g.roundRect(18, 18, w - 36, h - 36, 8); g.clip(); if (i === 0) { for (let j = 0; j < 4; j++) { const p = []; for (let x = 0; x <= w; x += 5) p.push([x, h * 0.44 + j * 62 - 70 * Math.sin(x * 0.02 + j * 1.9) ** 2]); cu(g, p, null, G, 5); for (let q = 1; q < 5; q++) cu(g, p.map(([x, y]) => [x, y + q * 11]), null, `rgba(220,169,68,${0.45 - q * 0.09})`, 2); } ci(g, w * 0.66, h * 0.2, 30, G); ruyi(g, w * 0.4, h * 0.26, 0.42, '#1c1b20', G, 4); for (let j = 0; j < 4; j++) for (let x = -20; x < w + 40; x += 44) { g.beginPath(); g.arc(x + (j % 2) * 22, h - 30 - j * 22, 21, Math.PI, 0); g.lineWidth = 3.5; g.strokeStyle = G; g.stroke(); } } else if (i === 1) { for (let j = 0; j < 5; j++) ruyi(g, w * (j % 2 ? 0.62 : 0.4), 92 + j * (h - 130) / 4.6, 0.55, 'rgba(220,169,68,.16)', G, 4, j % 2 ? -1 : 1); } else { cu(g, [[w * 0.2, h - 10], [w * 0.34, h * 0.7], [w * 0.24, h * 0.46], [w * 0.6, h * 0.2]], null, G, 10); cu(g, [[w * 0.3, h * 0.6], [w * 0.6, h * 0.52], [w * 0.8, h * 0.4]], null, G, 6); for (const [x, y, r] of [[0.58, 0.2, 30], [0.34, 0.36, 26], [0.78, 0.4, 28], [0.6, 0.53, 24], [0.3, 0.52, 22], [0.5, 0.74, 20]]) { for (let q = 0; q < 5; q++) { const a = (q / 5) * TAU; el(g, x * w + Math.cos(a) * r * 0.6, y * h + Math.sin(a) * r * 0.6, r * 0.45, r * 0.4, a, null, G, 3.5); } ci(g, x * w, y * h, 5, G); } } g.restore(); });

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#f6efe2', '#ede1cc')); re(g, 0, 840, W, 240, lg(g, 0, 840, 0, 1080, '#e3d3b8', '#cfba98')); pl(g, [[0, 0], [700, 0], [1200, 840], [300, 840]], 'rgba(255,255,255,.4)'); });
[[470, 190, 620, 0], [820, 230, 680, 1], [1180, 200, 600, 2]].forEach(([x, w, h, i]) => { const a = TAU * t + i * 0.7, d = 62, co = Math.cos(a), si = Math.sin(a), y = 890 - h + 0, F = face(i, w, h), hw = (w / 2) * co, hd2 = (d / 2) * si, A = Math.abs(hw), B = Math.abs(hd2), P = (u, v) => x + (u * w * 0.5) * co + (v * d * 0.5) * si; el(c, x + 30, 900, 150, 26, 0, 'rgba(90,60,25,.16)'); shad(c, x + 16, 898, 165, 26, '70,45,20', 0.6);
  const fr2 = co >= 0 ? 1 : -1, sd = si >= 0 ? 1 : -1, x0 = P(-1, fr2), x1 = P(1, fr2), s0 = P(sd === 1 ? -1 : 1, -fr2), s1 = P(sd === 1 ? -1 : 1, fr2); const sx = sd * fr2 > 0 ? [P(-1, -fr2), P(-1, fr2)] : [P(1, fr2), P(1, -fr2)], l = Math.min(...sx), r = Math.max(...sx), sc = 0.5 + 0.5 * Math.abs(si); re(c, l, y, r - l + 1, h, lg(c, l, 0, r + 1, 0, mc('#0b0b0e', '#3c3b45', sc), mc('#0b0b0e', '#55535f', sc))); for (const q of [0.06, 0.94]) re(c, l, y + h * q - 3, r - l, 6, 'rgba(220,169,68,.75)'); c.save(); const fx = Math.min(x0, x1), fw = Math.abs(x1 - x0); if (fw > 1) { c.drawImage(F, fx, y, fw, h); c.fillStyle = lg(c, fx, y, fx + fw, y + h, `rgba(255,255,255,${0.2 * Math.max(0, Math.cos(a - 0.5)) ** 4})`, `rgba(0,0,0,${0.35 * (1 - Math.abs(co))})`); c.fillRect(fx, y, fw, h); const gq = fr(a / TAU * 2 + 0.3), gx = fx + fw * (gq * 2 - 0.5); cp(c, () => c.rect(fx, y, fw, h), () => pl(c, [[gx, y], [gx + 46, y], [gx - 60, y + h], [gx - 106, y + h]], 'rgba(255,240,205,.13)')); } c.restore(); });
};

/** Batang dakwat hitam bertimbul lukisan emas berpusing perlahan. */
export const X0885InkStickMolds: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
