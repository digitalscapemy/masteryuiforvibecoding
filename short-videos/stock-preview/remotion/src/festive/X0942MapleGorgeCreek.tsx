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
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };

const MP = (r) => { const p = []; for (let i = 0; i < 11; i++) { const a = -Math.PI / 2 + ((i - 5) / 5.5) * 2.55, l = r * (i % 2 ? [0.5, 0.56, 0.6, 0.56, 0.5][(i - 1) / 2] : [0.5, 0.78, 1, 1, 0.78, 0.5][i / 2] * 1); p.push([Math.cos(a) * l, Math.sin(a) * l]); } p.push([0, r * 0.3]); return p; };

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#f9dfb0', '#f4b882', '#c9745a')); ci(g, 1080, 260, 620, rg(g, 1080, 260, 620, 'rgba(255,250,222,.95)', 'rgba(255,240,200,0)')); const blob = (x, y, r, f) => { for (let i = 0; i < 9; i++) { const a = hs(i, x) * TAU, q = r * 0.6 * hs(x, i); ci(g, x + Math.cos(a) * q, y + Math.sin(a) * q * 0.7, r * (0.4 + 0.3 * hs(i, y)), f); } }; for (let j = 0; j < 4; j++) { const F1 = ['rgba(246,178,110,.5)', 'rgba(236,126,74,.5)', 'rgba(214,74,50,.5)', 'rgba(160,36,42,.55)'][j]; for (const s of [-1, 1]) { const e = 250 + j * -150, p = []; for (let y = -20; y <= 1100; y += 30) p.push([s < 0 ? 640 - j * 130 + 70 * Math.sin(y * 0.006 + j) - y * 0.05 : 1480 + j * 110 + 70 * Math.sin(y * 0.005 + j * 2) + y * 0.03, y]); pl(g, [...p, s < 0 ? [-20, 1100] : [W + 20, 1100], s < 0 ? [-20, -20] : [W + 20, -20]], ['rgba(190,140,120,.35)', 'rgba(140,92,92,.4)', 'rgba(96,62,72,.5)', 'rgba(60,40,54,.65)'][j]); for (let i = 0; i < 9; i++) blob(s < 0 ? 560 - j * 120 - 130 * hs(i, j) : 1520 + j * 90 + 150 * hs(i, j + 4), 30 + i * 70 + 40 * hs(j, i), 90 + 30 * hs(i, 9), F1); } } });
const B0 = (y) => 960 + 70 * Math.sin(y * 0.0055 + 1), WD = (y) => 130 + (y - 560) * 1.35, pL = [], pR = []; for (let y = 560; y <= 1100; y += 15) { pL.push([B0(y) - WD(y), y]); pR.push([B0(y) + WD(y), y]); } pl(c, [...pL, ...[...pR].reverse()], lg(c, 0, 560, 0, 1080, '#f4d9b0', '#6fb0a9', '#2f7a80', '#174f5c')); c.save(); c.beginPath(); [...pL, ...[...pR].reverse()].forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.clip();
const DP = (k) => 560 + 540 * k ** 2; for (let i = 0; i < 120; i++) { const k = fr(hs(i, 1) + t * (1 + (i % 2))), y = DP(k), u = (hs(i, 2) - 0.5) * 2, x = B0(y) + u * WD(y) + 10 * wave(t, 2, hs(i, 3)), w = (12 + 60 * hs(i, 4)) * (0.2 + k * 1.3); op(c, Math.sin(k * Math.PI) * 0.75, () => cu(c, [[x - w, y], [x - w * 0.3, y - 5 * k], [x + w * 0.3, y - 4 * k], [x + w, y + 2]], null, i % 3 ? '#e9f6ee' : '#f9c99a', 1.5 + 5 * k)); } c.restore();
const RK = [[690, 830, 110], [1290, 760, 84], [1040, 690, 46], [480, 1010, 190], [1500, 980, 200], [900, 950, 74], [820, 660, 40], [1180, 900, 60]].sort((a, b) => a[1] - b[1]); const LV = Array.from({length: 26}, (_, i) => { const k = fr(hs(i, 21) + t), y = DP(k); let x = B0(y) + (hs(i, 22) - 0.5) * 1.6 * WD(y); for (const [rx, ry, r] of RK) { const d = y - (ry + r * 0.3), q = Math.exp(-((d / (r * 1.2)) ** 2)); if (Math.abs(x - rx) < r * 1.25) x = mx(x, rx + (x > rx ? 1 : -1) * r * 1.3, q); } return {x, y, k, i}; }); const all = [...RK.map((q) => ({y: q[1] + q[2] * 0.3, q})), ...LV]; all.sort((a, b) => a.y - b.y); for (const o of all) { if (o.q) { const [x, y, r] = o.q; for (let e = 0; e < 3; e++) { const u = fr(e / 3 + t * 3); op(c, 0.75 * (1 - u), () => el(c, x, y + r * 0.34, r * (1.05 + 0.4 * u), r * (0.34 + 0.16 * u), 0, null, '#f4fbf4', 5 * (1 - u) + 1)); } pl(c, [[x - r, y + r * 0.34], [x - r * 0.9, y - r * 0.2], [x - r * 0.4, y - r * 0.62], [x + r * 0.3, y - r * 0.6], [x + r * 0.86, y - r * 0.14], [x + r, y + r * 0.36], [x, y + r * 0.5]], lg(c, x - r, y - r, x + r, y + r, '#8a7a80', '#5b4a58', '#33293a')); pl(c, [[x - r * 0.9, y - r * 0.2], [x - r * 0.4, y - r * 0.62], [x + r * 0.3, y - r * 0.6], [x + r * 0.1, y - r * 0.34], [x - r * 0.4, y - r * 0.28]], 'rgba(132,160,92,.75)'); pl(c, [[x + r * 0.3, y - r * 0.6], [x + r * 0.86, y - r * 0.14], [x + r * 0.3, y - r * 0.1]], 'rgba(255,226,190,.16)'); } else { const s = (9 + 30 * o.k), a = TAU * (o.i * 0.37 + t * (o.i % 2 ? 1 : -1)); op(c, sm(0, 0.12, o.k) * (1 - sm(0.94, 1, o.k)), () => { tr(c, o.x + 4, o.y + 7, a, 1, 0.62, () => pl(c, MP(s), 'rgba(10,40,48,.35)')); tr(c, o.x, o.y, 0, 1, 0.66, () => { c.rotate(a); pl(c, MP(s), ['#d8321f', '#ef6a2c', '#b81f24', '#f6a13a'][o.i % 4]); ln(c, 0, s * 0.3, 0, s * 0.85, '#7a1a18', 2.5); for (const e of [-1, 0, 1]) ln(c, 0, s * 0.24, e * s * 0.5, -s * 0.56 + Math.abs(e) * s * 0.3, 'rgba(255,230,190,.45)', 1.6); }); }); } }
for (let i = 0; i < 15; i++) { const q = fr(hs(i, 31) + t), x = 300 + 1350 * hs(i, 32) + 90 * Math.sin(q * 7 + i), y = -50 + q * 1000, s = 15 + 16 * hs(i, 33); op(c, 1 - sm(0.8, 1, q), () => tr(c, x, y, q * 12 + i, 1, 0.35 + 0.65 * Math.abs(Math.cos(q * 20 + i)), () => pl(c, MP(s), ['#d8321f', '#ef6a2c', '#f6a13a'][i % 3]))); }
};

/** Anak sungai di ngarai luruh membawa daun maple merah melalui batu. */
export const X0942MapleGorgeCreek: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
