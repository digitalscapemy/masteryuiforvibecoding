// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, pulse, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });



const draw = (c, t) => {
re(c, 0, 0, W, H, '#5a2c07');
c.save(); c.translate(960, 540); c.transform(1, 0.2, -0.34, 0.94, 0, 0); const w = 176, h = 150;
for (let j = 6; j > -7; j--) for (let i = -9; i <= 9; i++) {
  const x = i * w, y = j * h, d = (i * 0.9 + j * 0.55) / 12, sw = pulse(t, fr(d * 0.5 + 0.5), 0.085) + 0.5 * pulse(t, fr(d * 0.5 + 0.02), 0.05), n = hs(i + 20, j + 20) * 0.12 - 0.06;
  const A = (v) => sh(mc('#b86a0c', '#ffd24a', 0.35 + 0.6 * sw + n), v);
  c.beginPath(); c.moveTo(x - w * 0.5, y - 20); c.lineTo(x - w * 0.5, y + h); c.quadraticCurveTo(x - w * 0.5 + 24, y + h + 26, x - w * 0.2, y + h + 26); c.lineTo(x - w * 0.2, y - 20); c.fillStyle = lg(c, x - w * 0.5, 0, x - w * 0.2, 0, A(-0.55), A(-0.3), A(-0.65)); c.fill();
  c.beginPath(); c.moveTo(x - w * 0.27, y - 30); c.lineTo(x - w * 0.3, y + h + 10); c.quadraticCurveTo(x + w * 0.02, y + h + 84, x + w * 0.36, y + h + 10); c.lineTo(x + w * 0.33, y - 30); c.closePath();
  c.fillStyle = lg(c, x - w * 0.3, 0, x + w * 0.36, 0, A(-0.45), [0.3, A(0.05 + 0.25 * sw)], [0.42, A(0.3 + 0.65 * sw)], [0.55, A(0.02)], A(-0.62)); c.fill();
  c.lineWidth = 7; c.strokeStyle = A(-0.68); c.beginPath(); c.moveTo(x - w * 0.3, y + h + 12); c.quadraticCurveTo(x + w * 0.02, y + h + 86, x + w * 0.36, y + h + 12); c.stroke(); el(c, x + w * 0.03, y + h + 18, w * 0.3, 33, 0, lg(c, 0, y + h - 15, 0, y + h + 50, A(0.35 + 0.5 * sw), A(-0.25)), A(-0.5), 4); blos(c, x + w * 0.03, y + h + 18, 25, 0.3 + i, A(-0.4), A(0.3)); if (0) {}
  c.lineWidth = 4; c.strokeStyle = A(0.25 + 0.6 * sw); c.beginPath(); c.moveTo(x - w * 0.28, y + h + 2); c.quadraticCurveTo(x + w * 0.02, y + h - 30, x + w * 0.34, y + h + 2); c.stroke();
  c.fillStyle = lg(c, 0, y - 20, 0, y + 52, 'rgba(60,20,0,.55)', 'rgba(60,20,0,0)'); c.fillRect(x - w * 0.5, y + 6, w, 46);
}
c.restore();
re(c, 0, 0, W, H, rg(c, 760, 380, 1350, 'rgba(255,240,180,.1)', 'rgba(0,0,0,0)', 'rgba(50,14,0,.5)'));
};

/** Kilauan matahari menyapu baris genting kaca kuning imperial. */
export const X0805GlazedTileSweep: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
