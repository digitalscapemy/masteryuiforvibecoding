// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const cp = (c, shape, fn) => { c.save(); c.beginPath(); shape(); c.clip(); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Badan ikan sepanjang laluan f(s)->[x,y]; prof(k) separuh lebar. Pulang {L, R, M, a} untuk hiasan. */
const body = (f, s0, len, wf, n = 26) => { const M = [], A = [], L = [], R = []; for (let i = 0; i <= n; i++) M.push(f(s0 - (len * i) / n)); for (let i = 0; i <= n; i++) { const p = M[Math.max(0, i - 1)], q = M[Math.min(n, i + 1)], a = Math.atan2(p[1] - q[1], p[0] - q[0]), w = wf(i / n); A.push(a); L.push([M[i][0] + Math.sin(a) * w, M[i][1] - Math.cos(a) * w]); R.push([M[i][0] - Math.sin(a) * w, M[i][1] + Math.cos(a) * w]); } return {M, A, L, R, o: [...L, ...[...R].reverse()]}; };



const draw = (c, t) => {
const INK = '#16294a'; re(c, 0, 0, W, H, lg(c, 0, 0, 0, H, '#f3e2bd', '#f6edd6')); ci(c, 1560, 250, 110, '#e2583a');
st(c, 'rock', (g) => { const R0 = (p, f) => { pl(g, p, f, INK, 6); }; R0([[-20, 0], [330, 0], [390, 160], [350, 340], [430, 520], [380, 760], [460, 1100], [-20, 1100]], '#4f6b5c'); R0([[-20, 240], [190, 300], [260, 520], [200, 760], [290, 1100], [-20, 1100]], '#37504a'); R0([[1010, 0], [1230, 0], [1290, 180], [1240, 360], [1350, 560], [1300, 800], [1420, 1100], [960, 1100], [1010, 760], [960, 500], [1030, 260]], '#4f6b5c'); R0([[1160, 420], [1350, 560], [1300, 800], [1420, 1100], [1120, 1100], [1150, 780]], '#37504a'); for (let i = 0; i < 46; i++) { const l = i % 2, x = l ? 1040 + 260 * hs(i, 1) : 20 + 320 * hs(i, 1), y = 40 + 1000 * hs(i, 2); cu(g, [[x, y], [x + 18, y + 40], [x + 8, y + 90 + 50 * hs(i, 3)]], null, 'rgba(18,36,54,.5)', 4); } for (const [x, y] of [[1270, 170], [1340, 540], [330, 330], [400, 500]]) for (let i = 0; i < 9; i++) el(g, x + (i - 4) * 22, y - 20 * hs(i, x), 30, 15, 0, ['#7d9a5c', '#5f8048'][i % 2], INK, 2.5); });
cp(c, () => { c.moveTo(330, -10); c.lineTo(1030, -10); c.lineTo(1030, 260); c.lineTo(965, 500); c.lineTo(1008, 760); c.lineTo(960, 1100); c.lineTo(455, 1100); c.lineTo(378, 760); c.lineTo(428, 520); c.lineTo(348, 340); c.lineTo(388, 160); c.closePath(); }, () => { re(c, 300, 0, 800, H, '#2f6aa6'); for (let i = 0; i < 30; i++) { const x = 330 + i * 24, w = 5 + 9 * hs(i, 1), p = []; for (let y = -20; y <= 1100; y += 40) p.push([x + 9 * Math.sin(y * 0.012 + i), y]); cu(c, p, null, ['#5f9ccf', '#1f4f88', '#a9d0e6', '#f6f3e6'][i % 4], w); } for (let i = 0; i < 70; i++) { const q = fr(hs(i, 2) + t * (3 + (i % 3))), x = 340 + 680 * hs(i, 3), y = -120 + q * 1320, l = 60 + 130 * hs(i, 4); ln(c, x, y, x + 3, y + l, i % 3 ? '#f6f3e6' : '#a9d0e6', 5 + 5 * hs(i, 5)); } });
const foam = (y, n, r, ph) => { for (let i = 0; i < n; i++) { const x = 300 + (i / (n - 1)) * 840 + 16 * wave(t, 1, i * 0.17 + ph), rr1 = r * (0.7 + 0.5 * hs(i, n)) * (1 + 0.1 * wave(t, 3, i * 0.23)), yy = y + 24 * Math.sin(i * 1.7) + 9 * wave(t, 2, i * 0.3); ci(c, x, yy, rr1, '#f9f6ea', INK, 5); spi(c, x, yy, rr1 * 0.66, 1.4, i % 2 ? 1 : -1, '#5f9ccf', 5, i); } };
const fish = (X, dl, s, f2, V) => { const q = fr(t * 2 + dl), k = cl(q / 0.8), x = X + 150 * (k - 0.5) * V, y = 1120 - 980 * Math.sin(k * Math.PI), vx = 150 * V, vy = -980 * Math.PI * Math.cos(k * Math.PI), a = Math.atan2(vy, vx * 3 + (V > 0 ? 260 : -260)); if (q > 0.8) return; tr(c, x, y, a, s, s * (V > 0 ? 1 : -1), () => { const w = (k2) => 26 * Math.sin(TAU * 4 * q * 1 - k2 * 4) * k2, B = body((u) => [150 + u * 330, w(-u)], 0, 1, (e) => 62 * Math.sin(Math.PI * (0.1 + 0.86 * e)) ** 0.75 * (1 - 0.45 * e), 22); const tl = B.M[22], ta = w(1) * 0.02; for (const m of [-1, 1]) pa(c, `M${tl[0] + 10} ${tl[1]} Q${tl[0] - 60} ${tl[1] + m * 20} ${tl[0] - 120} ${tl[1] + m * 84 + w(1)} Q${tl[0] - 70} ${tl[1] + m * 10} ${tl[0] + 6} ${tl[1]}`, '#f6a04a', INK, 5); pa(c, `M70 -54 Q20 -128 -60 -96 Q-34 -66 -40 -44 Z`, '#f6a04a', INK, 5); pa(c, 'M60 46 Q40 110 -16 112 Q0 70 14 48 Z', '#f6a04a', INK, 5); cu(c, B.o, f2, INK, 6, true); c.save(); c.clip(); pl(c, [[200, 18], [-260, 24], [-260, 90], [200, 90]], '#fdf3dc'); for (let j = -3; j < 4; j++) for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(64 - i * 30 + (j % 2 ? 15 : 0), j * 20 + w(i / 11), 17, -1.3, 1.3); c.strokeStyle = 'rgba(120,40,10,.75)'; c.lineWidth = 3.5; c.stroke(); } c.restore(); cu(c, [[92, -50], [76, 0], [90, 46]], null, INK, 5); ci(c, 118, -16, 12, '#fff', INK, 4); ci(c, 120, -16, 5, INK); cu(c, [[150, 8], [172, 18], [176, 40]], null, INK, 4); cu(c, [[152, -2], [178, -6], [192, 8]], null, INK, 4); }); if (k < 0.3 || k > 0.72) { const e = k < 0.3 ? k / 0.3 : (k - 0.72) / 0.28; for (let i = 0; i < 9; i++) { const b = -2.5 + i * 0.24; op(c, 1 - e, () => ci(c, X + (k < 0.3 ? -70 : 70) * V + Math.cos(b) * 240 * e, 900 + Math.sin(b) * 260 * e + 180 * e * e, 11 * (1 - e * 0.5), '#f9f6ea', INK, 3.5)); } } };
foam(900, 11, 62, 0); fish(620, 0.2, 1.1, '#ef6a2c', 1); fish(800, 0.66, 0.86, '#e8452f', -1); c.drawImage(memo.rock, 0, 0, W, H); foam(985, 12, 74, 0.3); foam(1060, 12, 84, 0.6); for (let i = 0; i < 5; i++) { const q = fr(i / 5 + t); op(c, 0.7, () => { c.fillStyle = '#fffaf0'; rr(c, 1380 + 60 * wave(t, 1, i * 0.2) + i * 30, 620 + i * 74, 420 - i * 30, 22, 11, '#e9d8b0'); }); }
};

/** Ikan kap jingga melompat mengatasi air terjun gaya ukiyo-e. */
export const X0906LeapingCarpFalls: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
