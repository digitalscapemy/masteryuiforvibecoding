import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Mikroskopi terkutub: jarum kristal aspirin memancar dari nukleus, tumbuh dan surut, warna interferens beralih apabila penapis berputar. */
const r = mulberry32(299);
type N = {x0: number; y0: number; a: number; l: number; w: number; h: number; p: number; b: number};
const HUB = [[1330, 470, 1.25], [560, 860, 0.95], [1790, 960, 0.8], [240, 180, 0.72], [900, 130, 0.55]];
const NE: N[] = HUB.flatMap(([x, y, s], k) => {const n = Math.round(150 * s); return Array.from({length: n}, (_, i) => {const a = (i / n) * TAU + (r() - 0.5) * 0.1, l = (230 + r() ** 0.7 * 430) * s; return {x0: x + Math.cos(a) * 14, y0: y + Math.sin(a) * 14, a, l, w: (5 + r() * 17) * s, h: r() * 0.35 + k * 0.17, p: r(), b: 0.55 + r() * 0.45};});}).sort((a, b) => b.l - a.l);
const DU = Array.from({length: 150}, () => [r() * W, r() * H, 0.6 + r() * 2, r()]);
const PAL = [[30, 24, 70], [80, 50, 170], [40, 130, 230], [70, 220, 210], [250, 240, 140], [255, 160, 60], [240, 70, 120], [150, 60, 190]];
const col = (v: number, l: number) => {const x = (((v % 1) + 1) % 1) * 8, i = Math.floor(x), f = x - i, a = PAL[i], b = PAL[(i + 1) % 8]; return `${Math.min(255, (a[0] + (b[0] - a[0]) * f) * l) | 0},${Math.min(255, (a[1] + (b[1] - a[1]) * f) * l) | 0},${Math.min(255, (a[2] + (b[2] - a[2]) * f) * l) | 0}`;};
export const D299AspirinCrystals: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    g.setTransform(2, 0, 0, 2, 0, 0);
    const bg = g.createRadialGradient(1200, 480, 60, 960, 540, 1200); bg.addColorStop(0, '#12142e'); bg.addColorStop(1, '#030308'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (const [x, y, s, p] of DU) {g.fillStyle = `rgba(150,170,230,${0.12 + 0.12 * Math.sin(TAU * (t + p))})`; g.fillRect(x, y, s, s);}
    const rot = t * Math.PI; // separuh pusingan penapis, simetri 90 darjah
    g.lineJoin = 'round';
    for (const n of NE) {
      const gr = 0.52 + 0.48 * (0.5 - 0.5 * Math.cos(TAU * (t + 0.42 + n.p * 0.1))), L = n.l * gr, ca = Math.cos(n.a), sa = Math.sin(n.a), ex = 0.1 + 0.9 * Math.sin(2 * (n.a - rot)) ** 2, w = n.w * (0.7 + gr * 0.3);
      const x1 = n.x0 + ca * L, y1 = n.y0 + sa * L, nx = -sa, ny = ca, hue = n.h + ex * 0.22 + 0.06 * Math.sin(TAU * (t + n.p));
      // badan prisma dua faset
      for (const s of [1, -1]) {
        const q = g.createLinearGradient(n.x0, n.y0, x1, y1), li = (s > 0 ? 1.12 : 0.62) * ex * n.b + 0.05; q.addColorStop(0, `rgba(${col(hue, li * 0.55)},0.9)`); q.addColorStop(0.35, `rgba(${col(hue + 0.13, li)},0.92)`); q.addColorStop(0.7, `rgba(${col(hue + 0.32, li * 1.08)},0.94)`); q.addColorStop(1, `rgba(${col(hue + 0.46, li * 1.2)},0.96)`);
        g.fillStyle = q; g.beginPath(); g.moveTo(n.x0, n.y0); g.lineTo(n.x0 + ca * L * 0.12 + nx * w * 0.5 * s, n.y0 + sa * L * 0.12 + ny * w * 0.5 * s); g.lineTo(x1 - ca * w * 1.4 + nx * w * 0.5 * s, y1 - sa * w * 1.4 + ny * w * 0.5 * s); g.lineTo(x1, y1); g.closePath(); g.fill();
      }
      g.strokeStyle = `rgba(255,255,255,${0.32 * ex * n.b})`; g.lineWidth = 1.3; g.beginPath(); g.moveTo(n.x0 + ca * L * 0.1, n.y0 + sa * L * 0.1); g.lineTo(x1, y1); g.stroke();
      if (n.p > 0.82) {const tw = Math.max(0, Math.sin(TAU * (3 * t + n.p * 7))) ** 6 * ex; if (tw > 0.03) {const s = 9 + n.w * 0.8; g.fillStyle = `rgba(255,255,255,${tw})`; g.beginPath(); for (let k = 0; k < 8; k++) {const a = (k / 8) * TAU, d = k % 2 ? s * 0.2 : s * 1.5; g.lineTo(x1 + Math.cos(a) * d, y1 + Math.sin(a) * d);} g.closePath(); g.fill();}}
    }
    for (const [x, y, s] of HUB) {const q = g.createRadialGradient(x, y, 0, x, y, 80 * s); q.addColorStop(0, 'rgba(255,250,230,0.85)'); q.addColorStop(0.35, 'rgba(255,190,150,0.3)'); q.addColorStop(1, 'rgba(255,150,150,0)'); g.fillStyle = q; g.fillRect(x - 90, y - 90, 180, 180);}
    const v = g.createRadialGradient(1060, 520, 380, 960, 540, 1150); v.addColorStop(0, 'rgba(2,2,8,0)'); v.addColorStop(1, 'rgba(2,2,8,0.82)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  });
  return <AbsoluteFill style={{background: '#030308'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
