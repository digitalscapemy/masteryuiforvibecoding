// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const fr = (x) => ((x % 1) + 1) % 1;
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
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#a9dcd6', '#d3efe6', '#f3faf4')); for (let j = 0; j < 2; j++) for (let i = 0; i < 15; i++) { const x = ((i + 0.5 * hs(i, j)) / 15) * W, w = 15 + j * 9, h = 1080; re(g, x, 0, w, h, j ? '#8fcbb0' : '#b5e0cf'); for (let q = 0; q < 8; q++) { re(g, x - 2, 60 + q * 140 + 60 * hs(i, q), w + 4, 6, j ? '#74b598' : '#a3d6c2'); } for (let q = 0; q < 5; q++) { const y = 90 + q * 150 + 70 * hs(q, i), s = q % 2 ? 1 : -1; for (let e = 0; e < 3; e++) el(g, x + w / 2 + s * 46, y - 12 + e * 14, 44, 9, s * (0.2 + e * 0.25), j ? '#7cc09e' : '#a9dbc6'); } } const p = []; for (let x = 0; x <= W; x += 20) p.push([x, 860 - 34 * Math.sin(x * 0.0035)]); pl(g, [...p, [W, H], [0, H]], lg(g, 0, 830, 0, 1080, '#ffffff', '#dcebf2')); });
const X = 720, ch = Math.sin(TAU * 8 * t), br = 0.012 * wave(t, 2), til = 0.03 * wave(t, 1), WH = '#fdfdf8', BK = '#2b2d38'; shad(c, X, 940, 340, 36, '90,130,150', 0.5);
tr(c, X, 940, 0, 1 + br, 1 - br, () => { for (const s of [-1, 1]) tr(c, s * 150, -40, s * (0.16 + 0.07 * wave(t, 2, s * 0.1)), 1, 1, () => { el(c, 0, 0, 82, 66, 0, BK); el(c, s * 26, -4, 38, 44, 0, '#f2b3a8'); for (const [a, b] of [[-22, -40], [6, -48], [34, -40]]) ci(c, s * 26 + a * 0.7, b, 10, '#f2b3a8'); }); el(c, 0, -170, 205, 190, 0, WH); el(c, 0, -150, 150, 140, 0, 'rgba(210,226,232,.4)'); el(c, 0, -270, 196, 76, 0, BK); el(c, 0, -322, 190, 64, 0, WH);
  tr(c, 0, -380, til, 1, 1, () => { for (const s of [-1, 1]) { const ew = 0.1 * pulse(fr(t * 2), 0.3, 0.03); tr(c, s * 146, -126, s * ew, 1, 1, () => { ci(c, 0, 0, 56, BK); ci(c, 0, 5, 28, '#4b4e5e'); }); } el(c, 0, 0, 212, 176, 0, WH); for (const s of [-1, 1]) { el(c, s * 84, -8, 50, 62, s * 0.45, BK); const bl = pulse(t, 0.2, 0.01) + pulse(t, 0.7, 0.01); ci(c, s * 76, -8, 21, '#fff'); el(c, s * 74, -6, 15, 15 * (1 - bl) + 1.5, 0, '#15161f'); ci(c, s * 74 + 5, -12, 5 * (1 - bl), '#fff'); el(c, s * 140, 56, 32, 19, 0, 'rgba(246,160,160,.6)'); } el(c, 0, 62, 78, 56, 0, '#fff'); el(c, 0, 34, 26, 17, 0, BK); el(c, -7, 29, 8, 4, 0, 'rgba(255,255,255,.7)'); const mo = 9 + 7 * ch; cu(c, [[0, 50], [0, 60]], null, BK, 5); el(c, 0, 74, 25, Math.max(3, mo), 0, '#8f3a3f'); cu(c, [[-36, 62], [-18, 74], [0, 62], [18, 74], [36, 62]], null, BK, 5); el(c, -100 + 6 * ch * 0.5, 62, 24, 20, 0, 'rgba(255,255,255,.01)'); });
  const bite = fr(t * 2), bx2 = 24, by = -296 + 9 * ch; tr(c, bx2, by, -0.62 + 0.05 * ch, 1, 1, () => { rr(c, -2, -14, 290 - 90 * bite, 27, 12, lg(c, 0, -14, 0, 13, '#a9dc7c', '#6fb850', '#4a8f3c')); for (let q = 1; q < 4; q++) rr(c, q * 62, -16, 7, 31, 3, '#4a8f3c'); for (let q = 0; q < 3; q++) el(c, 286 - 90 * bite + 26, -14 + q * 14, 38, 9, -0.3 + q * 0.3, '#5fa84a'); }); for (const s of [-1, 1]) { const ex = s * 196, ey = -170, hx2 = s < 0 ? 52 : 130, hy = s < 0 ? -276 + 8 * ch : -352 + 9 * ch; cu(c, [[s * 168, -290], [ex, ey], [hx2, hy]], null, BK, 78); ci(c, hx2, hy, 43, BK); } });
for (let i = 0; i < 7; i++) { const q = fr(i / 7 + t * 3); op(c, 1 - q, () => el(c, X + 40 + (i - 3) * 26 * q, 650 + 190 * q * q, 6, 4, i + q * 6, '#7cc05a')); } for (let i = 0; i < 130; i++) { const z = hs(i, 1), q = fr(hs(i, 2) + t * (1 + Math.floor(z * 2.3))), x = fr(hs(i, 3) + 0.03 * wave(t, 1, z) + 0.03 * q) * W; ci(c, x, q * 1130 - 25, 3 + 8 * z, `rgba(255,255,255,${0.6 + 0.4 * z})`); }
};

/** Panda duduk mengunyah batang hijau ketika salji turun lembut. */
export const X0933PandaSnowBranch: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
