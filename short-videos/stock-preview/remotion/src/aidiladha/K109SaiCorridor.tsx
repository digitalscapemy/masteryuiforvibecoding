import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const Cv: React.FC<{draw: (c: C) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = r.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; draw(c); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
const lin = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rad = (c: C, x: number, y: number, r: number, ...s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const poly = (c: C, f: string | CanvasGradient, ...p: number[][]) => { c.fillStyle = f; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Lorong Safa–Marwah: perspektif satu titik, lapan tiang satu gelung, tiga ruas berlampu hijau. */
const PER = 8, VX = 960, VY = 470, F = 900;
const P = (x: number, y: number, z: number) => [VX + (x * F) / z, VY + (y * F) / z];

export const K109SaiCorridor: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = '#eef3ef'; c.fillRect(0, 0, W, H);
    const off = t * PER, X = 9.2, FL = 4.6, CE = -3.7, S = 5.2, N = 34;
    for (let i = N; i >= 0; i--) {
      const z0 = (i - fr(off)) * S + 1.6, z1 = z0 + S; if (z0 < 0.9) { if (z1 < 1.2) continue; }
      const a = Math.max(0.95, z0), b = z1, idx = (((i + Math.floor(off)) % PER) + PER) % PER, green = idx < 3, fog = Math.min(1, i / N), mix = (r: number, g: number, bl: number, o = 1) => `rgba(${Math.round(r + (240 - r) * fog)},${Math.round(g + (247 - g) * fog)},${Math.round(bl + (241 - bl) * fog)},${o})`;
      const tint = green ? 0.22 : 0;
      // lantai, siling, dinding
      poly(c, mix(222 - 70 * tint * 3, 226, 222 - 50 * tint * 3), P(-X, FL, a), P(X, FL, a), P(X, FL, b), P(-X, FL, b));
      poly(c, mix(196 - 60 * tint * 2, 208, 200 - 40 * tint * 2), P(-X, FL, a), P(X, FL, a), P(X, FL, a + 0.16), P(-X, FL, a + 0.16));
      for (const x of [-3, 3]) poly(c, mix(172, 196, 184), P(x - 0.07, FL, a), P(x + 0.07, FL, a), P(x + 0.07, FL, b), P(x - 0.07, FL, b));
      poly(c, mix(246, 244, 236), P(-X, CE, a), P(X, CE, a), P(X, CE, b), P(-X, CE, b));
      for (const s of [-1, 1]) {
        poly(c, mix(232, 230, 220), P(s * X, CE, a), P(s * X, FL, a), P(s * X, FL, b), P(s * X, CE, b));
        const w0 = a + (b - a) * 0.3, w1 = a + (b - a) * 0.86; poly(c, mix(126, 164, 168), P(s * X * 0.998, 2.5, w0), P(s * X * 0.998, -1.6, w0), P(s * X * 0.998, -2.4, (w0 + w1) / 2), P(s * X * 0.998, -1.6, w1), P(s * X * 0.998, 2.5, w1));
        poly(c, mix(210, 234, 230), P(s * X * 0.997, 2.4, w0 + 0.2), P(s * X * 0.997, -1.4, w0 + 0.2), P(s * X * 0.997, -1.7, w0 + 0.9), P(s * X * 0.997, 2.4, w0 + 0.9));
        poly(c, mix(196, 172, 118), P(s * X * 0.996, 3.6, a), P(s * X * 0.996, 3.75, a), P(s * X * 0.996, 3.75, b), P(s * X * 0.996, 3.6, b));
      }
      // panel siling dan jalur lampu
      for (const x of [-6, 0, 6]) poly(c, mix(228, 222, 206), P(x - 1.7, CE + 0.03, a + 1), P(x + 1.7, CE + 0.03, a + 1), P(x + 1.7, CE + 0.03, b - 0.7), P(x - 1.7, CE + 0.03, b - 0.7));
      for (const x of [-3, 3]) { poly(c, green ? mix(24, 190, 112) : mix(255, 250, 224), P(x - 0.32, CE + 0.05, a), P(x + 0.32, CE + 0.05, a), P(x + 0.32, CE + 0.05, b), P(x - 0.32, CE + 0.05, b)); if (green) poly(c, mix(190, 255, 220), P(x - 0.12, CE + 0.06, a), P(x + 0.12, CE + 0.06, a), P(x + 0.12, CE + 0.06, b), P(x - 0.12, CE + 0.06, b));
        const q = P(x, FL, (a + b) / 2), rr = (F * 1.9) / ((a + b) / 2); if (rr < 1500) { c.save(); c.translate(q[0], q[1]); c.scale(1, 0.16); const k = green ? '60,214,140' : '255,255,248'; c.fillStyle = rad(c, 0, 0, rr, [0, `rgba(${k},${0.6 * (1 - fog)})`], [1, `rgba(${k},0)`]); c.beginPath(); c.arc(0, 0, rr, 0, TAU); c.fill(); c.restore(); } }
      // tiang marmar
      if (z0 > 1.25) for (const s of [-1, 1]) for (const cx of [6.5]) {
        const x = s * cx, k = F / z0, [px, py] = P(x, FL, z0), [, ty] = P(x, CE, z0), w = 0.62 * k;
        c.fillStyle = `rgba(90,110,104,${0.22 * (1 - fog)})`; c.beginPath(); c.ellipse(px - s * w * 1.1, py + 0.05 * k, w * 2.3, w * 0.36, 0, 0, TAU); c.fill();
        c.fillStyle = lin(c, px - w, 0, px + w, 0, [0, mix(s > 0 ? 255 : 188, s > 0 ? 254 : 196, s > 0 ? 248 : 192)], [0.35, mix(252, 250, 244)], [1, mix(s > 0 ? 176 : 240, s > 0 ? 188 : 242, s > 0 ? 184 : 236)]); c.fillRect(px - w, ty, w * 2, py - ty);
        if (green) { c.fillStyle = lin(c, px - w, 0, px + w, 0, [0, `rgba(40,200,124,${s > 0 ? 0.55 : 0.08})`], [1, `rgba(40,200,124,${s > 0 ? 0.08 : 0.55})`]); c.fillRect(px - w, ty, w * 2, py - ty); }
        c.fillStyle = mix(206, 170, 96); c.fillRect(px - w * 1.12, ty + 0.62 * k, w * 2.24, 0.12 * k); c.fillRect(px - w * 1.12, py - 0.72 * k, w * 2.24, 0.1 * k); c.fillStyle = mix(236, 228, 208); c.fillRect(px - w * 1.3, ty, w * 2.6, 0.5 * k); c.fillStyle = mix(206, 202, 190); c.fillRect(px - w * 1.3, py - 0.5 * k, w * 2.6, 0.5 * k);
        // lampu dinding pada tiang
        const g = green ? '70,240,160' : '255,236,176', ly = VY - 1.1 * k; c.fillStyle = rad(c, px - s * w, ly, 1.5 * k, [0, `rgba(${g},${0.75 * (1 - fog)})`], [1, `rgba(${g},0)`]); c.beginPath(); c.arc(px - s * w, ly, 1.5 * k, 0, TAU); c.fill(); c.fillStyle = green ? '#eafff2' : '#fffbe8'; c.beginPath(); c.ellipse(px - s * w, ly, 0.13 * k, 0.32 * k, 0, 0, TAU); c.fill();
      }
      // gerbang melintang
      if (z0 > 1.25) { const k = F / z0, y = VY + CE * k; c.strokeStyle = mix(214, 196, 150); c.lineWidth = 0.18 * k; c.beginPath(); c.moveTo(VX - X * k, y + 0.1 * k); c.lineTo(VX + X * k, y + 0.1 * k); c.stroke(); }
    }
    c.fillStyle = rad(c, VX, VY, 560, [0, 'rgba(255,255,255,0.95)'], [0.3, 'rgba(255,255,250,0.55)'], [1, 'rgba(255,255,255,0)']); c.fillRect(0, 0, W, H);
    c.fillStyle = rad(c, VX, 500, 1250, [0.55, 'rgba(20,50,44,0)'], [1, 'rgba(20,50,44,0.34)']); c.fillRect(0, 0, W, H);
  }} /></AbsoluteFill>;
};
