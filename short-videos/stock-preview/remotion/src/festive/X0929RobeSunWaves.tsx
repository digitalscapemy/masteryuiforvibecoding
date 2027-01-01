// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const fr = (x) => ((x % 1) + 1) % 1;
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, '#14224a'); for (let i = 0; i < 480; i++) ln(g, 0, i * 2.25, W, i * 2.25, `rgba(120,150,220,${0.05 + 0.12 * hs(i, 1)})`, 1); for (let i = 0; i < 480; i++) ln(g, i * 4, 0, i * 4, H, 'rgba(5,10,30,.2)', 1); for (let j = 0; j < 5; j++) for (let i = 0; i < 12; i++) { const x = 60 + i * 170 + (j % 2) * 85, y = 70 + j * 130; for (let q = 0; q < 4; q++) { const a = (q / 4) * TAU + 0.78; el(g, x + Math.cos(a) * 15, y + Math.sin(a) * 15, 12, 7, a, 'rgba(70,100,180,.5)'); } } });
const sy = 430 + 120 * wave(t, 1), SX = 960; ci(c, SX, sy, 330, rg(c, SX, sy, 330, 'rgba(255,120,70,.4)', 'rgba(255,120,70,0)')); ci(c, SX, sy, 168, '#8f1418'); for (let r = 164; r > 4; r -= 5) { ci(c, SX, sy, r, null, r % 10 < 5 ? '#e2382c' : '#c9241f', 4.4); } for (let i = 0; i < 70; i++) { const a = (i / 70) * TAU, r = 30 + 130 * hs(i, 2); ln(c, SX + Math.cos(a) * r, sy + Math.sin(a) * r, SX + Math.cos(a + 0.05) * r, sy + Math.sin(a + 0.05) * r, 'rgba(255,190,150,.5)', 2); } ci(c, SX, sy, 168, null, '#f6cf6a', 9); ci(c, SX, sy, 168, null, '#8d5c14', 2);
const cl3 = (x, y, s, C0, f) => tr(c, x, y, 0, s * f, s, () => { const parts = [[-120, 0, 52], [-46, -44, 66], [50, -34, 74], [132, 4, 54], [0, 22, 60]]; for (const [a, b, r] of parts) ci(c, a + 5, b + 9, r + 5, 'rgba(4,8,26,.5)'); for (const [a, b, r] of parts) ci(c, a, b, r + 5, '#f2c45a'); for (const [a, b, r] of parts) { for (let q = 0; q < 5; q++) ci(c, a, b, r * (1 - q * 0.17), C0[q]); } for (const [a, b, r] of parts) { spi(c, a, b, r * 0.86, 2.1, a < 0 ? 1 : -1, '#f6d47a', 4.5, a < 0 ? 2.6 : 0.4); } for (let q = 0; q < 2; q++) { const y0 = 52 + q * 16; cu(c, [[-60, y0 - 10], [-150, y0 + 10], [-240, y0 - 2], [-300 + q * 40, y0 + 12]], null, '#f2c45a', 15); cu(c, [[-60, y0 - 10], [-150, y0 + 10], [-240, y0 - 2], [-296 + q * 40, y0 + 12]], null, C0[1 + q], 8); } });
const B1 = ['#1f5a9c', '#3a7fc0', '#7fb5de', '#c6e0f0', '#ffffff'], P1 = ['#9c2f4a', '#cf5a70', '#ee98a4', '#f9ccd0', '#fff6f2'], G1 = ['#1f6f5c', '#3a9a7c', '#7fc6a4', '#c4e8d4', '#ffffff']; for (let i = 0; i < 5; i++) { const q = fr(i / 5 + t), x = -420 + q * 2760; cl3(x, [520, 300, 590, 210, 470][i], [0.9, 0.62, 1.05, 0.55, 0.8][i], [B1, P1, G1, B1, P1][i], i % 2 ? -1 : 1); }
const ST0 = ['#c9302c', '#e9743c', '#f6c24a', '#fff2c4', '#57a88a', '#1f6f8a', '#3a4fa0', '#8a5ab0']; c.save(); c.beginPath(); { const p = []; for (let x = -10; x <= W + 10; x += 12) p.push([x, 905 - 46 * Math.abs(Math.sin((x - t * 480) * 0.00654)) ]); p.forEach((q, i) => (i ? c.lineTo(...q) : c.moveTo(...q))); c.lineTo(W + 10, H + 10); c.lineTo(-10, H + 10); c.closePath(); } c.fillStyle = '#14224a'; c.fill(); c.clip(); for (let i = -4; i < 60; i++) { const x = i * 42 - 0 * t, d = i % 2 ? 1 : 1, f = ST0[((i % 8) + 8) % 8], p = []; for (let y = 840; y <= 1090; y += 10) p.push([x + (y - 840) * 0.62 + 16 * Math.sin(y * 0.035 + TAU * 2 * t + i * 0.4), y]); cu(c, p, null, f, 19); cu(c, p, null, 'rgba(255,255,255,.25)', 3); } c.restore(); { const p = []; for (let x = -10; x <= W + 10; x += 12) p.push([x, 905 - 46 * Math.abs(Math.sin((x - t * 480) * 0.00654))]); cu(c, p, null, '#8d5c14', 15); cu(c, p, null, '#f6d47a', 10); }
for (let i = -1; i < 6; i++) { const x = i * 480.2 + 480.2 * fr(t) - 0, y = 902; for (const s of [-1, 1]) for (let q = 0; q < 3; q++) spi(c, x + s * (26 + q * 34), y - 12 - q * 5, 26 - q * 5, 1.7, s, q % 2 ? '#fff' : '#f6d47a', 6, s > 0 ? 3.1 : 0); for (let q = 0; q < 4; q++) ci(c, x + (q - 1.5) * 34, y - 62 - 24 * Math.abs(wave(t, 2, q * 0.15 + 0.1)), 7, '#fff', '#8fb5de', 2.5); }
for (let i = 0; i < 900; i++) { if (hs(i, 41) < 0.0) break; const a = pulse(t, hs(i, 42), 0.02); if (a < 0.2 || i > 60) continue; const x = hs(i, 43) * W, y = 200 + 800 * hs(i, 44); op(c, a, () => ln(c, x - 9, y, x + 9, y, '#fff6d4', 3)); }
};

/** Matahari merah timbul tenggelam antara awan berlingkar bersulam emas. */
export const X0929RobeSunWaves: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
