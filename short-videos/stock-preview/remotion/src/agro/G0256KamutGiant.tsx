import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
/** Kira gambar piksel demi piksel pada resolusi kecil, kemudian besarkan licin. */
const px = (g: CanvasRenderingContext2D, w: number, h: number, f: (x: number, y: number) => number[], X = 0, Y = 0, WW = W, HH = H) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const k = c.getContext('2d', {willReadFrequently: true})!, m = k.createImageData(w, h);
  for (let j = 0, i = 0; j < h; j++) for (let u = 0; u < w; u++, i += 4) { const v = f((u + 0.5) / w, (j + 0.5) / h); m.data[i] = v[0]; m.data[i + 1] = v[1]; m.data[i + 2] = v[2]; m.data[i + 3] = v.length > 3 ? v[3] : 255; }
  k.putImageData(m, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(c, X, Y, WW, HH);
};
const ns = (x: number, y: number) => { const h = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); }, i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b; };

export const G0256KamutGiant: React.FC = () => {
  const t = useT();
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createRadialGradient(1260, 460, 40, 1160, 540, 1200); b.addColorStop(0, '#7a4312'); b.addColorStop(0.45, '#331a08'); b.addColorStop(1, '#0a0502'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    const A = 470, Bq = 205, tl = -0.5 + 0.04 * wave(t, 1), ct = Math.cos(tl), sn = Math.sin(tl), rot = TAU * t, lx = -0.55, ly = -0.6, lz = 0.58;
    px(g, 760, 620, (u, v) => { const X = (u - 0.5) * 1140, Y = (v - 0.5) * 930, p = (X * ct + Y * sn) / A, q0 = -X * sn + Y * ct; if (Math.abs(p) >= 1) return [0, 0, 0, 0]; const pr = Bq * Math.pow(1 - p * p, 0.62) * (1 - 0.16 * p), q = q0 / pr; if (Math.abs(q) >= 1) { const o = (Math.abs(q0) - pr) / 50; return [255, 170, 70, Math.max(0, 70 * (1 - o) ** 3)]; } const z = Math.sqrt(1 - q * q), th = Math.atan2(q, z) + rot, cr = Math.exp(-((Math.sin(th / 2) / 0.085) ** 2)), cs = Math.sin(th) * 0.5, wr = ns(p * 26 + 40, Math.cos(th) * 5 + 9) * 0.5 + ns(p * 6 + 9, Math.sin(th) * 22 + 30) * 0.5; const ed = (q + cs * cr * 2.2) + (wr - 0.5) * 0.6, nz = z * (1 - cr * 0.5), np = p * 0.55; const nx = np * ct - ed * sn, ny = np * sn + ed * ct, L = Math.hypot(nx, ny, nz), d = Math.max(0, (nx * lx + ny * ly + nz * lz) / L), sp = 0.22 * Math.pow(Math.max(0, (nx * lx * 0.6 + ny * ly * 0.6 + nz * 0.95) / L / 1.02), 18), rim = Math.pow(1 - z, 3) * 0.9, germ = ss(0.55, 0.75, p) * ss(0.1, -0.4, Math.cos(th)), dk = 1 - cr * 0.72, a = Math.min(1, (1 - Math.abs(q)) * 26); const c = [lerp(150, 246, wr), lerp(82, 166, wr), lerp(26, 76, wr)]; return [(c[0] * (0.13 + d) * dk + sp * 150 + rim * 255) * (1 - germ * 0.06), (c[1] * (0.1 + d) * dk + sp * 130 + rim * 150) * (1 + germ * 0.14), (c[2] * (0.1 + d) * dk + sp * 100 + rim * 60) * (1 + germ * 0.6), 255 * a]; }, 1230 - 570, 540 - 465, 1140, 930);
    for (let i = 0; i < 90; i++) { const r = mulberry32(i + 3), a = r() * TAU, q = 260 + r() * 700, s = a + TAU * t * (1 + (i % 2)), x = 1230 + Math.cos(s) * q, y = 540 + Math.sin(s) * q * 0.34 - r() * 300 + 150, f = Math.sin(s), R0 = 1.5 + r() * 5 * (1 + f * 0.5); if (f < 0 && Math.hypot((x - 1230) / 470, (y - 540) / 300) < 1) continue; g.fillStyle = `rgba(255,${190 + r() * 40},110,${0.25 + 0.45 * (f * 0.5 + 0.5)})`; g.beginPath(); g.arc(x, y, R0, 0, TAU); g.fill(); }
  };
  return <Cv draw={draw} />;
};
