// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const cp = (c, shape, fn) => { c.save(); c.beginPath(); shape(); c.clip(); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };

const SE = [{s: ['#a9c3dc', '#e6eef4'], h: ['#c3d3e2', '#dfe8f0', '#f6f9fc'], l: '#ffffff', d: 0.35, g: '#f9fbfd'}, {s: ['#f9d3cf', '#fdf1e4'], h: ['#a9cdb0', '#8fc49a', '#a9d68c'], l: '#f59ab0', d: 1, g: '#bfe09a'}, {s: ['#5fb6d9', '#d3eee4'], h: ['#4f9a8a', '#3f8a5c', '#57a852'], l: '#2f8a4a', d: 1.15, g: '#7cc45f'}, {s: ['#f2b06a', '#fbe6bd'], h: ['#b98a5c', '#c9743a', '#d99a3c'], l: '#d9502c', d: 0.9, g: '#e0b04a'}];

const draw = (c, t) => {
re(c, 0, 0, W, H, '#f6efe0'); st(c, 'pp', (g) => { re(g, 0, 0, W, H, '#f6efe0'); spk(g, 9000, 4, '#9a8458', 0.12, 2); });
for (let k = 0; k < 4; k++) { const x0 = 170 + k * 404, w = 372, y0 = 190, h = 760, ph = fr(t - k * 0.25) * 4, i0 = Math.floor(ph), u = sm(0.3, 1, ph - i0), A = SE[i0 % 4], B = SE[(i0 + 1) % 4], M = (a, b) => mc(a, b, u); const wi = (i0 % 4 === 0 ? 1 - u : 0) + (i0 % 4 === 3 ? u : 0), sp = (i0 % 4 === 1 ? 1 - u : 0) + (i0 % 4 === 0 ? u : 0), su = (i0 % 4 === 2 ? 1 - u : 0) + (i0 % 4 === 1 ? u : 0), au = (i0 % 4 === 3 ? 1 - u : 0) + (i0 % 4 === 2 ? u : 0); c.fillStyle = 'rgba(90,70,40,.22)'; rr(c, x0 + 14, y0 + 20, w, h, 20, 'rgba(90,70,40,.22)');
  cp(c, () => c.roundRect(x0, y0, w, h, 20), () => { re(c, x0, y0, w, h, lg(c, 0, y0, 0, y0 + h * 0.8, M(A.s[0], B.s[0]), M(A.s[1], B.s[1]))); ci(c, x0 + w * 0.72, y0 + 170 - 40 * su + 46 * wi, 46 + 8 * su, mc('#ffffff', '#ffd35a', su + 0.5 * au + 0.3 * sp, 0.95)); for (let j = 0; j < 3; j++) { const p = []; for (let x = 0; x <= w; x += 12) p.push([x0 + x, y0 + 400 + j * 90 - 120 * Math.abs(Math.sin((x + k * 372) * (0.0062 + j * 0.001) + j * 1.7)) - 20 * Math.sin((x + k * 372) * 0.02 + j)]); pl(c, [...p, [x0 + w, y0 + h], [x0, y0 + h]], M(A.h[j], B.h[j])); if (wi > 0.02 && j < 2) cu(c, p, null, `rgba(255,255,255,${0.9 * wi})`, 14); } pl(c, [[x0, y0 + 620], [x0 + w * 0.5, y0 + 596], [x0 + w, y0 + 626], [x0 + w, y0 + h], [x0, y0 + h]], M(A.g, B.g));
    const tx = x0 + w * 0.42, ty = y0 + 650, dn = mx(A.d, B.d, u), lf = M(A.l, B.l), br = (x, y, a, l, wd2, d, id) => { const s = 0.02 * d * wave(t, 2, k * 0.2 + id * 0.1), X = x + Math.cos(a + s) * l, Y = y + Math.sin(a + s) * l; ln(c, x, y, X, Y, mc('#5b4032', '#4a3a3a', wi), wd2); if (d >= 3) for (let q = 0; q < 5; q++) { const e = hs(id, q) * TAU, rr2 = 30 * hs(q, id); ci(c, X + Math.cos(e) * rr2, Y + Math.sin(e) * rr2 * 0.8, (11 + 9 * hs(id, q + 3)) * dn * (wi > 0.5 ? 0.5 : 1), sh(lf, 0.22 * (hs(q, id + 1) - 0.4))); } if (d < 5) { br(X, Y, a - 0.5 + 0.16 * hs(id, 1), l * 0.76, wd2 * 0.66, d + 1, id * 2 + 1); br(X, Y, a + 0.46 - 0.16 * hs(1, id), l * 0.72, wd2 * 0.62, d + 1, id * 2 + 2); } }; br(tx, ty, -Math.PI / 2 - 0.05, 88, 21, 0, 1);
    for (let i = 0; i < 26; i++) { const q = fr(hs(i, k) + t * 4), x = x0 + fr(hs(k, i) + 0.1 * q) * w + 16 * Math.sin(q * 9 + i), y = y0 + q * h; op(c, wi, () => ci(c, x, y, 2.5 + 3.5 * hs(i, 4), '#fff')); if (i < 14) op(c, Math.max(sp, au) * Math.sin(q * Math.PI), () => el(c, x, y0 + 330 + q * 400, 7, 4, q * 20 + i, sp > au ? '#f7a8ba' : '#d9502c')); } op(c, su, () => { for (let i = 0; i < 9; i++) { const q = fr(hs(i, 30) + t * 2); ci(c, x0 + hs(i, 31) * w, y0 + 560 - 90 * Math.sin(q * Math.PI), 3.5, '#fff6a8'); } }); }); rr(c, x0, y0, w, h, 20, null, '#fffaf0', 10); }
};

/** Empat panel bukit yang sama bertukar musim seperti ombak. */
export const X0920FourSeasonPanels: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
