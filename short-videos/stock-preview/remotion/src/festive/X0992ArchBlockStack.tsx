// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : s.length === 4 ? [1, 2, 3].map((i) => parseInt(s[i] + s[i], 16)) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
/** Kamera 3D: [x,y,z] y ke atas -> [sx, sy, kedalaman]. */
const cam = (yaw, pitch, dist, f = 1500, cx = 960, cy = 540) => { const a = Math.cos(yaw), b = Math.sin(yaw), p = Math.cos(pitch), q = Math.sin(pitch); return (v) => { const x = v[0] * a - v[2] * b, z0 = v[0] * b + v[2] * a, y = v[1] * p - z0 * q, z = v[1] * q + z0 * p, d = Math.max(1, dist - z); return [cx + (x * f) / d, cy - (y * f) / d, d, x, y, z]; }; };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };



const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, 0, 760, '#d5efe6', '#eaf7ee', '#fdf3e0')); re(c, 0, 735, W, 345, lg(c, 0, 735, 0, H, '#f0cf9c', '#dba868')); for (let i = 0; i < 6; i++) { const y = 760 + i * i * 9 + i * 18; ln(c, 0, y, W, y, 'rgba(150,90,40,.16)', 3); } re(c, 0, 722, W, 16, '#fffaf0'); ci(c, 430, 250, 105, 'rgba(255,255,255,.55)'); ruyi(c, 1500, 220, 1.1, 'rgba(255,255,255,.65)', 'rgba(140,200,180,.4)', 5); const K = cam(0.42, 0.3, 26, 2000, 960, 760), W0 = '#e9b878', Rd = '#e5443c', Ye = '#f9bf3a', Te = '#2fa59a', B = [[-4.2, 0, 1.3, 1.3, Rd], [4.2, 0, 1.3, 1.3, Rd], [-1.75, 0, 1.3, 1.3, Te], [1.75, 0, 1.3, 1.3, Te], [-4.2, 1.3, 1.1, 1.5, W0], [4.2, 1.3, 1.1, 1.5, W0], [-1.75, 1.3, 1.1, 2.3, W0], [1.75, 1.3, 1.1, 2.3, W0], [-4.2, 2.8, 3, 0.55, Ye], [4.2, 2.8, 3, 0.55, Ye], [0, 3.6, 5.4, 0.6, Rd], [-1.3, 4.2, 0.8, 0.9, Te], [1.3, 4.2, 0.8, 0.9, Te], [0, 5.1, 3.9, 0.55, Ye], [-4.2, 3.35, 0, 1.05, Rd], [4.2, 3.35, 0, 1.05, Rd], [0, 5.65, 0, 1.25, Rd]], u = fr(t + 0.5); const IT = B.map(([x, y, w, h, f], i) => { const s0 = 0.03 + i * 0.024, v = cl((u - s0) / 0.1), o = cl((u - 0.97 + (16 - i) * 0.018) / 0.1 + 0), b = v < 1 ? 1 - (1 - (1 - v) ** 3) : 0, up = (b + o ** 3) * 9 + 0, sq = v >= 1 && u < s0 + 0.16 ? 0.05 * Math.sin(((u - s0 - 0.1) / 0.06) * Math.PI) : 0; return {x, y: y + up, w, h: h * (1 - sq), f, a: cl((1 - up / 9) * 4), up, i, ro: up * 0.06 * (i % 2 ? 1 : -1)}; }); for (const e of IT) if (e.y < 12 && e.a > 0) { const q = K([e.x, 0, 0]); if (B[e.i][1] === 0 || e.up > 0.05) shad(c, q[0] + 24, q[1] + 6, 100 + 16 * (e.w || 2), 24, '110,60,20', 0.3 * (1 - cl(e.up / 9)) * (B[e.i][1] === 0 ? 1.5 : 0.4)); } const fc = (P, f, n, ro, x0) => { const cs = Math.cos(ro), sn = Math.sin(ro), q = P.map(([x, y, z]) => K([x0[0] + (x - x0[0]) * cs - (y - x0[1]) * sn, x0[1] + (x - x0[0]) * sn + (y - x0[1]) * cs, z])), l = [0.02, 0.2, -0.2][n]; pl(c, q.map((p) => [p[0], p[1]]), sh(f, l), sh(f, l + 0.16), 3); return q; }; for (const e of IT) { if (e.a <= 0) continue; op(c, e.a, () => { const {x, y, w, h, f, ro} = e, d = 0.68, C0 = [x, y + h / 2]; if (w) { const a = x - w / 2, b = x + w / 2; fc([[b, y, d], [b, y, -d], [b, y + h, -d], [b, y + h, d]], f, 2, ro, C0); fc([[a, y, -d], [a, y, d], [a, y + h, d], [a, y + h, -d]], f, 2, ro, C0); fc([[a, y, d], [b, y, d], [b, y + h, d], [a, y + h, d]], f, 0, ro, C0); fc([[a, y + h, d], [b, y + h, d], [b, y + h, -d], [a, y + h, -d]], f, 1, ro, C0); if (f === W0) for (let k = 1; k < 4; k++) { const p = K([a + 0.1, y + h * k / 4, d + 0.01]), q = K([b - 0.1, y + h * k / 4 + 0.05, d + 0.01]); ln(c, p[0], p[1], q[0], q[1], 'rgba(140,80,30,.3)', 3); } } else { const r = x ? 1.35 : 2, Pz = (z) => [[x - r, y, z], ...Array.from({length: 13}, (_, k) => { const g = k / 12; return [x - r + 2 * r * g, y + h * (1 - Math.abs(g - 0.5) * 2) ** 0.8 * 1, z]; }), [x + r, y, z]]; const A = Pz(d), Z = Pz(-d); for (let k = 1; k < A.length - 2; k++) fc([A[k], A[k + 1], Z[k + 1], Z[k]], f, k > 6 ? 2 : 1, ro, C0); fc(A, f, 0, ro, C0); } }); }
};

/** Blok kayu mainan melayang turun tersusun menjadi gerbang bertingkat dan terurai. */
export const X0992ArchBlockStack: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
