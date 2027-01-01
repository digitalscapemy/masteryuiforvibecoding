// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : s.length === 4 ? [1, 2, 3].map((i) => parseInt(s[i] + s[i], 16)) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Kamera 3D: [x,y,z] y ke atas -> [sx, sy, kedalaman]. */
const cam = (yaw, pitch, dist, f = 1500, cx = 960, cy = 540) => { const a = Math.cos(yaw), b = Math.sin(yaw), p = Math.cos(pitch), q = Math.sin(pitch); return (v) => { const x = v[0] * a - v[2] * b, z0 = v[0] * b + v[2] * a, y = v[1] * p - z0 * q, z = v[1] * q + z0 * p, d = Math.max(1, dist - z); return [cx + (x * f) / d, cy - (y * f) / d, d, x, y, z]; }; };
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });



const draw = (c, t) => {
re(c, 0, 0, W, H, rg(c, 1240, 480, 1300, '#fffaf0', '#f9ead2', '#e9c9a6')); const K = cam(0, 0.3, 24, 1750, 1260, 540), N = 13, F = [], f = fr(t); ci(c, 1260, 540, 560, rg(c, 1260, 540, 560, 'rgba(255,170,120,.3)', 'rgba(255,190,150,0)')); const IT = []; for (let i = 0; i < N; i++) { const u = (i + f) / N, a = (i + f) * 1.05 + 0 , y = -7.4 + 14.8 * u, s = Math.min(1, sm(0, 0.1, u), sm(1, 0.9, u)), R = 3.9, x = R * Math.cos(a), z = R * Math.sin(a); if (s < 0.02) continue; IT.push([x, y, z, s, a, i]); } IT.sort((p, q) => p[2] - q[2]); void F; for (const [x, y, z, s, a] of IT) { const P = [[0.34, -0.62], [0.42, -0.5], [0.95, -0.28], [1.32, 0.1], [1.5, 0.55]].map(([r, h]) => [r * s, h * s]), tl = 0.3 * Math.cos(a), M = (p) => K([x + p[0] * Math.cos(tl) - p[1] * Math.sin(tl), y + p[0] * Math.sin(tl) + p[1] * Math.cos(tl), z + p[2]]), n = 40, Rg = P.map(([r, h]) => Array.from({length: n}, (_, q) => M([r * Math.cos((q / n) * TAU), h, r * Math.sin((q / n) * TAU)]))), rim = Rg[4], fog = cl((4 - z) / 13) * 0.5; const face = (A, B, q, f0) => pl(c, [A[q], A[(q + 1) % n], B[(q + 1) % n], B[q]], f0, f0, 1.4); for (let q = 0; q < n; q++) { const an = ((q + 0.5) / n) * TAU, l = 0.5 + 0.5 * Math.sin(an) ; if (Math.sin(an) < 0.25) for (const k of [3, 2, 1]) void k, l; } pl(c, rim, mc('#fbeedd', '#f9ead2', fog)); { const b = M([0, -0.1 * s, 0]), r = (1750 / rim[0][2]) * 1.35 * s; c.save(); c.beginPath(); rim.forEach((p) => c.lineTo(p[0], p[1])); c.clip(); ci(c, b[0], b[1] + r * 0.12, r * 0.95, rg(c, b[0], b[1] + r * 0.18, r * 1.05, 'rgba(255,255,255,.9)', 'rgba(240,210,180,.4)', 'rgba(190,130,90,.55)')); tr(c, b[0], b[1] + r * 0.1, 0, 1, 0.34, () => blos(c, 0, 0, r * 0.32, a, mc('#d3302f', '#f9ead2', fog), '#f2c04c', 5)); c.restore(); } for (let k = 0; k < 4; k++) for (let q = 0; q < n; q++) { const an = ((q + 0.5) / n) * TAU; const A = Rg[k], B = Rg[k + 1]; const cx = A[q][0], cy = A[q][1], d1 = (A[(q + 1) % n][0] - cx) * (B[q][1] - cy) - (A[(q + 1) % n][1] - cy) * (B[q][0] - cx); if (d1 > 0) continue; const L = cl(0.45 + 0.5 * Math.cos(an - 3.9) + 0.12 * k), sp = Math.max(0, Math.cos(an - 4.1)) ** 24 * (k > 1 ? 1 : 0.3); face(A, B, q, mc(mc(mc('#7a0a16', '#e5383a', L), '#ffd9cc', sp * 0.75), '#f9ead2', fog)); } pl(c, rim, null, mc('#a86a18', '#f9ead2', fog), 8 * s); pl(c, rim, null, mc('#f2c65a', '#f9ead2', fog), 5 * s); pl(c, Rg[0], null, mc('#d9a038', '#f9ead2', fog), 4 * s); }
for (let i = 0; i < 40; i++) { const q = fr(hs(i, 1) + t), a = hs(i, 2) * TAU + q * 3, r = 200 + 380 * hs(i, 3); op(c, Math.sin(q * Math.PI), () => ci(c, 1260 + r * Math.cos(a), 1040 - q * 1000, 2 + 4 * hs(i, 4), '#e9b240')); }
};

/** Mangkuk merah bertepi emas mengorbit menaiki pilin di ruang krim. */
export const X0981RedBowlSpiral: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
