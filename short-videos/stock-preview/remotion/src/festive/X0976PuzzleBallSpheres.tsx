// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : s.length === 4 ? [1, 2, 3].map((i) => parseInt(s[i] + s[i], 16)) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };

const DR = (() => { const p = (1 + Math.sqrt(5)) / 2, V = []; for (const a of [-1, 1]) for (const b of [-1, 1]) { V.push([0, a, b * p], [a, b * p, 0], [a * p, 0, b]); } const n = V.map((v) => { const l = Math.hypot(...v); return v.map((q) => q / l); }), F = []; for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) for (let k = j + 1; k < 12; k++) { const d = (a, b) => n[a][0] * n[b][0] + n[a][1] * n[b][1] + n[a][2] * n[b][2]; if (d(i, j) > 0.4 && d(j, k) > 0.4 && d(i, k) > 0.4) { const m = [0, 1, 2].map((q) => n[i][q] + n[j][q] + n[k][q]), l = Math.hypot(...m); F.push(m.map((q) => q / l)); } } return [n, F]; })();

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, rg(g, 960, 480, 1200, '#d9343a', '#a31522', '#560812')); for (let j = 0; j < 8; j++) for (let i = 0; i < 13; i++) ci(g, i * 160 + (j % 2) * 80, j * 150, 62, null, 'rgba(255,190,140,.05)', 5); });
const ball = (X, Y, R, ph) => { shad(c, X + 40, Y + 60, R * 1.25, R * 1.2, '50,0,8', 0.6); ln(c, X, -20, X, Y - R * 0.98, '#e9b240', 7); ln(c, X, -20, X, Y - R * 0.98, '#fff0b4', 2); const LV = [[0.3, '#e9705c', 3, '#b5202c'], [0.5, '#a8dcc0', -2, '#3f8f6e'], [0.72, '#f6e2b8', 1, '#a8783a'], [1, '#fff8ea', -1, '#c9a46a']]; const sh1 = (r, f, d, e, back) => { const a = TAU * (d * t) + ph + r * 3, b = 0.35 + r, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), rot = ([x, y, z]) => { const x1 = x * ca + z * sa, z1 = -x * sa + z * ca; return [x1, y * cb - z1 * sb, y * sb + z1 * cb]; }, holes = DR[0].map(rot), cen = DR[1].map(rot), hp = (n, q) => { const u = Math.abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], e1 = [u[1] * n[2] - u[2] * n[1], u[2] * n[0] - u[0] * n[2], u[0] * n[1] - u[1] * n[0]], l = Math.hypot(...e1), a1 = e1.map((v) => v / l), a2 = [n[1] * a1[2] - n[2] * a1[1], n[2] * a1[0] - n[0] * a1[2], n[0] * a1[1] - n[1] * a1[0]], o = []; for (let i = 0; i < 36; i++) { const g = (i / 36) * TAU, k = q; o.push([0, 1, 2].map((m) => n[m] * Math.cos(k) + (a1[m] * Math.cos(g) + a2[m] * Math.sin(g)) * Math.sin(k))); } return o; }; c.beginPath(); c.arc(X, Y, R * r, 0, TAU); for (const n of holes) { if (back ? n[2] > 0.38 : n[2] < -0.02) continue; const P = hp(n, 0.43), sgn = back ? -1 : 1; if (back && n[2] > -0.02) continue; P.forEach((v, i) => { let [x, y] = v; const z = v[2] * sgn; if (z < 0) { const l = Math.hypot(x, y) || 1; x /= l; y /= l; } i ? c.lineTo(X + x * R * r, Y + y * R * r) : c.moveTo(X + x * R * r, Y + y * R * r); }); c.closePath(); } c.fillStyle = back ? mc(f, e, 0.75) : rg(c, X - R * r * 0.35, Y - R * r * 0.45, R * r * 1.5, '#ffffff', f, mc(f, e, 0.55), e); c.fill('evenodd'); if (back) return; for (const n of holes) { if (n[2] < 0.02) continue; for (const [q, w, k] of [[0.43, 5, e], [0.49, 3, mc(f, e, 0.45)]]) { const P = hp(n, q).filter((v) => v[2] > 0).map((v) => [X + v[0] * R * r, Y + v[1] * R * r]); if (P.length === 36) pl(c, P, null, k, w * (0.5 + r * 0.6)); } } for (const n of cen) if (n[2] > 0.12) { c.save(); c.translate(X + n[0] * R * r, Y + n[1] * R * r); c.rotate(Math.atan2(n[1], n[0])); c.scale(n[2], 1); blos(c, 0, 0, R * r * 0.1, 0, mc(f, e, 0.5), '#fff8ea', 6); c.restore(); } }; LV.slice().reverse().forEach(([r, f, d, e]) => sh1(r, f, d, e, true)); LV.forEach(([r, f, d, e]) => sh1(r, f, d, e, false)); ci(c, X - R * 0.38, Y - R * 0.5, R * 0.3, rg(c, X - R * 0.38, Y - R * 0.5, R * 0.3, 'rgba(255,255,255,.55)', 'rgba(255,255,255,0)')); ci(c, X, Y - R * 1.02, 13, '#e9b240', '#8d5a14', 3); ci(c, X, Y + R * 1.02, 13, '#e9b240', '#8d5a14', 3); for (let i = -4; i <= 4; i++) { c.beginPath(); c.moveTo(X + i * 1.5, Y + R * 1.05); c.quadraticCurveTo(X + i * 5 + 10 * wave(t, 1, ph + i * 0.02), Y + R * 1.05 + 70, X + i * 5 + 26 * wave(t, 1, ph + 0.12 + i * 0.02), Y + R * 1.05 + 150); c.strokeStyle = i % 2 ? '#f2c65a' : '#d99a2c'; c.lineWidth = 5; c.stroke(); } }; ball(400 + 0, 480 + 10 * wave(t, 1), 268, 0); ball(1530, 470 + 10 * wave(t, 1, 0.4), 268, 1.3);
};

/** Bola teka-teki berukir dengan sfera dalam sfera berputar berlainan arah. */
export const X0976PuzzleBallSpheres: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
