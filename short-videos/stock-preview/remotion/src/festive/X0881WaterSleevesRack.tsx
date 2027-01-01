// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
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
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, '#fbf6ef'); for (let i = 0; i < 34; i++) { const x = hs(i, 1) * W, y = hs(i, 2) * H, r = 120 + 240 * hs(i, 3); ci(g, x, y, r, rg(g, x, y, r, ['rgba(246,190,200,', 'rgba(190,214,236,', 'rgba(250,226,190,'][i % 3] + '.2)', [0.85, ['rgba(246,190,200,', 'rgba(190,214,236,', 'rgba(250,226,190,'][i % 3] + '.13)'], 'rgba(255,255,255,0)')); } spk(g, 12000, 4, '#9a8a78', 0.12, 2.4); });
shad(c, 960, 1000, 330, 30, '120,90,90', 0.4);
const sl = (s) => { const N = 150, F = []; for (let i = 0; i <= N; i++) { const k = i / N, q = TAU * (k * 1.9 - 2 * t + (s > 0 ? 0 : 0.5)), g0 = sm(0, 0.25, k), x = 960 + s * (290 + k * 430 + g0 * 120 * Math.cos(q)), y = 420 + 260 * k * k - 90 * Math.sin(k * Math.PI) + g0 * (105 + 30 * k) * Math.sin(q), z = Math.cos(q + 0.9), w = mx(72, 46, k) * (0.45 + 0.55 * Math.abs(Math.sin(q * 0.5 + 0.6))); F.push([x, y, z, w, q]); } const B = []; for (let i = 0; i < N; i++) { const a = F[i], b = F[i + 1], t0 = Math.atan2(b[1] - a[1], b[0] - a[0]), nx = -Math.sin(t0) * 0.35, ny = Math.cos(t0) * 0.35 + 0.72; B.push({z: a[2], i, p: [[a[0] - nx * a[3], a[1] - ny * a[3]], [b[0] - nx * b[3], b[1] - ny * b[3]], [b[0] + nx * b[3], b[1] + ny * b[3]], [a[0] + nx * a[3], a[1] + ny * a[3]]]}); } for (const e of B) { const l = 0.5 + 0.5 * e.z; c.fillStyle = mc('#c3cde2', '#ffffff', 0.3 + 0.7 * l); c.beginPath(); e.p.forEach((p, j) => (j ? c.lineTo(...p) : c.moveTo(...p))); c.closePath(); c.fill(); c.strokeStyle = mc('#c3cde2', '#ffffff', 0.3 + 0.7 * l); c.lineWidth = 1.4; c.stroke(); } for (const m of [0, 3]) { const p = B.filter((e) => e.i % 3 === 0).map((e) => e.p[m]); cu(c, p, null, 'rgba(120,135,175,.6)', 3); } };
ln(c, 960, 150, 960, 990, '#7d5138', 17); ln(c, 956, 150, 956, 990, 'rgba(255,225,190,.4)', 4); for (const s of [-1, 1]) cu(c, [[960, 930], [960 + s * 90, 950], [960 + s * 160, 1002]], null, '#7d5138', 16); ci(c, 960, 142, 17, '#a8704c');
sl(-1); sl(1); const sw = 7 * wave(t, 2);
const robe = () => { c.beginPath(); c.moveTo(900, 206); c.bezierCurveTo(800, 220, 720, 300, 640, 360); c.lineTo(648, 500); c.bezierCurveTo(740, 470, 780, 450, 806, 440); c.bezierCurveTo(800, 620, 770, 800, 720 + sw, 930); c.quadraticCurveTo(960, 985, 1200 + sw, 930); c.bezierCurveTo(1150, 800, 1120, 620, 1114, 440); c.bezierCurveTo(1140, 450, 1180, 470, 1272, 500); c.lineTo(1280, 360); c.bezierCurveTo(1200, 300, 1120, 220, 1020, 206); c.quadraticCurveTo(960, 250, 900, 206); c.closePath(); }; robe(); c.fillStyle = lg(c, 640, 200, 1280, 960, '#f8b8c6', '#ee8fa6', '#e46f90'); c.fill(); c.save(); c.clip(); for (let i = 0; i < 9; i++) { const x = 770 + i * 46; cu(c, [[960 + (x - 960) * 0.35, 430], [960 + (x - 960) * 0.75, 650], [x + sw * 1.2, 960]], null, i % 2 ? 'rgba(160,40,80,.17)' : 'rgba(255,255,255,.26)', 20); } for (let i = 0; i < 26; i++) ci(c, 640 + 640 * hs(i, 1), 220 + 740 * hs(i, 2), 40 + 60 * hs(i, 3), `rgba(255,255,255,${0.11 * hs(i, 4)})`); pl(c, [[640, 340], [700, 320], [712, 520], [640, 520]], '#3f7fa8'); pl(c, [[1280, 340], [1220, 320], [1208, 520], [1280, 520]], '#3f7fa8'); pl(c, [[700, 890], [1230, 890], [1240, 1000], [690, 1000]], '#3f7fa8'); for (let i = 0; i < 8; i++) ruyi(c, 738 + i * 64 + sw, 930 + 12 * Math.sin((i / 7) * Math.PI), 0.25, '#fbe6b8', '#3f7fa8', 3); c.restore();
pl(c, [[890, 208], [930, 222], [1010, 560], [974, 560]], '#fbf3e4', 'rgba(150,80,90,.4)', 2); pl(c, [[1030, 208], [990, 222], [910, 560], [946, 560]], '#fff', 'rgba(150,80,90,.4)', 2); rr(c, 842, 540, 236, 46, 10, '#3f7fa8'); for (let i = 0; i < 5; i++) blos(c, 874 + i * 43, 563, 14, 0.3, '#fbe6b8', '#ee8fa6'); for (const [x, y, r] of [[850, 690, 46], [1070, 720, 50], [880, 820, 34], [1040, 830, 36], [770, 380, 30], [1150, 380, 30]]) { for (let q = 0; q < 2; q++) el(c, x + (q ? 1 : -1) * r * 1.1, y + r * 0.5, r * 0.55, r * 0.22, q ? 0.5 : -0.5, '#6fae9a'); blos(c, x, y, r, x, '#fff1ee', '#f2c04c', 6); blos(c, x, y, r * 0.6, x + 0.5, '#f8c3cc', '#f2c04c', 6); } robe(); c.strokeStyle = 'rgba(150,50,80,.45)'; c.lineWidth = 3; c.stroke(); cu(c, [[905, 585], [896 + sw, 700], [912 + sw * 1.6, 830]], null, '#3f7fa8', 12); cu(c, [[925, 585], [936 + sw, 690], [926 + sw * 1.4, 790]], null, '#5b9ac0', 12);
};

/** Jubah opera di rak, lengan sutera putih panjang terbang membentuk gelung. */
export const X0881WaterSleevesRack: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
