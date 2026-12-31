import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Stent jejaring wayar mengembang dalam arteri separuh lutsinar dan membuka laluan darah; unjuran 3D dikira sendiri. */
const R = mulberry32(107);
const CELLS = Array.from({length: 60}, (_, i) => ({o: (i + R() * 0.5) / 60, a: R() * TAU, d: Math.sqrt(R()) * 0.66, s: R()}));
const X0 = -150, X1 = 2070, SX0 = 560, SX1 = 1360;
export const D107StentBloom: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    let q: CanvasGradient = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#fff3f1'); q.addColorStop(0.5, '#ffd9d8'); q.addColorStop(1, '#f0a9b1'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    const e = 0.5 - 0.5 * Math.cos(TAU * t), open = e * e * (3 - 2 * e), cy = 640;
    const narrow = (x: number) => Math.exp(-(((x - 960) / 270) ** 4));
    const wall = (x: number) => 262 + 16 * Math.sin(x / 210) + 26 * open * narrow(x);
    const lumen = (x: number) => wall(x) - 34 - (1 - open) * 122 * narrow(x) - 20 * open * narrow(x);
    const band = (f: (x: number) => number, k: number, fill: string | CanvasGradient) => { g.beginPath(); for (let x = X0; x <= X1; x += 12) g.lineTo(x, cy - f(x) * k); for (let x = X1; x >= X0; x -= 12) g.lineTo(x, cy + f(x) * k); g.closePath(); g.fillStyle = fill; g.fill(); };
    g.save(); g.globalAlpha = 0.16; g.translate(0, 90); band(wall, 1.02, '#7c1f3a'); g.restore();
    q = g.createLinearGradient(0, cy - 290, 0, cy + 290); q.addColorStop(0, '#b5415c'); q.addColorStop(0.1, '#ef8e92'); q.addColorStop(0.24, '#e46b78'); q.addColorStop(0.8, '#c74a62'); q.addColorStop(1, '#7f2340'); band(wall, 1, q);
    // plak kuning di antara dinding dan lumen
    q = g.createLinearGradient(0, cy - 260, 0, cy + 260); q.addColorStop(0, '#ffe7a6'); q.addColorStop(0.5, '#f1c15e'); q.addColorStop(1, '#d6973f');
    band((x) => (narrow(x) > 0.02 ? wall(x) - 26 : lumen(x)), 1, q);
    g.fillStyle = 'rgba(255,248,214,0.7)'; for (let i = 0; i < 46; i++) { const x = 690 + ((i * 137) % 540), s = i % 2 ? 1 : -1, r0 = lumen(x) + 8, r1 = wall(x) - 34; if (r1 - r0 < 12) continue; const y = cy + s * (r0 + ((i * 53) % 100) / 100 * (r1 - r0)); g.beginPath(); g.arc(x, y, 3 + (i % 4) * 1.6, 0, TAU); g.fill(); }
    q = g.createLinearGradient(0, cy - 240, 0, cy + 240); q.addColorStop(0, '#6f0c22'); q.addColorStop(0.45, '#b3203a'); q.addColorStop(1, '#55061a'); band(lumen, 1, q);
    const rad = (x: number) => { const f = Math.min(1, Math.max(0, (x - SX0) / 90), 1), h = Math.min(1, Math.max(0, (SX1 - x) / 90)); return Math.min(lumen(x) - 6, 66 + open * 175) * (0.94 + 0.06 * Math.min(f, h)); };
    const ROW = 14, RING = 15, tw = t * TAU * 0;
    const node = (r: number, k: number) => { const x = SX0 + ((SX1 - SX0) * r) / RING, a = ((k + (r % 2) * 0.5) / ROW) * TAU + tw + 0.18, rr = rad(x); return {x: x + Math.cos(a) * rr * 0.16, y: cy - Math.sin(a) * rr, z: Math.cos(a)}; };
    const wires = (front: boolean) => {
      for (let r = 0; r < RING; r++) for (let k = 0; k < ROW; k++) for (const dk of r % 2 ? [0, 1] : [0, -1]) {
        const a = node(r, k), b = node(r + 1, (k + dk + ROW) % ROW), z = (a.z + b.z) / 2; if (front !== z > 0) continue;
        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; g.lineCap = 'round';
        g.strokeStyle = front ? 'rgba(48,20,34,0.45)' : 'rgba(150,130,142,0.55)'; g.lineWidth = front ? 11 : 5; g.beginPath(); g.moveTo(a.x + 2, a.y + 4); g.quadraticCurveTo(mx, my + 5, b.x + 2, b.y + 4); g.stroke();
        if (!front) continue;
        const sh = 0.55 + 0.45 * Math.sin((a.y + b.y) / 130 + 2.2 + TAU * t); g.strokeStyle = `rgb(${[150 + 90 * sh, 160 + 86 * sh, 176 + 76 * sh].map(Math.round).join()})`; g.lineWidth = 7.5; g.beginPath(); g.moveTo(a.x, a.y); g.quadraticCurveTo(mx, my, b.x, b.y); g.stroke();
        g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 2; g.beginPath(); g.moveTo(a.x - 1, a.y - 2); g.quadraticCurveTo(mx, my - 2, b.x - 1, b.y - 2); g.stroke();
      }
    };
    wires(false);
    for (const c of CELLS) {
      const u = (((c.o + t * 2) % 1) + 1) % 1, x = X0 + u * (X1 - X0), y = cy + Math.sin(c.a) * c.d * lumen(x) * 1.15, an = c.a + TAU * (c.s > 0.5 ? 1 : -1) * 2 * t, s = 25 + 7 * c.s, sq = 0.45 + 0.5 * Math.abs(Math.cos(an));
      g.save(); g.translate(x, y); g.rotate(an); q = g.createRadialGradient(-s * 0.3, -s * 0.3, 1, 0, 0, s); q.addColorStop(0, '#ff8d7c'); q.addColorStop(0.55, '#e5383f'); q.addColorStop(1, '#a10f26'); g.fillStyle = q; g.beginPath(); g.ellipse(0, 0, s, s * sq, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(120,6,26,0.55)'; g.beginPath(); g.ellipse(0, 0, s * 0.46, s * 0.4 * sq, 0, 0, TAU); g.fill(); g.restore();
    }
    wires(true);
    q = g.createLinearGradient(0, cy - 300, 0, cy - 150); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(0.45, 'rgba(255,240,240,0.5)'); q.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = q; g.beginPath(); for (let x = X0; x <= X1; x += 16) g.lineTo(x, cy - wall(x) * 0.93); for (let x = X1; x >= X0; x -= 16) g.lineTo(x, cy - wall(x) * 0.8); g.fill();
  }, [t]);
  return <AbsoluteFill style={{background: '#fff3f1'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
