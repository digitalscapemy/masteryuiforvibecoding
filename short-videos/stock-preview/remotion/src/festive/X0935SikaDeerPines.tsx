// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hd = (t, a, b, d, e) => sm(a, b, t) * (1 - sm(d, e, t));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Titik contoh pada lengkung Bezier. */
const bz = (a, b, d, e, n = 24) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((q) => v * v * v * a[q] + 3 * v * v * u * b[q] + 3 * v * u * u * d[q] + u * u * u * e[q]); });



const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, 0, H, '#e9dca8', '#f6ecc4', '#dfe0b0')); ci(c, 1240, 380, 760, rg(c, 1240, 380, 760, 'rgba(255,250,214,.95)', 'rgba(255,240,180,0)'));
const TRK = (key, n, w, f, sd, y0) => st(c, key, (g) => { for (let i = 0; i < n; i++) { const x = ((i + 0.15 + 0.7 * hs(i, sd)) / n) * W, ww = w * (0.6 + 0.7 * hs(sd, i)), ln2 = 26 * (hs(i, sd + 1) - 0.5); if (sd === 15 && x > 640 && x < 1500) continue; if (sd === 8 && x > 1060 && x < 1330) continue; pl(g, [[x - ww / 2, -10], [x + ww / 2, -10], [x + ww * 0.62 + ln2, y0], [x + ww * 1.0 + ln2, y0 + 20], [x - ww * 1.0 + ln2, y0 + 20], [x - ww * 0.62 + ln2, y0]], f); for (let q = 0; q < 6; q++) { const y = 20 + 380 * hs(q, i + sd), s = q % 2 ? 1 : -1, L = ww * (1.8 + 2.2 * hs(i, q)); ln(g, x, y, x + s * L, y - L * 0.16, f, ww * 0.13); for (let e = 0; e < 3; e++) el(g, x + s * L * (0.5 + e * 0.25), y - L * 0.16 - 3, L * 0.3, L * 0.07, -s * 0.12, f); } } const p = []; for (let x = 0; x <= W; x += 20) p.push([x, y0 - 14 * Math.sin(x * 0.008 + sd) + 8]); pl(g, [...p, [W, H], [0, H]], f); });
const mist = (y, a, r, d, n = 4) => { for (let i = 0; i < n; i++) { const q = fr(i / n + 0.08 * hs(i, y) + d * t); tr(c, -r + q * (W + 2 * r), y + 50 * (hs(i, 3) - 0.5), 0, 1, 0.26, () => ci(c, 0, 0, r, rg(c, 0, 0, r, `rgba(255,248,214,${a})`, 'rgba(255,248,214,0)'))); } };
TRK('a', 17, 24, '#d3cf96', 3, 760); mist(700, 0.75, 560, 1); for (let i = 0; i < 5; i++) op(c, 0.42 + 0.22 * wave(t, 1, i * 0.21), () => pl(c, [[1120 + i * 90, -20], [1190 + i * 100, -20], [820 + i * 190, 1000], [620 + i * 180, 1000]], lg(c, 0, 0, 0, 1000, 'rgba(255,250,210,.7)', 'rgba(255,250,210,0)'))); TRK('b', 11, 42, '#a8ae74', 8, 830); mist(800, 0.65, 600, -1);
const up = 1 - hd(t, 0.2, 0.38, 0.62, 0.8), X = 1010, ea = 0.3 * pulse(t, 0.44, 0.012) + 0.3 * pulse(t, 0.56, 0.012), D = '#7a5426', D2 = '#5b3c1a', gz = (1 - up) * Math.sin(TAU * 6 * t) * 6; tr(c, X, 892, 0, 1.24, 1.24, () => { for (const [x, k, f] of [[-118, 0.3, D2], [66, -0.1, D2], [-86, 0, D], [96, 0.1, D]]) { cu(c, [[x, -178], [x + (x < 0 ? -20 : 4), -96], [x + (x < 0 ? 4 : 2), -50], [x, -4]], null, f, 21); ln(c, x + 1, -92, x, -4, f, 12); pl(c, [[x - 9, -10], [x + 9, -10], [x + 13, 4], [x - 9, 4]], '#2f1f10'); } c.beginPath(); c.moveTo(-148, -210); c.bezierCurveTo(-110, -262, 20, -236, 110, -254); c.bezierCurveTo(150, -230, 146, -150, 100, -140); c.bezierCurveTo(20, -116, -60, -128, -120, -132); c.bezierCurveTo(-160, -140, -164, -184, -148, -210); c.closePath(); c.fillStyle = lg(c, 0, -262, 0, -120, '#b5803e', D, '#c99a5c'); c.fill(); for (let i = 0; i < 26; i++) { const x = -124 + i * 9.4 + 3 * hs(i, 1), y = -228 + 62 * hs(i, 2) ; ci(c, x, y, 5 + 2 * hs(i, 3), '#fbecc6'); } pa(c, `M-146 -206 Q-176 ${-190 + 10 * wave(t, 4)} -166 -164 Q-150 -170 -140 -186 Z`, '#fbecc6'); const H0 = [mx(232, 176, up), mx(-22 + gz, -392, up)], N = bz([94, -214], [mx(170, 150, up), mx(-190, -260, up)], [mx(200, 150, up), mx(-110, -330, up)], H0, 14); for (let i = 1; i < 15; i++) ln(c, ...N[i - 1], ...N[i], D, mx(74, 33, i / 14)); tr(c, H0[0], H0[1], mx(1.05, 0.14, up), 1, 1, () => { for (const s of [1, 0]) { c.save(); c.translate(-6, -16); c.rotate(-0.5 - s * 0.34 - mx(0.5, 0, up)); const B = '#4b3216'; cu(c, [[0, 0], [-16, -52], [4, -104], [-10, -150]], null, B, 10); cu(c, [[-10, -36], [24, -62], [34, -92]], null, B, 8); cu(c, [[-2, -84], [-34, -108], [-40, -138]], null, B, 7); c.restore(); } for (const s of [0, 1]) tr(c, -14, -10, -1.9 + s * 0.5 + (s ? ea : -ea * 0.4), 1, 1, () => { el(c, 30, 0, 32, 12, 0, s ? D : D2); el(c, 30, 1, 22, 6, 0, '#e0b27e'); }); pa(c, 'M-24 -20 C0 -34 30 -26 52 -10 C72 -2 80 8 76 18 C60 28 20 26 -14 20 C-30 8 -34 -8 -24 -20 Z', D); pa(c, 'M44 10 C60 6 78 8 76 18 C64 26 50 24 40 20 Z', '#f6e2b8'); ci(c, 74, 6, 5.5, '#20140a'); el(c, 18, -8, 6, 6 * (1 - 0.9 * pulse(t, 0.5, 0.01)) + 0.5, 0, '#1a1008'); ci(c, 20, -10, 1.8, '#fff'); }); });
mist(900, 0.5, 520, 1); TRK('c', 5, 92, '#4b5c3a', 15, 980); for (let i = 0; i < 26; i++) { const q = fr(hs(i, 31) + t), x = hs(i, 32) * W + 40 * wave(t, 1, hs(i, 33)); op(c, Math.sin(q * Math.PI) * 0.85, () => ci(c, x, 1000 - q * 800, 2 + 4 * hs(i, 34), '#fffbd6')); } for (let i = 0; i < 46; i++) { const x = hs(i, 41) * W, h = 46 + 80 * hs(i, 42), s = 14 * wave(t, 2, hs(i, 43)); cu(c, [[x, 1090], [x + s * 0.3, 1040 - h * 0.4], [x + s + 24 * (hs(i, 44) - 0.5), 1040 - h]], null, ['#33452a', '#43593a', '#2a3a24'][i % 3], 6); }
};

/** Rusa totol mengangkat kepala antara batang pain dalam kabus subuh. */
export const X0935SikaDeerPines: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
