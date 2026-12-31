import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Gaya mikroskop elektron berwarna: sel putih berbulu bergolek atas lantai endotelium, tali selektin melekat lalu terlepas. */
const R = mulberry32(114);
const VIL = Array.from({length: 620}, () => { const z = R() * 2 - 1, a = R() * TAU, s = Math.sqrt(1 - z * z); return {x: s * Math.cos(a), y: s * Math.sin(a), z, l: 0.07 + R() * 0.11, b: R() - 0.5, w: 7 + R() * 7}; });
const FL = Array.from({length: 9}, (_, r) => Array.from({length: 16}, (_, i) => ({x: i * 150 + (r % 2) * 75, j: R() * 26, k: R() * 14, s: R()})));
const RBC = Array.from({length: 7}, (_, i) => ({o: (i + R() * 0.5) / 7, y: 130 + R() * 330, s: 58 + R() * 40, p: R()}));
export const D114RollingLeukocyte: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round';
    let q: CanvasGradient = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#15121f'); q.addColorStop(0.5, '#2c2540'); q.addColorStop(1, '#4b3f63'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    // sel merah kabur jauh
    for (const c of RBC) { const u = (c.o + t) % 1, x = u * (W + 260) - 130, y = c.y + Math.sin(TAU * (t + c.p)) * 16, a = c.p * 3 + TAU * t; g.save(); g.translate(x, y); g.rotate(a); q = g.createRadialGradient(-10, -14, 4, 0, 0, c.s); q.addColorStop(0, '#a8485a'); q.addColorStop(0.7, '#6d2740'); q.addColorStop(1, '#3a1830'); g.fillStyle = q; g.beginPath(); g.ellipse(0, 0, c.s, c.s * 0.6, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(40,14,34,0.55)'; g.beginPath(); g.ellipse(0, 0, c.s * 0.5, c.s * 0.24, 0, 0, TAU); g.fill(); g.restore(); }
    // lantai endotelium bergerak ke kiri (kamera ikut sel)
    const shift = t * 1200; // 8 jubin 150
    FL.forEach((row, r) => { const d = r / 8, y = 690 + 420 * d ** 1.25, sc = 0.62 + d * 0.85, par = shift * sc; for (let i = -1; i < 18; i++) { const n = Math.floor(i + par / (150 * sc)), c = row[((n % 8) + 8) % 8], x = ((i * 150 * sc - (par % (150 * sc))) + (r % 2) * 75 * sc); g.save(); g.translate(x, y + c.k * 0.5); q = g.createRadialGradient(-16 * sc, -26 * sc, 4, 0, 0, 104 * sc); q.addColorStop(0, `hsl(${196 + c.s * 12} 26% ${60 - 16 * (1 - d)}%)`); q.addColorStop(0.55, `hsl(204 22% ${39 - 10 * (1 - d)}%)`); q.addColorStop(1, `hsl(214 26% ${19 - 3 * (1 - d)}%)`); g.fillStyle = q; g.beginPath(); g.ellipse(0, 0, 92 * sc, 42 * sc, 0, 0, TAU); g.fill(); g.strokeStyle = `rgba(210,226,236,${0.12 + 0.12 * d})`; g.lineWidth = 2; g.beginPath(); g.ellipse(0, -2, 84 * sc, 36 * sc, 0, Math.PI * 1.1, Math.PI * 1.75); g.stroke(); g.restore(); } });
    const X = 1200, RR = 300, Y = 566 + 5 * Math.sin(TAU * 4 * t), rot = -TAU * t * 1;
    // bayang
    q = g.createRadialGradient(X + 40, 0, 20, X + 40, 0, 390); q.addColorStop(0, 'rgba(6,4,14,0.78)'); q.addColorStop(1, 'rgba(6,4,14,0)'); g.save(); g.translate(0, 912); g.scale(1, 0.2); g.fillStyle = q; g.fillRect(X - 400, -420, 860, 840); g.restore();
    // tali selektin
    for (let i = 0; i < 9; i++) { const u = (i / 9 + t * 4) % 1, bx = X + 330 - u * 700, by = 905 - 8 * Math.sin(u * 9), ang = Math.PI * (0.2 + 0.62 * u), sx = X + Math.cos(ang) * RR * 0.96, sy = Y + Math.sin(ang) * RR * 0.96, o = Math.min(1, u * 6, (1 - u) * 5), rel = Math.max(0, (u - 0.82) / 0.18); g.globalAlpha = o; g.strokeStyle = '#ffd98a'; g.lineWidth = 6; g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx - 14 - 40 * rel, (by + sy) / 2 + 20, sx + (bx - sx) * rel * 0.6, sy + (by - sy) * rel * 0.6); g.stroke(); g.fillStyle = '#ffb84f'; g.beginPath(); g.arc(bx, by, 9, 0, TAU); g.fill(); } g.globalAlpha = 1;
    const cr = Math.cos(rot), sr = Math.sin(rot), pts = VIL.map((v) => ({v, x: v.x * cr - v.y * sr, y: v.x * sr + v.y * cr})).sort((a, b) => a.v.z - b.v.z);
    const shade = (nx: number, ny: number, nz: number) => Math.max(0, nx * -0.5 + ny * -0.62 + nz * 0.6);
    const vil = (p: {v: typeof VIL[0]; x: number; y: number}) => { const {v, x, y} = p, L = shade(x, y, v.z), e = 1 + v.l, wob = v.b * 0.16 + 0.03 * Math.sin(TAU * (3 * t + v.b * 4)), x0 = X + x * RR * 0.95, y0 = Y + y * RR * 0.95, x1 = X + (x * e - y * wob) * RR, y1 = Y + (y * e + x * wob) * RR; g.strokeStyle = 'rgba(38,16,62,0.6)'; g.lineWidth = v.w * 1.5; g.beginPath(); g.moveTo(x0 + 3, y0 + 4); g.lineTo(x1 + 3, y1 + 4); g.stroke(); g.strokeStyle = `hsl(${276 + 14 * L} ${40 + 14 * L}% ${30 + 52 * L}%)`; g.lineWidth = v.w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
    pts.filter((p) => p.v.z < 0).forEach(vil);
    q = g.createRadialGradient(X - 120, Y - 150, 20, X, Y, RR * 1.02); q.addColorStop(0, '#e9ccff'); q.addColorStop(0.35, '#b186d8'); q.addColorStop(0.75, '#6d4597'); q.addColorStop(1, '#35194f'); g.fillStyle = q; g.beginPath(); g.arc(X, Y, RR, 0, TAU); g.fill();
    pts.filter((p) => p.v.z >= 0).forEach(vil);
    q = g.createRadialGradient(W * 0.6, H * 0.5, 460, W * 0.55, H * 0.5, 1180); q.addColorStop(0, 'rgba(8,6,16,0)'); q.addColorStop(1, 'rgba(8,6,16,0.72)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#15121f'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
