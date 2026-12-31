import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Generatif: titik benih mengalir keluar mengikut sudut emas; saiz, bentuk dan warna ikut gelombang data. */
const GA = Math.PI * (3 - Math.sqrt(5)), N = 1500, K = 144; // K = bilangan Fibonacci, jadi susunan bertindih semula
const ST = [[255, 238, 196], [255, 190, 110], [244, 120, 104], [186, 66, 128], [92, 40, 118]];
const mix = (u: number) => { const q = Math.max(0, Math.min(3.999, u * 4)), i = Math.floor(q), f = q - i; return ST[i].map((a, k) => Math.round(a + (ST[i + 1][k] - a) * f)); };
const r0 = mulberry32(400), DU = Array.from({length: 90}, () => ({a: r0() * TAU, d: 300 + r0() * 900, r: 1 + r0() * 2.6, p: r0()}));

export const F400SeedSpiral: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; c.setTransform(2, 0, 0, 2, 0, 0);
    const CX = 800, CY = 560, bg = c.createRadialGradient(CX, CY, 40, CX, CY, 1300); bg.addColorStop(0, '#5a2358'); bg.addColorStop(0.4, '#34153f'); bg.addColorStop(1, '#140822'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    for (const d of DU) { const a = d.a + t * TAU * (d.d < 700 ? 1 : 0) * 0 + wave(t, 1, d.p) * 0.03; c.fillStyle = `rgba(255,206,150,${0.22 + 0.18 * wave(t, 2, d.p)})`; c.beginPath(); c.arc(CX + Math.cos(a) * d.d, CY + Math.sin(a) * d.d * 0.8, d.r, 0, TAU); c.fill(); }
    const s = t * K, C = 15.4, twist = ((K * GA) % TAU) , tw = twist > Math.PI ? twist - TAU : twist;
    c.globalCompositeOperation = 'source-over';
    for (let i = N; i >= -K; i--) {
      const q = i + s, idx = q; if (q < 0.5) continue; const R = C * Math.sqrt(q), u = R / (C * Math.sqrt(N)); if (u > 1.02) continue;
      const a = i * GA + tw * t, x = CX + Math.cos(a) * R, y = CY + Math.sin(a) * R; if (x < -40 || x > W + 40 || y < -40 || y > H + 40) continue;
      // medan data: dua gelombang spiral + cincin
      const v = 0.5 + 0.5 * Math.sin(TAU * (u * 2.6 - t * 2) + 3 * a), w = 0.5 + 0.5 * Math.sin(TAU * (u * 3.4 - t * 3)), e = Math.min(1, q / 14) * Math.min(1, (1.02 - u) / 0.1), sz = (3.4 + 9.4 * u ** 0.55) * (0.42 + 0.5 * v + 0.3 * w * v) * e, col = mix(Math.max(0, Math.min(1, u * 0.86 + (0.5 - v) * 0.34)));
      c.save(); c.translate(x, y); c.rotate(a); void idx;
      c.fillStyle = 'rgba(14,4,24,0.4)'; c.beginPath(); c.ellipse(2.5, 4, sz * 1.38, sz * 0.86, 0, 0, TAU); c.fill();
      c.fillStyle = `rgb(${col})`; c.beginPath(); c.moveTo(sz * 1.55, 0); c.quadraticCurveTo(sz * 0.6, sz * 0.98, -sz * 0.5, sz * 0.8); c.quadraticCurveTo(-sz * 1.3, 0, -sz * 0.5, -sz * 0.8); c.quadraticCurveTo(sz * 0.6, -sz * 0.98, sz * 1.55, 0); c.fill();
      c.fillStyle = `rgba(255,250,232,${0.25 + 0.5 * v})`; c.beginPath(); c.ellipse(-sz * 0.18, -sz * 0.26, sz * 0.46, sz * 0.18, -0.2, 0, TAU); c.fill(); c.restore();
    }
    c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(CX, CY, 0, CX, CY, 330); g.addColorStop(0, `rgba(255,220,150,${0.42 + 0.08 * wave(t, 2)})`); g.addColorStop(0.4, 'rgba(255,170,110,0.13)'); g.addColorStop(1, 'rgba(255,150,100,0)'); c.fillStyle = g; c.fillRect(CX - 330, CY - 330, 660, 660); c.globalCompositeOperation = 'source-over';
    const v = c.createLinearGradient(1250, 0, W, 0); v.addColorStop(0, 'rgba(20,8,34,0)'); v.addColorStop(1, 'rgba(20,8,34,0.55)'); c.fillStyle = v; c.fillRect(1250, 0, 670, H);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
