// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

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
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#8fd3c6', '#bfe6d6', '#f2eccd')); for (let i = 0; i < 12; i++) { g.save(); g.translate(960, 900); g.rotate(-1.5 + i * 0.27); pl(g, [[0, 0], [1500, -60], [1500, 60]], 'rgba(255,255,255,.12)'); g.restore(); } re(g, 0, 850, W, 40, lg(g, 0, 850, 0, 890, '#d98e52', '#a8602f')); re(g, 0, 890, W, 190, lg(g, 0, 890, 0, 1080, '#8f4c25', '#5b2c14')); for (let i = 0; i < 24; i++) ln(g, 0, 900 + i * 8, W, 896 + i * 8 + 5 * Math.sin(i), 'rgba(40,15,5,.18)', 3); for (let i = 0; i < 16; i++) { const x = 60 + i * 120; g.beginPath(); g.moveTo(x - 60, 890); g.lineTo(x + 60, 890); g.lineTo(x, 952); g.fillStyle = ['#e5484a', '#f7c343', '#2f9a8c', '#f7f0e0'][i % 4]; g.fill(); } });
const clay = (shape, f, x0, y0, x1, y1) => { c.beginPath(); shape(); c.fillStyle = rg(c, mx(x0, x1, 0.32), mx(y0, y1, 0.25), Math.hypot(x1 - x0, y1 - y0) * 0.75, sh(f, 0.36), f, sh(f, -0.3)); c.fill(); };
const B = [['#2a2430', '#f27a9a', '#f7c343', '#4fb58a'], ['#f2efe6', '#e5484a', '#2f9a8c', '#f7c343'], ['#f27a9a', '#fff3dc', '#2a2430', '#f7c343'], ['#f7c343', '#e5484a', '#2a2430', '#2f9a8c'], ['#2f9a8c', '#f7f0e0', '#f27a9a', '#f7c343']];
B.forEach(([a, b, d, e], i) => { const x = 250 + i * 355, s = [0.88, 0.76, 0.96, 0.78, 0.88][i], ph = fr(t * 2 - i / 5), nod = 0.24 * Math.sin(Math.min(1, ph * 3) * Math.PI) * 1, hop = 26 * Math.sin(Math.min(1, ph * 3) * Math.PI), dir = i % 2 ? -1 : 1; shad(c, x, 868, 150 * s, 17, '60,25,8', 0.5 - hop * 0.006); for (let q = 0; q < 3; q++) { const u = (ph - 0.08 - q * 0.07) / 0.55; if (u > 0 && u < 1) op(c, 1 - u, () => { const r = 20 + 66 * u; ci(c, x + dir * (150 * s + 120 * u), 590 - 130 * s - 190 * u, r, null, [e, b, '#fffaf0'][q] === a ? '#fff' : [e, b, '#fffaf0'][q], 13 * (1 - u * 0.5)); }); } tr(c, x, 852 - hop, -dir * nod * 0.35, s * dir, s, () => {
  clay(() => { c.moveTo(-60, -10); c.lineTo(-76, 0); c.lineTo(76, 0); c.lineTo(56, -14); c.closePath(); }, sh(a, 0.1).startsWith('rgba') ? a : a, -76, -30, 76, 0); clay(() => { c.moveTo(-210, -236); c.bezierCurveTo(-190, -120, -150, -10, 0, -8); c.bezierCurveTo(130, -8, 150, -120, 120, -200); c.bezierCurveTo(60, -230, -10, -140, -90, -150); c.bezierCurveTo(-140, -160, -170, -220, -210, -236); c.closePath(); }, a, -210, -236, 150, -8); c.save(); c.translate(84, -190); c.rotate(nod); clay(() => c.arc(10, -66, 76, 0, TAU), a, -66, -142, 86, 10); clay(() => { c.moveTo(74, -92); c.quadraticCurveTo(128, -76, 142, -62); c.quadraticCurveTo(118, -50, 72, -44); c.closePath(); }, e, 72, -92, 142, -44); ci(c, 34, -84, 22, '#fffdf6'); ci(c, 38, -84, 12, '#1c1620'); ci(c, 42, -89, 4.5, '#fff'); for (let q = 0; q < 3; q++) clay(() => c.arc(-22 + q * 26, -146 + Math.abs(q - 1) * 10, 17, 0, TAU), b, -40 + q * 26, -164, -4 + q * 26, -128); for (let q = 0; q < 7; q++) ci(c, 34 + Math.cos(q * 0.9) * 33, -84 + Math.sin(q * 0.9) * 33, 4, b); c.restore();
  c.save(); c.beginPath(); c.moveTo(-210, -236); c.bezierCurveTo(-190, -120, -150, -10, 0, -8); c.bezierCurveTo(130, -8, 150, -120, 120, -200); c.bezierCurveTo(60, -230, -10, -140, -90, -150); c.bezierCurveTo(-140, -160, -170, -220, -210, -236); c.clip(); for (let q = 0; q < 4; q++) cu(c, [[-206 + q * 20, -236 + q * 14], [-160 + q * 15, -130 + q * 6], [-100 + q * 10, -90 + q * 16]], null, [b, e, d, b][q], 12); c.restore(); el(c, -14, -92, 74, 42, 0.22, b); el(c, -14, -92, 50, 27, 0.22, e === a ? d : e); el(c, -14, -92, 24, 13, 0.22, a); for (let q = 0; q < 6; q++) ci(c, -84 + q * 30, -32 - Math.sin((q / 5) * Math.PI) * -6, 7, q % 2 ? b : e === a ? d : e); blos(c, 96, -116, 26, 0.3, b, e === a ? d : e); ci(c, 60, -36, 9, 'rgba(20,8,5,.65)'); el(c, -40, -138, 50, 8, -0.1, 'rgba(255,255,255,.22)'); }); });
};

/** Wisel burung tanah liat mengangguk bergilir mengeluarkan gelung bunyi. */
export const X0890ClayWhistleBirds: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
