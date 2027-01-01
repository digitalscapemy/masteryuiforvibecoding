// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hd = (t, a, b, d, e) => sm(a, b, t) * (1 - sm(d, e, t));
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
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#dfe6ea', '#f3f3ef', '#ffffff')); ci(g, 1420, 300, 104, '#d9493c'); for (let j = 0; j < 2; j++) { const p = []; for (let x = 0; x <= W; x += 12) p.push([x, 640 + j * 50 - 130 * fb(x * 0.0045 + j * 6, 3 + j)]); pl(g, [...p, [W, 900], [0, 900]], lg(g, 0, 500, 0, 760, `rgba(110,125,138,${0.28 + j * 0.06})`, 'rgba(240,242,242,0)')); } for (let i = 0; i < 34; i++) { const x = hs(i, 1) * W, y = 760 + 40 * hs(i, 2), h = 50 + 90 * hs(i, 3); cu(g, [[x, y], [x + 8, y - h * 0.6], [x + 30 * (hs(i, 4) - 0.3), y - h]], null, 'rgba(70,80,90,.4)', 3); } re(g, 0, 790, W, 290, lg(g, 0, 790, 0, 1080, '#f4f6f7', '#dfe7ee')); for (let i = 0; i < 16; i++) el(g, hs(i, 5) * W, 830 + 220 * hs(i, 6), 150, 8, 0, 'rgba(150,170,190,.13)'); });
const crane = (X, d, ph, s) => { const q = fr(t * 2 + ph), bow = hd(q, 0.02, 0.14, 0.2, 0.32), jump = Math.sin(cl((q - 0.38) / 0.3) * Math.PI), wg = hd(q, 0.3, 0.42, 0.66, 0.8), call = hd(q, 0.74, 0.82, 0.9, 0.98), Y = 880 - jump * 190, fl = wg * 0.35 * Math.sin(TAU * 4 * q); shad(c, X, 884, 120 * s * (1 - jump * 0.4), 13, '60,75,95', 0.5 - jump * 0.3); tr(c, X, Y, 0, s * d, s, () => { const INK = '#23272e', WH = '#fdfdfb', by = -215 + 20 * bow, bend = jump > 0 ? 26 * jump : 0; for (const [x, k] of [[-8, 0], [14, 1]]) { const fx = x + (k ? 12 : -10) * (1 - jump) - bend * 1.6, fy = 0 + (k ? -4 : 0); cu(c, [[x, by + 40], [x + 16 - bend, by + 116], [x + 4 - bend, by + 124]], null, INK, 6); ln(c, x + 5 - bend, by + 120, fx, fy, INK, 5); for (const e of [-14, 4, 20]) ln(c, fx, fy, fx + e * (1 - jump * 0.6), fy + 4 + jump * 14, INK, 3.5); }
  const wing = (b) => { const a = -0.2 - 1.45 * wg - fl + (b ? 0.25 : 0), L = 90 + 120 * wg; c.save(); c.translate(16, by - 8); c.rotate(a); for (let i = 7; i >= 0; i--) { const k = i / 7, aa = Math.PI - (0.1 + 0.95 * k * wg) + (b ? 0.06 : 0), l = L * (1 - 0.16 * k) * (i < 4 ? 1.04 : 0.94); c.save(); c.rotate(aa - Math.PI + (1 - wg) * 0.34 * k); c.beginPath(); c.moveTo(0, -9); c.quadraticCurveTo(-l * 0.6, -14, -l, 0); c.quadraticCurveTo(-l * 0.6, 14, 0, 9); fs(c, i > 4 ? INK : b ? '#dfe4e8' : WH, i > 4 ? null : 'rgba(70,80,95,.35)', 1.6); c.restore(); } c.restore(); }; if (wg > 0.05) wing(1);
  c.beginPath(); c.moveTo(70, by - 22); c.bezierCurveTo(30, by - 46, -60, by - 30, -104, by + 14); c.bezierCurveTo(-60, by + 46, 20, by + 50, 62, by + 16); c.closePath(); fs(c, WH, 'rgba(70,80,95,.45)', 2); for (let i = 0; i < 6; i++) cu(c, [[-56, by + 2 + i * 4], [-104, by + 12 + i * 7], [-132 + i * 7, by + 46 + i * 5]], null, INK, 9); wing(0);
  const hx2 = mx(mx(96, 176, bow), 92, call), hy = mx(mx(by - 168, by + 70, bow), by - 206, call), c1 = [mx(118, 130, bow), mx(by - 62, by - 36, bow)], c2 = [mx(52, 196, bow), mx(by - 110, by + 4, bow)], nk = bz([58, by - 8], c1, c2, [hx2, hy], 18); cu(c, nk, null, 'rgba(70,80,95,.4)', 21); cu(c, nk, null, WH, 18); cu(c, nk.slice(4, 15), null, INK, 15); const ha = mx(mx(0.1, 1.25, bow), -1.05, call); tr(c, hx2, hy, ha, 1, 1, () => { el(c, 4, 0, 17, 13, 0, WH, 'rgba(70,80,95,.4)', 1.6); el(c, 5, -9, 12, 6, 0, '#d9352c'); pl(c, [[18, -5], [74, 1 - 6 * call], [18, 2]], '#6b6a58'); pl(c, [[18, 2], [70, 3 + 7 * call], [18, 6]], '#57564a'); ci(c, 10, -2, 2.6, '#111'); }); if (call > 0.3) for (let i = 0; i < 3; i++) op(c, call * 0.6, () => { c.beginPath(); c.arc(hx2 + 30, hy - 60, 34 + i * 20, -1.9, -0.7); c.strokeStyle = 'rgba(90,110,130,.6)'; c.lineWidth = 3; c.stroke(); }); }); if (jump > 0.02 || q < 0.02) { } };
crane(600, 1, 0.55, 1.18); crane(1040, -1, 0.8, 1.1);
for (let i = 0; i < 130; i++) { const z = hs(i, 1), q = fr(hs(i, 2) + t * (1 + Math.floor(z * 2.4))), x = fr(hs(i, 3) + 0.04 * q + 0.02 * wave(t, 1, z)) * W; ci(c, x, q * 1120 - 20, 1.8 + 4.5 * z, `rgba(255,255,255,${0.6 + 0.4 * z})`); ci(c, x, q * 1120 - 20, 1.8 + 4.5 * z, null, 'rgba(150,170,190,.22)', 1); }
};

/** Dua bangau menari di padang salji: tunduk, kembang sayap dan lompat. */
export const X0902CranesCourtship: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
