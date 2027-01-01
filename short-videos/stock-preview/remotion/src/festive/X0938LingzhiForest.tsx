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
/** Titik contoh pada lengkung Bezier. */
const bz = (a, b, d, e, n = 24) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((q) => v * v * v * a[q] + 3 * v * v * u * b[q] + 3 * v * u * u * d[q] + u * u * u * e[q]); });



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#142a2c', '#21443e', '#122420')); ci(g, 780, 420, 760, rg(g, 780, 420, 760, 'rgba(150,190,120,.45)', 'rgba(90,140,100,0)')); for (let i = 0; i < 16; i++) { const x = hs(i, 1) * W, w = 20 + 70 * hs(i, 2); cu(g, [[x, -20], [x + 20 * (hs(i, 3) - 0.5), 500], [x, 1000]], null, mc('#1f403a', '#0f221f', hs(i, 2), 0.8), w); } const p = []; for (let x = 0; x <= W; x += 16) p.push([x, 900 - 40 * fb(x * 0.006, 2)]); pl(g, [...p, [W, H], [0, H]], lg(g, 0, 860, 0, 1080, '#35502f', '#16241a')); for (let i = 0; i < 500; i++) { const x = hs(i, 5) * W, y = 880 + 190 * hs(i, 6); ci(g, x, y, 5 + 12 * hs(i, 7), ['#4a6b38', '#2f4a2a', '#6b8a48'][i % 3]); } });
for (let i = 0; i < 5; i++) op(c, 0.3 + 0.18 * wave(t, 1, i * 0.21), () => pl(c, [[560 + i * 120, -20], [620 + i * 130, -20], [430 + i * 240, 980], [250 + i * 230, 980]], lg(c, 0, 0, 0, 980, 'rgba(230,246,170,.34)', 'rgba(230,246,170,0)')));
const cap = (x, y, w, h, p, d) => { const b = 1 + 0.014 * wave(t, 2, p), gp = 0.5 + 0.5 * wave(t, 2, p); ci(c, x, y, w * 1.9, rg(c, x, y, w * 1.9, `rgba(255,170,70,${0.14 + 0.13 * gp})`, 'rgba(255,150,60,0)')); tr(c, x, y, 0, b, b, () => { const S = (k) => { c.beginPath(); c.moveTo(-w * k, h * 0.16 * k); c.bezierCurveTo(-w * 1.06 * k, -h * 0.75 * k, -w * 0.3 * k, -h * 1.05 * k, 0, -h * 0.74 * k); c.bezierCurveTo(w * 0.3 * k, -h * 1.05 * k, w * 1.06 * k, -h * 0.75 * k, w * k, h * 0.16 * k); c.quadraticCurveTo(w * 0.5 * k, h * 0.5 * k, 0, h * 0.4 * k); c.quadraticCurveTo(-w * 0.5 * k, h * 0.5 * k, -w * k, h * 0.16 * k); c.closePath(); }; c.save(); c.translate(0, h * 0.13); S(1); c.fillStyle = '#f6e2b0'; c.fill(); c.restore(); ['#f2cf86', '#e9973c', '#c9501f', '#9c2a18', '#7a1a14', '#a83a1e', '#7a1a14'].forEach((f, i) => { S(1 - i * 0.125); c.fillStyle = lg(c, -w, -h, w, h, sh(f, 0.28), f, sh(f, -0.3)); c.fill(); }); el(c, -w * 0.42, -h * 0.44, w * 0.24, h * 0.1, -0.4, 'rgba(255,246,220,.65)'); el(c, w * 0.34, -h * 0.54, w * 0.15, h * 0.06, 0.34, 'rgba(255,246,220,.5)'); }); };
const stem = (x0, y0, x1, y1, w) => { const P = [[x0, y0], [x0 + (x1 - x0) * 0.1 - 20, (y0 + y1) / 2 + 30], [x1 + 14, (y0 + y1) / 2 - 40], [x1, y1]]; cu(c, P, null, '#3a120c', w + 8); cu(c, P, null, '#7a2a18', w); cu(c, P.map(([x, y]) => [x - w * 0.2, y]), null, '#c9683a', w * 0.24); }; stem(1060, 940, 1010, 560, 46); stem(1100, 950, 1330, 690, 36); stem(1020, 950, 800, 740, 32); stem(1180, 960, 1560, 810, 26); stem(1000, 960, 640, 860, 22); cap(1330, 690, 190, 124, 0.2); cap(800, 735, 168, 110, 0.45); cap(1010, 545, 270, 180, 0); cap(1560, 805, 128, 84, 0.7); cap(640, 852, 108, 70, 0.85);
for (let i = 0; i < 210; i++) { const S = [[1010, 590, 250], [1330, 720, 170], [800, 765, 150], [1560, 825, 110], [640, 870, 90]][i % 5], q = fr(hs(i, 11) + t * (1 + (i % 2))), a = hs(i, 12) * TAU, x = S[0] + (hs(i, 13) - 0.5) * 2 * S[2] + 120 * q * Math.sin(q * 4 + a) , y = S[1] + 40 * q - 430 * q * q * (0.3 + hs(i, 14)), r = 1.5 + 3.5 * hs(i, 15); op(c, Math.sin(q * Math.PI), () => { if (i % 6 === 0) ci(c, x, y, r * 6, rg(c, x, y, r * 6, 'rgba(255,215,110,.5)', 'rgba(255,200,90,0)')); ci(c, x, y, r, '#ffe49a'); }); }
for (let i = 0; i < 46; i++) { const x = hs(i, 21) * W, h = 60 + 110 * hs(i, 22), s = 16 * wave(t, 1, hs(i, 23)), P = bz([x, 1090], [x, 1050 - h * 0.5], [x + s, 1040 - h], [x + s + 60 * (hs(i, 24) - 0.5), 1050 - h], 8); cu(c, P, null, '#1c3324', 5); for (let q = 2; q < 9; q++) for (const e of [-1, 1]) ln(c, ...P[q], P[q][0] + e * 20 * (1 - q / 11), P[q][1] - 9, '#2a4a32', 5); }
};

/** Cendawan lingzhi gergasi melepaskan spora emas di lantai hutan. */
export const X0938LingzhiForest: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
