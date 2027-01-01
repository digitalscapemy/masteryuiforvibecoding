// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };

const FL = (() => { const r = mulberry32(17), o = []; let tries = 0; while (o.length < 74 && tries++ < 9000) { const R = o.length < 10 ? 120 + 60 * r() : o.length < 30 ? 66 + 40 * r() : 20 + 30 * r(), lane = o.length % 2, x = r() * 2600, y = -40 + r() * 1160; if (o.some((q) => { const d = Math.min(Math.abs(q.x - x), 2600 - Math.abs(q.x - x)); return Math.hypot(d, q.y - y) < (q.R + R) * 1.04; })) continue; if (x > 900 && 0) continue; const n = 6 + Math.floor(r() * 4), P = Array.from({length: n}, (_, i) => { const a = ((i + 0.55 * (r() - 0.5)) / n) * TAU; return [Math.cos(a) * R * (0.74 + 0.3 * r()), Math.sin(a) * R * (0.74 + 0.3 * r())]; }); o.push({x, y, R, P, p: r(), k: r() > 0.5 ? 1 : -1, s: r()}); } return o; })();

const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, 0, H, '#0f4a5c', '#0b3a4b', '#0f4f5e')); for (let i = 0; i < 46; i++) { const y = hs(i, 1) * H, q = fr(hs(i, 2) + t * (1 + (i % 2))), x = -500 + q * 2900, w = 160 + 360 * hs(i, 3), p = []; for (let e = 0; e <= 8; e++) p.push([x + (e / 8) * w, y + 9 * Math.sin(e * 1.3 + i + TAU * t)]); op(c, Math.sin(q * Math.PI) * (0.2 + 0.3 * hs(i, 4)), () => cu(c, p, null, '#5fb0b8', 3 + 4 * hs(i, 5))); }
for (const f of FL) { const x = ((f.x + t * 2600) % 2600) - 340, y = f.y + 12 * wave(t, 1, f.p), a = f.p * TAU + 0.5 * wave(t, 1, f.p + 0.2) * f.k, ca = Math.cos(a), sa = Math.sin(a), T = (s, dx, dy) => f.P.map(([u, v]) => [x + dx + (u * ca - v * sa) * s, y + dy + (u * sa + v * ca) * s]); if (x < -f.R * 1.6 || x > W + f.R * 1.6) continue; pl(c, T(1.03, 16, 24), 'rgba(2,22,32,.4)'); pl(c, T(1.0, 5, 9), '#4f9fb0', '#4f9fb0', 7); pl(c, T(0.98, 0, 0), '#e9f4f8', '#ffffff', 5); pl(c, T(0.72, -f.R * 0.05, -f.R * 0.05), '#f9fdff'); if (f.R > 60) { const P = T(0.98, 0, 0), m = [x + f.R * 0.12 * (f.s - 0.5), y], n = P.length; for (let i = 0; i < n; i += 2) { const e = P[i], h = [(e[0] + m[0]) / 2 + 9 * (hs(i, f.p) - 0.5), (e[1] + m[1]) / 2 + 9 * (hs(f.p, i) - 0.5)]; cu(c, [m, h, [mx(e[0], m[0], 0.12), mx(e[1], m[1], 0.12)]], null, 'rgba(110,180,200,.65)', 3); } } }
re(c, 0, 0, W, H, lg(c, 0, 0, W, H, 'rgba(255,255,255,.08)', 'rgba(0,0,0,0)', 'rgba(2,20,40,.3)'));
};

/** Kepingan ais pecah hanyut dan berpusing ke hilir sungai. */
export const X0923RiverIceBreakup: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
