// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };

const FACE = 'M960 120 C1150 120 1240 250 1228 440 C1216 660 1110 880 960 930 C810 880 704 660 692 440 C680 250 770 120 960 120 Z';
const mir = (d) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => `${1920 - +a} ${b}`);
const Z = [['M960 120 C1150 120 1240 250 1228 440 C1216 660 1110 880 960 930 C810 880 704 660 692 440 C680 250 770 120 960 120 Z', '#d42a2c', 0], ['M960 110 C1030 220 1020 330 960 400 C900 330 890 220 960 110 Z', '#f5b93a', 0.1], ['M990 330 C1060 250 1150 250 1250 190 L1250 330 C1180 320 1080 330 1000 400 Z', '#17151d', 0.16, 1], ['M1000 440 C1040 370 1140 370 1190 430 C1140 505 1050 510 1000 440 Z', '#fffaf0', 0.24, 1], ['M980 560 C1060 640 1170 620 1240 520 C1230 660 1190 760 1120 820 C1060 740 1000 680 980 560 Z', '#fffaf0', 0.3, 1], ['M1040 620 C1100 650 1160 620 1190 570 C1180 650 1150 700 1110 740 C1080 700 1050 670 1040 620 Z', '#1b6fa8', 0.37, 1], ['M920 540 C900 600 925 625 960 618 C995 625 1020 600 1000 540 C985 470 935 470 920 540 Z', '#f5b93a', 0.42], ['M860 730 C910 690 1010 690 1060 730 C1010 785 910 785 860 730 Z', '#17151d', 0.48], ['M900 820 C940 790 980 790 1020 820 C1000 880 980 910 960 920 C940 910 920 880 900 820 Z', '#1b6fa8', 0.53], ['M1066 440 C1080 415 1120 415 1134 440 C1120 466 1080 466 1066 440 Z', '#17151d', 0.58, 1]];

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, W, H, '#dfe9ee', '#c6d6df', '#a9bfcc')); ci(g, 960, 520, 620, rg(g, 960, 520, 620, 'rgba(255,255,255,.8)', 'rgba(255,255,255,0)')); g.save(); g.shadowColor = 'rgba(40,60,80,.5)'; g.shadowBlur = 80; g.shadowOffsetX = 30; g.shadowOffsetY = 50; pa(g, FACE, '#fbfbf8'); g.restore(); });
t = fr(t + 0.68); pa(c, FACE, '#fbfaf5'); const F = new Path2D(FACE); c.save(); c.clip(F);
for (const [d, f, s, m] of Z) { const q = sm(0.02 + s, 0.16 + s, t), e = sm(0.8 + s * 0.14, 0.9 + s * 0.14, t); if (q < 0.01 || e > 0.99) continue; const ys = d.match(/[\d.]+ [\d.]+/g).map((v) => +v.split(' ')[1]), y0 = Math.min(...ys) - 10, y1 = Math.max(...ys) + 10; for (const D of m ? [d, mir(d)] : [d]) { c.save(); c.clip(new Path2D(D)); const top = mx(y0 - 24, y1 + 24, e), bot = mx(y0 - 24, y1 + 24, q), p = []; for (let x = 660; x <= 1260; x += 10) p.push([x, bot + 13 * Math.sin(x * 0.05 + TAU * 6 * t) * (q < 1 ? 1 : 0) + 20 * (q < 0.99 ? Math.max(0, Math.sin(x * 0.11)) ** 3 : 0)]); const r = []; for (let x = 1260; x >= 660; x -= 10) r.push([x, top + 11 * Math.sin(x * 0.045 - TAU * 5 * t)]); pl(c, [...p, ...r], f); cu(c, p, null, 'rgba(255,255,255,.5)', 6); c.restore(); } }
for (const [d, , s, m] of Z.slice(1)) for (const D of m ? [d, mir(d)] : [d]) pa(c, D, null, 'rgba(60,60,75,.32)', 2.6); c.restore();
c.save(); c.clip(F); re(c, 680, 100, 560, 850, lg(c, 692, 0, 1228, 0, 'rgba(20,20,40,.34)', [0.25, 'rgba(255,255,255,.1)'], [0.5, 'rgba(255,255,255,0)'], [0.75, 'rgba(0,0,0,0)'], 'rgba(20,20,40,.36)')); el(c, 838, 270, 46, 92, 0.5, 'rgba(255,255,255,.34)'); el(c, 1112, 590, 18, 52, 0.4, 'rgba(255,255,255,.28)'); el(c, 944, 520, 9, 40, 0.1, 'rgba(255,255,255,.55)'); for (const x of [860, 1060]) el(c, x + (x < 960 ? -40 : 40), 438, 30, 15, 0, 'rgba(20,20,30,.0)'); c.restore(); pa(c, FACE, null, 'rgba(50,55,70,.4)', 4);
for (let i = 0; i < 6; i++) { const f = ['#d42a2c', '#f5b93a', '#17151d', '#1b6fa8', '#1f8a68', '#f4f0e4'][i], x = i < 3 ? 190 + i * 130 : 1470 + (i - 3) * 130, y = 940; shad(c, x + 6, y + 48, 66, 14, '40,60,80', 0.5); rr(c, x - 46, y - 34, 92, 82, 14, lg(c, x - 46, 0, x + 46, 0, '#fff', '#dfe6ea', '#a9b8c2')); el(c, x, y - 34, 46, 15, 0, '#eef2f4'); el(c, x, y - 32, 38, 11, 0, f); el(c, x - 10 + 5 * wave(t, 2, i / 6), y - 35, 13, 3, 0, 'rgba(255,255,255,.6)'); }
};

/** Topeng putih kosong diisi warna zon demi zon kemudian luntur semula. */
export const X0879MaskColorFill: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
