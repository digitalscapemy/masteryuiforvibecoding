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
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Garis yang melukis dirinya: potong polyline pada pecahan k. */
const dr = (c, p, k, s, w) => { if (k <= 0.002) return; let L = 0; const d = p.map((q, i) => (i ? (L += Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1])) : 0)), m = L * Math.min(1, k); c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) { if (d[i] <= m) c.lineTo(p[i][0], p[i][1]); else { const u = (m - d[i - 1]) / (d[i] - d[i - 1] || 1); c.lineTo(mx(p[i - 1][0], p[i][0], u), mx(p[i - 1][1], p[i][1], u)); break; } } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Titik contoh pada lengkung Bezier. */
const bz = (a, b, d, e, n = 24) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((q) => v * v * v * a[q] + 3 * v * v * u * b[q] + 3 * v * u * u * d[q] + u * u * u * e[q]); });
const arcP = (x, y, a, b, t0, t1, n = 30) => Array.from({length: n + 1}, (_, i) => { const q = mx(t0, t1, i / n); return [x + Math.cos(q) * a, y + Math.sin(q) * b]; });

const PTH = [[...bz([700, 560], [640, 470], [560, 430], [520, 330], 20), ...bz([520, 330], [500, 250], [420, 250], [400, 310], 16), ...bz([400, 310], [392, 352], [420, 372], [440, 384], 10), ...bz([440, 384], [400, 480], [420, 640], [560, 720], 24), ...bz([560, 720], [690, 780], [850, 740], [900, 610], 24), ...bz([900, 610], [960, 440], [1010, 300], [1140, 290], 24)], [[400, 306], [352, 322], [396, 344]], bz([432, 262], [416, 200], [450, 190], [462, 236], 10).concat(bz([462, 236], [460, 176], [504, 180], [500, 234], 10), bz([500, 234], [520, 190], [550, 214], [528, 272], 10)), [...bz([412, 366], [384, 400], [396, 430], [420, 420], 10)], arcP(452, 302, 9, 9, 0, TAU * 1.9, 20), [...bz([1140, 290], [1070, 360], [1040, 430], [1010, 500], 16), ...bz([1010, 500], [1100, 400], [1180, 380], [1230, 400], 16), ...bz([1230, 400], [1120, 460], [1060, 540], [1010, 590], 16), ...bz([1010, 590], [1110, 520], [1190, 520], [1220, 560], 16), ...bz([1220, 560], [1110, 590], [1010, 650], [880, 660], 16)], [...bz([600, 540], [680, 500], [800, 520], [860, 590], 18), ...bz([860, 590], [790, 590], [760, 600], [840, 640], 12), ...bz([840, 640], [750, 630], [730, 640], [780, 690], 12), ...bz([780, 690], [690, 670], [600, 620], [600, 540], 16)], ...[0, 1, 2].map((i) => bz([500 + i * 36, 420 + i * 46], [520 + i * 36, 460 + i * 44], [500 + i * 40, 500 + i * 34], [470 + i * 44, 510 + i * 36], 12)), [[620, 742], [614, 850], [560, 880]], [[614, 850], [630, 890]], [[614, 850], [676, 874]], [[740, 748], [748, 850], [694, 884]], [[748, 850], [760, 890]], [[748, 850], [808, 872]], [[690, 752], [690, 1040]]];
const LEN = PTH.map((p) => p.reduce((s, q, i) => s + (i ? Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0), 0)), TOT = LEN.reduce((a, b) => a + b, 0);

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, W, H, '#fbfaf7', '#eeebe5', '#e0dcd5')); for (let i = 0; i < 22; i++) { let x = hs(i, 1) * W, y = hs(i, 2) * H, a = 0.5 + hs(i, 3) * 0.9; const p = [[x, y]]; for (let q = 0; q < 16; q++) { a += (hs(i, q + 9) - 0.5) * 0.9; x += Math.cos(a) * 54; y += Math.sin(a) * 54; p.push([x, y]); } cu(g, p, null, `rgba(140,140,146,${0.1 + 0.16 * hs(i, 4)})`, 2 + 11 * hs(i, 5) ** 2); } });
t = fr(t + 0.74); const k = sm(0.02, 0.62, t), D = k * TOT, out = sm(0.84, 0.96, t); let acc = 0, tip = PTH[0][0]; const lift = out * out; op(c, 1 - sm(0.5, 1, out), () => { c.save(); c.translate(0, -lift * 260); const S = (f, w, dx, dy) => { let a = 0; PTH.forEach((p, i) => { const q = cl((D - a) / LEN[i]); if (q > 0) dr(c, p.map(([x, y]) => [x + dx, y + dy]), q, f, i === PTH.length - 1 ? w * 1.3 : w); a += LEN[i]; }); }; S('rgba(90,50,10,.28)', 19, 7 + lift * 60, 10 + lift * 90); S('#8f4a08', 19, 0, 0); S('#d9861a', 15, 0, -1); S('#f7bb4a', 8, -1, -3); S('rgba(255,248,220,.9)', 2.6, -3, -6); c.restore(); });
PTH.forEach((p, i) => { const q = cl((D - acc) / LEN[i]); if (q > 0 && q < 1) { let L = 0; for (let j = 1; j < p.length; j++) { const e = Math.hypot(p[j][0] - p[j - 1][0], p[j][1] - p[j - 1][1]); if (L + e >= q * LEN[i]) { const u = (q * LEN[i] - L) / e; tip = [mx(p[j - 1][0], p[j][0], u), mx(p[j - 1][1], p[j][1], u)]; break; } L += e; } } acc += LEN[i]; if (q >= 1) tip = p[p.length - 1]; });
const aw = 1 - sm(0, 0.03, t) + sm(0.64, 0.72, t), lx = mx(tip[0], 1560, cl(aw)) + 46, ly = mx(tip[1], 640, cl(aw)) - 90; if (aw < 0.05) { ln(c, tip[0] + 8, ly + 36, tip[0], tip[1], '#c9771a', 9); ln(c, tip[0] + 6, ly + 36, tip[0] - 1, tip[1], '#ffd98a', 3); ci(c, tip[0], tip[1], 15, 'rgba(247,187,74,.7)'); } el(c, lx + 46, ly + 120, 90, 50, 0.3, 'rgba(80,60,40,.18)'); tr(c, lx, ly, 0.35, 1, 1, () => { rr(c, 60, -14, 480, 26, 12, lg(c, 0, -14, 0, 12, '#e9c48a', '#a8703a', '#6b3f1c')); ci(c, 0, 0, 74, lg(c, -70, -70, 70, 70, '#f6f8fa', '#aab4be', '#68727e')); ci(c, 0, 0, 62, '#8f4a08'); ci(c, 0, 2, 58, rg(c, -16, -14, 74, '#ffcf70', '#d9861a', '#a85c0c')); el(c, -18, -22 + 3 * wave(t, 4), 24, 9, -0.5, 'rgba(255,255,255,.7)'); pl(c, [[-66, 20], [-84, 42], [-48, 48]], '#aab4be'); });
};

/** Gula cair ambar melukis ayam jantan di atas marmar. */
export const X0889SugarRooster: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
