// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });
/** Titik contoh pada lengkung Bezier. */
const bz = (a, b, d, e, n = 24) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((q) => v * v * v * a[q] + 3 * v * v * u * b[q] + 3 * v * u * u * d[q] + u * u * u * e[q]); });



const draw = (c, t) => {
const B1 = '#17348a', B2 = '#3c62c2', B3 = '#8da8e6'; st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, W, H, '#fbfcfe', '#eef2f9', '#e2e8f3')); pl(g, [[200, 0], [620, 0], [180, 1080], [-240, 1080]], 'rgba(255,255,255,.7)'); ci(g, 430, 300, 92, null, B2, 5); for (let i = 0; i < 9; i++) ln(g, 350, 262 + i * 11, 510, 262 + i * 11, 'rgba(60,98,194,.0)', 1); for (let j = 0; j < 3; j++) { const p = []; for (let x = -10; x <= W; x += 10) p.push([x, 860 + j * 30 - 190 * Math.abs(Math.sin(x * 0.0042 + j * 1.6)) ** 1.7]); pl(g, [...p, [W, H], [0, H]], lg(g, 0, 650, 0, 930, ['rgba(141,168,230,.5)', 'rgba(60,98,194,.42)', 'rgba(23,52,138,.42)'][j], 'rgba(255,255,255,0)')); cu(g, p, null, [B3, B2, B1][j], 3.5); } });
for (const [x, y, s, f] of [[340, 480, 1, 1], [700, 190, 0.8, -1]]) { const q = 30 * wave(t, 1, x); ruyi(c, x + q, y, s, 'rgba(255,255,255,.7)', B2, 4.5, f); ruyi(c, x + q, y, s, null, null); }
for (let j = 0; j < 3; j++) for (let i = -1; i < 20; i++) { const x = i * 110 + (j % 2) * 55 + fr(t) * 110 * (j % 2 ? 1 : -1), y = 985 + j * 42; for (let k = 0; k < 4; k++) ci(c, x, y + 30, 58 - k * 14, k ? null : '#f6f9fe', [B1, B2, B3, B2][k], 3.5); }
const A = 0.008 * wave(t, 1), trunk = [[1990, 1090], [1800, 900], [1740, 700], [1560, 610], [1380, 640], [1150, 590], [960, 610]]; cu(c, trunk, null, B1, 62); cu(c, trunk.map(([x, y]) => [x - 4, y - 7]), null, B2, 40); cu(c, trunk.map(([x, y]) => [x - 7, y - 14]), null, B3, 12); cu(c, [[1740, 700], [1690, 480], [1740, 300], [1660, 170]], null, B1, 34); cu(c, [[1740, 690], [1686, 480], [1736, 300], [1656, 172]], null, B2, 17); cu(c, [[1560, 612], [1500, 520], [1410, 470]], null, B1, 20); for (let i = 0; i < 20; i++) { const k = i / 20, x = mx(1900, 1010, k), y = k < 0.3 ? mx(1000, 640, k / 0.3) : 622 - 16 * Math.sin(k * 9); ci(c, x, y, 9, null, B1, 3); }
const tuft = (x, y, r, p) => { const s = 0.07 * wave(t, 2, p); for (let i = 0; i < 30; i++) { const a = Math.PI + (i / 29) * Math.PI + s * Math.sin(i), l = r * (0.86 + 0.14 * hs(i, x)); ln(c, x, y, x + Math.cos(a) * l, y + Math.sin(a) * l * 0.66, i % 3 ? B1 : B2, 3); } for (let i = 0; i < 9; i++) ln(c, x, y, x + Math.cos(i * 0.4) * r * 0.5, y + 12 * hs(i, 2), B1, 2.6); ci(c, x, y, 7, B1); }; [[960, 590, 92, 0], [1090, 560, 84, 0.2], [1040, 650, 74, 0.5], [1410, 455, 96, 0.1], [1500, 500, 80, 0.4], [1660, 160, 104, 0.3], [1760, 250, 96, 0.7], [1600, 260, 80, 0.9], [1840, 500, 96, 0.6], [1720, 420, 84, 0.25], [1870, 690, 88, 0.8]].forEach(([x, y, r, p]) => tuft(x + 5 * wave(t, 1, p), y, r, p));
const pr = 0.5 - 0.5 * Math.cos(TAU * t), nb = 0.06 * wave(t, 8) * sm(0.55, 0.9, pr); tr(c, 1250, 606, 0, 1.12, 1.12, () => { for (const [x, k] of [[-10, 0], [20, 1]]) { ln(c, x, -130, x + (k ? 8 : -4), -62, B1, 6); ln(c, x + (k ? 8 : -4), -62, x + 2, 0, B1, 5); for (const e of [-16, 2, 20]) ln(c, x + 2, 0, x + 2 + e, 6, B1, 4); } c.beginPath(); c.moveTo(74, -208); c.bezierCurveTo(40, -250, -50, -226, -118, -156); c.bezierCurveTo(-60, -112, 30, -112, 72, -150); c.closePath(); fs(c, '#fbfcfe', B1, 4); for (let r = 0; r < 4; r++) for (let i = 0; i < 6 - r; i++) { c.beginPath(); c.arc(28 - i * 24 - r * 6, -196 + r * 17 + i * 5, 15, 0.1, 2.6); c.strokeStyle = B2; c.lineWidth = 2.6; c.stroke(); } for (let i = 0; i < 8; i++) { const l = 1 - i * 0.05; cu(c, [[-40 - i * 4, -160 + i * 5], [-110 * l, -142 + i * 9], [-164 * l + i * 3, -96 + i * 9 + 3 * wave(t, 2, i * 0.05)]], null, i % 2 ? B1 : B2, 11); } const N = [[66, -184], [mx(140, 120, pr), mx(-246, -262, pr)], [mx(60, 40, pr), mx(-320, -318, pr)], [mx(104, -24, pr), mx(-400, -228, pr)]], nk = bz(...N, 20); cu(c, nk, null, B1, 25); cu(c, nk, null, '#fbfcfe', 18); cu(c, nk.slice(5, 17), null, B2, 15); const [hx2, hy] = N[3]; tr(c, hx2, hy, mx(0.05, 2.1, pr) + nb, 1, 1, () => { el(c, 6, 0, 20, 14, 0, '#fbfcfe', B1, 3); el(c, 4, -9, 12, 6, 0, B1); pl(c, [[22, -6], [76, 1], [22, 6]], B2, B1, 2); ci(c, 12, -2, 3, B1); }); });
};

/** Bangau membelai bulu pada pohon pain, gaya porselin biru putih. */
export const X0903CraneNestPine: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
