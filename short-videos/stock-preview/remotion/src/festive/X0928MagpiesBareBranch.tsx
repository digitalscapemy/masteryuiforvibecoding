// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };



const draw = (c, t) => {
const K = '#1b1b20', PP = '#f4eee0', R0 = '#cf3a2c'; st(c, 'bg', (g) => { re(g, 0, 0, W, H, '#b9ccd6'); ci(g, 1420, 330, 190, PP); for (let i = 0; i < 260; i++) { const a = hs(i, 1) * TAU, r = 215 + 1500 * hs(i, 2), l = 16 + 46 * hs(i, 3); ln(g, 1420 + Math.cos(a) * r, 330 + Math.sin(a) * r, 1420 + Math.cos(a) * (r + l), 330 + Math.sin(a) * (r + l), 'rgba(244,238,224,.75)', 3 + 3 * hs(i, 4)); } const p = []; for (let x = 0; x <= W; x += 20) p.push([x, 940 - 40 * Math.sin(x * 0.004)]); pl(g, [...p, [W, H], [0, H]], PP, K, 9); for (let i = 0; i < 60; i++) { const x = hs(i, 5) * W, y = 980 + 90 * hs(i, 6); cu(g, [[x, y], [x + 40, y - 9], [x + 90 + 60 * hs(i, 7), y]], null, K, 2 + 4 * hs(i, 8)); } });
const hop = (p) => { const q = fr(t * 2 + p); return q < 0.3 ? Math.sin((q / 0.3) * Math.PI) : 0; }, H1 = hop(0), H2 = hop(0.45), sh0 = (fr(t * 2) > 0.28 && fr(t * 2) < 0.6 ? Math.sin((fr(t * 2) - 0.28) * 40) * Math.exp(-(fr(t * 2) - 0.28) * 12) * 9 : 0), bY = (x) => 690 - 0.13 * (x - 200) + 30 * Math.sin(x * 0.006) + sh0 * (x / 1200);
const limb = (p, w0, w1) => { for (let i = 1; i < p.length; i++) { const k = i / p.length; ln(c, ...p[i - 1], ...p[i], K, mx(w0, w1, k)); } for (let i = 1; i < p.length; i++) { const k = i / p.length, w = mx(w0, w1, k); if (i % 2) ln(c, p[i - 1][0], p[i - 1][1] + w * 0.16, p[i][0] - 5, p[i][1] + w * 0.16, PP, w * 0.1); ln(c, p[i - 1][0], p[i - 1][1] - w * 0.46, p[i][0], p[i][1] - w * 0.46, '#fff', w * 0.3); } }; const main = []; for (let x = -40; x <= 1290; x += 40) main.push([x, bY(x)]); limb(main, 62, 13); for (const [x, a, l, w] of [[300, -1.0, 290, 26], [620, -0.7, 330, 22], [900, -1.15, 240, 16], [480, 0.55, 250, 18], [1040, 0.3, 200, 12]]) { const p = []; for (let i = 0; i <= 8; i++) { const k = i / 8; p.push([x + Math.cos(a) * l * k + 16 * Math.sin(k * 5), bY(x) + Math.sin(a) * l * k + 11 * Math.sin(k * 7 + x)]); } limb(p, w, 6); const e = p[8]; for (let q = 0; q < 5; q++) { const s = p[4 + Math.floor(q * 0.8)], b = a + (q % 2 ? 0.7 : -0.7), m = [s[0] + Math.cos(b) * 62, s[1] + Math.sin(b) * 62]; ln(c, ...s, ...m, K, 5); ln(c, ...m, m[0], m[1] + 16, K, 3); ci(c, m[0], m[1] + 27 + 2 * wave(t, 3, q * 0.1), 14, R0, K, 4); ci(c, m[0] - 4, m[1] + 22, 3.5, PP); } }
const mag = (x, d, s, h, ph) => { const y = bY(x) - 18 - h * 96, tl = 0.16 * wave(t, 4, ph) - h * 0.5, hd2 = 0.16 * wave(t, 2, ph) + (fr(t + ph) > 0.5 ? 0.12 : 0) * 0; tr(c, x, y, -d * h * 0.16, s * d, s, () => { c.save(); c.translate(-76, -70); c.rotate(-0.32 - tl); for (let i = 0; i < 4; i++) { pa(c, `M0 ${i * 7 - 10} Q-120 ${-14 + i * 9} ${-250 + i * 22} ${6 + i * 9} Q-120 ${16 + i * 9} 0 ${14 + i * 6} Z`, K, PP, 3); } c.restore(); for (const q of [-10, 18]) { ln(c, q, -26, q + 4, 2 + h * 12, K, 7); if (h < 0.05) for (const e of [-14, 4, 18]) ln(c, q + 4, 0, q + 4 + e, 6, K, 5); } pa(c, 'M-96 -74 C-70 -20 20 -8 70 -50 C104 -84 100 -140 70 -160 C20 -160 -50 -130 -96 -74 Z', K); pa(c, 'M-20 -26 C30 -12 78 -44 84 -84 C60 -96 10 -84 -20 -26', '#fff'); pa(c, 'M36 -138 C0 -150 -60 -126 -86 -84 C-40 -84 10 -94 36 -138', '#fff'); pa(c, 'M26 -128 C-20 -128 -70 -100 -106 -66 C-70 -56 0 -70 26 -128', '#2a4f86', PP, 3); for (let i = 0; i < 5; i++) cu(c, [[10 - i * 12, -118 + i * 6], [-30 - i * 12, -92 + i * 5], [-60 - i * 9, -74 + i * 3]], null, PP, 2.6); if (h > 0.02) pa(c, `M30 -140 C-10 ${-190 - 60 * h} -80 ${-220 - 50 * h} -140 ${-196 - 40 * h} C-100 -160 -50 -120 0 -100 Z`, K, PP, 4); c.save(); c.translate(74, -150); c.rotate(hd2); ci(c, 6, -14, 41, K); pa(c, 'M40 -28 L98 -12 L38 -2 Z', K, PP, 2.5); ci(c, 18, -22, 8.5, PP); ci(c, 19, -22, 4.5, K); for (let i = 0; i < 4; i++) cu(c, [[-26 + i * 8, -38 + i * 3], [-32 + i * 8, -18], [-22 + i * 8, 2]], null, 'rgba(244,238,224,.55)', 2.4); c.restore(); }); }; mag(500, 1, 1.18, H1, 0); mag(1000, -1, 1.0, H2, 0.5);
for (let i = 0; i < 34; i++) { const q = fr(t * 2 - 0.28 - 0.05 * hs(i, 21)); if (q < 0.5) { const k = q / 0.5, x = 120 + 1120 * hs(i, 22), y = bY(x) + 20 + 420 * k * k; op(c, 1 - sm(0.8, 1, k), () => ci(c, x + 20 * k * (hs(i, 23) - 0.5), y, 5 + 11 * hs(i, 24), '#fff', K, 2)); } } for (let i = 0; i < 70; i++) { const q = fr(hs(i, 25) + t * (1 + (i % 2))); ci(c, fr(hs(i, 26) + 0.04 * q) * W, q * 1120 - 20, 4 + 6 * hs(i, 27), '#fff'); }
};

/** Burung murai melompat di dahan, salji jatuh, gaya linocut. */
export const X0928MagpiesBareBranch: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
