// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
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
/** Kanvas luar sekali lukis, saiz w x h (2x). */
const oc = (key, w, h, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = w * 2; o.height = h * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineCap = 'round'; g.lineJoin = 'round'; fn(g); memo[key] = o; } return memo[key]; };



const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, 0, H, '#d9cf8a', '#a9b56c', '#4f6b3f', '#1f3522')); const SX = 1080 + 70 * wave(t, 1), SY = 110; ci(c, SX, SY, 900, rg(c, SX, SY, 900, 'rgba(255,250,206,1)', 'rgba(250,232,150,.5)', 'rgba(220,200,110,0)'));
const TK = (key, n, w, f, lit, sd, al2) => { const o = oc(key, W, H, (g) => { for (let i = 0; i < n; i++) { const x = ((i + 0.1 + 0.8 * hs(i, sd)) / n) * W, ww = w * (0.6 + 0.8 * hs(sd, i)), tl = (x - 1080) * 0.03; pl(g, [[x - ww * 0.36 - tl, -20], [x + ww * 0.36 - tl, -20], [x + ww * 0.56, 1000], [x + ww * 0.95, 1100], [x - ww * 0.95, 1100], [x - ww * 0.56, 1000]], lg(g, x - ww * 0.5, 0, x + ww * 0.5, 0, x < 1080 ? f : lit, f, x < 1080 ? lit : f)); for (let q = 0; q < 26; q++) { const y = hs(q, i + sd) * 1080, px = x + (hs(i, q + sd) - 0.5) * ww * 0.8; ln(g, px, y, px + 2, y + 20 + 60 * hs(q, 3), 'rgba(10,16,8,.3)', 1 + w * 0.03); } for (let q = 0; q < 9; q++) { const y = -10 + 330 * hs(q, i + 7), s = q % 2 ? 1 : -1, L = ww * (1.6 + 2.6 * hs(i, q + 2)); cu(g, [[x, y], [x + s * L * 0.5, y + L * 0.02], [x + s * L, y + L * 0.16]], null, f, ww * 0.1 + 1.5); for (let e = 0; e < 7; e++) { const u = 0.35 + e * 0.1; for (const m of [-1, 1]) ln(g, x + s * L * u, y + L * 0.08 * u, x + s * L * (u + 0.13), y + L * 0.08 * u + m * L * 0.09, f, ww * 0.045 + 1.2); } } } }); op(c, al2, () => c.drawImage(o, 0, 0, W, H)); };
const ray = (n, sd, a, L) => { for (let i = 0; i < n; i++) { const an = Math.PI * (0.16 + 0.68 * ((i + 0.5 * hs(i, sd)) / n)) + 0.035 * wave(t, 1, hs(sd, i)), w = 0.012 + 0.03 * hs(i, sd + 2), v = a * (0.45 + 0.55 * wave(t, 1 + (i % 2), hs(i, sd + 4))); if (v <= 0) continue; const p = (e, r) => [SX + Math.cos(an + e) * r, SY + Math.sin(an + e) * r]; c.beginPath(); c.moveTo(...p(-w * 0.4, 60)); c.lineTo(...p(w * 0.4, 60)); c.lineTo(...p(w, L)); c.lineTo(...p(-w, L)); c.closePath(); c.fillStyle = rg(c, SX, SY, L, `rgba(255,246,190,${v})`, `rgba(255,240,170,${v * 0.45})`, 'rgba(255,240,170,0)'); c.fill(); } }; const mist = (y, a, d, r) => { for (let i = 0; i < 4; i++) { const q = fr(i / 4 + d * t); tr(c, -r + q * (W + 2 * r), y + 40 * hs(i, r), 0, 1, 0.3, () => ci(c, 0, 0, r, rg(c, 0, 0, r, `rgba(240,236,180,${a})`, 'rgba(240,236,180,0)'))); } };
TK('a', 22, 26, '#8f9a5c', '#c9c680', 3, 0.9); mist(700, 0.5, 1, 620); ray(17, 2, 0.5, 1250); TK('b', 12, 54, '#4f6236', '#a5a55c', 9, 1); mist(820, 0.42, -1, 640); ray(13, 8, 0.46, 1300); TK('c', 6, 108, '#1f2f1c', '#6b7a3c', 21, 1); ray(8, 14, 0.24, 1350);
st(c, 'gd', (g) => { const p = []; for (let x = 0; x <= W; x += 16) p.push([x, 990 - 40 * fb(x * 0.006, 2)]); pl(g, [...p, [W, H], [0, H]], lg(g, 0, 950, 0, 1080, '#33482a', '#141f12')); for (let i = 0; i < 340; i++) { const x = hs(i, 31) * W, y = 985 + 90 * hs(i, 32), h = 20 + 46 * hs(i, 33); cu(g, [[x, y], [x + 7 * (hs(i, 34) - 0.5), y - h * 0.6], [x + 34 * (hs(i, 35) - 0.5), y - h]], null, ['#4f6a38', '#2a3d22', '#6b8242'][i % 3], 3); } });
for (let i = 0; i < 120; i++) { const q = fr(hs(i, 41) + t * (1 + (i % 2))), x = hs(i, 42) * W + 60 * Math.sin(TAU * (t + hs(i, 43))), y = 1040 - q * 980, r = 1.4 + 4 * hs(i, 44) ** 2; op(c, Math.sin(q * Math.PI) * (0.4 + 0.5 * Math.abs(Math.sin(q * 14 + i))), () => { if (r > 3) ci(c, x, y, r * 4, rg(c, x, y, r * 4, 'rgba(255,248,190,.45)', 'rgba(255,248,190,0)')); ci(c, x, y, r, '#fffbd6'); }); }
};

/** Jalur cahaya matahari menyapu kabus antara batang pain tinggi. */
export const X0950SunShaftPines: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
