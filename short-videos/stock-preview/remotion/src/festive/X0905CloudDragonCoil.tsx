// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, rg(g, 1020, 480, 1300, '#4a4338', '#26252a', '#0e0f14')); for (let i = 0; i < 90; i++) { const x = hs(i, 1) * W, y = hs(i, 2) * H, r = 120 + 240 * hs(i, 3); ci(g, x, y, r, rg(g, x, y, r, `rgba(${hs(i, 4) > 0.5 ? '120,104,80' : '20,22,30'},.22)`, 'rgba(0,0,0,0)')); } });
const fl = Math.max(pulse(t, 0.22, 0.014), 0.8 * pulse(t, 0.255, 0.01), 0.9 * pulse(t, 0.72, 0.014)); if (fl > 0.02) ci(c, 1350, 200, 900, rg(c, 1350, 200, 900, `rgba(255,232,170,${0.42 * fl})`, 'rgba(255,210,130,0)'));
const P = (s) => { const u = s * 1.02, e = TAU * (u * 2.15 - t) , ph = TAU * u * 2.1 - 0.5 + 0.22 * wave(t, 1), x = 1400 - 1080 * u - 225 * Math.sin(ph), y = 540 - 230 * Math.cos(ph) * (1 - 0.3 * u) + 16 * Math.sin(e * 2); return [x, y, Math.sin(ph + 0.9)]; }, N = 210, W0 = (k) => 84 * Math.sin(Math.PI * (0.16 + 0.8 * k)) ** 0.7 * (1 - 0.55 * k) + 8;
const pf = []; for (let i = 0; i < N; i++) { const k = i / N, p = P(k), w = W0(k); for (let j = 0; j < 4; j++) { const a = hs(i, j) * TAU + TAU * t * (j % 2 ? 1 : -1), r = w * (0.35 + 0.65 * hs(j, i)); pf.push({x: p[0] + Math.cos(a) * r * 0.8, y: p[1] + Math.sin(a) * r * 0.7, r: w * (0.42 + 0.34 * hs(i, j + 5)), z: p[2] + 0.001 * i, l: 0.5 - 0.5 * Math.sin(a) + 0.25 * (hs(i, j + 9) - 0.5), k}); } if (i % 7 === 3 && k < 0.92) pf.push({x: p[0], y: p[1] - w * 1.02, r: w * 0.3, z: p[2] + 0.1, l: 1.15, k, f: 1}); }
pf.sort((a, b) => a.z - b.z); for (const q of pf) { const d = 0.5 + 0.5 * q.z, v = cl(q.l * 0.75 + d * 0.35 - 0.16 + fl * 0.3); const f = v < 0.5 ? mc('#3a2a18', '#b5762a', v * 2, 1) : mc('#b5762a', '#ffe6a6', (v - 0.5) * 2, 1); c.globalAlpha = 0.5 + 0.35 * d; ci(c, q.x, q.y, q.r, rg(c, q.x - q.r * 0.3, q.y - q.r * 0.4, q.r * 1.4, f, f.replace(/,1\)$/, ',.75)'), f.replace(/,1\)$/, ',0)'))); } c.globalAlpha = 1;
const h = P(0), h1 = P(0.02), ha = Math.atan2(h[1] - h1[1], h[0] - h1[0]); tr(c, h[0], h[1], ha, h[0] - h1[0] < 0 ? 1.35 : 1.35, (Math.cos(ha) < 0 ? -1.35 : 1.35), () => { for (let i = 0; i < 15; i++) { const a = 2.1 + (i / 14) * 2.1, l = 96 + 40 * hs(i, 1) + 10 * wave(t, 3, i * 0.1); cu(c, [[-16, 0], [Math.cos(a) * l * 0.6, Math.sin(a) * l * 0.55], [Math.cos(a + 0.18) * l, Math.sin(a + 0.18) * l * 0.8]], null, i % 2 ? '#f6cf7a' : '#c98a34', 13 - i % 3 * 2); } for (const s of [0, 1]) cu(c, [[10, -44], [-36 - s * 20, -84 - s * 10], [-96 - s * 10, -92 - s * 26], [-118, -124 - s * 10]], null, s ? '#fff0c0' : '#d9a348', 11 - s * 3); pa(c, 'M-50 -38 C-10 -66 40 -60 74 -34 C96 -40 128 -36 142 -16 C146 0 124 8 104 6 L60 12 C40 24 70 34 112 30 C104 52 50 58 10 46 C-30 44 -60 10 -50 -38 Z', lg(c, 0, -60, 0, 56, '#fff2c4', '#eeb654', '#a86a22'), 'rgba(70,36,8,.7)', 3); pl(c, [[66, 12], [74, 26], [82, 11]], '#fffbe8'); pl(c, [[98, 7], [105, 22], [112, 5]], '#fffbe8'); ci(c, 126, -20, 5, '#5b2c0c'); el(c, 46, -28, 15, 10, 0.2, '#fffbe8', '#5b2c0c', 3); ci(c, 50, -27, 5.5, '#b5241c'); cu(c, [[24, -48], [48, -54], [70, -42]], null, '#fff6d4', 8); for (const s of [0, 1]) { const q = []; for (let i = 0; i <= 12; i++) q.push([128 + i * 15, -2 + s * 16 + 20 * Math.sin(i * 0.5 - TAU * 2 * t + s) * (i / 12)]); cu(c, q, null, '#ffe6a6', 5); } for (let i = 0; i < 6; i++) cu(c, [[10 + i * 14, 48], [4 + i * 13, 76], [-10 + i * 12 + 6 * wave(t, 2, i * 0.1), 100]], null, '#f6cf7a', 6); });
for (let i = 0; i < 9; i++) { const q = fr(i / 9 + t), x = -400 + q * 2720, y = 860 + 190 * hs(i, 7); tr(c, x, y, 0, 1, 0.4, () => ci(c, 0, 0, 330, rg(c, 0, 0, 330, 'rgba(60,54,50,.75)', 'rgba(40,38,42,0)'))); } for (let i = 0; i < 60; i++) { const q = fr(hs(i, 8) + t), k = hs(i, 9), p = P(k); op(c, Math.sin(q * Math.PI), () => ci(c, p[0] + 260 * (hs(i, 10) - 0.5), p[1] + 180 * (hs(i, 11) - 0.5) - 70 * q, 1.5 + 3 * hs(i, 12), '#ffe6a6')); }
};

/** Naga daripada gumpalan awan emas melingkar di langit ribut. */
export const X0905CloudDragonCoil: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
