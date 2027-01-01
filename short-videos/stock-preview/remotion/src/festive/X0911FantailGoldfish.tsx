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
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, W, H, '#c9ede6', '#7cc8c6', '#2f8a98')); ci(g, 500, 80, 900, rg(g, 500, 80, 900, 'rgba(255,255,255,.65)', 'rgba(255,255,255,0)')); for (let i = 0; i < 24; i++) { const x = hs(i, 1) * W, y = hs(i, 2) * H, r = 40 + 120 * hs(i, 3); ci(g, x, y, r, rg(g, x, y, r, 'rgba(255,255,255,.14)', [0.9, 'rgba(255,255,255,.1)'], 'rgba(255,255,255,0)')); } });
for (let i = 0; i < 9; i++) { const x = 1560 + i * 48, L = 560 + 360 * hs(i, 7), p = []; for (let q = 0; q <= 20; q++) { const k = q / 20; p.push([x + (60 * Math.sin(k * 5 - TAU * t + i * 0.6) + 20 * Math.sin(k * 11 + TAU * 2 * t)) * k, 1100 - L * k]); } const f = ['rgba(40,120,90,.55)', 'rgba(80,160,100,.5)', 'rgba(25,95,85,.5)'][i % 3]; for (let q = 1; q < 20; q++) { const a = p[q], b = p[q + 1], an = Math.atan2(b[1] - a[1], b[0] - a[0]); for (const s of [-1, 1]) el(c, a[0] + Math.cos(an + s * 1.1) * 24, a[1] + Math.sin(an + s * 1.1) * 24, 27 * (1 - q / 30), 5.5, an + s * 0.9, f); } cu(c, p, null, f, 6); }
const gf = (X, Y, s, d, ph, A, B0) => tr(c, X + 46 * Math.sin(TAU * (t + ph)) * d, Y + 26 * wave(t, 1, ph + 0.25) + 9 * wave(t, 2, ph), 0.06 * wave(t, 1, ph), s * d, s, () => { const sway = (k, o) => 34 * k * k * Math.sin(TAU * 2 * t + ph * 9 - k * 3.4 + o), fin = (x0, y0, x1, y1, a0, a1, L, o, al2) => { const N = 17; for (let i = 0; i < N; i++) { const u = i / (N - 1), a = mx(a0, a1, u), bx2 = mx(x0, x1, u), by = mx(y0, y1, u), l = L * (0.82 + 0.18 * Math.sin(u * Math.PI) + 0.06 * Math.sin(u * 15)), pts = []; for (let q = 0; q <= 8; q++) { const k = q / 8, r = l * k, b = a + 0.1 * k * Math.sin(TAU * 2 * t + ph * 9 - k * 3 + u * 2.4 + o); pts.push([bx2 + Math.cos(b) * r, by + Math.sin(b) * r + sway(k, u * 2 + o) * 0.6]); } if (i) { const p = [...pts, ...[...fin.p].reverse()]; cu(c, p, mc(A, '#fff6ea', 0.25 + 0.3 * u, al2), null, 0, true); } if (i % 2 === 0) cu(c, pts, null, mc(B0, '#ffffff', 0.2, al2 * 0.75), 2.4); fin.p = pts; } };
  fin(-120, -26, -126, 20, Math.PI - 0.34, Math.PI + 0.5, 380, 1, 0.3); fin(-120, 0, -118, 38, Math.PI - 0.95, Math.PI - 0.2, 400, 2.4, 0.42); fin(30, -96, -70, -74, -1.9, -2.75, 190, 0.4, 0.55); fin(-30, 82, -76, 64, 2.4, 2.9, 170, 3, 0.5); c.beginPath(); c.moveTo(158, 2); c.bezierCurveTo(150, -72, 76, -118, 0, -112); c.bezierCurveTo(-76, -104, -130, -44, -150, -4); c.bezierCurveTo(-130, 40, -70, 92, 4, 100); c.bezierCurveTo(90, 104, 152, 62, 158, 2); c.closePath(); c.fillStyle = rg(c, 30, -52, 210, sh(A, 0.6), A, B0); c.fill(); c.save(); c.clip(); el(c, 10, 88, 140, 42, 0, 'rgba(255,246,226,.6)'); for (let j = -5; j < 6; j++) for (let i = 0; i < 11; i++) { c.beginPath(); c.arc(64 - i * 20 + (j % 2 ? 10 : 0), j * 17, 13, -1.25, 1.25); c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 2; c.stroke(); } el(c, 20, -76, 78, 15, -0.08, 'rgba(255,255,255,.55)'); c.restore(); c.beginPath(); c.arc(52, -2, 74, -0.95, 0.95); c.strokeStyle = mc(B0, '#000000', 0.15, 0.55); c.lineWidth = 4; c.stroke(); for (let i = 0; i < 9; i++) ci(c, 84 + 11 * (i % 4), -84 + 9 * Math.floor(i / 3) + 4 * hs(i, 1), 11, sh(B0, 0.14)); ci(c, 116, -24, 20, '#fff8ec', mc(B0, '#000000', 0.3), 3); ci(c, 119, -24, 12, '#1a1a22'); ci(c, 123, -29, 4, '#fff'); const mo = 3 + 4 * Math.max(0, wave(t, 4, ph)); el(c, 156, 14, 7, mo, 0, '#8a2a14'); fin(44, 50, 26, 62, 1.35, 2.25, 118, 1.6, 0.6); });
gf(1290, 770, 0.62, -1, 0.45, '#fff2e0', '#f0704a'); gf(820, 480, 1.42, 1, 0, '#ff8a3a', '#d8401c');
for (let i = 0; i < 30; i++) { const q = fr(hs(i, 31) + t * (1 + (i % 2))), x = (i % 3 ? 1100 : 300) + 120 * (hs(i, 32) - 0.5) + 16 * Math.sin(q * 14 + i), y = 1090 - q * 1160, r = 4 + 13 * hs(i, 33); op(c, Math.sin(q * Math.PI) ** 0.5, () => { ci(c, x, y, r, 'rgba(255,255,255,.2)', 'rgba(255,255,255,.8)', 2); el(c, x - r * 0.3, y - r * 0.35, r * 0.3, r * 0.18, -0.6, '#fff'); }); }
};

/** Ikan emas ekor kipas dengan sirip sutera beralun dalam air. */
export const X0911FantailGoldfish: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
