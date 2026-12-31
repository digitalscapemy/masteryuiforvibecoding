import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Relief bata anyaman bakul makam Samani: berkas bata keluar masuk dari dinding dalam gelombang serong, cahaya matahari rendah. */
const M = 120, NX = 17, NY = 10; // modul anyaman
const r = mulberry32(61);
type B = {x: number; y: number; w: number; h: number; hue: number; l: number; ph: number; k: number};
const BR: B[] = [];
for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
  const x = i * M - 60, y = j * M - 60, hz = (i + j) % 2 === 0;
  for (let k = 0; k < 3; k++) BR.push(hz ? {x: x + 3, y: y + 4 + k * 38.6, w: M - 6, h: 33, hue: 24 + r() * 10, l: (r() - 0.5) * 9, ph: 0, k} : {x: x + 4 + k * 38.6, y: y + 3, w: 33, h: M - 6, hue: 24 + r() * 10, l: (r() - 0.5) * 9, ph: 0, k});
}
const PIT = Array.from({length: 1500}, () => ({b: Math.floor(r() * BR.length), u: r(), v: r(), s: 0.8 + r() * 2.2}));
const byB = BR.map((_, i) => PIT.filter((p) => p.b === i));
const LX = 0.92, LY = 0.62; // arah bayang

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.setTransform(2, 0, 0, 2, 0, 0);
  c.fillStyle = '#3d2014'; c.fillRect(0, 0, W, H);
  const hf = (i: number, j: number) => { // ketinggian satu modul; modul mendatar dan menegak bergilir
    const cx = i * M, cy = j * M, calm = Math.min(1, Math.max(0.08, (cx - 420) / 900));
    return 5 + 58 * calm * (0.5 + 0.5 * Math.sin(TAU * (2 * t - (cx * 0.8 + cy) / 1500 + ((i + j) % 2 ? 0.5 : 0)))) ** 1.7;
  };
  const ord = Array.from({length: NX * NY}, (_, k) => k).sort((p, q) => hf(p % NX, Math.floor(p / NX)) - hf(q % NX, Math.floor(q / NX)));
  for (const k of ord) {
    const i = k % NX, j = Math.floor(k / NX), z = hf(i, j), X = i * M - 60, Y = j * M - 60, S = 1 + z * 0.0011, tx = (px: number) => 960 + (px - 960) * S, ty = (py: number) => 540 + (py - 540) * S;
    const d = Math.max(4, z - Math.min(hf(i + 1, j), hf(i, j + 1))) * 1.35, x0 = tx(X), y0 = ty(Y), x1 = tx(X + M), y1 = ty(Y + M), sx = d * LX, sy = d * LY;
    c.fillStyle = 'rgba(38,12,14,.5)'; c.beginPath(); c.moveTo(x1, y0); c.lineTo(x1 + sx, y0 + sy); c.lineTo(x1 + sx, y1 + sy); c.lineTo(x0 + sx, y1 + sy); c.lineTo(x0, y1); c.lineTo(X, Y + M); c.lineTo(X + M, Y); c.fill();
    // sisi blok: terang di kiri atas, gelap di kanan bawah
    c.fillStyle = '#54281a'; c.beginPath(); c.moveTo(X, Y); c.lineTo(X + M, Y); c.lineTo(X + M, Y + M); c.lineTo(X, Y + M); c.fill(); c.beginPath(); c.moveTo(X + M, Y); c.lineTo(x1, y0); c.lineTo(x1, y1); c.lineTo(x0, y1); c.lineTo(X, Y + M); c.lineTo(X + M, Y + M); c.fill();
    c.fillStyle = '#e6aa6c'; c.beginPath(); c.moveTo(X, Y); c.lineTo(X + M, Y); c.lineTo(x1, y0); c.lineTo(x0, y0); c.lineTo(x0, y1); c.lineTo(X, Y + M); c.fill();
    c.fillStyle = '#6b3a24'; c.fillRect(x0, y0, x1 - x0, y1 - y0);
    for (let q = 0; q < 3; q++) {
      const n = k * 3 + q, b = BR[n], x = tx(b.x), y = ty(b.y), w = b.w * S, h = b.h * S;
      c.fillStyle = `hsl(${b.hue} 58% ${53 + b.l + z * 0.26}%)`; c.fillRect(x, y, w, h);
      c.fillStyle = 'rgba(255,228,176,.6)'; c.fillRect(x, y, w, 2.4); c.fillRect(x, y, 2.4, h); c.fillStyle = 'rgba(70,24,14,.45)'; c.fillRect(x, y + h - 2.6, w, 2.6); c.fillRect(x + w - 2.6, y, 2.6, h);
      for (const p of byB[n]) { c.fillStyle = p.u > 0.5 ? 'rgba(90,40,20,.35)' : 'rgba(255,232,190,.4)'; c.beginPath(); c.ellipse(x + 5 + p.u * (w - 10), y + 5 + p.v * (h - 10), p.s * 1.5, p.s, 0, 0, TAU); c.fill(); }
    }
  }
  let g = c.createLinearGradient(0, 0, W, H * 0.7); g.addColorStop(0, 'rgba(255,214,140,.42)'); g.addColorStop(0.45, 'rgba(255,200,120,.08)'); g.addColorStop(1, 'rgba(50,14,40,.42)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  g = c.createRadialGradient(330, 480, 60, 330, 480, 760); g.addColorStop(0, 'rgba(255,230,180,.38)'); g.addColorStop(1, 'rgba(255,230,180,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
};
export const M124BrickWave: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => draw(ref.current!.getContext('2d')!, t), [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
