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
  for (let k = 0; k < 3; k++) BR.push(hz ? {x: x + 3, y: y + 4 + k * 38.6, w: M - 6, h: 33, hue: 24 + r() * 10, l: (r() - 0.5) * 9, ph: r() * 0.03, k} : {x: x + 4 + k * 38.6, y: y + 3, w: 33, h: M - 6, hue: 24 + r() * 10, l: (r() - 0.5) * 9, ph: r() * 0.03, k});
}
const PIT = Array.from({length: 1500}, () => ({b: Math.floor(r() * BR.length), u: r(), v: r(), s: 0.8 + r() * 2.2}));
const byB = BR.map((_, i) => PIT.filter((p) => p.b === i));
const LX = 0.92, LY = 0.62; // arah bayang

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.setTransform(2, 0, 0, 2, 0, 0);
  c.fillStyle = '#3d2014'; c.fillRect(0, 0, W, H);
  const hs = BR.map((b) => { const cx = b.x + b.w / 2, cy = b.y + b.h / 2, calm = Math.min(1, Math.max(0.1, (cx - 380) / 900)); const s = Math.sin(TAU * (2 * t - (cx * 0.72 + cy) / 1150 - b.ph)); return 6 + 34 * calm * (0.5 + 0.5 * s) ** 1.6; });
  // bayang jatuh dulu, kemudian badan ikut ketinggian
  const ord = BR.map((_, i) => i).sort((a, b) => hs[a] - hs[b]);
  c.fillStyle = 'rgba(28,10,12,.5)';
  for (const i of ord) { const b = BR[i], d = hs[i] * 1.25; c.beginPath(); c.moveTo(b.x, b.y + b.h); c.lineTo(b.x, b.y); c.lineTo(b.x + b.w, b.y); c.lineTo(b.x + b.w + d * LX, b.y + d * LY); c.lineTo(b.x + b.w + d * LX, b.y + b.h + d * LY); c.lineTo(b.x + d * LX, b.y + b.h + d * LY); c.fill(); }
  for (const i of ord) {
    const b = BR[i], z = hs[i], ox = (b.x + b.w / 2 - 960) * z * 0.00085, oy = (b.y + b.h / 2 - 540) * z * 0.00085, s = 1 + z * 0.00085, x = b.x + b.w / 2 + ox - (b.w * s) / 2, y = b.y + b.h / 2 + oy - (b.h * s) / 2, w = b.w * s, h = b.h * s, L = 56 + b.l + z * 0.34;
    // bayang atas jiran yang lebih rendah
    const near = z * 0.55; c.fillStyle = 'rgba(28,10,12,.34)'; c.fillRect(x + near * LX, y + near * LY, w, h);
    c.fillStyle = `hsl(${b.hue - 6} 52% ${22 + b.l * 0.5}%)`; c.beginPath(); c.moveTo(b.x, b.y); c.lineTo(b.x + b.w, b.y); c.lineTo(b.x + b.w, b.y + b.h); c.lineTo(b.x, b.y + b.h); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(b.x + b.w, b.y); c.lineTo(x + w, y); c.lineTo(x + w, y + h); c.lineTo(x, y + h); c.lineTo(b.x, b.y + b.h); c.lineTo(b.x + b.w, b.y + b.h); c.closePath(); c.fill();
    c.fillStyle = `hsl(${b.hue + 6} 74% ${70 + b.l * 0.4}%)`; c.beginPath(); c.moveTo(b.x, b.y); c.lineTo(b.x + b.w, b.y); c.lineTo(x + w, y); c.lineTo(x, y); c.lineTo(x, y + h); c.lineTo(b.x, b.y + b.h); c.closePath(); c.fill();
    c.fillStyle = `hsl(${b.hue} 58% ${L}%)`; c.fillRect(x, y, w, h);
    c.fillStyle = 'rgba(255,228,176,.55)'; c.fillRect(x, y, w, 2.2); c.fillRect(x, y, 2.2, h); c.fillStyle = 'rgba(70,24,14,.4)'; c.fillRect(x, y + h - 2.4, w, 2.4); c.fillRect(x + w - 2.4, y, 2.4, h);
    for (const p of byB[i]) { c.fillStyle = p.u > 0.5 ? 'rgba(90,40,20,.35)' : 'rgba(255,232,190,.4)'; c.beginPath(); c.ellipse(x + 5 + p.u * (w - 10), y + 5 + p.v * (h - 10), p.s * 1.5, p.s, 0, 0, TAU); c.fill(); }
  }
  // paku bulat di simpulan modul
  for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) { if ((i + j) % 2) continue; const x = i * M - 60, y = j * M - 60, s = 0.5 + 0.5 * Math.sin(TAU * (2 * t - (x * 0.72 + y) / 1150 + 0.12)), R = 15 + s * 3; c.fillStyle = 'rgba(28,10,12,.5)'; c.beginPath(); c.ellipse(x + 9 + s * 7, y + 7 + s * 5, R, R, 0, 0, TAU); c.fill(); const g = c.createRadialGradient(x - 5, y - 5, 1, x, y, R); g.addColorStop(0, '#ffe3ae'); g.addColorStop(0.5, '#d68b52'); g.addColorStop(1, '#7c3c22'); c.fillStyle = g; c.beginPath(); c.arc(x, y, R, 0, TAU); c.fill(); }
  let g = c.createLinearGradient(0, 0, W, H * 0.7); g.addColorStop(0, 'rgba(255,214,140,.42)'); g.addColorStop(0.45, 'rgba(255,200,120,.08)'); g.addColorStop(1, 'rgba(50,14,40,.42)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  g = c.createRadialGradient(330, 480, 60, 330, 480, 760); g.addColorStop(0, 'rgba(255,230,180,.38)'); g.addColorStop(1, 'rgba(255,230,180,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
};
export const M124BrickWave: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => draw(ref.current!.getContext('2d')!, t), [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
