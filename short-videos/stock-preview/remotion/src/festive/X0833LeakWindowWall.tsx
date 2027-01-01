// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const memo = {};
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Bumbung melengkung dengan hujung cucur naik. */
const roof = (c, x, y, w, h, lift, top, f, s, lw) => { const a = w / 2, b = (w * top) / 2; c.beginPath(); c.moveTo(x - a, y - lift); c.quadraticCurveTo(x - a * 0.62, y - h * 0.12, x - b, y - h); c.lineTo(x + b, y - h); c.quadraticCurveTo(x + a * 0.62, y - h * 0.12, x + a, y - lift); c.quadraticCurveTo(x + a * 0.7, y + h * 0.06, x, y + h * 0.06); c.quadraticCurveTo(x - a * 0.7, y + h * 0.06, x - a, y - lift); c.closePath(); fs(c, f, s, lw); };

const SH = [(g, x, y) => { g.moveTo(x - 232, y - 70); g.quadraticCurveTo(x, y - 236, x + 232, y - 70); g.lineTo(x + 128, y + 140); g.quadraticCurveTo(x, y + 62, x - 128, y + 140); g.closePath(); }, (g, x, y) => { g.moveTo(x - 24, y - 218); g.lineTo(x + 24, y - 218); g.lineTo(x + 24, y - 190); g.bezierCurveTo(x + 128, y - 170, x + 110, y - 50, x + 52, y - 30); g.bezierCurveTo(x + 200, y + 10, x + 180, y + 205, x, y + 205); g.bezierCurveTo(x - 180, y + 205, x - 200, y + 10, x - 52, y - 30); g.bezierCurveTo(x - 110, y - 50, x - 128, y - 170, x - 24, y - 190); g.closePath(); }, (g, x, y) => { for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU - Math.PI / 2; g.moveTo(x + Math.cos(a) * 112 + 104, y + Math.sin(a) * 112); g.arc(x + Math.cos(a) * 112, y + Math.sin(a) * 112, 104, 0, TAU); } g.moveTo(x + 110, y); g.arc(x, y, 110, 0, TAU); }];
const strip = (c, key, off, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineCap = 'round'; for (const d of [-W, 0, W]) { g.save(); g.translate(d, 0); fn(g); g.restore(); } memo[key] = o; } const x = -fr(off) * W; c.drawImage(memo[key], x, 0, W, H); c.drawImage(memo[key], x + W - 0.5, 0, W, H); };

