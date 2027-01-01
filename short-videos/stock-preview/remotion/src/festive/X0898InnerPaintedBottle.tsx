// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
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
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
/** Garis yang melukis dirinya: potong polyline pada pecahan k. */
const dr = (c, p, k, s, w) => { if (k <= 0.002) return; let L = 0; const d = p.map((q, i) => (i ? (L += Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1])) : 0)), m = L * Math.min(1, k); c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) { if (d[i] <= m) c.lineTo(p[i][0], p[i][1]); else { const u = (m - d[i - 1]) / (d[i] - d[i - 1] || 1); c.lineTo(mx(p[i - 1][0], p[i][0], u), mx(p[i - 1][1], p[i][1], u)); break; } } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Titik contoh pada lengkung Bezier. */
const bz = (a, b, d, e, n = 24) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((q) => v * v * v * a[q] + 3 * v * v * u * b[q] + 3 * v * u * u * d[q] + u * u * u * e[q]); });
const arcP = (x, y, a, b, t0, t1, n = 30) => Array.from({length: n + 1}, (_, i) => { const q = mx(t0, t1, i / n); return [x + Math.cos(q) * a, y + Math.sin(q) * b]; });
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };

const BD = (g) => { g.beginPath(); g.moveTo(880, 300); g.bezierCurveTo(880, 350, 800, 350, 720, 380); g.bezierCurveTo(600, 420, 580, 560, 590, 700); g.bezierCurveTo(600, 860, 690, 910, 960, 910); g.bezierCurveTo(1230, 910, 1320, 860, 1330, 700); g.bezierCurveTo(1340, 560, 1320, 420, 1200, 380); g.bezierCurveTo(1120, 350, 1040, 350, 1040, 300); g.closePath(); };
const LS = (() => { const o = []; const rd = (b, h, k, p, f, w) => { const q = []; for (let i = 0; i <= 60; i++) { const x = 560 + i * 13.4; q.push([x, b - h * Math.abs(Math.sin(x * k + p)) ** 1.5 - 9 * Math.sin(x * 0.06 + p)]); } o.push({p: q, f, w, fill: 1}); }; rd(600, 150, 0.0075, 0.6, '#9fc4c9', 4); rd(660, 170, 0.0062, 2.1, '#5f9c9f', 5); rd(740, 120, 0.0088, 0.9, '#3a7a72', 5); o.push({p: bz([760, 800], [780, 720], [740, 640], [790, 560]), f: '#4a3020', w: 16}, {p: bz([772, 680], [840, 640], [880, 600], [930, 600]), f: '#4a3020', w: 9}, {p: bz([770, 610], [720, 580], [690, 540], [680, 510]), f: '#4a3020', w: 8}); for (const [x, y] of [[790, 548], [930, 596], [678, 508], [850, 628], [730, 585]]) for (let i = 0; i < 3; i++) o.push({p: bz([x - 44 + i * 9, y + i * 9], [x - 20, y - 24 + i * 6], [x + 20, y - 24 + i * 6], [x + 44 - i * 9, y + i * 9], 10), f: ['#2f6a4a', '#4f8f5c', '#24523c'][i], w: 13}); for (let i = 0; i < 4; i++) o.push({p: bz([880 + i * 50, 800 + i * 20], [980, 790 + i * 20], [1080, 812 + i * 20], [1230 - i * 20, 800 + i * 20]), f: '#7fb4bd', w: 4}); o.push({p: [[1090, 770], [1120, 784], [1180, 784], [1206, 768]], f: '#6b3a24', w: 11}, {p: [[1144, 778], [1144, 712], [1184, 766]], f: '#c9452f', w: 5}, {p: arcP(1150, 480, 34, 34, 0, TAU, 26), f: '#d9503a', w: 15}); return o; })();

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#d9e2df', '#f2f2ea', '#d6d2c2')); ci(g, 960, 560, 700, rg(g, 960, 560, 700, 'rgba(255,255,255,.95)', 'rgba(255,255,255,0)')); re(g, 0, 900, W, 180, lg(g, 0, 900, 0, 1080, '#c7b79c', '#a08c6c')); rr(g, 760, 896, 400, 44, 12, lg(g, 0, 896, 0, 940, '#6b3a28', '#2f140c')); }); shad(c, 1010, 948, 420, 24, '50,35,20', 0.5); el(c, 1150, 985, 300, 22, 0.02, 'rgba(255,255,240,.5)');
BD(c); c.fillStyle = lg(c, 590, 0, 1330, 0, 'rgba(150,180,180,.55)', [0.16, 'rgba(240,250,248,.35)'], [0.8, 'rgba(240,250,248,.3)'], 'rgba(130,165,165,.6)'); c.fill(); t = fr(t + 0.64); const n = LS.length, k = cl((t - 0.03) / 0.58) * n, fade = 1 - sm(0.84, 0.96, t); let tip = [960, 620]; c.save(); c.beginPath(); c.moveTo(650, 430); c.bezierCurveTo(700, 400, 1220, 400, 1270, 430); c.bezierCurveTo(1310, 560, 1310, 740, 1270, 830); c.bezierCurveTo(1200, 880, 720, 880, 650, 830); c.bezierCurveTo(610, 740, 610, 560, 650, 430); c.clip(); op(c, fade, () => LS.forEach((s, i) => { const q = cl(k - i); if (q <= 0) return; if (s.fill) { const m = Math.max(2, Math.floor(q * s.p.length)), P = s.p.slice(0, m); pl(c, [...P, [P[m - 1][0], P[m - 1][1] + 130], [P[0][0], P[0][1] + 130]], lg(c, 0, s.p[0][1] - 120, 0, s.p[0][1] + 110, mc(s.f, s.f, 0, 0.75), mc(s.f, s.f, 0, 0))); } dr(c, s.p, q, s.fill ? sh(s.f, -0.35) : s.f, s.w); if (q < 1 || i === n - 1) tip = s.p[Math.min(s.p.length - 1, Math.floor(q * (s.p.length - 1)))]; })); c.restore();
const act = sm(0, 0.03, t) * (1 - sm(0.63, 0.72, t)), tx = mx(960, tip[0], act), ty = mx(110, tip[1], act), nx = 960 + (tx - 960) * 0.06, up = act > 0.5; if (act > 0.02) { cu(c, [[tx, ty], [mx(tx, 960, 0.35), ty - 40], [nx, mx(ty, 330, 0.55)], [nx, 300], [960 + 30, 60], [990, -40]], null, '#3a2418', 10); cu(c, [[tx, ty], [mx(tx, 960, 0.35), ty - 40], [nx, mx(ty, 330, 0.55)], [nx, 300], [960 + 30, 60], [990, -40]], null, '#c9986a', 5); ci(c, tx, ty, 9, '#2a1a14'); }
c.save(); BD(c); c.clip(); pl(c, [[640, 380], [700, 380], [668, 900], [604, 900]], 'rgba(255,255,255,.42)'); pl(c, [[718, 370], [738, 366], [708, 900], [686, 900]], 'rgba(255,255,255,.28)'); const gx = 1160 + 60 * wave(t, 1); pl(c, [[gx, 370], [gx + 46, 380], [gx + 20, 900], [gx - 40, 900]], 'rgba(255,255,255,.16)'); el(c, 960, 890, 330, 30, 0, 'rgba(255,255,255,.35)'); c.restore(); BD(c); c.strokeStyle = 'rgba(90,125,125,.75)'; c.lineWidth = 9; c.stroke(); c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 3; c.stroke(); rr(c, 866, 268, 188, 40, 14, 'rgba(225,242,240,.75)', 'rgba(90,125,125,.75)', 5); el(c, 960, 270, 92, 11, 0, 'rgba(120,150,150,.35)', 'rgba(255,255,255,.9)', 3);
tr(c, 330, 860, 0, 1, 1, () => { shad(c, 10, 48, 130, 18, '50,35,20', 0.5); rr(c, -64, 6, 128, 40, 14, lg(c, -64, 0, 64, 0, '#8fd0b0', '#4f9f82', '#235a48')); el(c, 0, 8, 64, 14, 0, '#6fbf9c'); ci(c, 0, -32, 46, rg(c, -14, -46, 62, '#ffb09a', '#d9412f', '#7d140f')); rr(c, -7, 40, 14, 6, 3, '#235a48'); });
};

/** Berus halus melukis lanskap dari dalam botol kaca kecil. */
export const X0898InnerPaintedBottle: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
