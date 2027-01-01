// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };

const SG = (() => { const r = mulberry32(52), o = [], cut = (P, g) => { const A = Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2; if (A < 19000 || g > 9) { if (A > 9000) o.push({c: P.reduce((s, q) => [s[0] + q[0] / P.length, s[1] + q[1] / P.length], [0, 0]), P}); return; } const n = P.length, e = P.map((p, i) => Math.hypot(P[(i + 1) % n][0] - p[0], P[(i + 1) % n][1] - p[1])), i = e.indexOf(Math.max(...e)), j = n === 3 ? (i + 1 + Math.floor(r() * 2)) % 3 : (i + 2 + (n > 4 && r() > 0.5 ? 1 : 0)) % n, u = 0.34 + 0.32 * r(), v = 0.34 + 0.32 * r(), a = [0, 1].map((m) => mx(P[i][m], P[(i + 1) % n][m], u)), b = [0, 1].map((m) => mx(P[j][m], P[(j + 1) % n][m], v)); o.push({l: [a, b], g}); const X = [], Y = []; for (let q = (i + 1) % n; ; q = (q + 1) % n) { X.push(P[q]); if (q === j) break; } for (let q = (j + 1) % n; ; q = (q + 1) % n) { Y.push(P[q]); if (q === i) break; } cut([a, ...X, b], g + 1); cut([b, ...Y, a], g + 1); }; cut([[-30, -40], [W + 40, -30], [W + 30, H + 40], [-40, H + 30]], 0); return o; })();

const draw = (c, t) => {
const a = TAU * t, lx = 960 + 760 * Math.cos(a), ly = 500 + 300 * Math.sin(a); re(c, 0, 0, W, H, lg(c, 0, 0, W, H, '#3f6f9a', '#6fa3c4', '#345f86')); ci(c, lx, ly, 820, rg(c, lx, ly, 820, 'rgba(255,252,236,1)', 'rgba(255,232,180,.75)', 'rgba(190,220,240,0)')); for (const s of SG) if (s.P) { const d = Math.hypot(s.c[0] - lx, s.c[1] - ly); pl(c, s.P, `rgba(${hs(s.c[0], 1) > 0.5 ? '255,255,255' : '40,90,140'},${0.05 + 0.1 * hs(s.c[1], 2)})`); }
c.save(); c.beginPath(); c.rect(0, 0, W, H); c.arc(960, 540, 372, 0, TAU, true); c.clip(); for (const s of SG) if (s.l) { const [p, q] = s.l, w = 27 - s.g * 1.2, mxx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, dx = cl((mxx - lx) / 36, -26, 26), dy = cl((my - ly) / 30, -22, 22); ln(c, p[0] + dx, p[1] + dy, q[0] + dx, q[1] + dy, 'rgba(30,20,20,.22)', w); } st(c, 'wd', (g) => { for (const s of SG) if (s.l) { const [p, q] = s.l, w = 27 - s.g * 1.2, an = Math.atan2(q[1] - p[1], q[0] - p[0]), nx = -Math.sin(an), ny = Math.cos(an); ln(g, ...p, ...q, '#3a1f14', w); ln(g, ...p, ...q, '#7a4a2e', w - 5); const k = ny < 0 ? 1 : -1; ln(g, p[0] + nx * w * 0.24 * k, p[1] + ny * w * 0.24 * k, q[0] + nx * w * 0.24 * k, q[1] + ny * w * 0.24 * k, '#b57f55', w * 0.24); for (let e = 0; e < 3; e++) { const o = (hs(e, p[0]) - 0.5) * w * 0.6; ln(g, p[0] + nx * o, p[1] + ny * o, q[0] + nx * o, q[1] + ny * o, 'rgba(40,18,8,.35)', 1.6); } } }); c.restore();
c.lineWidth = 0; for (const [r, f, w] of [[372, '#2a150d', 46], [372, '#7a4a2e', 36], [380, '#b57f55', 7], [360, '#4b2a1a', 6]]) ci(c, 960, 540, r, null, f, w); for (let i = 0; i < 40; i++) { const q = fr(hs(i, 31) + t), x = hs(i, 32) * W, y = 1060 - q * 1040; op(c, 0.6 * Math.sin(q * Math.PI), () => ci(c, x + 24 * wave(t, 1, hs(i, 33)), y, 1.5 + 2.6 * hs(i, 34), '#fff8dc')); } re(c, 0, 0, W, H, rg(c, lx, ly, 1500, 'rgba(0,0,0,0)', [0.4, 'rgba(0,0,0,0)'], 'rgba(14,16,40,.5)'));
};

/** Cahaya bergerak di belakang kekisi kayu ais retak dengan bukaan bulat. */
export const X0955IceRayLattice: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
