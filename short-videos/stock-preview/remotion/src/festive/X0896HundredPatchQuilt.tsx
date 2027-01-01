// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });
/** Kanvas luar sekali lukis, saiz w x h (2x). */
const oc = (key, w, h, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = w * 2; o.height = h * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineCap = 'round'; g.lineJoin = 'round'; fn(g); memo[key] = o; } return memo[key]; };

const FC = [['#c9242f', '#fbe3c8', '#f2b63c'], ['#1f4f8f', '#f4efe2', '#e5584a'], ['#2f8a62', '#f9e7b8', '#e5584a'], ['#f2b63c', '#a8262c', '#2f6a5c'], ['#f4a5b0', '#a8262c', '#fff6ea'], ['#5b3a7a', '#f2c9d6', '#f2b63c'], ['#f4efe2', '#1f4f8f', '#c9242f'], ['#1f8a8f', '#fbe3c8', '#f2b63c']];
const patch = (i) => oc('pt' + i, 150, 150, (g) => { const [a, b, d] = FC[i % 8], k = Math.floor(i / 2) % 8; re(g, 0, 0, 150, 150, a); if (k === 0) { blos(g, 75, 75, 54, 0.3, b, d, 6); for (const [x, y] of [[10, 10], [140, 10], [10, 140], [140, 140]]) blos(g, x, y, 24, 0, d, b); } else if (k === 1) for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) ci(g, x * 28 + (y % 2) * 14 + 5, y * 28 + 5, 7, b); else if (k === 2) for (let y = -1; y < 9; y++) { g.beginPath(); for (let x = -1; x < 10; x++) g.lineTo(x * 18, y * 20 + (x % 2 ? 12 : 0)); g.strokeStyle = y % 2 ? b : d; g.lineWidth = 7; g.stroke(); } else if (k === 3) { for (let q = 4; q > 0; q--) { g.save(); g.translate(75, 75); g.rotate(Math.PI / 4); g.fillStyle = [b, a, d, b][q - 1]; g.fillRect(-q * 15, -q * 15, q * 30, q * 30); g.restore(); } } else if (k === 4) { for (let q = 0; q < 8; q++) { re(g, q * 20, 0, 9, 150, b); } for (let q = 0; q < 8; q++) re(g, 0, q * 20, 150, 4, d); } else if (k === 5) { ruyi(g, 75, 72, 0.44, b, a, 4); ruyi(g, 40, 136, 0.3, d, a, 3); ruyi(g, 116, 30, 0.3, d, a, 3); } else if (k === 6) { for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) { g.beginPath(); g.moveTo(x * 50, y * 50); g.lineTo(x * 50 + 50, y * 50); g.lineTo(x * 50, y * 50 + 50); g.fillStyle = (x + y) % 2 ? b : d; g.fill(); } } else { for (let q = 5; q > 0; q--) ci(g, 0, 150, q * 34, q % 2 ? b : a); blos(g, 108, 42, 30, 0.5, d, b); } for (let q = 0; q < 50; q++) { ln(g, 0, q * 3, 150, q * 3, 'rgba(0,0,0,.045)', 1); ln(g, q * 3, 0, q * 3, 150, 'rgba(255,255,255,.05)', 1); } g.fillStyle = rg(g, 75, 75, 110, 'rgba(255,255,255,.16)', 'rgba(0,0,0,0)', 'rgba(40,10,10,.34)'); g.fillRect(0, 0, 150, 150); });

const draw = (c, t) => {
re(c, 0, 0, W, H, '#5b1a1a'); for (let y = 0; y < 8; y++) for (let x = 0; x < 14; x++) { const d = Math.hypot(x - 6.5, (y - 3.5) * 1.1) / 9 + 0.03 * hs(x, y), u = fr(t * 2 - d), e = sm(0, 0.3, u), side = (fr(t - d / 2) < 0.5) ? 0 : 1, a = e * Math.PI, sc = Math.cos(a), id = (x * 3 + y * 5 + (x * y) % 7) % 16, A = patch((id + side * 7) % 16), B0 = patch((id + (1 - side) * 7) % 16), cx = -15 + x * 150 + 0, cy = -60 + y * 150 + 75, z = Math.sin(a), s = 1 + 0.22 * z; if (z > 0.02) { c.fillStyle = `rgba(30,0,0,${0.4 * z})`; c.fillRect(cx - 70 * Math.abs(sc) + 16 * z, cy - 70 + 26 * z, 140 * Math.abs(sc), 146); } c.save(); c.translate(cx, cy - 10 * z); c.scale(Math.max(0.02, Math.abs(sc)) * s * 0.985, s * 0.985); c.drawImage(sc > 0 ? B0 : A, -75, -75, 150, 150); if (z > 0.02) { c.fillStyle = sc > 0 ? `rgba(0,0,0,${0.34 * z})` : `rgba(255,255,255,${0.22 * z})`; c.fillRect(-75, -75, 150, 150); } c.setLineDash([9, 7]); c.strokeStyle = 'rgba(255,246,228,.8)'; c.lineWidth = 2.4; c.strokeRect(-67, -67, 134, 134); c.setLineDash([]); c.restore(); }
re(c, 0, 0, W, H, rg(c, 960, 540, 1150, 'rgba(0,0,0,0)', [0.6, 'rgba(0,0,0,0)'], 'rgba(40,5,5,.42)'));
};

/** Tampalan selimut seratus kain terbalik berombak menukar corak. */
export const X0896HundredPatchQuilt: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
