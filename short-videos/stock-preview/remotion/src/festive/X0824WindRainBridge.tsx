// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };

const CW = 160, CH = 90, Z = 12;
const grid = () => { if (!memo.g) { const o = document.createElement('canvas'); o.width = CW; o.height = CH; const g = o.getContext('2d', {willReadFrequently: true}); const R = (x, y, w, h, f) => re(g, Math.round(x), Math.round(y), Math.round(w), Math.round(h), f);
  for (let x = 0; x < CW; x++) { const a = 44 - Math.round(11 * Math.sin(x * 0.045 + 0.6) + 3 * Math.sin(x * 0.17)), b = 51 - Math.round(6 * Math.sin(x * 0.07 + 2)); R(x, a, 1, 50, '#5f9a86'); R(x, b, 1, 40, '#2f6d60'); }
  for (const px of [16, 48, 80, 112, 144]) { for (let j = 0; j < 16; j++) R(px - 3 - j * 0.16, 56 + j, 7 + j * 0.32, 1, j % 3 ? '#8b8f93' : '#6c7277'); }
  R(0, 52, CW, 4, '#7a3a26'); for (let x = 0; x < CW; x += 2) R(x, 46, 1, 6, '#b5512f'); R(0, 45, CW, 1, '#7a3a26'); R(0, 49, CW, 1, '#7a3a26'); for (let x = 1; x < CW; x += 8) R(x, 37, 2, 15, '#7a3a26'); for (let j = 0; j < 6; j++) R(0, 32 + j, CW, 1, j === 5 ? '#f0e3c2' : j % 2 ? '#1d2230' : '#343c50');
  [16, 48, 80, 112, 144].forEach((px, i) => { const n = i === 2 ? 4 : 3; for (let q = 0; q < n; q++) { const w = 15 - q * 3, y = 32 - q * 6; R(px - w + 3, y - 1, w * 2 - 6, 2, '#b5512f'); for (let j = 0; j < 4; j++) R(px - w + j * 1.6, y - 2 - j, 2 * (w - j * 1.6), 1, j ? (j % 2 ? '#343c50' : '#1d2230') : '#f0e3c2'); R(px - w - 1, y - 3, 1, 1, '#f0e3c2'); R(px + w, y - 3, 1, 1, '#f0e3c2'); } R(px - 1, 32 - n * 6 - 3, 2, 6, '#e6a63a'); });
  for (let i = 0; i < 60; i++) { const x = (i * 29) % CW, y = 62 + (i * 7) % 6; R(x, y, 1, 1, '#9dc78f'); }
  memo.g = g.getImageData(0, 0, CW, CH).data; } return memo.g; };
const stitch = (c, cells) => { const m = {}; for (const [x, y, f] of cells) (m[f] ??= []).push([x, y]); c.lineCap = 'round'; for (const f in m) { for (const pass of [0, 1]) { c.beginPath(); for (const [x, y] of m[f]) { const a = x * Z + 2, b = y * Z + 2; if (pass) { c.moveTo(a, b + 8); c.lineTo(a + 8, b); } else { c.moveTo(a, b); c.lineTo(a + 8, b + 8); } } c.strokeStyle = pass ? sh(f, 0.14) : sh(f, -0.2); c.lineWidth = 4.6; c.stroke(); } } };

const draw = (c, t) => {
st(c, 'cloth', (g) => { re(g, 0, 0, W, H, '#efe4cb'); for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) { g.fillStyle = (x + y) % 2 ? 'rgba(150,125,85,.13)' : 'rgba(255,255,255,.25)'; g.fillRect(x * Z + 1, y * Z + 1, 10, 10); ci(g, x * Z, y * Z, 1.5, 'rgba(110,85,50,.45)'); } const d = grid(), cells = []; for (let y = 0; y < 72; y++) for (let x = 0; x < CW; x++) { const i = (y * CW + x) * 4; if (d[i + 3] > 120) cells.push([x, y, '#' + [0, 1, 2].map((q) => d[i + q].toString(16).padStart(2, '0')).join('')]); } stitch(g, cells); });
const cells = []; for (let y = 72; y < 88; y++) for (let x = 0; x < CW; x++) { const v = Math.sin((x * 0.31 - y * 0.9) * 1 + 0) * 0 + Math.sin(TAU * ((x / 20) - 4 * t + Math.sin(y * 1.7) * 0.4)) + 0.8 * Math.sin(TAU * (x / 32 + 2 * t + y * 0.21)); cells.push([x, y, v > 1.05 ? '#f4f0df' : v > 0.3 ? '#7fb9c9' : v > -0.6 ? '#3f86a8' : '#235a86']); }
for (let b = 0; b < 4; b++) { const X = Math.floor(fr(b / 4 + t) * 190) - 15, Y = 7 + b * 3 + (b % 2) * 2, f = Math.floor(fr(t * 8 + b / 4) * 2); for (const [x, y] of f ? [[0, 0], [1, 1], [2, 1], [3, 1], [4, 0]] : [[0, 2], [1, 1], [2, 1], [3, 1], [4, 2]]) cells.push([X + x, Y + y, '#c43b2b']); }
stitch(c, cells);
};

/** Jambatan berbumbung lima menara dalam jahitan silang, sungai mengalir. */
export const X0824WindRainBridge: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
