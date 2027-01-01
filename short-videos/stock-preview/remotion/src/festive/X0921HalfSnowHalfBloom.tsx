// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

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
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const fb = (x, y) => 0.53 * vn(x, y) + 0.27 * vn(x * 2.1 + 7, y * 2.1) + 0.2 * vn(x * 4.3, y * 4.3 + 9);
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });
/** Kanvas luar sekali lukis, saiz w x h (2x). */
const oc = (key, w, h, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = w * 2; o.height = h * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineCap = 'round'; g.lineJoin = 'round'; fn(g); memo[key] = o; } return memo[key]; };



const draw = (c, t) => {
const sc = (g, sp) => { if (sp) { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#8fd0e6', '#d9f0e6', '#fdf3dc')); ci(g, 1500, 250, 90, '#fff3b8'); } else { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#7c93b5', '#b9c8da', '#e6edf4')); ci(g, 1500, 250, 70, 'rgba(255,255,255,.7)'); } for (let j = 0; j < 3; j++) { const p = []; for (let x = 0; x <= W; x += 14) p.push([x, 690 + j * 60 - 150 * fb(x * 0.0035 + j * 5, j + 1)]); pl(g, [...p, [W, H], [0, H]], sp ? ['#a9d6b4', '#8cc98f', '#a6d67a'][j] : ['#a4b6cc', '#c6d3e1', '#eef3f8'][j]); } pl(g, [[0, 850], [500, 826], [1100, 838], [W, 818], [W, H], [0, H]], sp ? '#8fca62' : '#fbfdff'); for (let i = 0; i < 260; i++) { const x = hs(i, 1) * W, y = 850 + 220 * hs(i, 2); if (sp) { if (i % 3) ln(g, x, y, x + 4, y - 16 - 12 * hs(i, 3), '#6fae4a', 3); else blos(g, x, y, 8 + 6 * hs(i, 4), i, ['#fff', '#f9b3c6', '#fff0a8'][i % 9 % 3], '#f2b63c'); } else el(g, x, y, 40 + 60 * hs(i, 3), 5, 0, 'rgba(160,182,210,.16)'); }
  const r = mulberry32(14), tip = [], br = (x, y, a, l, w, d) => { const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; cu(g, [[x, y], [(x + X) / 2 + 6 * (r() - 0.5), (y + Y) / 2], [X, Y]], null, sp ? '#6b4636' : '#4a4148', w); if (!sp) ln(g, x - w * 0.12, y - w * 0.3, X - w * 0.1, Y - w * 0.24, 'rgba(255,255,255,.95)', w * 0.45); if (d > 2) tip.push([X, Y, d]); if (d < 7) { br(X, Y, a - 0.28 - 0.3 * r(), l * (0.72 + 0.1 * r()), w * 0.68, d + 1); br(X, Y, a + 0.26 + 0.3 * r(), l * (0.7 + 0.12 * r()), w * 0.64, d + 1); } }; br(960, 900, -Math.PI / 2, 175, 54, 0); el(g, 960, 905, 130, 17, 0, sp ? 'rgba(60,110,40,.35)' : 'rgba(150,170,200,.4)'); if (sp) { for (const [x, y, d] of tip) for (let q = 0; q < 5; q++) blos(g, x + 52 * (r() - 0.5), y + 46 * (r() - 0.5), 9 + 11 * r(), r() * 6, ['#f79ab4', '#fbc4d2', '#fff0f3', '#ef7c9c'][Math.floor(r() * 4)], '#e8506f'); } else for (const [x, y, d] of tip) if (d > 5) el(g, x, y - 3, 8 + 7 * r(), 5, 0, '#fff'); };
const wi = oc('wi', W, H, (g) => sc(g, 0)), sp = oc('sp', W, H, (g) => sc(g, 1)), e = 0.5 - 0.5 * Math.cos(TAU * (t + 0.25)), cx = mx(330, 1590, e), E = (y) => cx + 60 * Math.sin(y * 0.0062 + TAU * 2 * t) + 24 * Math.sin(y * 0.017 - TAU * 3 * t); c.drawImage(wi, 0, 0, W, H); const L = []; for (let y = -10; y <= H + 10; y += 15) L.push([E(y), y]); c.save(); c.beginPath(); c.moveTo(-10, -10); L.forEach((p) => c.lineTo(...p)); c.lineTo(-10, H + 10); c.closePath(); c.clip(); c.drawImage(sp, 0, 0, W, H); c.restore(); for (const [w, a] of [[74, 0.14], [34, 0.3], [9, 0.8]]) cu(c, L, null, `rgba(255,255,255,${a})`, w);
for (let i = 0; i < 150; i++) { const q = fr(hs(i, 1) + t * (1 + (i % 2))), x = fr(hs(i, 2) + 0.03 * wave(t, 1, hs(i, 3))) * W, y = q * 1120 - 20, d = x - E(y); if (d > 0) op(c, sm(0, 120, d), () => ci(c, x, y, 2 + 4.5 * hs(i, 4), '#fff')); else if (i % 3 === 0) op(c, sm(0, -120, d), () => el(c, x, y, 10, 6 * Math.cos(q * 20 + i), q * 12 + i, ['#f9a9bf', '#fdd6df'][i % 2])); } for (let i = 0; i < 46; i++) { const q = fr(hs(i, 8) + t * 2), y = q * H, x = E(y) + 90 * (hs(i, 9) - 0.5); op(c, Math.sin(q * Math.PI), () => ci(c, x, y, 2 + 4 * hs(i, 7), '#fffbe2')); }
};

/** Sempadan musim bergerak merentas sebatang pokok dari salji ke bunga. */
export const X0921HalfSnowHalfBloom: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
