// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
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
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Kamera 3D: [x,y,z] y ke atas -> [sx, sy, kedalaman]. */
const cam = (yaw, pitch, dist, f = 1500, cx = 960, cy = 540) => { const a = Math.cos(yaw), b = Math.sin(yaw), p = Math.cos(pitch), q = Math.sin(pitch); return (v) => { const x = v[0] * a - v[2] * b, z0 = v[0] * b + v[2] * a, y = v[1] * p - z0 * q, z = v[1] * q + z0 * p, d = Math.max(1, dist - z); return [cx + (x * f) / d, cy - (y * f) / d, d, x, y, z]; }; };
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };



const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, 0, H, '#f4584e', '#d8333a', '#9c1524')); ci(c, 960, 440, 760, rg(c, 960, 440, 760, 'rgba(255,200,150,.55)', 'rgba(255,160,120,0)')); re(c, 0, 790, W, 290, lg(c, 0, 790, 0, H, '#a51826', '#7a0c1a')); for (const [X, d, ph] of [[420, 1, 0], [1500, -1, 0.4]]) { shad(c, X + 20, 893, 300, 44, '50,0,10', 0.7); const K = cam(0, 0.27, 26, 1900, X, 470), F = [], n = 30, B0 = []; for (let i = 0; i < n; i++) { const a = d * ((TAU / 4) * t * 2 + i * 0.092 + 0.32 * wave(t, 1, i / n)) + ph, s = 1.72 - 0.34 * Math.sin((i / n) * Math.PI), y = -5.6 + i * 0.385, g = i % 5 === 2; B0.push([a, s, y, g]); } B0.forEach(([a, s, y, g]) => { const Q = [0, 1, 2, 3].map((k) => { const b = a + (k / 4) * TAU + TAU / 8; return [s * 1.414 * Math.cos(b), s * 1.414 * Math.sin(b)]; }), hh = 0.3, up = Q.map(([x, z]) => K([x, y + hh, z])), lo = Q.map(([x, z]) => K([x, y, z])); for (let k = 0; k < 4; k++) { const m = (k + 1) % 4, na = a + ((k + 1) / 4) * TAU, nz = Math.sin(na), nx = Math.cos(na); if (nz < 0.04) continue; const l = cl(0.5 - nx * 0.45 + nz * 0.18); const f = g ? mc('#8d5a14', '#ffe08a', l) : mc('#7d0b18', '#f6645a', l); pl(c, [up[k], up[m], lo[m], lo[k]], f, f, 1.2); ln(c, up[k][0], up[k][1], up[m][0], up[m][1], g ? 'rgba(255,250,210,.7)' : 'rgba(255,200,170,.5)', 2.4); } pl(c, up, g ? '#ffe9a8' : '#f9857a', g ? '#fff6cc' : 'rgba(255,214,190,.7)', 2); const sh0 = up.map(([x, yy]) => [X + (x - X) * 0.9, yy]); pl(c, sh0, 'rgba(70,0,12,.28)'); }); void F; }
for (let i = 0; i < 30; i++) { const q = fr(hs(i, 1) + t), x = 620 + 700 * hs(i, 2); op(c, 0.9 * Math.sin(q * Math.PI), () => ci(c, x + 20 * wave(t, 1, hs(i, 3)), 960 - q * 900, 2 + 4 * hs(i, 4), '#ffe2a0')); }
};

/** Dua menara kepingan segi empat berpusing berperingkat membentuk pilin. */
export const X0984TwistColumnTower: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
