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
const memo = {};
/** Medan warna resolusi rendah, dibesarkan licin. */
const fd = (c, w, h, fn, x = 0, y = 0, ww = W, hh = H, smooth = true) => { const k = `f${w}x${h}`; if (!memo[k]) { const o = document.createElement('canvas'); o.width = w; o.height = h; memo[k] = o; } const o = memo[k], g = o.getContext('2d', {willReadFrequently: true}), im = g.createImageData(w, h), d = im.data; for (let j = 0, i = 0; j < h; j++) for (let q = 0; q < w; q++, i += 4) { const v = fn(q / (w - 1), j / (h - 1)); d[i] = v[0]; d[i + 1] = v[1]; d[i + 2] = v[2]; d[i + 3] = v[3] === undefined ? 255 : v[3]; } g.putImageData(im, 0, 0); c.save(); c.imageSmoothingEnabled = smooth; c.imageSmoothingQuality = 'high'; c.drawImage(o, x, y, ww, hh); c.restore(); };



const draw = (c, t) => {
const YS = [150, 410, 670, 930], g0 = (i) => hd(fr(t + 0.45), 0.04 + i * 0.07, 0.16 + i * 0.07, 0.62 + i * 0.06, 0.74 + i * 0.06);
fd(c, 320, 180, (u, v) => { const x = u * W, op2 = 46 * (1 - g0(Math.min(3, Math.max(0, Math.round((v * H - 150) / 260))))), n = Math.sin(u * 13 + Math.sin(v * 4 + 1) * 1.6 + 0.5 * wave(t, 1, v)) * 0.5 + 0.28 * Math.sin(u * 29 - v * 9 + 1.2 * Math.sin(v * 7)) + 0.12 * Math.sin(u * 61 + v * 22), s = Math.max(0, n) ** 3, k = 0.5 + 0.35 * n; return [mx(2, 38, k) + 150 * s * 0.8, mx(54, 150, k) + 110 * s, mx(44, 118, k) + 120 * s]; });
const ed = (v) => { let s = 0; YS.forEach((y, i) => { s += (1 - g0(i)) * Math.exp(-(((v - y) / 150) ** 2)); }); return s * 34; };
{ const L = [], R = []; for (let y = -20; y <= H + 20; y += 20) { L.push([700 - ed(y), y]); R.push([700 + ed(y) * 1.1, y]); } pl(c, [...L, ...[...R].reverse()], '#04231d'); cu(c, R.map(([x, y]) => [x + 12, y]), null, 'rgba(0,20,15,.5)', 26); for (const [Q, w] of [[L, 1], [R, 1]]) { cu(c, Q, null, '#8a5a14', 19); cu(c, Q, null, '#e3ad3e', 13); cu(c, Q.map(([x, y]) => [x - 3, y]), null, '#fff0b0', 3.5); } }
const cord = (p, w = 24, closed) => { const f = closed ? (q, s, l) => cu(c, q, null, s, l, true) : (q, s, l) => cu(c, q, null, s, l); f(p.map(([x, y]) => [x + 6, y + 10]), 'rgba(0,25,18,.45)', w); f(p, '#8a5a14', w); f(p, '#dca336', w - 6); f(p.map(([x, y]) => [x - 2, y - 4]), '#fff0b4', w * 0.2); };
YS.forEach((y, i) => { const q = g0(i), e = ed(y), LX = 700 - e, RX = 700 + e * 1.1; for (const s of [-1, 1]) { const X = s < 0 ? LX : RX, B = (a, b) => [X + s * a, y + b]; for (const m of [-1, 1]) { const sp = []; for (let a = 0; a <= 40; a++) { const k = a / 40, th = m * (0.4 + k * 9.4), r = 50 * (1 - k * 0.86); sp.push(B(205 + Math.cos(th + Math.PI) * r, m * 46 + Math.sin(th + Math.PI) * r * 0.95)); } cord([B(22, m * 9), B(80, m * 11), B(140, m * 8), ...sp], 21); } cord([B(26, 0), B(150, 0), B(262, 0)], 19); ci(c, ...B(280, 0), 17, '#8a5a14'); ci(c, ...B(280, 0), 14, rg(c, B(280, 0)[0] - 4, y - 5, 18, '#fff0b4', '#dca336', '#9a6a1c')); }
  cord([[LX - 20, y - 10], [LX + 26, y - 21], [LX + 54, y], [LX + 26, y + 21], [LX - 20, y + 10]], 16); const kx = mx(RX - 64, LX + 27, q), ky = y - 40 * Math.sin(q * Math.PI); cord([[RX + 24, y - 6], [(RX + kx) / 2, (y + ky) / 2 - 4], [kx + 12, ky]], 17); ci(c, kx + 7, ky + 12, 34, 'rgba(0,25,18,.5)'); ci(c, kx, ky, 33, rg(c, kx - 11, ky - 13, 48, '#fff6c8', '#e6b044', '#8a5a14')); for (const a of [-0.7, 0.2, 1.1]) { c.beginPath(); c.ellipse(kx, ky, 30, 12, a, 0, TAU); c.strokeStyle = 'rgba(120,74,10,.65)'; c.lineWidth = 3; c.stroke(); } el(c, kx - 11, ky - 14, 8, 5, -0.6, 'rgba(255,255,255,.85)'); });
re(c, 0, 0, W, H, lg(c, 0, 0, W, 0, 'rgba(0,20,16,.35)', [0.3, 'rgba(0,0,0,0)'], [0.62, 'rgba(0,0,0,0)'], 'rgba(0,26,20,.5)'));
};

/** Butang simpul kain masuk ke gelung satu demi satu di satin zamrud. */
export const X0865FrogButtonLoop: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
