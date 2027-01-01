// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const arcP = (x, y, a, b, t0, t1, n = 30) => Array.from({length: n + 1}, (_, i) => { const q = mx(t0, t1, i / n); return [x + Math.cos(q) * a, y + Math.sin(q) * b]; });

const SHP = (() => { const o = [], r = mulberry32(12), leaf = (x, y, a, L, w) => { const p = []; for (let i = 0; i <= 8; i++) p.push([x + Math.cos(a) * L * (i / 8) - Math.sin(a) * w * Math.sin((i / 8) * Math.PI), y + Math.sin(a) * L * (i / 8) + Math.cos(a) * w * Math.sin((i / 8) * Math.PI)]); for (let i = 8; i >= 0; i--) p.push([x + Math.cos(a) * L * (i / 8) + Math.sin(a) * w * Math.sin((i / 8) * Math.PI), y + Math.sin(a) * L * (i / 8) - Math.cos(a) * w * Math.sin((i / 8) * Math.PI)]); o.push({p, x: x + Math.cos(a) * L * 0.5, y: y + Math.sin(a) * L * 0.5, h: r(), a}); };
  const br = (x, y, a, n, w) => { let px = x, py = y; for (let i = 0; i < n; i++) { a += (r() - 0.5) * 0.5; const L = 62, X = px + Math.cos(a) * L, Y = py + Math.sin(a) * L, k = w * (1 - i / n) + 4; o.push({p: [[px - Math.sin(a) * k, py + Math.cos(a) * k], [X - Math.sin(a) * k * 0.9, Y + Math.cos(a) * k * 0.9], [X + Math.sin(a) * k * 0.9, Y - Math.cos(a) * k * 0.9], [px + Math.sin(a) * k, py - Math.cos(a) * k]], x: X, y: Y, h: r() * 0.3, a}); px = X; py = Y; if (i % 2) { const s = i % 4 === 1 ? 1 : -1; if (r() < 0.55) for (let q = 0; q < 7; q++) leaf(px + Math.cos(a + s) * 46, py + Math.sin(a + s) * 46, -Math.PI / 2 + (q - 3) * 0.48, 64, 13); else for (let q = 0; q < 3; q++) leaf(px, py, a + s * (0.5 + q * 0.5), 56, 10); } } };
  br(180, 1000, -1.05, 13, 15); br(430, 690, -0.5, 9, 10); br(760, 470, -0.2, 9, 9); br(330, 830, -1.7, 7, 8); br(1040, 420, -0.75, 5, 7);
  const bird = (x, y, s, d) => { for (let i = 0; i < 5; i++) leaf(x - d * 40 * s, y + 12 * s, d > 0 ? Math.PI - 0.25 + i * 0.1 : 0.25 - i * 0.1, (130 + i * 15) * s, 8 * s); leaf(x + d * 62 * s, y - 20 * s, d > 0 ? Math.PI + 0.22 - Math.PI * 0 - Math.PI * 0.12 + 0.1 : 0.05, 120 * s, 32 * s); for (let i = 0; i < 6; i++) leaf(x + d * (26 - i * 12) * s, y - 14 * s, (d > 0 ? Math.PI : 0) + d * (-0.2 - i * 0.02), (72 + i * 5) * s, 8 * s); o.push({p: arcP(x + d * 66 * s, y - 34 * s, 24 * s, 22 * s, 0, TAU, 16), x: x + d * 66 * s, y: y - 34 * s, h: 0.4, a: 0}); o.push({p: [[x + d * 86 * s, y - 40 * s], [x + d * 116 * s, y - 32 * s], [x + d * 86 * s, y - 26 * s]], x, y, h: 0.1, a: 1}); }; bird(820, 330, 1.05, 1); bird(620, 655, 0.9, -1); return o; })();

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#5d4a44', '#3a2c2a')); re(g, 0, 1010, W, 70, '#241a19'); for (let i = 0; i < 4; i++) { const x = 30 + i * 465, d = i % 2 ? 16 : -16, P = [[x, 34 + d], [x + 463, 34 - d], [x + 463, 1034 - d * 0.5], [x, 1034 + d * 0.5]]; pl(g, P, lg(g, x, 0, x + 463, 0, i % 2 ? '#050507' : '#1c1c22', i % 2 ? '#1a1a20' : '#08080a')); g.save(); g.globalAlpha = 0.9; pl(g, P.map(([a, b], q) => [a + (q === 0 || q === 3 ? 13 : -13), b + (q < 2 ? 15 : -15)]), null, '#9a7a34', 3); pl(g, P.map(([a, b], q) => [a + (q === 0 || q === 3 ? 25 : -25), b + (q < 2 ? 27 : -27)]), null, '#9a7a34', 2); g.restore(); ln(g, x, 34, x, 1034, '#000', 6); for (const y of [220, 820]) rr(g, x - 9, y, 18, 50, 3, '#b0893c'); } });
const ir = (h, l) => { const q = TAU * h; return `rgb(${(150 + 80 * l + 62 * Math.sin(q)) | 0},${(165 + 80 * l + 48 * Math.sin(q + 2.1)) | 0},${(170 + 75 * l + 58 * Math.sin(q + 4.2)) | 0})`; };
SHP.forEach((s, i) => { const v = s.x * 0.0011 + s.y * 0.0007, h = s.h * 0.55 + v - t + 0.12 * wave(t, 1, s.a * 0.2), l = pulse(t, fr(v * 0.6 + s.h * 0.12), 0.1); c.fillStyle = lg(c, s.x - 46, s.y - 30, s.x + 46, s.y + 30, ir(h, l), ir(h + 0.22, l * 0.7), ir(h + 0.45, l)); c.beginPath(); s.p.forEach((p, q) => (q ? c.lineTo(...p) : c.moveTo(...p))); c.closePath(); c.fill(); c.strokeStyle = 'rgba(0,0,0,.7)'; c.lineWidth = 2; c.stroke(); if (l > 0.75 && i % 7 === 0) op(c, (l - 0.75) * 4, () => { ln(c, s.x - 22, s.y, s.x + 22, s.y, '#fff', 2.5); ln(c, s.x, s.y - 22, s.x, s.y + 22, '#fff', 2.5); ci(c, s.x, s.y, 5, '#fff'); }); });
for (let i = 0; i < 2; i++) { const q = fr(i / 2 + t), x = -500 + q * 2900; op(c, 0.8, () => pl(c, [[x, 0], [x + 190, 0], [x - 160, 1040], [x - 350, 1040]], lg(c, x - 200, 0, x + 60, 0, 'rgba(255,255,255,0)', 'rgba(210,225,255,.1)', 'rgba(255,255,255,0)'))); }
};

/** Skrin lipat hitam bertatah kulit mutiara, kilau pelangi bergerak. */
export const X0869PearlInlayScreen: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
