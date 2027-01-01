// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : s.length === 4 ? [1, 2, 3].map((i) => parseInt(s[i] + s[i], 16)) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const rn = (s, n, fn) => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => fn(r, i)); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };



const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, 0, 640, '#0c0208', '#2f0612', '#7a1018')); rn(5, 90, (r, i) => { const x = r() * W, y = r() * 420; op(c, 0.3 + 0.6 * Math.abs(wave(t, 2, r())), () => ci(c, x, y, 0.8 + 1.6 * r(), '#ffd9a0')); void i; }); ci(c, 960, 500, 520, rg(c, 960, 500, 520, 'rgba(255,110,60,.55)', 'rgba(255,70,50,.18)', 'rgba(255,60,50,0)')); ci(c, 960, 470, 205, lg(c, 0, 265, 0, 675, '#ffd98a', '#f5683c', '#b5141f')); const NZ = 34, per = 24, mv = fr(t) * 6, h0 = (i, j) => { const q = ((j % per) + per) % per, a = (q / per) * TAU, e = Math.abs(i) / 15; return (0.25 + 1.5 * sm(0.05, 0.75, e)) * (1.5 + 0.9 * Math.sin(i * 0.9 + Math.cos(a) * 2) + 0.8 * Math.cos(i * 0.55 - Math.sin(a) * 2.4) + 1.5 * hs(i + 40, q % per)) * 1.02; }; void per; const HT = (i, j) => { const k = ((j % 6) + 6) % 6; return h0(i, k * 4 + 1); }; const P = (i, z, h) => { const d = z + 1.1, f = 820 / d; return [960 + i * 1.15 * f, 540 + (2.9 - h) * f * 0.92, d]; }; for (let j = NZ; j >= 0; j--) { const z0 = j - fr(mv), jj = j + Math.floor(mv); if (z0 < -0.6) continue; for (let i = -17; i < 17; i++) { const a = P(i, z0 + 1, HT(i, jj + 1)), b = P(i + 1, z0 + 1, HT(i + 1, jj + 1)), d = P(i + 1, z0, HT(i + 1, jj)), e = P(i, z0, HT(i, jj)); if (Math.max(a[0], b[0], d[0], e[0]) < -50 || Math.min(a[0], b[0], d[0], e[0]) > W + 50) continue; const fo = cl(1 - z0 / (NZ - 2)), al = Math.min(1, fo * 1.3) * cl((z0 + 0.6) * 2); if (al <= 0.01) continue; const lt1 = cl(0.5 + (HT(i, jj) - HT(i + 1, jj)) * 0.3); op(c, al, () => { pl(c, [a, b, d, e].map((q) => [q[0], q[1]]), mc('#22040c', '#a01222', lt1 * 0.95)); const w = 7.5 / Math.max(0.9, e[2]) ** 0.55; c.lineCap = 'round'; ln(c, e[0], e[1], d[0], d[1], mc('#d98a2c', '#fff0b8', cl(HT(i, jj) / 5)), w); ln(c, e[0], e[1], a[0], a[1], mc('#d98a2c', '#fff0b8', cl(HT(i, jj) / 5)), w); ln(c, e[0], e[1], b[0], b[1], 'rgba(230,140,50,.45)', w * 0.5); if (z0 < 14 && HT(i, jj) > 2) ci(c, e[0], e[1], w * 1.1, '#fff2c8'); }); } }
};

/** Terbang tanpa henti di atas rangka gunung dawai emas. */
export const X0991WireMountainFlight: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
