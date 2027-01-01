// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : s.length === 4 ? [1, 2, 3].map((i) => parseInt(s[i] + s[i], 16)) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };

const PT = (() => { const r = mulberry32(72), o = []; for (let j = 0; j < 11; j++) { const q = []; for (let i = 0; i < 17; i++) q.push([(i - 0.5 + (j % 2 ? 0.5 : 0)) * 128 + 70 * (r() - 0.5) - 20, (j - 0.5) * 120 + 64 * (r() - 0.5), r() * 2.2, r()]); o.push(q); } return o; })();

const draw = (c, t) => {
const P = PT.map((q) => q.map(([x, y, z, p]) => [x + 9 * wave(t, 1, p), y + 9 * wave(t, 1, p + 0.3), z + 0.5 * wave(t, 1, p * 1.7)])), a = TAU * t, lx = 960 + 900 * Math.cos(a), ly = 540 + 460 * Math.sin(a); re(c, 0, 0, W, H, '#5b0710'); for (let j = 0; j < 10; j++) for (let i = 0; i < 16; i++) { const A = P[j][i], B = P[j][i + 1], C = P[j + 1][i], D = P[j + 1][i + 1]; (j % 2 ? [[A, B, D], [A, D, C]] : [[A, B, C], [B, D, C]]).forEach((T, m) => { const u = [T[1][0] - T[0][0], T[1][1] - T[0][1], (T[1][2] - T[0][2]) * 46], v = [T[2][0] - T[0][0], T[2][1] - T[0][1], (T[2][2] - T[0][2]) * 46], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n), x = (T[0][0] + T[1][0] + T[2][0]) / 3, y = (T[0][1] + T[1][1] + T[2][1]) / 3, dx = lx - x, dy = ly - y, dz = 420, e = Math.hypot(dx, dy, dz), N = n.map((q) => q / l * Math.sign(n[2] || 1)), di = Math.max(0, (N[0] * dx + N[1] * dy + N[2] * dz) / e), sp = di ** 14, g = hs(i * 2 + m, j) > 0.8, b0 = g ? ['#6b420c', '#d99a30', '#fff0b4'] : hs(i * 2 + m, j + 50) > 0.55 ? ['#3a0410', '#a5182a', '#ff9a84'] : ['#5b0710', '#d32a30', '#ffb49a'], f = mc(mc(b0[0], b0[1], cl(di * 1.25)), b0[2], cl(sp * 0.95)); pl(c, T.map((q) => [q[0], q[1]]), f, f, 1.6); ln(c, T[0][0], T[0][1], T[1][0], T[1][1], `rgba(255,230,190,${0.08 + 0.45 * sp})`, 2); }); }
for (let j = 0; j < 11; j++) for (let i = 0; i < 17; i++) if (hs(i, j + 7) > 0.84) { const s = Math.max(0, wave(t, 2, hs(j, i))) ** 6; if (s > 0.03) { const [x, y] = P[j][i], r = 46 * s; for (const q of [0, Math.PI / 2]) tr(c, x, y, q, 1, 1, () => pl(c, [[-r, 0], [0, -2.6], [r, 0], [0, 2.6]], '#fffbe8')); ci(c, x, y, r * 0.6, rg(c, x, y, r * 0.6, 'rgba(255,244,210,.8)', 'rgba(255,230,170,0)')); } }
};

/** Dinding faset segi tiga low-poly berkilau mengikut cahaya yang bergerak. */
export const X0972FacetShimmer: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
