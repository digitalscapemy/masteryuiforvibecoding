import React, {useEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Metaball emas cair dalam ruang hitam: titisan bercantum jadi satu jisim besar dan berpecah semula. */
const GX = 1600, GY = 900, K = 2;
const env = (x: number, y: number) => { // pantulan studio: jalur lampu lembut
  const a = Math.exp(-(((y + 0.55 + 0.12 * x) / 0.16) ** 2)) * 1.25, b = Math.exp(-(((x - 0.72 + 0.2 * y) / 0.13) ** 2)) * 0.85, c = Math.exp(-(((y - 0.74) / 0.12) ** 2)) * 0.45, d = 0.3 + 0.42 * (0.5 - 0.5 * y) + 0.16 * Math.exp(-((x + 0.25) ** 2 + (y + 0.2) ** 2) * 5); return a + b + c + d; };
export const W499LiquidGoldMerge: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), off = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    if (!off.current) { off.current = document.createElement('canvas'); off.current.width = GX; off.current.height = GY; }
    const o = off.current.getContext('2d', {willReadFrequently: true})!, im = o.createImageData(GX, GY), D = im.data, sp = 0.5 - 0.5 * Math.cos(TAU * t), B: number[][] = [];
    B.push([0.02 * Math.sin(TAU * t), 0.02 * Math.cos(TAU * t), 0.2]);
    for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + 0.35 * Math.sin(TAU * t + i) + 0.3, ph = Math.sin(TAU * (t + (i % 3) * 0.06)), d = 0.12 + (0.24 + 0.1 * ((i * 5) % 4)) * (sp * 0.85 + 0.12 * ph * sp + 0.05); B.push([Math.cos(a) * d * 1.75, Math.sin(a) * d * 0.98, 0.078 + 0.018 * ((i * 3) % 4)]); }
    for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) { const x = (i - GX / 2) / GY, y = (j - GY / 2) / GY; let f = 0, gx = 0, gy = 0; for (let k = 0; k < 9; k++) { const b = B[k], dx = x - b[0], dy = y - b[1], q = dx * dx + dy * dy + 1e-5, r2 = b[2] * b[2], v = r2 / q; if (v < 0.012) continue; const w = v * v; f += w; const m = (-4 * w) / q; gx += m * dx; gy += m * dy; } const p = (j * GX + i) * 4; if (f < 0.9) { D[p] = D[p + 1] = D[p + 2] = D[p + 3] = 0; continue; }
      const gl = Math.hypot(gx, gy) + 1e-6, h = 1 - 1 / Math.sqrt(f), e = Math.min(1, Math.max(0, h) * 1.12), nz = Math.sqrt(Math.max(0, 1 - (1 - e) ** 2)) , s = Math.sqrt(Math.max(0, 1 - nz * nz)), nx = (-gx / gl) * s, ny = (-gy / gl) * s, rx = 2 * nz * nx, ry = 2 * nz * ny, L = env(rx * 0.9 + nx * 0.2, ry * 0.9 + ny * 0.2), fr = (1 - nz) ** 3, l = L * 0.95 + fr * 0.55, hi = Math.max(0, l - 0.95), al = Math.min(1, Math.max(0, ((f - 1) / gl) * GY + 0.5)); D[p] = Math.min(255, 255 * (l * 1.12) + hi * 60); D[p + 1] = Math.min(255, 255 * (l * 0.76 - 0.03) + hi * 150); D[p + 2] = Math.min(255, 255 * Math.max(0, l * 0.3 - 0.03) + hi * 210); D[p + 3] = 255 * al; }
    o.putImageData(im, 0, 0);
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(K, 0, 0, K, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; const bg = g.createRadialGradient(960, 560, 40, 960, 540, 1100); bg.addColorStop(0, '#2b1b08'); bg.addColorStop(0.45, '#0f0904'); bg.addColorStop(1, '#030201'); g.fillStyle = bg; g.fillRect(0, 0, W, H); g.drawImage(off.current, 0, 0, W, H);
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * K} height={H * K} style={{width: W, height: H}} /></AbsoluteFill>;
};