const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 200, 0, 820, '#ffe3bb', '#fbf1d6', '#dbe8cf')); ci(c, 1180, 400, 86, '#ef7d57');
strip(c, 'h', 0, (g) => { for (let j = 0; j < 2; j++) { const p = []; for (let x = 0; x <= W; x += 12) p.push([x, 500 + j * 80 - 70 * Math.sin((x / W) * TAU * 2 + j) - 34 * Math.sin((x / W) * TAU * 5 + j * 2)]); pl(g, [...p.map(([x, y]) => [x, y - 6]), [W, 900], [0, 900]], 'rgba(60,90,80,.18)'); pl(g, [...p, [W, 900], [0, 900]], ['#a8cdbd', '#78ae98'][j]); } });
strip(c, 'm', t, (g) => { for (let i = 0; i < 5; i++) { const x = 130 + i * 384; if (i % 2) { for (const [f, d] of [['rgba(20,50,40,.25)', 8], ['#8a5a3e', 0]]) cu(g, [[x + d, 800], [x - 16 + d, 650], [x + 30 + d, 540], [x + d, 420]], null, f, 18); for (let q = 0; q < 22; q++) { const a = x + (hs(q, i) - 0.5) * 230, b = 430 + (hs(i, q) - 0.5) * 170; ci(g, a + 6, b + 8, 36, 'rgba(20,50,40,.16)'); ci(g, a, b, 36, ['#e0594a', '#f08c6a', '#c93e42'][q % 3]); } } else { const P = [[x - 120, 790], [x - 96, 610], [x - 40, 500], [x + 6, 560], [x + 50, 470], [x + 96, 640], [x + 130, 790]]; pl(g, P.map(([a, b]) => [a + 9, b + 9]), 'rgba(20,50,40,.25)'); pl(g, P, '#5c7f86'); pl(g, [[x + 6, 560], [x + 50, 470], [x + 96, 640], [x + 130, 790], [x + 20, 790]], '#47666f'); ci(g, x - 30, 640, 20, '#78ae98'); ci(g, x + 30, 700, 26, '#78ae98'); } } });
strip(c, 'b', t * 2, (g) => { for (let i = 0; i < 16; i++) { const x = 60 + i * 120, h = 300 + 180 * hs(i, 2), a = 10 * (hs(i, 4) - 0.5); for (const [f, d] of [['rgba(20,50,40,.2)', 7], [i % 2 ? '#2f7f5f' : '#3f9a6e', 0]]) { ln(g, x + d, 840, x + a + d, 840 - h, f, 12); for (let q = 0; q < 7; q++) { const y = 840 - h * (0.45 + q * 0.085), s = q % 2 ? 1 : -1; el(g, x + s * 34 + d, y - 6, 36, 8, s * -0.45, f); } } for (let q = 1; q < 6; q++) ln(g, x - 7, 840 - (h * q) / 6, x + 7, 840 - (h * q) / 6, '#1d5a44', 3); } });
const wallF = (g) => { const n = [[320, 1], [960, 0], [1600, 2]]; g.save(); g.beginPath(); g.rect(-1, 0, W + 2, H); for (const [x, i] of n) { g.save(); SH[i](g, x, 540); g.restore(); } g.restore(); };
strip(c, 'wall', t * 3, (g) => { const N = [[320, 1], [960, 0], [1600, 2]]; const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const q = o.getContext('2d', {willReadFrequently: true}); q.scale(2, 2); re(q, 0, 0, W, H, lg(q, 0, 0, 0, H, '#fffdf6', '#f6f1e6', '#e6dfd0')); for (let i = 0; i < 6000; i++) { q.fillStyle = `rgba(140,125,100,${0.1 * hs(i, 1)})`; q.fillRect(hs(i, 2) * W, hs(i, 3) * H, 2.4, 2.4); } roof(q, 960, 60, 2600, 120, 0, 0.9, '#46545c'); re(q, 0, 0, W, 74, '#46545c'); for (let i = 0; i < 48; i++) { ln(q, 20 + i * 40, 0, 20 + i * 40, 74, '#62727b', 7); ci(q, 20 + i * 40, 80, 15, '#37434a'); ci(q, 20 + i * 40, 80, 8, '#62727b'); } re(q, 0, 950, W, 130, '#b9b3a6'); re(q, 0, 944, W, 12, '#8d877b'); for (let i = 0; i < 16; i++) ln(q, i * 120, 956, i * 120, 1080, '#9c9689', 4); for (const [x, i] of N) { q.save(); q.shadowColor = 'rgba(70,50,30,.45)'; q.shadowBlur = 40; q.lineWidth = 44; q.strokeStyle = '#59666b'; q.beginPath(); SH[i](q, x, 540); q.stroke(); q.restore(); q.lineWidth = 6; q.strokeStyle = '#8a979b'; q.beginPath(); SH[i](q, x, 540); q.save(); q.lineWidth = 34; q.stroke(); q.restore(); } q.globalCompositeOperation = 'destination-out'; for (const [x, i] of N) { q.beginPath(); SH[i](q, x, 540); q.fill(); } g.drawImage(o, 0, 0, W, H); });
};

/** Kamera meluncur sepanjang dinding putih dengan tingkap berbentuk kipas, labu dan bunga. */
export const X0833LeakWindowWall: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
