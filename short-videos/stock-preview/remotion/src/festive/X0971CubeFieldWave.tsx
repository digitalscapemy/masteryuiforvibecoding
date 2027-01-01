// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : s.length === 4 ? [1, 2, 3].map((i) => parseInt(s[i] + s[i], 16)) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };



const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, 0, H, '#ffd9bf', '#f99a7c', '#c92c30')); const S = 84, hx2 = S * 0.94, hy = S * 0.5; for (let s = -4; s < 29; s++) for (let d = -14; d <= 14; d++) { if ((s + d) & 1) continue; const x = 960 + d * hx2, y = 330 + s * hy, gx = d * 0.94, gy = s - 12, r = Math.hypot(gx, gy), fade = sm(-4, 5, s), h = (95 * Math.sin(TAU * (r / 10 - t * 1)) * Math.exp(-r / 26) + 34 * Math.sin(TAU * (gx / 24 + t)) + 80) * (0.35 + 0.65 * fade), yt = y - h, k = cl((h - 20) / 165), T = mc(mc('#c9202a', '#f2564a', k), '#ffd36a', sm(0.62, 1, k)), L = mc(mc('#7a0a16', '#b8222a', k), '#d98f2c', sm(0.62, 1, k)), Rr = mc(mc('#a3121e', '#d9373a', k), '#f0b040', sm(0.62, 1, k)), dn = 260; if (yt > H + 60 || x < -60 || x > W + 60) continue; op(c, sm(-4, 2, s), () => { pl(c, [[x - hx2, yt], [x, yt + hy], [x, yt + hy + dn], [x - hx2, yt + dn]], L); pl(c, [[x + hx2, yt], [x, yt + hy], [x, yt + hy + dn], [x + hx2, yt + dn]], Rr); pl(c, [[x, yt - hy], [x + hx2, yt], [x, yt + hy], [x - hx2, yt]], T, 'rgba(255,225,190,.35)', 1.5); }); }
re(c, 0, 200, W, 260, lg(c, 0, 200, 0, 460, 'rgba(255,200,170,0)', 'rgba(253,180,148,.5)', 'rgba(250,150,120,0)'));
};

/** Padang kiub isometrik merah naik turun membentuk ombak bulat dengan puncak emas. */
export const X0971CubeFieldWave: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
