// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : s.length === 4 ? [1, 2, 3].map((i) => parseInt(s[i] + s[i], 16)) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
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
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, rg(g, 960, 540, 1150, '#d3363a', '#b3202a', '#7a0f1c')); for (let i = 0; i < 9000; i++) { const x = hs(i, 1) * W, y = hs(i, 2) * H, a = hs(i, 3) * 3; ln(g, x, y, x + 9 * Math.cos(a), y + 9 * Math.sin(a), hs(i, 4) > 0.5 ? 'rgba(255,170,150,.09)' : 'rgba(70,0,10,.11)', 1.6); } }); const lob = (R, n, k) => Array.from({length: 240}, (_, i) => { const a = (i / 240) * TAU, q = fr((a / TAU) * n) * 2 - 1, v = Math.abs(q), r = R * (0.58 + 0.34 * Math.cos(v * Math.PI * 0.5) ** 0.7 + k * 0.16 * Math.max(0, 1 - v * 3.4) ** 1.4 - 0.1 * Math.exp(-(((v - 0.62) / 0.13) ** 2)) + 0.07 * Math.exp(-(((v - 0.82) / 0.12) ** 2))); return [r * Math.cos(a + Math.PI / n), r * Math.sin(a + Math.PI / n)]; }), st1 = (P, f, w) => { c.setLineDash([13, 9]); c.lineCap = 'butt'; pl(c, P, null, f, w); c.setLineDash([]); }, E = (v) => v * v * (3 - 2 * v), stp = (o) => { const u = fr(t * 2 + o); return (TAU / 8) * (Math.floor(t * 2 + o) + E(cl((u - 0.2) / 0.6))) - 0; }; const LY = [[505, 4, 1, '#8f1422', '#f2b04a', 1, 0], [430, 4, 1, '#f9b08a', '#c4262e', -1, 0.1], [352, 8, 0.8, '#c4262e', '#ffd9a0', 1, 0.2], [270, 4, 1, '#f2b04a', '#a5141f', -1, 0.3], [186, 8, 0.7, '#ffe2c8', '#c4262e', 1, 0.4]]; for (const [R, n, k, f, s, d, o] of LY) { const a = 2 * d * stp(o), P = lob(R, n, k); c.save(); c.translate(960, 540); c.save(); c.translate(9, 17); c.rotate(a); c.shadowColor = 'rgba(60,0,8,.6)'; c.shadowBlur = 24; pl(c, P, 'rgba(60,0,8,.45)'); c.restore(); c.rotate(a); pl(c, P, f); pl(c, P, null, sh(f, 0.14), 4); st1(P.map(([x, y]) => [x * 0.945, y * 0.945]), s, 4.5); for (let i = 0; i < n; i++) { const b = ((i + 0.5) / n) * TAU + Math.PI / n, r = R * 0.77; if (n === 4) { for (const e of [-1, 1]) spi(c, r * Math.cos(b + e * 0.24) * 0.98, r * Math.sin(b + e * 0.24) * 0.98, R * 0.085, 1.5, e, s, 5, b + e * 1.4); ci(c, R * 0.9 * Math.cos(b), R * 0.9 * Math.sin(b), R * 0.028, s); } else ci(c, r * Math.cos(b), r * Math.sin(b), R * 0.045, s); } c.restore(); } c.save(); c.translate(960, 540); ci(c, 5, 9, 96, 'rgba(60,0,8,.45)'); ci(c, 0, 0, 94, '#a5141f'); c.rotate(-TAU * t); st1(Array.from({length: 60}, (_, i) => [82 * Math.cos((i / 60) * TAU), 82 * Math.sin((i / 60) * TAU)]), '#ffd9a0', 4.5); blos(c, 0, 0, 60, 0, '#f2b04a', '#fff0dc', 5); c.restore();
};

/** Medalion kolar awan empat lobus berlapis berpusing bertentangan seperti kunci. */
export const X0997CloudCollarMedallion: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
