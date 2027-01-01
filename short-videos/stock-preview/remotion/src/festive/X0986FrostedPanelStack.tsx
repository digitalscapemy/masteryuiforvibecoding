// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : s.length === 4 ? [1, 2, 3].map((i) => parseInt(s[i] + s[i], 16)) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });



const draw = (c, t) => {
const CI = [[1240 + 70 * wave(t, 1), 430 + 40 * wave(t, 1, 0.25), 300, '#ff5a48', '#c4161f'], [1610 + 40 * wave(t, 1, 0.5), 790 + 50 * wave(t, 1, 0.1), 180, '#ffb04a', '#f0702e'], [860 + 50 * wave(t, 1, 0.7), 850 + 30 * wave(t, 1, 0.4), 130, '#ff7a6a', '#d32a30'], [1690 + 30 * wave(t, 1, 0.2), 210 + 30 * wave(t, 1, 0.6), 92, '#ffd36a', '#f09a2e']], BG = (g, bl) => { re(g, -100, -100, W + 200, H + 200, lg(g, 0, 0, W, H, '#fff1e4', '#ffdcc6', '#ffc2ae')); for (const [x, y, r, a, b] of CI) { const R = r + bl; ci(g, x, y, R, bl ? rg(g, x, y, R, mc(a, b, 0.35, 1), [Math.max(0, (r - bl) / R), mc(a, b, 0.5, 0.96)], [r / R, mc(a, b, 0.5, 0.5)], mc(a, b, 0.5, 0)) : rg(g, x - r * 0.35, y - r * 0.4, r * 1.6, a, b)); } }; BG(c, 0); ruyi(c, 420, 250, 1, 'rgba(230,80,60,.13)', 'rgba(255,255,255,.4)', 4); ruyi(c, 300, 860, 1.3, 'rgba(230,80,60,.13)', 'rgba(255,255,255,.4)', 4);
const PN = [[1030 + 130 * wave(t, 1, 0.1), 180, 330, 600, 0.05], [1390 + 110 * wave(t, 1, 0.6), 330, 360, 560, -0.03], [780 + 90 * wave(t, 1, 0.35), 560, 620, 290, 0.0]]; PN.forEach(([x, y, w, h, ro], i) => { c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(ro); c.save(); c.shadowColor = 'rgba(150,30,30,.35)'; c.shadowBlur = 60; c.shadowOffsetY = 30; rr(c, -w / 2, -h / 2, w, h, 34, 'rgba(255,225,210,.9)'); c.restore(); c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 34); c.clip(); c.rotate(-ro); c.translate(-x - w / 2, -y - h / 2); BG(c, 62); if (i) for (const [a, b, u, v, o] of PN.slice(0, i)) { c.save(); c.translate(a + u / 2, b + v / 2); c.rotate(o); for (let k = 0; k < 5; k++) rr(c, -u / 2 + k * 9 - 18, -v / 2 + k * 9 - 18, u - k * 18 + 36, v - k * 18 + 36, 40, 'rgba(255,255,255,.06)'); c.restore(); } c.translate(x + w / 2, y + h / 2); c.rotate(ro); re(c, -w / 2, -h / 2, w, h, lg(c, -w / 2, -h / 2, w / 2, h / 2, 'rgba(255,255,255,.55)', 'rgba(255,255,255,.14)', 'rgba(255,255,255,.3)')); const sx = -w + fr(t + i / 3) * w * 3; pl(c, [[sx, -h / 2], [sx + 90, -h / 2], [sx - 110, h / 2], [sx - 200, h / 2]], 'rgba(255,255,255,.2)'); c.restore(); c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(ro); rr(c, -w / 2 + 1.5, -h / 2 + 1.5, w - 3, h - 3, 33, null, lg(c, -w / 2, -h / 2, w / 2, h / 2, 'rgba(255,255,255,.95)', 'rgba(255,255,255,.25)', 'rgba(255,255,255,.7)'), 3); if (i === 2) { blos(c, -w / 2 + 84, 0, 44, (TAU / 5) * t, '#e5383a', '#ffd36a', 5); for (const [q, u] of [[-34, 360], [6, 290], [42, 200]]) rr(c, -w / 2 + 160, q, u, 15, 8, 'rgba(200,50,50,.28)'); } c.restore(); });
};

/** Panel kaca buram meluncur bersilang di hadapan bulatan merah. */
export const X0986FrostedPanelStack: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
