// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Kanvas luar sekali lukis, saiz w x h (2x). */
const oc = (key, w, h, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = w * 2; o.height = h * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineCap = 'round'; g.lineJoin = 'round'; fn(g); memo[key] = o; } return memo[key]; };
/** Objek putaran bertekstur: R(v) jejari 0..1 mengikut tinggi v, tekstur dari kanvas tex, pusingan rot 0..1. */
const revo = (c, key, tex, R, x, y, w, h, rot, rep = 1, gloss = 0.9, tilt = 0.06) => { const k = 'rv' + key, kk = k + 't', pw = Math.round(w * 2), ph = Math.round(h * 2); if (!memo[k]) { const o = document.createElement('canvas'); o.width = pw; o.height = ph; const g = tex.getContext('2d', {willReadFrequently: true}); memo[k] = o; memo[kk] = g.getImageData(0, 0, tex.width, tex.height); } const g = memo[k].getContext('2d', {willReadFrequently: true}), im = g.createImageData(pw, ph), d = im.data, T = memo[kk], td = T.data, tw = T.width, th = T.height; for (let j = 0; j < ph; j++) { const v = j / ph, r = R(v) * pw * 0.5, dr2 = (R(Math.min(1, v + 0.01)) - R(Math.max(0, v - 0.01))) * 9; if (r < 1) continue; const a = Math.max(0, Math.floor(pw / 2 - r)), b = Math.min(pw - 1, Math.ceil(pw / 2 + r)); for (let i = a; i <= b; i++) { const s = (i - pw / 2) / r, e = Math.min(1, Math.max(0, (r - Math.abs(i - pw / 2)) + 0.5)); if (Math.abs(s) > 1.02 || e <= 0) continue; const q = Math.max(-1, Math.min(1, s)), z = Math.sqrt(1 - q * q), vv = v - tilt * 0 * z; let u = (Math.asin(q) / TAU + 0.25 + rot) * rep; u -= Math.floor(u); const ti = (Math.min(th - 1, Math.max(0, Math.floor(vv * th))) * tw + Math.floor(u * tw)) * 4, l = 0.34 + 0.74 * Math.max(0, -q * 0.5 + z * 0.78 - dr2 * 0.1), sp = gloss * (Math.exp(-(((q + 0.46) / 0.07) ** 2)) * 0.5 * (0.6 + 0.4 * Math.sin(v * 7)) + 0.12 * Math.exp(-(((q - 0.84) / 0.06) ** 2))), p = (j * pw + i) * 4; d[p] = Math.min(255, td[ti] * l + 255 * sp); d[p + 1] = Math.min(255, td[ti + 1] * l + 255 * sp); d[p + 2] = Math.min(255, td[ti + 2] * l + 255 * sp); d[p + 3] = 255 * e; } } g.putImageData(im, 0, 0); c.drawImage(memo[k], x - w / 2, y, w, h); };
/** Lengkung profil licin melalui [v, r]. */
const prof = (P) => (v) => { let i = 0; while (i < P.length - 2 && v > P[i + 1][0]) i++; const b = P[i], d = P[i + 1], a = P[i - 1] ?? b, e = P[i + 2] ?? d, L = d[0] - b[0], u = cl((v - b[0]) / L), m0 = L * (d[1] - a[1]) / (d[0] - a[0] || 1), m1 = L * (e[1] - b[1]) / (e[0] - b[0] || 1); return (2 * u ** 3 - 3 * u * u + 1) * b[1] + (u ** 3 - 2 * u * u + u) * m0 + (3 * u * u - 2 * u ** 3) * d[1] + (u ** 3 - u * u) * m1; };
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, rg(g, 760, 380, 1400, '#e6ebf0', '#bcc7d3', '#7f8d9e')); re(g, 0, 850, W, 230, lg(g, 0, 850, 0, 1080, '#aab6c3', '#8391a2')); rr(g, 690, 905, 540, 190, 12, lg(g, 690, 0, 1230, 0, '#f4f6f8', '#d6dde4', '#9aa6b4')); el(g, 960, 905, 270, 34, 0, '#f9fbfc'); });
const B1 = '#1b3f9c', B2 = '#3f6cc9', tex = oc('tx', 1024, 720, (g) => { re(g, 0, 0, 1024, 720, '#f7f9fb'); const band = (y, h, f) => re(g, 0, y, 1024, h, f); for (const y of [64, 78, 150, 226, 240, 560, 574, 690]) band(y, 5, B1);
  for (let i = 0; i < 16; i++) { const x = i * 64 + 32; pa(g, `M${x - 30} 150 Q${x - 26} 100 ${x} 88 Q${x + 26} 100 ${x + 30} 150`, null, B1, 5); el(g, x, 128, 8, 16, 0, B2); } for (let i = 0; i < 16; i++) { const x = i * 64 + 32; pl(g, [[x - 26, 214], [x - 26, 166], [x + 22, 166], [x + 22, 200], [x - 6, 200], [x - 6, 184]], null, B1, 6, true); }
  for (const d of [-1024, 0, 1024]) for (let i = 0; i < 4; i++) { const x = d + i * 256 + 128, up = i % 2 ? 1 : -1, y = 400; cu(g, [[x - 128, y], [x - 64, y - up * 130], [x, y], [x + 64, y + up * 130], [x + 128, y]], null, B1, 8); ci(g, x, y, 62, '#f7f9fb'); for (const [r, n, f] of [[58, 11, B2], [40, 9, B1], [23, 7, B2]]) for (let q = 0; q < n; q++) { const a = (q / n) * TAU + r; el(g, x + Math.cos(a) * r * 0.68, y + Math.sin(a) * r * 0.68, r * 0.4, r * 0.24, a, f, '#f7f9fb', 2.5); } ci(g, x, y, 9, '#f7f9fb'); for (const s of [-1, 1]) { spi(g, x + 64 * s, y + up * s * 88, 31, 1.6, s * up, B1, 6, 1.5); for (let q = 0; q < 5; q++) { const a = q * 1.1 + (i % 2) * 2; el(g, x + 98 * s + Math.cos(a) * 30, y + up * s * 42 + Math.sin(a) * 44, 22, 8, a, q % 2 ? B1 : B2); } } }
  for (let i = 0; i < 20; i++) { const x = i * 51.2 + 25; pa(g, `M${x - 24} 684 L${x - 24} 626 Q${x} 568 ${x + 24} 626 L${x + 24} 684`, null, B1, 5); el(g, x, 648, 7, 24, 0, B2); } });
const R = prof([[0, 0.34], [0.035, 0.36], [0.09, 0.26], [0.2, 0.24], [0.3, 0.44], [0.47, 0.9], [0.56, 0.98], [0.66, 0.92], [0.84, 0.58], [0.95, 0.46], [0.965, 0.5], [1, 0.5]]);
shad(c, 990, 912, 330, 30, '40,52,75', 0.6); revo(c, 'v', tex, R, 960, 160, 560, 760, t / 2, 1, 0.9); el(c, 960, 163, 95, 17, 0, '#eef3f8'); el(c, 960, 166, 80, 12, 0, '#43536e');
const q = fr(t * 1 + 0.2); op(c, 0.25, () => re(c, 0, 0, W, H, rg(c, 560 + 200 * wave(t, 1), 260, 700, 'rgba(255,255,255,.8)', 'rgba(255,255,255,0)')));
};

/** Pasu biru putih berpusing, sulur bunga kobalt mengelilingi badan. */
export const X0853CobaltVaseTurn: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
