// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const cp = (c, shape, fn) => { c.save(); c.beginPath(); shape(); c.clip(); fn(); c.restore(); };
const rn = (s, n, fn) => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => fn(r, i)); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Bumbung melengkung dengan hujung cucur naik. */
const roof = (c, x, y, w, h, lift, top, f, s, lw) => { const a = w / 2, b = (w * top) / 2; c.beginPath(); c.moveTo(x - a, y - lift); c.quadraticCurveTo(x - a * 0.62, y - h * 0.12, x - b, y - h); c.lineTo(x + b, y - h); c.quadraticCurveTo(x + a * 0.62, y - h * 0.12, x + a, y - lift); c.quadraticCurveTo(x + a * 0.7, y + h * 0.06, x, y + h * 0.06); c.quadraticCurveTo(x - a * 0.7, y + h * 0.06, x - a, y - lift); c.closePath(); fs(c, f, s, lw); };
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });



const draw = (c, t) => {
const PW = W; if (!memo.ls) { const o = document.createElement('canvas'); o.width = PW * 2; o.height = 1360; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; re(g, 0, 0, PW, 680, lg(g, 0, 0, 0, 680, '#d9bd84', '#e6cf9c', '#d3b175')); for (let i = 0; i < 6000; i++) { g.fillStyle = `rgba(110,75,25,${0.14 * hs(i, 1)})`; g.fillRect(hs(i, 2) * PW, hs(i, 3) * 680, 2, 2); } const per = (x, k, p) => Math.sin((x / PW) * TAU * k + p);
  for (let j = 0; j < 4; j++) { const base = 330 + j * 100, MT = rn(40 + j, 8, (r) => [r() * PW, 110 + 130 * r() - j * 12, 90 + 110 * r()]), Y = (x) => { let m = 0; for (const [cx, h, w] of MT) for (const o2 of [-PW, 0, PW]) { const d = Math.abs(x - cx - o2) / w; if (d < 1) m = Math.max(m, h * (1 - d ** 1.35) * (1 + 0.06 * Math.sin(d * 14 + cx))); } return base - m - 8 * per(x, 9, j); }; const p = []; for (let x = 0; x <= PW; x += 5) p.push([x, Y(x)]); pl(g, [...p, [PW, base + 110], [0, base + 110]], lg(g, 0, base - 210, 0, base + 90, ['#2f6fae', '#1c5a9c', '#2f7fae', '#1f6a94'][j], ['#3f9c94', '#3aa08a', '#4fae94', '#3f9c7c'][j], 'rgba(222,196,140,.95)')); cu(g, p, null, '#1d3a4a', 3); for (const [cx, h, w] of MT) for (let q = -4; q < 5; q++) { const x = (cx + q * w * 0.18 + PW) % PW, y = Y(x); cu(g, [[x, y + 6], [x + q * 5, y + h * 0.3], [x + q * 13, y + h * 0.62]], null, q % 2 ? 'rgba(20,50,80,.34)' : 'rgba(240,222,160,.3)', 3); } for (let i = 0; i < 26; i++) { const x = (hs(i, j + 20) * PW), y = Y(x) + 24 + 50 * hs(j, i); ln(g, x, y, x, y - 20, '#4a3520', 3); for (let q = 0; q < 3; q++) el(g, x + (q - 1) * 10, y - 22 - (q % 2) * 7, 12, 6, 0, ['#1f5a48', '#2f7a58'][q % 2]); } }
  for (const [x, y, s] of [[420, 560, 1], [1260, 520, 0.85], [1720, 590, 0.9]]) { for (let q = 0; q < 2; q++) { re(g, x + q * 46 * s, y - 22 * s, 40 * s, 24 * s, '#f2e3c0'); roof(g, x + 20 * s + q * 46 * s, y - 20 * s, 58 * s, 22 * s, 7 * s, 0.6, '#6b4a30'); } } for (let i = 0; i < 9; i++) { const y = 606 + i * 9, p = []; for (let x = 0; x <= PW; x += 20) p.push([x, y + 3 * per(x, 12, i)]); cu(g, p, null, 'rgba(60,110,120,.35)', 2); } for (const x of [700, 1040, 1540]) { pl(g, [[x - 36, 636], [x + 36, 636], [x + 24, 648], [x - 24, 648]], '#5a3a24'); pl(g, [[x, 634], [x, 590], [x + 24, 630]], '#f2e3c0'); } for (let i = 0; i < 7; i++) { const x = hs(i, 50) * (PW - 300) + 150, y = 300 + 210 * hs(i, 51); tr(g, x, y, 0, 1, 0.14, () => ci(g, 0, 0, 190, rg(g, 0, 0, 190, 'rgba(246,226,170,.95)', 'rgba(246,226,170,0)'))); } memo.ls = o; }
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#3a1c18', '#57302a', '#2b1411')); for (let i = 0; i < 40; i++) ln(g, 0, i * 27, W, i * 27 + 8 * Math.sin(i), 'rgba(20,5,3,.3)', 3); re(g, 0, 236, W, 690, 'rgba(0,0,0,.35)'); });
const off = fr(t) * PW; cp(c, () => c.rect(150, 190, 1620, 680), () => { c.drawImage(memo.ls, -off, 190, PW, 680); c.drawImage(memo.ls, PW - off, 190, PW, 680); }); for (const y of [150, 870]) { re(c, 130, y, 1660, 42, lg(c, 0, y, 0, y + 42, '#3f6f78', '#28505a')); c.save(); c.beginPath(); c.rect(130, y, 1660, 42); c.clip(); for (let i = -1; i < 24; i++) { const x = i * 80 - (off % 80) + 40; blos(c, x + 90, y + 21, 13, 0.3, '#d9b66a', '#28505a'); } c.restore(); ln(c, 130, y ? (y > 500 ? y : y + 42) : 0, 1790, y > 500 ? y : y + 42, '#d9b66a', 3); }
for (const s of [0, 1]) { const x = s ? 1790 : 130; re(c, x + (s ? -130 : 0), 150, 130, 762, lg(c, s ? x - 130 : x + 130, 0, x, 0, 'rgba(30,10,5,0)', 'rgba(30,10,5,.6)')); rr(c, x - 56, 140, 112, 780, 12, lg(c, x - 56, 0, x + 56, 0, '#7d6238', '#efd9a6', [0.4, '#fbeecb'], '#b8945a', '#57401f')); for (let i = 0; i < 4; i++) { const q = fr(i / 4 + t * 6), xx = x - Math.cos(q * Math.PI) * 54 * (s ? 1 : 1); ln(c, xx, 146, xx, 914, `rgba(90,60,20,${0.32 * Math.sin(q * Math.PI)})`, 3); } for (const y of [74, 920]) { rr(c, x - 24, y, 48, 70, 10, lg(c, x - 24, 0, x + 24, 0, '#a8452e', '#6b1f16', '#300b08')); rr(c, x - 36, y > 500 ? y + 52 : y - 8, 72, 30, 12, lg(c, x - 36, 0, x + 36, 0, '#e2b45a', '#a8742a', '#553510')); } }
};

/** Gulungan lanskap biru hijau berpusing, gunung mengalir tanpa henti. */
export const X0874BlueGreenHandscroll: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
