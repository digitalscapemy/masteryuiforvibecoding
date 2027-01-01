// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hd = (t, a, b, d, e) => sm(a, b, t) * (1 - sm(d, e, t));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Kanvas luar sekali lukis, saiz w x h (2x). */
const oc = (key, w, h, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = w * 2; o.height = h * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineCap = 'round'; g.lineJoin = 'round'; fn(g); memo[key] = o; } return memo[key]; };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, W, H, '#f8efdc', '#f1e2c6')); spk(g, 9000, 3, '#a08050', 0.13, 2.2); });
const N = 16, R = 455, TH = TAU / N, wd = oc('wd', 520, 260, (g) => { g.translate(8, 130); const a = TH / 2 + 0.004; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(-a) * (R - 26), Math.sin(-a) * (R - 26)); g.quadraticCurveTo(R * 0.93, -44, R * 0.955, -30); g.quadraticCurveTo(R + 14, 0, R * 0.955, 30); g.quadraticCurveTo(R * 0.93, 44, Math.cos(a) * (R - 26), Math.sin(a) * (R - 26)); g.closePath(); g.fillStyle = lg(g, 0, -90, 0, 90, '#e03a30', '#c21f22'); g.fill(); g.globalCompositeOperation = 'destination-out'; el(g, 410, 0, 24, 13, 0, '#000'); for (const s of [-1, 1]) { el(g, 378, s * 46, 26, 9, s * 0.35, '#000'); pa(g, `M330 ${s * 8} Q300 ${s * 46} 262 ${s * 34} Q292 ${s * 24} 300 ${s * 6} Z`, '#000'); g.beginPath(); g.arc(240, s * 47, 19, 0, TAU); g.fill(); pa(g, `M212 ${s * 6} Q180 ${s * 28} 142 ${s * 21} Q172 ${s * 12} 180 ${s * 4} Z`, '#000'); el(g, 98, s * 19, 15, 5, s * 0.2, '#000'); g.beginPath(); g.moveTo(395, s * 76); g.lineTo(438, s * 68); g.lineTo(412, s * 92); g.fill(); } el(g, 352, 0, 17, 10, 0, '#000'); el(g, 245, 0, 22, 9, 0, '#000'); el(g, 120, 0, 13, 5, 0, '#000'); el(g, 58, 0, 11, 4, 0, '#000'); });
const k = hd(fr(t + 0.5), 0.02, 0.34, 0.7, 0.98); const op1 = 1 - k, th = TH * (1 - op1), a0 = -Math.PI / 2 - ((N - 1) * th) / 2 + 0.5 * k;
for (const pass of [0, 1]) for (let i = 0; i < N; i++) { const lift = op1 * i * 1.6; c.save(); c.translate(960 + (pass ? 0 : 9 + lift), 560 + (pass ? -lift : 16) + op1 * 210); c.rotate(a0 + i * th); if (pass) { c.globalAlpha = 1; c.scale(1, i % 2 ? -1 : 1); c.drawImage(wd, -8, -130, 520, 260); if (k > 0.05) { ln(c, 18, 0, R - 8, 0, i % 2 ? 'rgba(255,190,160,.22)' : 'rgba(90,0,10,.22)', 3); } } else { c.globalAlpha = 0.05 + 0.1 * k; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, R - 8, -TH / 2, TH / 2); c.fillStyle = '#6b2a14'; c.fill(); } c.restore(); }
ci(c, 960, 560 + op1 * 210 - op1 * 24, 10 * k, '#f8efdc');
for (let i = 0; i < 26; i++) { const q = fr(hs(i, 1) + t), x = hs(i, 2) * W; if (Math.abs(x - 960) < 500) continue; tr(c, x + 30 * wave(t, 1, hs(i, 4)), 1120 - q * 1160, TAU * (q * 2 + hs(i, 3)), 1, Math.cos(TAU * (2 * t + hs(i, 6))), () => pl(c, [[-9, -7], [10, -5], [3, 9]], ['#d8322b', '#eb6a55'][i % 2])); }
};

/** Kertas merah berlipat membuka seperti kipas menjadi medalion potongan simetri. */
export const X0851FoldedSnowflakeCut: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
