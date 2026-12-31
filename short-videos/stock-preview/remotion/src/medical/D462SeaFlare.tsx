import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Suar kecemasan merah menyala pada boya di laut malam: percikan zarah, asap merah, pantulan berkilau pada ombak. Ruang teks kiri. */
const SP = (() => { const r = mulberry32(9); return Array.from({length: 260}, () => ({p: r(), k: 4 + Math.floor(r() * 6), a: -Math.PI / 2 + (r() - 0.5) * 2.6, v: 90 + r() * 330, s: 0.8 + r() * 2.4, g: 120 + r() * 160})); })();
const SM = (() => { const r = mulberry32(19); return Array.from({length: 40}, () => ({p: r(), a: r(), s: 40 + r() * 60, d: r()})); })(), ST = (() => { const r = mulberry32(29); return Array.from({length: 150}, () => ({x: r() * W, y: r() * 520, r: 0.6 + r() * 1.7, p: r(), k: 1 + Math.floor(r() * 3)})); })();
const GL = (() => { const r = mulberry32(39); return Array.from({length: 620}, () => { const u = r() ** 1.5; return {u, x: (r() - 0.5), p: r(), k: 1 + Math.floor(r() * 3), w: 0.5 + r()}; }); })();
export const D462SeaFlare: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    const HZ = 610, X = 1290 + wave(t, 1) * 14, Yb = 800 + wave(t, 2, 0.1) * 12, tilt = wave(t, 2) * 0.07, fx = X + Math.sin(tilt) * 350, fy = Yb - Math.cos(tilt) * 350, fl = 0.88 + 0.07 * wave(t, 13) + 0.06 * wave(t, 19, 0.3);
    const s = g.createLinearGradient(0, 0, 0, HZ); s.addColorStop(0, '#060a1c'); s.addColorStop(0.7, '#141c40'); s.addColorStop(1, '#2f2140'); g.fillStyle = s; g.fillRect(0, 0, W, HZ);
    for (const q of ST) { g.fillStyle = `rgba(220,230,255,${0.45 + 0.4 * wave(t, q.k, q.p)})`; g.beginPath(); g.arc(q.x, q.y, q.r, 0, TAU); g.fill(); }
    g.fillStyle = '#0c1230'; g.beginPath(); g.moveTo(0, HZ); for (let x = 0; x <= 640; x += 20) g.lineTo(x, HZ - 40 * Math.exp(-(((x - 260) / 170) ** 2)) - 22 * Math.exp(-(((x - 470) / 90) ** 2))); g.lineTo(640, HZ); g.fill();
    const se = g.createLinearGradient(0, HZ, 0, H); se.addColorStop(0, '#2a1c3c'); se.addColorStop(0.2, '#141b3e'); se.addColorStop(1, '#050816'); g.fillStyle = se; g.fillRect(0, HZ, W, H - HZ);
    g.globalCompositeOperation = 'lighter'; const halo = (x: number, y: number, r: number, c: string, a: number, sy = 1) => { g.save(); g.translate(x, y); g.scale(1, sy); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(0.35, `rgba(${c},${a * 0.36})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
    halo(fx, fy, 900, '255,40,40', 0.42 * fl); halo(fx, fy, 330, '255,90,60', 0.5 * fl); halo(X, HZ + 120, 760, '255,40,50', 0.34 * fl, 0.42);
    // kilau ombak
    for (const q of GL) { const y = HZ + 6 + q.u * (H - HZ), sp = 60 + q.u * 520, x = X + q.x * sp * 2 + wave(t, q.k, q.p) * (10 + q.u * 34), a = Math.max(0, wave(t, q.k + 1, q.p * 3)) * (1 - Math.abs(q.x) * 1.5) * fl; if (a <= 0.02) continue; g.fillStyle = `rgba(255,${90 + (1 - Math.abs(q.x) * 2) * 110},${80 + (1 - Math.abs(q.x) * 2) * 60},${a})`; g.beginPath(); g.ellipse(x, y, (8 + q.u * 46) * q.w, 1.4 + q.u * 5, 0, 0, TAU); g.fill(); }
    g.globalCompositeOperation = 'source-over';
    // garis ombak gelap
    for (let i = 0; i < 9; i++) { const y = HZ + 20 + i * i * 5.6 + i * 6, a = 3 + i * 2.6; g.fillStyle = `rgba(6,10,30,${0.34 - i * 0.012})`; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= W; x += 20) g.lineTo(x, y + a * Math.sin(TAU * ((x / W) * (9 - i * 0.7 | 0) + (i % 2 ? t : -t) * 2 + i * 0.3))); for (let x = W; x >= 0; x -= 20) g.lineTo(x, y + 4 + i * 3 + a * Math.sin(TAU * ((x / W) * (9 - i * 0.7 | 0) + (i % 2 ? t : -t) * 2 + i * 0.3 + 0.08))); g.fill(); }
    // asap
    for (const q of SM) { const u = (q.p + t * 2) % 1, x = fx - u * 440 + (q.a - 0.5) * 90 * u + Math.sin(TAU * (u + q.a)) * 26, y = fy - 30 - u * 360 + (q.d - 0.5) * 120 * u, r = q.s * (0.4 + u * 2.6), a = 0.13 * Math.sin(Math.PI * Math.min(1, u * 1.05)) * (1 - u * 0.5), h = g.createRadialGradient(x, y, 0, x, y, r); h.addColorStop(0, `rgba(${255 - u * 90},${70 - u * 20},${70 + u * 10},${a})`); h.addColorStop(1, `rgba(150,30,50,0)`); g.fillStyle = h; g.fillRect(x - r, y - r, r * 2, r * 2); }
    // boya
    const wl = (x: number) => Yb + 46 + 9 * Math.sin(x / 34 - TAU * t * 3); g.save(); g.beginPath(); g.moveTo(X - 300, 0); for (let x = -300; x <= 300; x += 10) g.lineTo(X + x, wl(x)); g.lineTo(X + 300, 0); g.clip(); g.translate(X, Yb); g.rotate(tilt); const b = g.createLinearGradient(-110, 0, 110, 0); b.addColorStop(0, '#4a1208'); b.addColorStop(0.35, '#e8602a'); b.addColorStop(0.7, '#ff9a5a'); b.addColorStop(1, '#6b1c0c'); g.fillStyle = b; g.beginPath(); g.moveTo(-116, -20); g.quadraticCurveTo(-120, 60, -60, 90); g.lineTo(60, 90); g.quadraticCurveTo(120, 60, 116, -20); g.closePath(); g.fill(); g.fillStyle = '#ffb27a'; g.beginPath(); g.ellipse(0, -20, 116, 24, 0, 0, TAU); g.fill(); g.fillStyle = '#a8381a'; g.beginPath(); g.ellipse(0, -22, 96, 17, 0, 0, TAU); g.fill();
    g.strokeStyle = '#c9ccd8'; g.lineWidth = 9; g.lineCap = 'round'; for (const [a, c] of [[-70, -16], [70, 16], [0, 0]]) { g.beginPath(); g.moveTo(a, -22); g.lineTo(c, -230); g.stroke(); } g.lineWidth = 6; for (const [y, w] of [[-90, 48], [-160, 32]]) { g.beginPath(); g.moveTo(-w, y); g.lineTo(w, y); g.stroke(); } g.fillStyle = '#2b2f44'; g.fillRect(-26, -244, 52, 22); g.fillStyle = '#d83a2c'; g.fillRect(-11, -336, 22, 96); g.fillStyle = '#ff8f78'; g.fillRect(-11, -336, 7, 96); g.fillStyle = '#fff'; g.fillRect(-11, -290, 22, 13); g.restore();
    g.strokeStyle = 'rgba(255,150,120,.75)'; g.lineWidth = 4; g.beginPath(); for (let x = -150; x <= 150; x += 10) (x > -150 ? g.lineTo(X + x, wl(x)) : g.moveTo(X + x, wl(x))); g.stroke();
    // nyalaan + percikan
    g.globalCompositeOperation = 'lighter'; halo(fx, fy - 8, 150, '255,120,90', 0.95 * fl); halo(fx, fy - 8, 60, '255,250,230', 1); for (const q of SP) { const u = (q.p + t * q.k) % 1, d = q.v * (1 - (1 - u) ** 2), x = fx + Math.cos(q.a) * d, y = fy - 10 + Math.sin(q.a) * d + q.g * u * u, v = 1 - u; g.strokeStyle = `rgba(255,${Math.round(90 + 150 * v * v)},${Math.round(60 + 150 * v ** 3)},${v * 0.95})`; g.lineWidth = q.s * (0.5 + v); const d2 = q.v * (1 - (1 - Math.max(0, u - 0.05)) ** 2), u2 = Math.max(0, u - 0.05); g.beginPath(); g.moveTo(fx + Math.cos(q.a) * d2, fy - 10 + Math.sin(q.a) * d2 + q.g * u2 * u2); g.lineTo(x, y); g.stroke(); } g.globalCompositeOperation = 'source-over';
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
