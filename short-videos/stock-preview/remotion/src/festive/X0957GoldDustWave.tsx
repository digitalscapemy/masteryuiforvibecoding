// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Kamera 3D: [x,y,z] y ke atas -> [sx, sy, kedalaman]. */
const cam = (yaw, pitch, dist, f = 1500, cx = 960, cy = 540) => { const a = Math.cos(yaw), b = Math.sin(yaw), p = Math.cos(pitch), q = Math.sin(pitch); return (v) => { const x = v[0] * a - v[2] * b, z0 = v[0] * b + v[2] * a, y = v[1] * p - z0 * q, z = v[1] * q + z0 * p, d = Math.max(1, dist - z); return [cx + (x * f) / d, cy - (y * f) / d, d, x, y, z]; }; };



const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, 0, H, '#1a0308', '#4a0812', '#7a1018', '#2a040a')); ci(c, 1100, 640, 900, rg(c, 1100, 640, 900, 'rgba(255,140,60,.3)', 'rgba(255,90,40,0)')); const K = cam(0.16, 0.24, 15, 1250, 960, 500), NX = 190, NZ = 46, B = [[], [], [], []]; for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const x = (i / NX - 0.5) * 30 + 0.13 * (hs(i, j) - 0.5), z = (j / NZ - 0.5) * 15 + 0.3 * (hs(j, i) - 0.5), q = x * 0.36, y = 1.5 * Math.sin(q * 1.3 - TAU * t + z * 0.22) + 0.75 * Math.sin(q * 2.4 + z * 0.5 + TAU * t) + 0.35 * Math.sin(z * 1.1 - TAU * 2 * t + q) - 1.5 + 0.12 * (hs(i, j + 9) - 0.5), p = K([x, y, z]); if (p[0] < -10 || p[0] > W + 10 || p[1] > H + 10) continue; const sl = Math.cos(q * 1.3 - TAU * t + z * 0.22), tw = hs(i * 3, j * 7), b = cl(0.42 + 0.4 * sl + 0.28 * (tw - 0.5) + 0.3 * (tw > 0.93 ? Math.max(0, wave(t, 3, hs(i, 5))) : 0)); B[Math.min(3, Math.floor(b * 4))].push([p[0], p[1], (26 / p[2]) * (0.7 + 0.9 * hs(j, i + 3)), tw]); }
B.forEach((l, k) => { c.fillStyle = ['rgba(140,70,24,.6)', 'rgba(206,124,40,.8)', 'rgba(246,190,86,.95)', '#fff2c0'][k]; c.beginPath(); for (const [x, y, s] of l) { c.moveTo(x + s, y); c.arc(x, y, s, 0, TAU); } c.fill(); }); for (const [x, y, s, tw] of B[3]) if (tw > 0.955) ci(c, x, y, s * 7, rg(c, x, y, s * 7, 'rgba(255,226,140,.55)', 'rgba(255,200,90,0)'));
for (let i = 0; i < 120; i++) { const q = fr(hs(i, 11) + t * (1 + (i % 2))), x = fr(hs(i, 12) + 0.06 * q) * W, y = 800 - q * 720; op(c, Math.sin(q * Math.PI) * (0.3 + 0.7 * Math.abs(Math.sin(q * 20 + i))), () => ci(c, x, y, 1 + 2.6 * hs(i, 13), '#ffd98a')); }
};

/** Gelombang partikel serbuk emas beralun dalam ruang merah gelap. */
export const X0957GoldDustWave: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
