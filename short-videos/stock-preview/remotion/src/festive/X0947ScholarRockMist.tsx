// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Kanvas luar sekali lukis, saiz w x h (2x). */
const oc = (key, w, h, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = w * 2; o.height = h * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineCap = 'round'; g.lineJoin = 'round'; fn(g); memo[key] = o; } return memo[key]; };
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };

const RC = 'M760 860 C700 800 690 720 740 660 C690 600 700 510 770 470 C740 400 790 320 860 310 C880 220 980 170 1050 210 C1130 180 1210 240 1200 320 C1270 350 1290 430 1240 490 C1290 560 1270 650 1200 680 C1250 750 1230 830 1170 860 Z', HO = [[880, 420, 52, 40, 0.3], [1080, 340, 62, 46, -0.4], [1010, 540, 74, 58, 0.2], [850, 620, 40, 52, 0.1], [1150, 590, 40, 32, 0.6], [960, 730, 50, 36, -0.2], [1100, 760, 36, 42, 0], [960, 270, 26, 22, 0], [1180, 430, 24, 30, 0]];

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#dfddd4', '#efece2', '#cfcbbd')); ci(g, 960, 480, 620, rg(g, 960, 480, 620, 'rgba(255,255,250,.85)', 'rgba(255,255,250,0)')); re(g, 0, 900, W, 180, lg(g, 0, 900, 0, 1080, '#b5b0a0', '#96917f')); spk(g, 12000, 4, '#55503f', 0.16, 2.2); });
const mist = (n, sd, a, lay) => { for (let i = 0; i < n; i++) { const q = fr(hs(i, sd) + t * (1 + (i % 2))), v = 250 + 560 * hs(sd, i), x = 420 + q * 1100, h = HO.reduce((b, o) => (Math.abs(o[1] - v) < Math.abs(b[1] - v) ? o : b)), pull = Math.exp(-(((x - h[0]) / 210) ** 2)), y = mx(v, h[1], pull) + 24 * Math.sin(q * 9 + i), r = mx(92, 42, pull) * (0.7 + 0.6 * hs(i, 7)); op(c, a * Math.sin(q * Math.PI), () => tr(c, x, y, 0, 1.7, 0.72, () => ci(c, 0, 0, r, rg(c, 0, 0, r, 'rgba(255,255,252,.9)', 'rgba(255,255,252,0)')))); } }; mist(40, 3, 0.75);
c.drawImage(oc('rk', W, H, (g) => { const P = new Path2D(RC); g.fillStyle = lg(g, 720, 200, 1280, 860, '#a9aba6', '#7b7d79', '#3f4240'); g.fill(P); g.save(); g.clip(P); const r = mulberry32(5); for (let i = 0; i < 26; i++) { const x = 720 + 560 * r(), y = 200 + 660 * r(); cu(g, [[x, y], [x + 40 * (r() - 0.5), y + 60], [x + 90 * (r() - 0.5), y + 150]], null, r() > 0.5 ? 'rgba(20,24,24,.28)' : 'rgba(240,240,232,.3)', 9 + 26 * r()); } for (const [x, y, a, b, ro] of HO) { g.save(); g.translate(x, y); g.rotate(ro); el(g, -7, -9, a + 22, b + 22, 0, 'rgba(232,232,224,.45)'); el(g, 9, 12, a + 17, b + 17, 0, 'rgba(20,24,24,.5)'); g.restore(); } for (let i = 0; i < 26000; i++) { const x = 680 + 620 * r(), y = 180 + 690 * r(), k = (x - 720) / 560 * 0.5 + (y - 200) / 660 * 0.45 + 0.25 * Math.sin(x * 0.03 + Math.sin(y * 0.02) * 2); if (r() < k) ci(g, x, y, 1 + 1.3 * r(), 'rgba(18,22,22,.62)'); else if (r() > 0.72) ci(g, x, y, 1.1, 'rgba(250,250,242,.6)'); } for (const [px, py] of [[760, 850], [850, 860], [1160, 850], [1210, 690], [720, 660], [770, 470]]) for (let i = 0; i < 90; i++) ci(g, px + 110 * (r() - 0.5), py + 46 * (r() - 0.5), 3 + 6 * r(), ['#6b8a4a', '#8aa85c', '#4f6e3c'][i % 3]); g.restore(); g.globalCompositeOperation = 'destination-out'; for (const [x, y, a, b, ro] of HO) { const p = []; for (let i = 0; i < 20; i++) { const e = (i / 20) * TAU, k = 1 + 0.1 * Math.sin(e * 3 + x); p.push([x + Math.cos(e + ro) * a * k, y + Math.sin(e + ro * 0.5) * b * k]); } cu(g, p, '#000', null, 0, true); } }), 0, 0, W, H); mist(26, 11, 0.5);
st(c, 'tray', (g) => { shad(g, 970, 950, 560, 34, '40,38,28', 0.5); const r = mulberry32(8); for (let i = 0; i < 1500; i++) { const a = r() * 2 - 1, x = 960 + a * 430, y = 868 - 26 * (1 - a * a) * r() + 20 * r(); ci(g, x, y, 5 + 10 * r(), ['#6b8a4a', '#86a558', '#4f6e3c', '#a3bd6c'][i % 4]); } rr(g, 500, 874, 920, 58, [8, 8, 40, 40], lg(g, 500, 0, 1420, 0, '#5b6a78', '#3f4c5a', '#252e38')); rr(g, 490, 866, 940, 17, 8, '#73848f'); for (const x of [590, 1290]) rr(g, x, 928, 54, 20, 6, '#252e38'); }); for (let i = 0; i < 9; i++) { const q = fr(i / 9 + t); tr(c, 420 + q * 1100, 892 + 14 * hs(i, 21), 0, 1, 0.2, () => ci(c, 0, 0, 190, rg(c, 0, 0, 190, `rgba(255,255,252,${0.6 * Math.sin(q * Math.PI)})`, 'rgba(255,255,252,0)'))); }
};

/** Kabus menyusup melalui lubang batu cendekiawan di atas dulang. */
export const X0947ScholarRockMist: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
