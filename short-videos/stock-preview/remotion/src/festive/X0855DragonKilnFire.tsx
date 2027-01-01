// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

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
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const cp = (c, shape, fn) => { c.save(); c.beginPath(); shape(); c.clip(); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const fb = (x, y) => 0.53 * vn(x, y) + 0.27 * vn(x * 2.1 + 7, y * 2.1) + 0.2 * vn(x * 4.3, y * 4.3 + 9);



const draw = (c, t) => {
const Y = (x) => 890 - (x - 260) * 0.31;
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, 800, '#20345c', '#4a5f86', '#c98a78')); for (let i = 0; i < 110; i++) ci(g, hs(i, 1) * W, hs(i, 2) * 420, 0.8 + 1.5 * hs(i, 3), 'rgba(255,245,220,.75)'); const p = []; for (let x = 0; x <= W; x += 14) p.push([x, 600 - x * 0.16 - 90 * fb(x * 0.004, 2)]); pl(g, [...p, [W, H], [0, H]], '#2b3f5c'); pl(g, [[0, 985], [240, 925], [1700, 470], [W, 430], [W, H], [0, H]], '#6b4a35'); for (let j = 0; j < 7; j++) { const q = []; for (let x = 0; x <= W; x += 24) q.push([x, 1000 + j * 52 - Math.max(0, x - 200) * 0.3 + 12 * Math.sin(x * 0.01 + j)]); cu(g, q, null, j % 2 ? 'rgba(40,20,12,.35)' : 'rgba(190,130,90,.25)', 9); } for (let i = 0; i < 90; i++) { const x = hs(i, 4) * W, y = Y(x) + 90 + 260 * hs(i, 5); el(g, x, y, 12 + 16 * hs(i, 6), 9, 0.2, ['#8a6248', '#4a3024', '#a57a5a'][i % 3]); } for (const [x, s] of [[1780, 1], [1880, 1.3], [60, 1.2]]) { const y = x > 500 ? 450 : 960; re(g, x - 7, y - 60 * s, 14, 80 * s, '#3b2a24'); for (let q = 0; q < 3; q++) pl(g, [[x, y - (190 - q * 42) * s], [x - (46 + q * 13) * s, y - (90 - q * 40) * s], [x + (46 + q * 13) * s, y - (90 - q * 40) * s]], q % 2 ? '#24483f' : '#2d5a4c'); } });
const N = 8, ch = (i) => { const x = 330 + i * 166; return [x, Y(x)]; };
for (let i = 0; i < N; i++) { const [x, y] = ch(i), heat = 0.16 + 0.84 * Math.max(pulse(t, (i + 1) / (N + 1.5), 0.13), 0.35 * pulse(t, (i + 1.6) / (N + 1.5), 0.25)); const arch = () => { c.moveTo(x - 76, y + 26); c.lineTo(x - 76, y - 70); c.bezierCurveTo(x - 76, y - 210, x + 76, y - 232, x + 76, y - 110); c.lineTo(x + 76, y - 22); c.closePath(); };
  cp(c, arch, () => { re(c, x - 90, y - 240, 180, 280, mc('#2a130e', '#ff7a1c', heat)); re(c, x - 90, y - 240, 180, 280, rg(c, x, y - 20, 190, `rgba(255,240,150,${heat})`, `rgba(255,140,30,${heat * 0.6})`, 'rgba(120,20,5,0)')); for (let q = 0; q < 9; q++) { const fx = x - 72 + q * 18, h = (70 + 110 * hs(q, i)) * heat * (0.75 + 0.25 * wave(t, 6 + (q % 3), hs(i, q))), sw = 11 * wave(t, 4, hs(q, i * 3)); c.beginPath(); c.moveTo(fx - 17, y + 24); c.quadraticCurveTo(fx - 17, y - h * 0.4, fx + sw, y - h); c.quadraticCurveTo(fx + 17, y - h * 0.4, fx + 17, y + 24); c.fillStyle = q % 2 ? 'rgba(255,220,90,.85)' : 'rgba(255,130,30,.8)'; c.fill(); }
    for (let r = 0; r < 2; r++) { const yy = y + 2 - r * 76, sl = 0; re(c, x - 72, yy, 144, 6, mc('#5b2f20', '#ffb45a', heat * 0.7)); for (let q = 0; q < 3; q++) { const px = x - 46 + q * 46, w = 13 + 4 * hs(q, r + i), h = 34 + 20 * hs(r + i, q); c.beginPath(); c.moveTo(px - w * 0.6, yy); c.bezierCurveTo(px - w * 1.6, yy - h * 0.5, px - w, yy - h * 0.8, px - w * 0.5, yy - h); c.lineTo(px + w * 0.5, yy - h); c.bezierCurveTo(px + w, yy - h * 0.8, px + w * 1.6, yy - h * 0.5, px + w * 0.6, yy); c.closePath(); c.fillStyle = mc('#7a4a38', '#ffd88a', heat); c.fill(); c.strokeStyle = mc('#2b120c', '#c24a12', heat); c.lineWidth = 2.5; c.stroke(); } } });
  c.beginPath(); arch(); c.strokeStyle = '#a5563c'; c.lineWidth = 26; c.stroke(); c.save(); c.setLineDash([22, 5]); c.strokeStyle = '#c9785a'; c.lineWidth = 17; c.stroke(); c.restore(); ci(c, x, y - 120, 230, rg(c, x, y - 120, 230, `rgba(255,150,50,${0.3 * heat})`, 'rgba(255,120,30,0)')); }
const [fx, fy] = ch(0); rr(c, fx - 200, fy - 76, 124, 130, 12, '#8a4430', '#5b2a1c', 6); const fm = 0.8 + 0.2 * wave(t, 5); rr(c, fx - 176, fy - 34, 74, 74, [37, 37, 4, 4], '#ffb03c'); ci(c, fx - 140, fy + 4, 110, rg(c, fx - 140, fy + 4, 110, `rgba(255,190,80,${0.75 * fm})`, 'rgba(255,140,40,0)')); for (let i = 0; i < 4; i++) { rr(c, fx - 290 + i * 22, fy + 26 - (i % 2) * 15, 90, 15, 7, ['#7a4f33', '#936344'][i % 2]); ci(c, fx - 284 + i * 22, fy + 33 - (i % 2) * 15, 7, '#c99a6b'); }
const [lx, ly] = ch(N - 1); pl(c, [[lx + 90, ly - 20], [lx + 98, ly - 300], [lx + 150, ly - 300], [lx + 158, ly - 40]], '#a5563c', '#5b2a1c', 5); for (let i = 0; i < 22; i++) { const q = fr(i / 22 + t * 2), x = lx + 124 + 150 * q * q + 24 * Math.sin(q * 9), y = ly - 310 - q * 250; op(c, 0.42 * Math.sin(q * Math.PI), () => ci(c, x, y, 15 + 62 * q, mc('#f2c9a8', '#8f9ab5', q))); }
for (let i = 0; i < 40; i++) { const q = fr(hs(i, 7) + t * 2), [x, y] = ch(i % N), h = pulse(t, ((i % N) + 1) / (N + 1.5), 0.13); op(c, h * (1 - q), () => ci(c, x + 100 * (hs(i, 8) - 0.5) + 26 * q, y - 200 - q * 170, 2.6, '#ffce6a')); }
};

/** Keratan relau naga di lereng, api menjalar dari bilik ke bilik. */
export const X0855DragonKilnFire: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
