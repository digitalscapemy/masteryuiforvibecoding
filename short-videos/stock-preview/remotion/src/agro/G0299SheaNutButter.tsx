import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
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

export const G0299SheaNutButter: React.FC = () => {
  const t = useT();
  const nuts = useMemo(() => { const r = mulberry32(91); return R(26).map(() => [r() * 1300 + 20, r() * 1040 + 20, r() * 6, 0.8 + r() * 0.4]).filter((q) => Math.hypot(q[0] - 660, q[1] - 540) > 500); }, []);
  const draw = (g: CanvasRenderingContext2D) => {
    px(g, 320, 180, (u, v) => { const n = ns(u * 40, v * 24) * 0.5 + ns(u * 130, v * 80) * 0.5, d = Math.hypot(u - 0.34, v - 0.5), s = Math.hypot((u * 1920 - 720) / 540, (v * 1080 - 610) / 540), sh = 1 - 0.5 * ss(1.12, 0.9, s); const l = (1.06 - d * 0.5) * sh; return [(182 + n * 34) * l, (92 + n * 28) * l, (58 + n * 22) * l]; });
    g.lineCap = 'round'; for (let i = 0; i < 26; i++) { g.strokeStyle = i % 2 ? 'rgba(255,220,180,.1)' : 'rgba(80,26,10,.12)'; g.lineWidth = 7; g.beginPath(); g.arc(660, 540, 560 + i * 34, 0, TAU); g.stroke(); }
    const c = g.createRadialGradient(560, 430, 200, 660, 540, 500); c.addColorStop(0, '#a5622a'); c.addColorStop(0.8, '#c9853c'); c.addColorStop(0.93, '#e6ab5c'); c.addColorStop(1, '#8a4c1c'); g.fillStyle = c; g.beginPath(); g.arc(660, 540, 494, 0, TAU); g.fill(); for (let i = 0; i < 40; i++) { g.save(); g.translate(660, 540); g.rotate((i / 40) * TAU); g.fillStyle = i % 2 ? 'rgba(74,34,10,.6)' : 'rgba(255,226,170,.45)'; g.beginPath(); g.moveTo(464, -14); g.lineTo(486, 0); g.lineTo(464, 14); g.lineTo(448, 0); g.fill(); g.restore(); }
    g.fillStyle = '#6b3814'; g.beginPath(); g.arc(660, 540, 432, 0, TAU); g.fill();
    px(g, 560, 560, (u, v) => { const X = (u - 0.5) * 2, Y = (v - 0.5) * 2, d = Math.hypot(X, Y); if (d > 0.995) return [0, 0, 0, 0]; const h = (x: number, y: number) => { const q = Math.hypot(x, y), a = Math.atan2(y, x), s = a * 3 - TAU * 3 * t + Math.pow(q, 0.72) * 19, m = ns(x * 3 + 5 + Math.cos(TAU * t) * 0.3, y * 3 + 5 + Math.sin(TAU * t) * 0.3); return (0.5 + 0.5 * Math.sin(s + m * 1.6)) ** 1.4 * 0.075 * ss(0, 0.16, q) * ss(1.02, 0.8, q) + 0.34 * Math.exp(-q * q * 3.4) + 0.1 * (1 - q) + m * 0.02; }; const e = 0.006, z = h(X, Y), nx = (h(X + e, Y) - z) / e, ny = (h(X, Y + e) - z) / e, L = Math.hypot(nx, ny, 1), df = Math.max(0, (nx * 0.55 + ny * 0.62 + 0.62) / L), sp = Math.pow(Math.max(0, (nx * 0.3 + ny * 0.34 + 0.95) / L / 1.05), 30), ed = ss(1, 0.94, d), l = 0.5 + df * 0.66; return [(252 * l + sp * 26) * (0.7 + 0.3 * ed), (238 * l + sp * 26) * (0.66 + 0.34 * ed), (202 * l + sp * 32) * (0.56 + 0.44 * ed), 255 * ss(0.995, 0.975, d)]; }, 230, 110, 860, 860);
    for (const [x, y, a, s] of nuts) { g.save(); g.translate(x, y); g.rotate(a + wave(t, 1, a) * 0.05); g.scale(s, s); g.fillStyle = 'rgba(60,18,6,.4)'; g.beginPath(); g.ellipse(9, 13, 46, 34, 0, 0, TAU); g.fill(); const q = g.createRadialGradient(-14, -12, 3, 0, 0, 48); q.addColorStop(0, '#d99a62'); q.addColorStop(0.4, '#7d3f1e'); q.addColorStop(1, '#35160a'); g.fillStyle = q; g.beginPath(); g.ellipse(0, 0, 46, 34, 0, 0, TAU); g.fill(); g.fillStyle = '#c9a27a'; g.beginPath(); g.ellipse(12, 7, 17, 20, 0.5, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,240,220,.85)'; g.beginPath(); g.ellipse(-18, -14, 12, 5, -0.5, 0, TAU); g.fill(); g.restore(); }
    for (let i = 0; i < 3; i++) { g.save(); g.translate(1190 + i * 24, 120 + i * 6); g.rotate(0.9 + i * 0.5 + wave(t, 1, i * 0.2) * 0.03); g.fillStyle = 'rgba(60,18,6,.3)'; g.beginPath(); g.ellipse(14, -128, 48, 150, 0, 0, TAU); g.fill(); g.fillStyle = ['#4f8a4a', '#3a7040', '#65a355'][i]; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(66, -70, 60, -220, 0, -290); g.bezierCurveTo(-60, -220, -66, -70, 0, 0); g.fill(); g.strokeStyle = '#d6e6a8'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -270); g.stroke(); g.restore(); }
  };
  return <Cv draw={draw} />;
};
