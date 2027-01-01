// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const fr = (x) => ((x % 1) + 1) % 1;
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });
/** Badan ikan sepanjang laluan f(s)->[x,y]; prof(k) separuh lebar. Pulang {L, R, M, a} untuk hiasan. */
const body = (f, s0, len, wf, n = 26) => { const M = [], A = [], L = [], R = []; for (let i = 0; i <= n; i++) M.push(f(s0 - (len * i) / n)); for (let i = 0; i <= n; i++) { const p = M[Math.max(0, i - 1)], q = M[Math.min(n, i + 1)], a = Math.atan2(p[1] - q[1], p[0] - q[0]), w = wf(i / n); A.push(a); L.push([M[i][0] + Math.sin(a) * w, M[i][1] - Math.cos(a) * w]); R.push([M[i][0] - Math.sin(a) * w, M[i][1] + Math.cos(a) * w]); } return {M, A, L, R, o: [...L, ...[...R].reverse()]}; };



const draw = (c, t) => {
re(c, 0, 0, W, H, '#f4ead6'); ci(c, 960, 540, 470, '#e9dabb'); for (let i = 0; i < 4; i++) { const q = fr(i / 4 + t); op(c, Math.sin(q * Math.PI) * 0.7, () => ci(c, 960, 540, 200 + 420 * q, null, '#d3bd92', 5)); }
const fish = (ph, A, B0, D) => { const f = (s) => { const a = s, r = 268 + 10 * Math.sin(a * 5 - TAU * 6 * t + ph); return [960 + Math.cos(a) * r, 540 + Math.sin(a) * r]; }, s0 = TAU * t * 1 + ph, draw = (dx, dy, mono) => { const F = (x) => mono ?? x; c.save(); c.translate(dx, dy); const b = body(f, s0, 1.75, (k) => 78 * Math.sin(Math.PI * (0.13 + 0.85 * k ** 0.9)) ** 0.8 * (1 - 0.5 * k) + 1, 40), pt = (i, w) => [b.M[i][0] + Math.sin(b.A[i]) * w, b.M[i][1] - Math.cos(b.A[i]) * w], fin = (i, m, l, w) => { const [x, y] = pt(i, m * 40), a = b.A[i] + Math.PI - m * (0.85 + 0.2 * Math.sin(TAU * 6 * t + ph + m)), e = [x + Math.cos(a) * l, y + Math.sin(a) * l], n = a + Math.PI / 2; pa(c, `M${x} ${y} Q${x + Math.cos(a) * l * 0.5 + Math.cos(n) * w * m} ${y + Math.sin(a) * l * 0.5 + Math.sin(n) * w * m} ${e[0]} ${e[1]} Q${x + Math.cos(a) * l * 0.5 - Math.cos(n) * w * m * 0.7} ${y + Math.sin(a) * l * 0.5 - Math.sin(n) * w * m * 0.7} ${pt(Math.min(40, i + 4), m * 36).join(' ')} Z`, F(B0)); if (!mono) for (let q = -1; q < 2; q++) ln(c, x, y, x + Math.cos(a + q * 0.18) * l * 0.76, y + Math.sin(a + q * 0.18) * l * 0.76, A, 3); }; fin(9, 1, 150, 54); fin(9, -1, 150, 54); fin(22, 1, 82, 30); fin(22, -1, 82, 30); const T = b.M[40], ta = b.A[38] + Math.PI + 0.35 * Math.sin(TAU * 6 * t + ph - 2); for (const m of [-1, 0, 1]) { const a = ta + m * 0.42, l = m ? 190 : 120, e = [T[0] + Math.cos(a) * l, T[1] + Math.sin(a) * l]; pa(c, `M${b.M[37].join(' ')} Q${T[0] + Math.cos(a - 0.3) * l * 0.55} ${T[1] + Math.sin(a - 0.3) * l * 0.55} ${e.join(' ')} Q${T[0] + Math.cos(a + 0.3) * l * 0.55} ${T[1] + Math.sin(a + 0.3) * l * 0.55} ${b.M[37].join(' ')}`, F(B0)); } cu(c, b.o, F(A), null, 0, true); if (!mono) { c.save(); c.clip(); for (const [i, w, r] of D) { const [x, y] = pt(i, w); el(c, x, y, r, r * 0.72, b.A[i] + 0.4, B0); } for (let i = 11; i < 34; i += 2) for (const w of [-44, -22, 0, 22, 44]) { const [x, y] = pt(i, w * (1 - i / 60)); c.beginPath(); c.arc(x, y, 13, b.A[i] + Math.PI - 1.1, b.A[i] + Math.PI + 1.1); c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 3; c.stroke(); } c.restore(); cu(c, [10, 15, 20, 25, 29].map((i) => pt(i, 7 * Math.sin(i))), null, B0, 11); for (const m of [-1, 1]) { ci(c, ...pt(4, m * 31), 9, '#f4ead6'); ci(c, ...pt(4, m * 32), 5, '#1b1a20'); const [x, y] = pt(0, m * 15), a = b.A[0] + m * 0.9; cu(c, [[x, y], [x + Math.cos(a) * 26, y + Math.sin(a) * 26], [x + Math.cos(a + m * 0.9) * 42, y + Math.sin(a + m * 0.9) * 42]], null, A, 5); } } c.restore(); }; draw(16, 24, 'rgba(110,80,40,.2)'); draw(0, 0); };
fish(0, '#d3302a', '#f7e3c8', [[6, 18, 30], [16, -20, 40], [27, 14, 34]]); fish(Math.PI, '#1f1e26', '#e9ddc8', [[7, -16, 26], [18, 20, 38], [28, -10, 30]]);
for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU - TAU * t / 1, r = 458; tr(c, 960 + Math.cos(a) * r, 540 + Math.sin(a) * r, a + Math.PI / 2, 1, 1, () => ruyi(c, 0, 0, 0.3, i % 2 ? '#d3302a' : '#1f1e26', '#f4ead6', 2)); }
};

/** Dua koi merah dan hitam berenang mengejar membentuk bulatan seimbang. */
export const X0907KoiCirclePair: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
