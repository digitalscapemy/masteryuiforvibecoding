// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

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
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Titik contoh pada lengkung Bezier. */
const bz = (a, b, d, e, n = 24) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((q) => v * v * v * a[q] + 3 * v * v * u * b[q] + 3 * v * u * u * d[q] + u * u * u * e[q]); });



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, W, H, '#cfe6f2', '#dff0e4', '#a9d6a0')); for (let i = 0; i < 46; i++) { const x = hs(i, 1) * W, y = 200 + 800 * hs(i, 2), r = 60 + 150 * hs(i, 3); ci(g, x, y, r, rg(g, x, y, r, ['rgba(255,255,255,', 'rgba(160,214,150,', 'rgba(250,246,190,'][i % 3] + `${0.34 * hs(i, 4)})`, [0.85, ['rgba(255,255,255,', 'rgba(160,214,150,', 'rgba(250,246,190,'][i % 3] + `${0.26 * hs(i, 4)})`], 'rgba(255,255,255,0)')); } });
const IC = [[170, 330, 46], [330, 210, 34], [480, 420, 54], [640, 250, 38], [800, 560, 66], [985, 300, 42], [1130, 190, 30], [1290, 370, 48], [1460, 240, 36], [1620, 440, 56], [1790, 260, 40]]; const ice = (x, L, w, p) => { const mp = 1 + 0.03 * wave(t, 1, p), l = L * mp, pts = []; for (const s of [-1, 1]) for (let i = 0; i <= 14; i++) { const k = s < 0 ? i / 14 : 1 - i / 14, r = w * (1 - k) ** 0.7 * (1 + 0.1 * Math.sin(k * 22 + p * 9)) + 4 * (1 - k); pts.push([x + s * r, 40 + k * l]); } cu(c, pts, lg(c, x - w, 0, x + w, 0, 'rgba(150,200,226,.85)', [0.3, 'rgba(255,255,255,.95)'], [0.55, 'rgba(205,232,244,.7)'], 'rgba(120,176,208,.85)'), 'rgba(255,255,255,.9)', 3, true); for (let i = 1; i < 6; i++) { const k = i / 6, r = w * (1 - k) ** 0.7; cu(c, [[x - r * 0.8, 40 + k * l], [x, 48 + k * l], [x + r * 0.8, 40 + k * l]], null, 'rgba(255,255,255,.45)', 3); } const gk = fr(t + p); el(c, x - w * 0.3 * (1 - gk), 60 + gk * l * 0.9, 5 * (1 - gk) + 2, 26 * (1 - gk) + 5, 0.03, 'rgba(255,255,255,.85)'); return 40 + l; };
const ends = IC.map(([x, L, w], i) => ice(x, L, w, i * 0.137)); { const p = []; for (let x = -20; x <= W + 20; x += 30) p.push([x, 62 + 22 * Math.sin(x * 0.011) + 10 * Math.sin(x * 0.031)]); pl(c, [[-20, -20], [W + 20, -20], ...p.reverse()], lg(c, 0, 0, 0, 90, '#ffffff', '#e4f0f8', '#b9d6e8')); }
IC.forEach(([x, L, w], i) => { const k = i === 4 ? 2 : 1 + (i % 2), q = fr(t * k + (i === 4 ? 0.1 : hs(i, 9))), y0 = ends[i], yE = i === 4 ? 760 : 940; if (q < 0.5) { const s = sm(0, 0.5, q); el(c, x, y0 + 6 * s, 3 + 10 * s, 4 + 15 * s, 0, 'rgba(220,242,252,.95)', 'rgba(110,170,200,.7)', 2); } else { const f = (q - 0.5) / 0.3; if (f < 1) { const y = mx(y0 + 10, yE, f * f); el(c, x, y, 10, 17, 0, 'rgba(225,245,254,.95)', 'rgba(110,170,200,.7)', 2); ci(c, x - 3, y - 5, 3, '#fff'); } else { const u = (q - 0.8) / 0.2; for (let e = 0; e < 7; e++) { const a = -2.6 + e * 0.35; op(c, 1 - u, () => ci(c, x + Math.cos(a) * 90 * u, yE + Math.sin(a) * 90 * u + 90 * u * u, 5 * (1 - u) + 1, '#eaf7fd')); } op(c, 1 - u, () => el(c, x, i === 4 ? 955 : 950, 20 + 90 * u, 4 + 14 * u, 0, null, 'rgba(255,255,255,.9)', 3)); } } });
st(c, 'soil', (g) => { const p = []; for (let x = 0; x <= W; x += 16) p.push([x, 950 - 46 * Math.exp(-(((x - 800) / 300) ** 2)) + 12 * Math.sin(x * 0.02)]); pl(g, [...p, [W, H], [0, H]], lg(g, 0, 900, 0, 1080, '#6b4c38', '#3a281e')); for (let i = 0; i < 300; i++) { const x = hs(i, 11) * W, y = 950 + 130 * hs(i, 12); el(g, x, y, 5 + 12 * hs(i, 13), 4 + 6 * hs(i, 14), 0, ['#8a6750', '#4b3426', '#a58468'][i % 3]); } for (const [a, b] of [[-20, 380], [1240, 1940]]) { const q = []; for (let x = a; x <= b; x += 20) q.push([x, 940 - 34 * Math.sin(((x - a) / (b - a)) * Math.PI) - 9 * Math.sin(x * 0.04)]); cu(g, [[a, 1000], ...q, [b, 1000]], lg(g, 0, 890, 0, 1000, '#ffffff', '#cfe0ee'), null, 0, true); } });
const gr = 0.5 - 0.5 * Math.cos(TAU * t), hit = pulse(fr(t * 2 + 0.1), 0.8, 0.045), nod = 0.06 * Math.sin(TAU * 8 * t) * 0.2 + hit * 0.1, hh = 150 + 30 * gr, top = [800 + 14 * wave(t, 1), 925 - hh + hit * 14]; cu(c, [[800, 935], [790, 935 - hh * 0.5], top], null, '#4f8f3c', 19); cu(c, [[797, 935], [787, 935 - hh * 0.5], [top[0] - 3, top[1]]], null, '#a6d96a', 7); const leaf = (s, op2, L, f) => tr(c, top[0], top[1], s * (1.25 - op2) + (s > 0 ? -0 : 0) + s * nod, s, 1, () => { const q = bz([0, 0], [L * 0.35, -L * 0.34], [L * 0.8, -L * 0.34], [L, -L * 0.1], 16), b = bz([L, -L * 0.1], [L * 0.75, L * 0.16], [L * 0.3, L * 0.12], [0, 0], 16); pl(c, [...q, ...b], lg(c, 0, -L * 0.3, L, L * 0.1, sh(f, 0.45), f, sh(f, -0.2)), sh(f, -0.35), 2.5); cu(c, [[0, 0], [L * 0.5, -L * 0.11], [L * 0.96, -L * 0.1]], null, sh(f, 0.6), 4); for (let i = 1; i < 6; i++) { const u = i / 6.5; ln(c, L * u, -L * 0.1 * Math.sin(u * 2), L * (u + 0.1), -L * 0.24 * Math.sin(Math.PI * u), sh(f, 0.45), 2); ln(c, L * u, -L * 0.1 * Math.sin(u * 2), L * (u + 0.1), L * 0.07 * Math.sin(Math.PI * u), sh(f, 0.45), 2); } ci(c, L * 0.52, -L * 0.17, 9, 'rgba(255,255,255,.55)', 'rgba(255,255,255,.9)', 2); }); leaf(-1, 0.45 + 0.75 * gr, 190, '#6fbb45'); leaf(1, 0.4 + 0.8 * gr, 210, '#7cc850'); leaf(1, 0.05 + 0.25 * gr, 84, '#a6dc6a');
};

/** Tiang ais mencair menitis atas tunas yang membuka daun. */
export const X0922IcicleSprout: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
