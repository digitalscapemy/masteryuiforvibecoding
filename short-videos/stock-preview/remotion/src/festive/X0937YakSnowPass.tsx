// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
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
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Kanvas luar sekali lukis, saiz w x h (2x). */
const oc = (key, w, h, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = w * 2; o.height = h * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineCap = 'round'; g.lineJoin = 'round'; fn(g); memo[key] = o; } return memo[key]; };
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };



const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, 0, H, '#7fa9cf', '#b9d3e6', '#eaf2f6')); const M = (key, sp, n, b, a, f, s2) => { const o = oc(key, W, H, (g) => { const Y = (x) => { const u = (x / W) * TAU; return b - a * (0.5 + 0.3 * Math.sin(u * n + 1) + 0.2 * Math.sin(u * n * 2 + 2) + 0.09 * Math.sin(u * n * 5)); }, p = []; for (let x = 0; x <= W; x += 8) p.push([x, Y(x)]); pl(g, [...p, [W, H], [0, H]], f); g.save(); g.clip(); for (let i = 0; i < 90; i++) { const x = hs(i, n) * W, y = Y(x), l = 60 + 170 * hs(n, i); for (const d of [-W, 0, W]) pl(g, [[x + d - 20, y - 20], [x + d + 26, y - 10], [x + d + 46 + 30 * hs(i, 4), y + l], [x + d + 6, y + l * 0.6]], s2); } g.restore(); }), x = -fr(t * sp) * W; c.drawImage(o, x, 0, W, H); c.drawImage(o, x + W - 0.6, 0, W, H); }; M('m0', 1, 2, 640, 420, '#8fb0cf', 'rgba(250,252,255,.8)'); M('m1', 1, 3, 760, 260, '#6f92b5', 'rgba(244,249,255,.75)');
const GY = (x) => 860 + 10 * Math.sin(((x + t * 2 * W) / W) * TAU * 2), g1 = []; for (let x = -10; x <= W + 10; x += 20) g1.push([x, GY(x)]); pl(c, [...g1, [W, H], [0, H]], lg(c, 0, 850, 0, 1080, '#fbfdff', '#cfdfec')); for (let i = 0; i < 22; i++) { const q = fr(hs(i, 1) - t * 2), x = -100 + q * (W + 200), y = 890 + 170 * hs(i, 2); el(c, x, y, 60 + 90 * hs(i, 3), 6, 0, 'rgba(150,180,210,.3)'); } for (let i = 0; i < 9; i++) { const q = fr(hs(i, 5) - t * 2), x = -100 + q * (W + 200), y = 880 + 160 * hs(i, 6), s = 14 + 26 * hs(i, 7); pl(c, [[x - s, y], [x - s * 0.5, y - s * 0.9], [x + s * 0.4, y - s], [x + s, y]], '#5f7388'); pl(c, [[x - s * 0.5, y - s * 0.9], [x + s * 0.4, y - s], [x + s * 0.2, y - s * 0.66], [x - s * 0.3, y - s * 0.6]], '#fff'); }
const X = 880, Y = 872, g0 = 6 * t, bob = 6 * Math.sin(TAU * 12 * t), D = '#3a2a26', wind = (k, p) => 15 * k * Math.sin(TAU * 3 * t + p) - 10 * k; shad(c, X, Y + 12, 330, 24, '70,100,135', 0.5); c.save(); c.translate(X, Y); const leg = (x, p, f) => { const q = fr(g0 + p), sx = q < 0.6 ? mx(46, -46, q / 0.6) : mx(-46, 46, sm(0, 1, (q - 0.6) / 0.4)), up = q < 0.6 ? 0 : 32 * Math.sin(((q - 0.6) / 0.4) * Math.PI); cu(c, [[x, -150], [x + sx * 0.4 + 6, -70 - up * 0.5], [x + sx, -10 - up]], null, f, 44); rr(c, x + sx - 25, -22 - up, 50, 24, 8, '#1d1514'); }; leg(-170, 0.5, '#241a18'); leg(140, 0, '#241a18'); leg(-130, 0, D); leg(182, 0.5, D); c.translate(0, bob);
cu(c, [[-262, -270], [-320, -250 + 9 * wave(t, 2)], [-334, -170]], null, D, 26); for (let i = 0; i < 26; i++) { const x = -334 + 42 * (hs(i, 1) - 0.5); cu(c, [[x, -190], [x - 14 + wind(0.6, i * 0.3), -130], [x - 26 + wind(1.4, i * 0.3), -74 - 20 * hs(i, 2)]], null, mc('#2a1d1a', '#8a6a58', hs(i, 3)), 6); }
c.beginPath(); c.moveTo(-270, -190); c.bezierCurveTo(-290, -300, -200, -340, -80, -330); c.bezierCurveTo(20, -330, 60, -420, 150, -410); c.bezierCurveTo(230, -400, 262, -320, 262, -240); c.bezierCurveTo(250, -130, 120, -120, 0, -120); c.bezierCurveTo(-120, -110, -250, -110, -270, -190); c.closePath(); c.fillStyle = lg(c, 0, -420, 0, -110, '#7a5a4a', '#4b3630', '#2a1d1a'); c.fill(); for (let i = 0; i < 560; i++) { const u = hs(i, 11), x = -262 + 520 * u, tp = -330 - 84 * Math.exp(-(((x - 150) / 90) ** 2)) + 46 * sm(-180, -270, x) + 40 * sm(210, 262, x), v = hs(i, 12), y = mx(tp + 8, -150, v), l = 34 + 66 * v, p = u * 7; cu(c, [[x, y], [x - 7 + wind(0.4, p), y + l * 0.5], [x - 16 + wind(0.9, p), y + l]], null, mc('#241816', '#a8826a', hs(i, 13) * (1 - v * 0.35)), 3.6); } for (let i = 0; i < 150; i++) { const u = i / 150, x = -268 + 520 * u, l = 96 + 46 * hs(i, 14); cu(c, [[x, -168], [x - 9 + wind(0.6, u * 7), -168 + l * 0.5], [x - 24 + wind(1.5, u * 7), -168 + l]], null, mc('#1d1312', '#6b4e42', hs(i, 15)), 7); } for (let i = 0; i < 34; i++) { const x = -210 + 400 * hs(i, 16), y = -322 - 84 * Math.exp(-(((x - 150) / 90) ** 2)) + 6; el(c, x, y, 20, 7, 0, 'rgba(255,255,255,.85)'); }
c.save(); c.translate(276, -286); c.rotate(0.08 + 0.045 * Math.sin(TAU * 12 * t + 1)); for (const s of [1, 0]) { const o = s ? -14 : 0; cu(c, [[8 + o, -58], [-26 + o, -122 - s * 6], [26 + o, -164], [66 + o, -150]], null, s ? '#8d8272' : '#d9cfbb', 17); cu(c, [[26 + o, -160], [66 + o, -150]], null, '#4b4238', 8); } c.beginPath(); c.moveTo(-50, -66); c.bezierCurveTo(20, -96, 74, -50, 92, 10); c.bezierCurveTo(108, 50, 90, 76, 56, 74); c.bezierCurveTo(10, 66, -40, 30, -60, -10); c.closePath(); fs(c, '#4b3630'); for (let i = 0; i < 74; i++) { const x = -50 + 90 * hs(i, 21), y = -66 + 80 * hs(i, 22); cu(c, [[x, y], [x + 6, y + 20], [x + 2 + wind(0.5, i), y + 46]], null, mc('#2a1d1a', '#9c7a66', hs(i, 23)), 4); } el(c, 84, 52, 26, 24, 0.3, '#b59a88'); ci(c, 98, 46, 5, '#1d1312'); ci(c, 46, -8, 8.5, '#150d0c'); ci(c, 48, -11, 2.6, '#fff'); el(c, -30, -36, 40, 14, 2.7 + 0.12 * wave(t, 4), '#3a2a26'); rr(c, -62, 30, 90, 17, 8, '#c9402f'); ci(c, 10, 62, 15, '#e9b64a', '#8d5c14', 3); for (let i = 0; i < 3; i++) { const q = fr(i / 3 + t * 3); op(c, 0.5 * (1 - q), () => ci(c, 116 + 110 * q, 46 - 24 * q, 8 + 34 * q, '#fff')); } c.restore(); c.restore();
for (let i = 0; i < 190; i++) { const z = hs(i, 31), q = fr(hs(i, 32) - t * (2 + Math.floor(z * 3))), x = -60 + q * (W + 120), y = hs(i, 33) * H + 40 * Math.sin(q * 6 + i); rr(c, x, y, 6 + 26 * z, 2.5 + 3.5 * z, 3, `rgba(255,255,255,${0.5 + 0.5 * z})`); } for (let i = 0; i < 5; i++) { const q = fr(i / 5 - t * 2); tr(c, -500 + q * 2920, 880 + 60 * hs(i, 8), 0, 1, 0.14, () => ci(c, 0, 0, 480, rg(c, 0, 0, 480, 'rgba(255,255,255,.75)', 'rgba(255,255,255,0)'))); }
};

/** Yak berbulu panjang berjalan di laluan gunung bersalji. */
export const X0937YakSnowPass: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
