// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, '#3a2115'); for (let i = 0; i < 6; i++) { const y = i * 190 - 30; re(g, 0, y, W, 186, ['#4a2b1a', '#54311e', '#432616'][i % 3]); for (let q = 0; q < 15; q++) { const p = []; for (let x = -20; x <= W + 20; x += 60) p.push([x, y + 8 + q * 12 + 9 * Math.sin(x * 0.0034 + q * 0.5 + i) + 4 * Math.sin(x * 0.013 + q)]); cu(g, p, null, q % 3 ? 'rgba(20,8,4,.26)' : 'rgba(210,150,95,.14)', 1.5 + 2 * hs(i, q)); } } re(g, 0, 0, W, H, rg(g, 700, 260, 1500, 'rgba(255,205,140,.34)', 'rgba(0,0,0,0)', 'rgba(8,2,0,.72)'));
  g.save(); g.translate(1180, 590); g.transform(1, -0.1, 0.12, 0.66, 0, 0); g.save(); g.shadowColor = 'rgba(0,0,0,.75)'; g.shadowBlur = 70; g.shadowOffsetX = 50; g.shadowOffsetY = 80; rr(g, -430, -390, 860, 820, 70, '#1b1a1e'); g.restore(); rr(g, -430, -360, 860, 800, 70, '#111014'); rr(g, -430, -390, 860, 800, 70, lg(g, -430, -390, 430, 410, '#6b6870', '#3c3a42', '#222126')); rr(g, -412, -372, 824, 764, 58, null, 'rgba(255,255,255,.16)', 4);
  g.beginPath(); g.roundRect(-370, -270, 740, 630, 50); g.fillStyle = lg(g, -370, -270, 370, 360, '#242329', '#35333b', '#4a474f'); g.fill(); g.lineWidth = 8; g.strokeStyle = 'rgba(0,0,0,.55)'; g.stroke(); for (let i = -1; i < 2; i++) ruyi(g, i * 230, -316, 0.5 + (i ? 0 : 0.12), '#54515a', '#1c1b20', 5, i < 0 ? 1 : -1); g.restore(); });
const a = TAU * 3 * t, gx = Math.cos(a), gy = Math.sin(a), IX = 1180 + gx * 120, IY = 620 + gy * 62 + gx * -10;
c.save(); c.translate(1180, 590); c.transform(1, -0.1, 0.12, 0.66, 0, 0); c.save(); c.beginPath(); c.roundRect(-362, -262, 724, 614, 46); c.clip(); const P = []; for (let i = 0; i < 46; i++) { const q = (i / 46) * TAU; P.push([-10 + Math.cos(q) * (272 + 15 * Math.sin(q * 3 + 1) + 7 * Math.sin(q * 4 - a)), 60 + Math.sin(q) * (226 + 12 * Math.sin(q * 2 + 2) + 6 * Math.sin(q * 3 + a))]); } cu(c, P, '#07070a', 'rgba(150,150,170,.5)', 4, true); cu(c, P, null, 'rgba(0,0,0,0)', 1, true); c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.closePath(); c.clip(); for (let i = 0; i < 5; i++) { const q = fr(i / 5 + t * 3), r = 50 + q * 260; op(c, 0.5 * (1 - q), () => el(c, gx * 110, 60 + gy * 92, r, r * 0.9, 0, null, '#9aa0b8', 5 * (1 - q) + 1)); } for (let i = 1; i < 15; i++) { const b = a - i * 0.17; op(c, 0.3 * (1 - i / 15), () => ci(c, Math.cos(b) * 110, 60 + Math.sin(b) * 92, 30, '#33343f')); } el(c, -140, -60, 130, 32, -0.5, 'rgba(255,225,180,.3)'); el(c, -110, -40, 60, 12, -0.5, 'rgba(255,240,215,.5)'); c.restore(); c.restore();
c.save(); c.translate(IX + 16, IY + 8); c.scale(1, 0.5); ci(c, 0, 0, 74, 'rgba(0,0,0,.6)'); c.restore(); tr(c, IX, IY, 0.16 + 0.05 * gx, 1, 1, () => { const w = 47; pl(c, [[w, 12], [w + 24, -4], [w + 24, -404], [w, -390]], '#08080b'); pl(c, [[-w, -390], [w, -390], [w + 24, -404], [-w + 24, -404]], '#4b4a55'); rr(c, -w, -390, w * 2, 402, [6, 6, 12, 12], lg(c, -w, 0, w, 0, '#3a3944', '#17161b', '#0d0c10')); rr(c, -w + 10, -376, w * 2 - 20, 330, 5, null, '#c9973c', 3); c.save(); c.beginPath(); c.rect(-w + 12, -374, w * 2 - 24, 326); c.clip(); for (let i = 0; i < 3; i++) ruyi(c, (i % 2 ? 8 : -8), -310 + i * 92, 0.3, '#d9a848', '#5a3a0c', 3, i % 2 ? 1 : -1); for (let i = 0; i < 5; i++) pl(c, [[-44 + i * 20, -50], [-28 + i * 20, -96 - 16 * (i % 2)], [-8 + i * 20, -50]], null, '#d9a848', 3); c.restore(); rr(c, -w + 4, -388, 9, 390, 4, 'rgba(255,255,255,.2)'); });
tr(c, 330, 690, -0.16, 1, 1, () => { rr(c, -250, 34, 620, 22, 11, 'rgba(0,0,0,.4)'); for (const [y, f] of [[0, '#8d3a28'], [-62, '#c99a5a']]) { rr(c, -190, y - 11, 470, 22, 11, lg(c, 0, y - 11, 0, y + 11, sh(f, 0.4), f, sh(f, -0.5))); rr(c, 272, y - 14, 44, 28, 5, '#d9b256'); pl(c, [[316, y - 15], [352, y - 13], [404, y], [352, y + 13], [316, y + 15]], lg(c, 0, y - 15, 0, y + 15, '#efe2c8', '#b59a74', '#4a3a2a')); } });
re(c, 0, 0, W, H, rg(c, 700, 200, 1100, `rgba(255,200,120,${0.1 + 0.025 * wave(t, 2)})`, 'rgba(255,180,90,0)'));
};

/** Batang dakwat berputar atas batu dakwat, kolam dakwat berkilat. */
export const X0872InkstoneGrind: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
