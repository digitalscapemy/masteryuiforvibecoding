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
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#3d2130', '#5a2f3c', '#2a1622')); re(g, 0, 150, W, 34, lg(g, 0, 150, 0, 184, '#a8714a', '#5b3523')); });
const S = [['#d22b33', '#ffd27a', 300], ['#e9a83a', '#fff0c0', 745], ['#1d8a86', '#c8f2e2', 1190], ['#b83a78', '#ffd4dc', 1635]], wd = 372;
S.forEach(([f, m, X], n) => { const rows = 92, P = (k, u) => { const y = 200 + k * 930, a = (20 + 90 * k) , q = TAU * (k * 1.7 - 2 * t + n * 0.27), dx = a * 0.55 * Math.sin(TAU * (k * 0.9 - t + n * 0.31)) * k, w = wd * (1 + 0.1 * k * Math.sin(q)); return [X + dx + (u - 0.5) * w, y + 16 * k * Math.sin(q + u * 2.6)]; };
  op(c, 0.35, () => { const a = [], b = []; for (let i = 0; i <= 24; i++) { const p = P(i / 24, 0), r = P(i / 24, 1); a.push([p[0] + 34, p[1] + 20]); b.push([r[0] + 34, r[1] + 20]); } pl(c, [...a, ...b.reverse()], '#12060c'); });
  for (let i = 0; i < rows; i++) { const k0 = i / rows, k1 = (i + 1.06) / rows, sl = Math.cos(TAU * (k0 * 1.7 - 2 * t + n * 0.27)), fold = (u) => 0.16 * Math.sin(u * 17 + k0 * 5 + n) * k0 + 0.09 * Math.sin(u * 31 + n * 2) * k0, l = sl * 0.34 * (0.25 + k0), a = P(k0, 0), b = P(k0, 1), d = P(k1, 1), e = P(k1, 0); c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo((a[0] + b[0]) / 2, P(k0, 0.5)[1], b[0], b[1]); c.lineTo(d[0], d[1] + 1); c.quadraticCurveTo((e[0] + d[0]) / 2, P(k1, 0.5)[1] + 1, e[0], e[1] + 1); c.closePath(); const st2 = []; for (let q = 0; q <= 8; q++) st2.push([q / 8, sh(f, cl(l + fold(q / 8) + 0.3 * Math.max(0, sl) ** 8 * (1 - Math.abs(q / 8 - 0.4)) , -0.75, 0.75))]); c.fillStyle = lg(c, a[0], 0, b[0], 0, ...st2); c.fill(); }
  for (let j = 0; j < 9; j++) for (let i = 0; i < 3; i++) { const k = fr(j / 9 + 0 * t + (i % 2) * 0.055), u = 0.2 + i * 0.3; if (k < 0.03) continue; const p = P(k, u), r = P(k + 0.01, u); tr(c, p[0], p[1], Math.atan2(r[1] - p[1], r[0] - p[0]) - Math.PI / 2, 1, 0.55 + 0.45 * Math.abs(Math.sin(TAU * (k * 0.85 - t + n * 0.14))), () => { c.globalAlpha = 0.72; if (n % 2) ruyi(c, 0, 8, 0.23, m, sh(f, -0.3), 2); else blos(c, 0, 0, 23, j, m, f, n ? 8 : 5); }); }
  for (const u of [0.025, 0.975]) { const p = []; for (let i = 0; i <= 40; i++) p.push(P(i / 40, u)); cu(c, p, null, m, 5); }
  const r0 = 74; rr(c, X - wd / 2 - 34, 168 - 24, wd + 68, 48, 20, lg(c, 0, 144, 0, 192, '#e0ab78', '#7d4d30')); rr(c, X - wd / 2, 168 - r0, wd, r0 * 2, 16, lg(c, 0, 168 - r0, 0, 168 + r0, sh(f, -0.2), [0.28, sh(f, 0.45)], [0.5, f], sh(f, -0.6))); for (let i = 0; i < 5; i++) { const q = fr(i / 5 + t * 3), y = 168 - Math.cos(q * Math.PI) * r0; re(c, X - wd / 2 + 4, y, wd - 8, 3, `rgba(40,0,10,${0.3 * Math.sin(q * Math.PI)})`); } });
re(c, 0, 820, W, 260, lg(c, 0, 820, 0, 1080, 'rgba(30,14,22,0)', 'rgba(30,14,22,.5)'));
};

/** Gulungan sutera terbuka, kain mengalir bergelombang ke bawah. */
export const X0859SilkBoltCascade: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
