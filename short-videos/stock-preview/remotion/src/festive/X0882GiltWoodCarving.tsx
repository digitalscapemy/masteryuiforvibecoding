// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Kanvas luar sekali lukis, saiz w x h (2x). */
const oc = (key, w, h, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = w * 2; o.height = h * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineCap = 'round'; g.lineJoin = 'round'; fn(g); memo[key] = o; } return memo[key]; };

const gold = (g, shape, l) => { g.save(); g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 22; g.shadowOffsetX = 7; g.shadowOffsetY = 13; g.beginPath(); shape(); g.fillStyle = '#7a4a10'; g.fill('evenodd'); g.restore(); g.beginPath(); shape(); g.fillStyle = lg(g, 300, 100, 1600, 1000, sh('#f4c552', l), sh('#c98a24', l), sh('#8f5712', l)); g.fill('evenodd'); g.strokeStyle = 'rgba(255,236,170,.75)'; g.lineWidth = 2.4; g.stroke(); };

const draw = (c, t) => {
re(c, 0, 0, W, H, '#1c0605'); const fx = 960 + 40 * wave(t, 2), fl = 0.8 + 0.1 * wave(t, 5) + 0.06 * wave(t, 11, 0.3); ci(c, fx, 560, 720, rg(c, fx, 560, 720, `rgba(255,150,50,${0.85 * fl})`, `rgba(190,60,20,${0.5 * fl})`, 'rgba(40,8,5,0)'));
const lay = (key, dx, dy, fn) => { st(c, key + 'x', () => {}); const o = oc(key, W + 80, H + 80, (g) => { g.translate(40, 40); fn(g); }); c.drawImage(o, -40 + dx, -40 + dy, W + 80, H + 80); }, P = (d) => [d * wave(t, 1), d * 0.45 * wave(t, 1, 0.25)];
lay('back', ...P(5), (g) => { gold(g, () => { g.rect(420, 120, 1080, 840); for (let j = 0; j < 9; j++) for (let i = 0; i < 12; i++) { const x = 465 + i * 90, y = 168 + j * 93; g.moveTo(x, y - 36); g.lineTo(x + 35, y); g.lineTo(x, y + 36); g.lineTo(x - 35, y); g.closePath(); } }, -0.5); });
lay('leaf', ...P(-9), (g) => { const q = mulberry32(6); g.lineWidth = 20; for (const p of [[[430, 940], [560, 760], [700, 620], [660, 420], [780, 250]], [[700, 620], [860, 560], [1000, 600], [1120, 480], [1290, 440]], [[1490, 940], [1380, 800], [1260, 760], [1180, 640]], [[1120, 480], [1180, 330], [1330, 250]]]) { cu(g, p.map(([a, b]) => [a + 6, b + 12]), null, 'rgba(0,0,0,.6)', 30); cu(g, p, null, '#8f5712', 25); cu(g, p.map(([a, b]) => [a - 3, b - 4]), null, '#e0aa3c', 13); } for (let i = 0; i < 74; i++) { const S = [[520, 800], [650, 560], [700, 340], [860, 560], [1120, 480], [1260, 760], [1400, 820], [1220, 300], [560, 660], [1010, 610]][i % 10], x = S[0] + (q() - 0.5) * 190, y = S[1] + (q() - 0.5) * 170, a = q() * TAU, L = 50 + 34 * q(); gold(g, () => { g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a - 0.5) * L * 0.7, y + Math.sin(a - 0.5) * L * 0.7, x + Math.cos(a) * L, y + Math.sin(a) * L); g.quadraticCurveTo(x + Math.cos(a + 0.5) * L * 0.7, y + Math.sin(a + 0.5) * L * 0.7, x, y); }, -0.14 + 0.3 * q()); ln(g, x, y, x + Math.cos(a) * L * 0.86, y + Math.sin(a) * L * 0.86, 'rgba(90,50,8,.7)', 2.5); } });
lay('bird', ...P(-17), (g) => { for (const [x, y, s, d] of [[820, 420, 1.15, 1], [1180, 680, 1.05, -1], [590, 770, 0.8, 1]]) tr(g, x, y, 0, s * d, s, () => { for (let i = 0; i < 6; i++) gold(g, () => { g.moveTo(-60, 10); g.quadraticCurveTo(-150, 20 + i * 15, -232 + i * 9, -44 + i * 34); g.quadraticCurveTo(-140, 50 + i * 12, -50, 30); }, 0.05 + i * 0.04); gold(g, () => { g.moveTo(-80, 20); g.bezierCurveTo(-40, -60, 50, -70, 84, -76); g.bezierCurveTo(130, -84, 142, -40, 110, -14); g.bezierCurveTo(90, 40, 0, 70, -80, 20); }, 0.25); gold(g, () => { g.moveTo(132, -62); g.lineTo(176, -50); g.lineTo(130, -42); g.closePath(); }, 0.4); ci(g, 108, -58, 7, '#3a1a05'); for (let r = 0; r < 3; r++) for (let i = 0; i < 6 - r; i++) gold(g, () => g.ellipse(-50 + i * 20 + r * 12, -12 + r * 17, 22, 11, -0.4, 0, TAU), 0.35 - r * 0.1); for (const a of [-1.2, -0.9, -0.6]) ln(g, 104, -80, 104 - Math.cos(a) * 34, -80 + Math.sin(a) * 34, '#f4c552', 5); }); for (const [x, y, r] of [[1000, 250, 62], [700, 590, 50], [1350, 560, 58], [960, 830, 64]]) { for (let q = 2; q > 0; q--) for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU + q * 0.45; gold(g, () => g.ellipse(x + Math.cos(a) * r * 0.42 * q * 0.72, y + Math.sin(a) * r * 0.42 * q * 0.72, r * 0.44, r * 0.3, a, 0, TAU), 0.3 - q * 0.1); } gold(g, () => g.arc(x, y, r * 0.2, 0, TAU), 0.5); } });
st(c, 'fr', (g) => { for (const [x, w] of [[0, 420], [1500, 420]]) { re(g, x, 0, w, H, lg(g, x, 0, x + w, 0, '#4a120e', '#6b1c14', '#3a0c0a')); for (let i = 0; i < 24; i++) ln(g, x + w * hs(i, x), 0, x + w * hs(i, x) + 6, H, 'rgba(20,2,2,.3)', 3); g.strokeStyle = '#c98a24'; g.lineWidth = 7; g.strokeRect(x + 56, 90, w - 112, 900); g.lineWidth = 2; g.strokeRect(x + 76, 110, w - 152, 860); } re(g, 400, 0, 1120, 110, '#4a120e'); re(g, 400, 970, 1120, 110, '#4a120e'); g.strokeStyle = '#8f5712'; g.lineWidth = 30; g.strokeRect(414, 110, 1092, 860); g.strokeStyle = '#f4c552'; g.lineWidth = 8; g.strokeRect(404, 100, 1112, 880); g.strokeRect(428, 124, 1064, 832); });
re(c, 0, 0, W, H, rg(c, fx, 560, 1300, `rgba(255,170,70,${0.22 * fl})`, 'rgba(0,0,0,0)', 'rgba(10,0,0,.62)')); for (let i = 0; i < 9; i++) { const a = pulse(t, hs(i, 1), 0.03), x = 480 + 960 * hs(i, 2), y = 180 + 720 * hs(i, 3); op(c, a, () => { ln(c, x - 22, y, x + 22, y, '#fff6d0', 3); ln(c, x, y - 22, x, y + 22, '#fff6d0', 3); ci(c, x, y, 5, '#fff'); }); }
};

/** Panel ukiran kayu tembus bersalut emas, cahaya lilin berkelip antara lapisan. */
export const X0882GiltWoodCarving: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
