// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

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
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Bumbung melengkung dengan hujung cucur naik. */
const roof = (c, x, y, w, h, lift, top, f, s, lw) => { const a = w / 2, b = (w * top) / 2; c.beginPath(); c.moveTo(x - a, y - lift); c.quadraticCurveTo(x - a * 0.62, y - h * 0.12, x - b, y - h); c.lineTo(x + b, y - h); c.quadraticCurveTo(x + a * 0.62, y - h * 0.12, x + a, y - lift); c.quadraticCurveTo(x + a * 0.7, y + h * 0.06, x, y + h * 0.06); c.quadraticCurveTo(x - a * 0.7, y + h * 0.06, x - a, y - lift); c.closePath(); fs(c, f, s, lw); };

const gate = (c, f, e, hi) => { for (const s of [-1, 1]) { re(c, s * 330 - 34, -330, 68, 860, f); re(c, s * 330 - 48, 380, 96, 150, e); re(c, s * 690 - 26, -170, 52, 700, f); re(c, s * 690 - 40, 400, 80, 130, e); re(c, s > 0 ? 330 : -720, -130, 390, 56, f); re(c, s > 0 ? 330 : -720, -60, 390, 22, hi); roof(c, s * 530, -165, 560, 130, 56, 0.55, e); roof(c, s * 530, -185, 520, 90, 46, 0.6, hi); } re(c, -400, -300, 800, 70, f); re(c, -400, -215, 800, 26, hi); for (let i = -4; i <= 4; i++) { ci(c, i * 78, -265, 20, e); ci(c, i * 78, -265, 10, hi); } re(c, -300, -390, 600, 100, e); roof(c, 0, -370, 1000, 190, 90, 0.5, e); roof(c, 0, -398, 930, 140, 78, 0.52, hi); for (const s of [-1, 1]) { ci(c, s * 250, -545, 26, e); spi(c, s * 330, -170, 70, 1.3, -s, hi, 12, s > 0 ? Math.PI : 0); } };

const draw = (c, t) => {
re(c, 0, 0, W, H, rg(c, 960, 520, 1150, '#fff2c4', '#ffce70', '#f0803c', '#a81f22'));
ci(c, 960, 500, 74, '#fffbe6');
pl(c, [[930, 575], [990, 575], [2700, 1080], [-780, 1080]], lg(c, 0, 575, 0, 1080, '#ffd98a', '#c43a28', '#7d1220'));
const N = 9, sp = fr(t * 2);
for (let i = N; i >= 0; i--) { const z = i + 1 - sp + 0.02, s = 1.35 / z ** 1.25, far = cl((z - 0.5) / (N - 1)), a = z < 0.5 ? sm(0.1, 0.5, z) : 1; for (let j = 0; j < 2; j++) { const zz = z + j * 0.25; if (zz > 0) ln(c, 960 - 1100 * (1.35 / zz ** 1.25), 540 + 530 * (1.35 / zz ** 1.25) * 0.94, 960 + 1100 * (1.35 / zz ** 1.25), 540 + 530 * (1.35 / zz ** 1.25) * 0.94, `rgba(255,214,130,${0.35 * (1 - far)})`, 5 / zz); }
  op(c, a * sm(N + 1, N - 1.5, z), () => { tr(c, 960 + 14 * s, 540 + 16 * s, 0, s, s, () => gate(c, 'rgba(70,0,12,.25)', 'rgba(70,0,12,.25)', 'rgba(70,0,12,.25)')); tr(c, 960, 540, 0, s, s, () => gate(c, mc('#a3151f', '#ffbf66', far), mc('#7c0d1b', '#f9a452', far), mc('#e0442c', '#ffe09a', far))); }); }
for (let i = 0; i < 40; i++) { const z = fr(hs(i, 3) - t * 2), a = hs(i, 1) * TAU, d = 120 / (z + 0.12); op(c, Math.sin(z * Math.PI), () => ci(c, 960 + Math.cos(a) * d, 520 + Math.sin(a) * d * 0.7, 2.4 / (z + 0.2), '#ffe9ae')); }
};

/** Kamera menembusi deretan gerbang peringatan papercut tanpa henti. */
export const X0803PaifangTunnel: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
