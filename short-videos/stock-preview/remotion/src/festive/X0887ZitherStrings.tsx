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
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, '#1a0e0a'); pl(g, [[0, 330], [W, 120], [W, H], [0, H]], lg(g, 0, 200, 0, 1080, '#5b3020', '#3a1c12', '#1d0c08')); g.save(); g.beginPath(); g.moveTo(0, 330); g.lineTo(W, 120); g.lineTo(W, H); g.lineTo(0, H); g.clip(); for (let i = 0; i < 90; i++) { const p = []; for (let x = -20; x <= W + 20; x += 60) p.push([x, 340 + i * 12 - x * 0.11 + 12 * Math.sin(x * 0.003 + i * 0.35) + 5 * Math.sin(x * 0.011 + i)]); cu(g, p, null, i % 3 ? 'rgba(15,4,2,.35)' : 'rgba(210,140,90,.14)', 2 + 3 * hs(i, 1)); } pl(g, [[300, 200], [900, 140], [1500, 1080], [700, 1080]], 'rgba(255,200,150,.07)'); g.restore(); ln(g, 0, 330, W, 120, '#a8703f', 7); re(g, 0, 0, W, 330, lg(g, 0, 0, 0, 330, 'rgba(20,10,8,1)', 'rgba(20,10,8,0)')); });
const N = 13; for (let i = 0; i < N; i++) { const k = i / (N - 1), y0 = 372 + k ** 1.25 * 640, y1 = 176 + k ** 1.3 * 700, w = 1.8 + 4.6 * k, ph = i / N, q = fr(t * 2 - ph), A = (7 + 26 * k) * Math.exp(-q * 5) * sm(0, 0.012, q), bx2 = 560 + i * 78 - 60 * k, yb = mx(y0, y1, bx2 / W), bh = 34 + 46 * k; const Y = (x) => { const u = x / W, b = bx2 / W, seg = u < b ? u / b : (u - b) / (1 - b); return mx(y0, y1, u) - (u < b ? bh * seg : bh * (1 - seg)) + (u > b ? A * Math.sin(seg * Math.PI) * Math.sin(TAU * 46 * t + seg * 2) * (1 + 0.3 * Math.sin(seg * 9.42)) : 0); };
  cu(c, Array.from({length: 33}, (_, j) => [(j / 32) * W, mx(y0, y1, j / 32) + 16 + 20 * k]), null, 'rgba(0,0,0,.35)', w * 1.6); pl(c, [[bx2 - 17 - 15 * k, yb + 9], [bx2 - 4, yb - bh], [bx2 + 5, yb - bh], [bx2 + 19 + 17 * k, yb + 7]], lg(c, bx2 - 30, 0, bx2 + 30, 0, '#f2dcb4', '#c99a62', '#7d4f2c'), 'rgba(40,15,5,.7)', 2); ci(c, bx2, yb - bh, 4 + 3 * k, '#fff3d8');
  if (A > 0.6) op(c, 0.35 * Math.min(1, A / 14), () => { for (const s of [-1, 1]) { const p = []; for (let j = 0; j <= 40; j++) { const x = bx2 + (j / 40) * (W - bx2), sg = j / 40; p.push([x, mx(y0, y1, x / W) - bh * (1 - sg) + s * A * Math.sin(sg * Math.PI)]); } cu(c, p, null, '#ffd58a', w * 0.7); } }); const p = []; for (let j = 0; j <= 96; j++) { const x = (j / 96) * W; p.push([x, Y(x)]); } cu(c, p, null, '#6b4a20', w + 2); cu(c, p, null, i % 5 === 0 ? '#8fe0b0' : '#f2d9a0', w); const hx2 = bx2 + (W - bx2) * Math.min(1, q * 2.6); if (q < 0.42) { const r = 60 + 70 * k, a = (1 - q / 0.42); ci(c, hx2, Y(hx2), r, rg(c, hx2, Y(hx2), r, `rgba(255,225,150,${0.85 * a})`, `rgba(255,180,80,${0.3 * a})`, 'rgba(255,160,60,0)')); ci(c, hx2, Y(hx2), 4 + 4 * k, `rgba(255,250,225,${a})`); } }
for (let i = 0; i < 46; i++) { const q = fr(hs(i, 1) + t), x = fr(hs(i, 2) + 0.06 * q) * W, y = 820 - q * 760 + 200 * hs(i, 3); op(c, 0.7 * Math.sin(q * Math.PI), () => ci(c, x + 24 * wave(t, 1, hs(i, 4)), y, 1.5 + 3.4 * hs(i, 5), '#ffd890')); }
};

/** Tali kecapi bergetar berturutan, denyut cahaya melintas di sepanjang tali. */
export const X0887ZitherStrings: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
