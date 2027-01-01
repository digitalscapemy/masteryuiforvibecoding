// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, pulse, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const cp = (c, shape, fn) => { c.save(); c.beginPath(); shape(); c.clip(); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Titik contoh pada lengkung Bezier. */
const bz = (a, b, d, e, n = 24) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((q) => v * v * v * a[q] + 3 * v * v * u * b[q] + 3 * v * u * u * d[q] + u * u * u * e[q]); });
const arcP = (x, y, a, b, t0, t1, n = 30) => Array.from({length: n + 1}, (_, i) => { const q = mx(t0, t1, i / n); return [x + Math.cos(q) * a, y + Math.sin(q) * b]; });



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, 800, '#0b0a1e', '#1a1030', '#241238')); for (let y = 0; y < 30; y++) for (let x = 0; x < 34; x++) { rr(g, x * 62 - (y % 2) * 31, y * 26, 58, 22, 3, `rgba(${90 + 50 * hs(x, y)},50,${110 + 40 * hs(y, x)},${0.14 + 0.13 * hs(x + 3, y)})`); } re(g, 0, 770, W, 310, lg(g, 0, 770, 0, 1080, '#150c24', '#0a0814')); re(g, 0, 764, W, 9, '#33204a'); re(g, 1680, 120, 46, 650, '#171024'); for (let i = 0; i < 8; i++) re(g, 1672, 170 + i * 80, 62, 9, '#2a1d3c'); });
const M = '#ff3d9a', C2 = '#35e6ff', G = '#ffc94d';
const tube = (p, f, on) => { const o = 0.1 + 0.9 * on; for (const [w, a] of [[46, 0.07], [26, 0.14], [14, 0.35]]) { op(c, a * on, () => pl(c, p, null, f, w, true)); } op(c, 1, () => { pl(c, p, null, mc('#2c2338', f, o), 7.5, true); pl(c, p, null, mc('#3a3048', '#ffffff', on * 0.88), 2.8, true); }); };
const sign = () => { const N = 5; for (let i = 0; i < N; i++) { const on = sm(0.04 + i * 0.09, 0.055 + i * 0.09, t) * (1 - sm(0.93, 0.945, t)) * (i === 2 ? 1 - 0.7 * pulse(t, 0.56, 0.006) - 0.6 * pulse(t, 0.585, 0.005) : 1), y = 690 - i * 112, w = 232 - i * 30, X = 1240; tube([...bz([X - w, y - 64], [X - w * 0.8, y - 34], [X - w * 0.66, y - 62], [X - w * 0.5, y - 100], 14)], M, on); tube([...bz([X + w, y - 64], [X + w * 0.8, y - 34], [X + w * 0.66, y - 62], [X + w * 0.5, y - 100], 14)], M, on); tube([[X - w, y - 64], ...bz([X - w * 0.94, y - 52], [X - w * 0.5, y - 38], [X + w * 0.5, y - 38], [X + w * 0.94, y - 52], 16), [X + w, y - 64]], M, on); tube([[X - w * 0.58, y - 32], [X - w * 0.58, y + 2], [X + w * 0.58, y + 2], [X + w * 0.58, y - 32]], C2, on); for (const s of [-0.2, 0.2]) tube([[X + s * w, y - 32], [X + s * w, y + 2]], C2, on); } const on = sm(0.52, 0.54, t) * (1 - sm(0.93, 0.945, t)); tube([[1240, 142], [1240, 62]], G, on); tube(arcP(1240, 112, 19, 15, 0, TAU, 22), G, on); tube(arcP(1240, 400, 372, 372, 0.72, TAU - 0.0 + 0.72 - 1.55, 90), G, 0.35 + 0.65 * sm(0.56, 0.62, t) * (1 - sm(0.93, 0.945, t))); tube([[930, 720], [1550, 720]], C2, 0.9); };
t = fr(t + 0.7); sign(); const L = 0.3 + 0.7 * sm(0.05, 0.5, t) * (1 - sm(0.93, 0.945, t)); op(c, L, () => ci(c, 1240, 420, 760, rg(c, 1240, 420, 760, 'rgba(255,70,160,.24)', 'rgba(120,40,160,0)')));
cp(c, () => c.rect(0, 772, W, 308), () => { c.save(); c.globalAlpha = 0.42; c.translate(0, 1470); c.scale(1, -0.96); sign(); c.restore(); });
for (let i = 0; i < 74; i++) { const y = 776 + 300 * (i / 74), q = 0.5 + 0.5 * Math.sin(i * 2.1 + TAU * 2 * t); re(c, 0, y, W, 1.2 + 3.4 * q, `rgba(10,7,20,${0.62})`); }
for (let i = 0; i < 24; i++) { const q = fr(hs(i, 1) + t * 3), x = hs(i, 2) * W, y = 800 + 260 * hs(i, 3); op(c, (1 - q) * 0.8, () => el(c, x, y, 60 * q, 11 * q, 0, null, i % 2 ? '#ff8cc6' : '#8df0ff', 2)); }
for (let i = 0; i < 150; i++) { const q = fr(hs(i, 5) + t * (7 + (i % 3))), x = hs(i, 6) * (W + 100), y = q * 1200 - 80; ln(c, x, y, x - 5, y + 46, 'rgba(190,200,255,.2)', 1.6); }
};

/** Papan tanda neon pagoda menyala dari bawah ke atas, lopak jalan berkilau. */
export const X0839NeonPagodaStreet: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
