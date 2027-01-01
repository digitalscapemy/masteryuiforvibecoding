// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const fb = (x, y) => 0.53 * vn(x, y) + 0.27 * vn(x * 2.1 + 7, y * 2.1) + 0.2 * vn(x * 4.3, y * 4.3 + 9);



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#8fb7cf', '#f6cdb0', '#fde6c8', '#fff3e0')); ci(g, 1460, 420, 620, rg(g, 1460, 420, 620, 'rgba(255,246,214,.9)', 'rgba(255,220,180,0)')); ci(g, 1460, 420, 84, '#fffdf0'); for (let j = 0; j < 2; j++) { const p = []; for (let x = 0; x <= W; x += 14) p.push([x, 700 + j * 50 - 210 * fb(x * 0.0042 + j * 7, j)]); pl(g, [...p, [W, H], [0, H]], lg(g, 0, 520, 0, 820, ['#a9b9cc', '#c3b3bf'][j], 'rgba(253,226,200,0)')); } });
const bank = (y, n, r, f1, f2, sp) => { for (let i = 0; i < n; i++) { const q = fr(i / n + sp * t), x = -r * 2 + q * (W + r * 4); for (let k = 0; k < 7; k++) { const a = x + (k - 3) * r * 0.62, rr1 = r * (0.5 + 0.5 * hs(i * 7 + k, y)), b = y - rr1 * 0.25 * Math.cos((k - 3) * 0.5); ci(c, a, b, rr1, lg(c, 0, b - rr1, 0, b + rr1, f1, f2)); } } re(c, 0, y + r * 0.15, W, H, f2); };
bank(800, 6, 150, '#fff6ea', '#f9d3bd', 1);
const crane = (x, y, s, ph, far) => { const f = Math.sin(TAU * (4 * t + ph)), f2 = Math.sin(TAU * (4 * t + ph) - 0.9), wh = mc('#ffffff', '#f6dcc9', far), bk = mc('#1d2430', '#8a8490', far), rd2 = mc('#d8332b', '#e8a08c', far); tr(c, x, y - 9 * s * f, -0.05, s, s, () => { const wing = (d, k) => { const ex = -10 - 18 * d, ey = -46 * f * 1.1 - 8, tx = ex - 62, ty = ey - 78 * f2 * 0.9 - 10; pa(c, `M34 -6 Q${ex + 26} ${ey - 14} ${ex} ${ey} Q${ex - 30} ${mx(ey, ty, 0.5) - 8} ${tx - 12} ${ty} L${tx - 26} ${ty + 15} L${tx - 2} ${ty + 14} L${tx - 12} ${ty + 28} L${ex - 22} ${ey + 26} L${ex - 20} ${ey + 42} L${ex + 2} ${ey + 34} Q10 10 -24 6 Z`, k ? sh(wh, -0.13) : wh); pa(c, `M${ex - 20} ${mx(ey, ty, 0.42) - 2} Q${ex - 36} ${mx(ey, ty, 0.66) - 6} ${tx - 12} ${ty} L${tx - 26} ${ty + 15} L${tx - 2} ${ty + 14} L${tx - 12} ${ty + 28} L${ex - 22} ${ey + 26} Z`, bk); pa(c, `M${ex - 22} ${ey + 26} L${ex - 20} ${ey + 42} L${ex + 2} ${ey + 34} L-4 16 L-6 4 Z`, k ? sh(wh, -0.3) : bk); }; wing(1, 1); ln(c, -44, 6, -132, 12, bk, 3.4); ln(c, -44, 10, -128, 18, bk, 3.4); pa(c, 'M60 -4 C40 -20 -10 -18 -58 4 C-30 20 30 16 60 -4', wh); pa(c, 'M-34 2 L-76 2 L-70 10 L-82 14 L-34 14 Z', bk); cu(c, [[52, -2], [86, -6], [112, -2], [142, -10]], null, wh, 12); cu(c, [[84, -4], [112, 0], [140, -8]], null, bk, 8); ci(c, 146, -11, 9, wh); ci(c, 149, -17, 5.5, rd2); pl(c, [[153, -14], [186, -8], [153, -7]], mc('#8d8a6a', '#c9b49c', far)); wing(-0.4, 0); }); };
for (const [dx, dy, s, p, fa] of [[300, -250, 0.5, 0.2, 0.55], [470, -180, 0.52, 0.55, 0.5], [130, -210, 0.48, 0.8, 0.6]]) crane(600 + dx + 26 * wave(t, 1, p), 470 + dy + 16 * wave(t, 1, p + 0.3), s, p, fa);
for (const [dx, dy, s, p] of [[440, 20, 1.25, 0], [180, -70, 1.02, 0.14], [110, 110, 1.1, 0.3], [-130, -20, 0.95, 0.46], [-190, 170, 1.02, 0.62]]) crane(620 + dx + 34 * wave(t, 1, p), 470 + dy + 20 * wave(t, 1, p + 0.3), s, p, 0);
bank(930, 5, 190, '#fffaf2', '#fbe0cc', -1); bank(1040, 5, 200, '#ffffff', '#fff0e2', 1);
};

/** Kawan bangau mahkota merah terbang atas lautan awan. */
export const X0901CraneSkyFormation: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
