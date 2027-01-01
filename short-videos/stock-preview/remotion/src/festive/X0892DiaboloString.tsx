// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };



const draw = (c, t) => {
re(c, 0, 0, W, H, '#fbeed3'); for (let i = 0; i < 9; i++) { ci(c, 960, 1180, 300 + i * 150 + 20 * wave(t, 1, i * 0.1), null, i % 2 ? '#f6dcae' : '#f9e5c0', 46); } 
const u = fr(t * 2 + 0.62), Q0 = u < 0.42 ? u / 0.42 : 0, air = u > 0.42 && u < 0.92, v = cl((u - 0.42) / 0.5), sw = Math.sin(TAU * Q0) * 0.9, gy = 690, H0 = 540, X = 960 + (air ? 0 : 130 * Math.sin(Q0 * TAU)) , ten = air ? 0 : Math.sin(sm(0, 1, u / 0.42) * Math.PI), Yc = air ? gy - 4 * H0 * v * (1 - v) : gy + 46 * (u > 0.92 ? 1 - (u - 0.92) / 0.08 : 1 - sm(0.3, 0.42, u)) * (u < 0.06 || u > 0.92 ? 1 : 1);
const y0 = u > 0.92 ? gy + 46 * Math.sin(((u - 0.92) / 0.08) * Math.PI / 2) : Yc, lift = air ? 46 * Math.sin(v * Math.PI) : 0, hl = [470 + 26 * Math.sin(Q0 * TAU) * (air ? 0 : 1) - lift, 470 + (air ? 30 : 46 * Math.sin(Q0 * TAU * 2))], hr = [1450 + 26 * Math.sin(Q0 * TAU) * (air ? 0 : 1) + lift, 470 - (air ? -30 : 46 * Math.sin(Q0 * TAU * 2))];
for (const [h, s] of [[hl, -1], [hr, 1]]) tr(c, h[0], h[1], s * (0.72 + 0.12 * wave(t, 2)), 1, 1, () => { rr(c, -12, -6, 24, 400, 12, '#c8473a'); rr(c, -12, 40, 24, 30, 2, '#f2b63c'); rr(c, -12, 170, 24, 30, 2, '#f2b63c'); rr(c, -15, 260, 30, 134, 15, '#234a8c'); ci(c, 0, 0, 14, '#f2b63c'); });
c.lineWidth = 7; c.strokeStyle = '#2a2430'; c.beginPath(); c.moveTo(...hl); if (air) { const sag = gy + 20 - 150 * Math.sin(v * Math.PI); c.quadraticCurveTo(960, sag * 2 - (hl[1] + hr[1]) / 2, ...hr); } else { c.lineTo(X - 15, y0 + 16); c.quadraticCurveTo(X, y0 + 28, X + 15, y0 + 16); c.lineTo(...hr); } c.stroke();
const dia = (x, y, a, al2, sc = 1) => op(c, al2, () => tr(c, x, y, a, sc, sc, () => { for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 9, -13); c.quadraticCurveTo(s * 60, -24, s * 122, -98); c.quadraticCurveTo(s * 152, 0, s * 122, 98); c.quadraticCurveTo(s * 60, 24, s * 9, 13); c.closePath(); fs(c, s < 0 ? '#e2403a' : '#2f6fc0'); c.beginPath(); c.moveTo(s * 78, -47); c.quadraticCurveTo(s * 98, 0, s * 78, 47); c.lineTo(s * 98, 68); c.quadraticCurveTo(s * 120, 0, s * 98, -68); c.closePath(); fs(c, '#f2b63c'); el(c, s * 124, 0, 21, 98, 0, sh(s < 0 ? '#e2403a' : '#2f6fc0', -0.28)); for (let q = 0; q < 5; q++) { const e = fr(q / 5 + t * 24) * Math.PI * 2; el(c, s * 124 + Math.cos(e) * 12, Math.sin(e) * 60, 4, 15, 0, q % 2 ? '#fbeed3' : '#f2b63c'); } el(c, s * 128, 0, 6, 24, 0, '#fbeed3'); } rr(c, -15, -15, 30, 30, 5, '#2a2430'); }));
const ra = air ? 0.5 * Math.sin(v * Math.PI * 2) : 0.09 * Math.sin(Q0 * TAU); if (air) for (let i = 7; i > 0; i--) { const w = Math.max(0, v - i * 0.022); dia(960, gy - 4 * H0 * w * (1 - w), 0.5 * Math.sin(w * Math.PI * 2), 0.1 * (1 - i / 9)); } if (air) for (let i = -3; i < 4; i++) { const sp = Math.abs(1 - 2 * v), d = v < 0.5 ? 1 : -1; ln(c, 960 + i * 36, Yc + d * 130, 960 + i * 36, Yc + d * (130 + 120 * sp * (1 - Math.abs(i) * 0.12)), i % 2 ? '#e2403a' : '#2f6fc0', 7); } dia(X, y0, ra, 1);
const hit = u > 0.92 ? (u - 0.92) / 0.08 : u < 0.1 ? 1 + u * 5 : 9; if (hit < 1.5) for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU, r = 150 + 90 * hit; op(c, 1 - hit / 1.5, () => ln(c, 960 + Math.cos(a) * r, gy + Math.sin(a) * r * 0.8, 960 + Math.cos(a) * (r + 42), gy + Math.sin(a) * (r + 42) * 0.8, '#f2b63c', 9)); }
};

/** Yoyo cina diabolo berputar, melambung tinggi dan jatuh semula ke tali. */
export const X0892DiaboloString: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
