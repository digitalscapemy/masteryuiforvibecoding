// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Kanvas luar sekali lukis, saiz w x h (2x). */
const oc = (key, w, h, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = w * 2; o.height = h * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineCap = 'round'; g.lineJoin = 'round'; fn(g); memo[key] = o; } return memo[key]; };



const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, 0, H, '#9fc4d6', '#d6e6e2', '#f2eedd')); ci(c, 620, 300, 620, rg(c, 620, 300, 620, 'rgba(255,252,232,.9)', 'rgba(255,250,225,0)'));
const pil = (key, n, y0, h, w, f, sd) => { const o = oc(key, W + 400, H + 200, (g) => { for (let i = 0; i < n; i++) { const x = ((i + 0.25 + 0.5 * hs(i, sd)) / n) * (W + 400), hh = h * (0.5 + 0.7 * hs(sd, i)), ww = w * (0.6 + 0.7 * hs(i, sd + 2)), L = [], R = []; for (let q = 0; q <= 22; q++) { const k = q / 22, y = y0 - hh + k * (hh + 400), b = ww * (0.62 + 0.3 * k + 0.13 * Math.sin(k * 19 + i * 3) + 0.1 * hs(q, i)); L.push([x - b, y]); R.push([x + b * (0.94 + 0.1 * hs(i, q)), y]); } pl(g, [...L, ...[...R].reverse()], lg(g, x - ww, 0, x + ww, 0, sh(f, 0.3), sh(f, 0.1), sh(f, -0.26))); g.save(); g.clip(); for (let q = 0; q < 30; q++) { const px = x + (hs(q, i + sd) - 0.5) * ww * 2, py = y0 - hh + hs(i, q + sd) * hh * 1.2; ln(g, px, py, px + 3, py + 40 + 130 * hs(q, 2), hs(q, 3) > 0.4 ? sh(f, -0.38, 0.45) : sh(f, 0.45, 0.4), 2 + 5 * hs(q, 4)); } for (let q = 0; q < 10; q++) { const py = y0 - hh + 30 + q * hh * 0.11; ln(g, x - ww * 1.1, py, x + ww * 1.1, py + 7, sh(f, -0.36, 0.34), 4); } g.restore(); const G2 = mc('#3f7352', f, 0.45); for (let q = 0; q < 12; q++) { const px = x + (q / 11 - 0.5) * ww * 1.2, py = y0 - hh + 6, s = ww * (0.16 + 0.15 * hs(q, i)); ln(g, px, py, px, py - s * 2.2, mc('#4a3526', f, 0.4), s * 0.14); for (let e = 0; e < 3; e++) el(g, px + (e - 1) * s * 0.3, py - s * (0.15 + e * 0.6), s * (1 - e * 0.22), s * 0.34, 0, sh(hx2(G2), e * 0.08)); } for (let q = 0; q < 8; q++) { const s = q % 2 ? -1 : 1, k = 0.12 + 0.6 * hs(q, i + 7), px = x + s * ww * (0.68 + 0.2 * k), py = y0 - hh + k * hh; el(g, px, py, ww * 0.2, ww * 0.09, 0, G2); } } }); return o; }, hx2 = (s) => '#' + hx(s).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
const mist = (y, r, a, d, n) => { for (let i = 0; i < n; i++) { const q = fr(i / n + 0.07 * hs(i, y) + d * t); tr(c, -r + q * (W + 2 * r), y + 60 * (hs(i, r) - 0.5), 0, 1, 0.3, () => ci(c, 0, 0, r, rg(c, 0, 0, r, `rgba(250,250,242,${a})`, `rgba(250,250,242,${a * 0.6})`, 'rgba(250,250,242,0)'))); } }, D = (o, dx, dy) => c.drawImage(o, -200 + dx * wave(t, 1), -100 + dy * wave(t, 1, 0.25), W + 400, H + 200);
D(pil('p0', 13, 900, 440, 54, '#a9bfc2', 3), 8, 3); mist(680, 480, 0.8, 1, 5); D(pil('p1', 9, 1000, 640, 78, '#a39c86', 8), 20, 7); mist(840, 520, 0.85, -1, 5); D(pil('p2', 5, 1160, 900, 120, '#a5805c', 17), 42, 13); mist(1000, 560, 0.95, 1, 5); mist(1090, 500, 1, -1, 5);
for (let i = 0; i < 5; i++) { const q = fr(i * 0.03 + t), x = -80 + q * 2100, y = 330 + 60 * Math.sin(q * 5) + i * 16, f = 11 * wave(t, 8, i * 0.15); cu(c, [[x - 24, y - 6 - f], [x - 8, y - 8], [x, y + 2], [x + 8, y - 8], [x + 24, y - 6 - f]], null, '#4b4a46', 4); }
};

/** Tiang batu pasir menjulang dengan kabus mengalir di antaranya. */
export const X0913PillarPeaksMist: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
