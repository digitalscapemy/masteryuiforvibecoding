import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const ball = (g: CanvasRenderingContext2D, x: number, y: number, r: number, hi: string, mid: string, lo: string) => { const q = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r); q.addColorStop(0, hi); q.addColorStop(0.45, mid); q.addColorStop(1, lo); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
/** Kira gambar piksel demi piksel pada resolusi kecil, kemudian besarkan licin. */
const px = (g: CanvasRenderingContext2D, w: number, h: number, f: (x: number, y: number) => number[], X = 0, Y = 0, WW = W, HH = H) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const k = c.getContext('2d', {willReadFrequently: true})!, m = k.createImageData(w, h);
  for (let j = 0, i = 0; j < h; j++) for (let u = 0; u < w; u++, i += 4) { const v = f((u + 0.5) / w, (j + 0.5) / h); m.data[i] = v[0]; m.data[i + 1] = v[1]; m.data[i + 2] = v[2]; m.data[i + 3] = v.length > 3 ? v[3] : 255; }
  k.putImageData(m, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(c, X, Y, WW, HH);
};
const ns = (x: number, y: number) => { const h = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); }, i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b; };

export const G0309LatteSwirl: React.FC = () => {
  const t = useT();
  const draw = (g: CanvasRenderingContext2D) => {
    const cx = 1270, cy = 540, b = g.createLinearGradient(0, 0, W, H); b.addColorStop(0, '#fbd3d2'); b.addColorStop(1, '#f2b3b6'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 9; i++) { g.save(); g.translate(560 - i * 20, -200 + i * 190); g.rotate(-0.5 + wave(t, 1, i * 0.1) * 0.02); g.fillStyle = 'rgba(206,120,128,.13)'; g.beginPath(); g.ellipse(0, 0, 420, 42, 0, 0, TAU); g.fill(); g.restore(); }
    g.fillStyle = 'rgba(160,70,84,.3)'; g.beginPath(); g.arc(cx + 40, cy + 56, 462, 0, TAU); g.fill(); ball(g, cx, cy, 460, '#ffffff', '#f7efea', '#dccbc6'); g.strokeStyle = 'rgba(190,164,158,.6)'; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, 440, 0, TAU); g.stroke();
    g.fillStyle = 'rgba(120,84,80,.25)'; g.beginPath(); g.arc(cx + 18, cy + 28, 362, 0, TAU); g.fill(); g.save(); g.translate(cx, cy); g.rotate(-0.6); g.fillStyle = '#efe2dc'; g.beginPath(); g.roundRect(330, -34, 200, 68, 34); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(330, -30, 186, 34, 17); g.fill(); g.restore(); ball(g, cx, cy, 350, '#ffffff', '#fbf5f1', '#d9c8c2');
    px(g, 600, 600, (u, v) => { const X = (u - 0.5) * 2, Y = (v - 0.5) * 2, d = Math.hypot(X, Y); if (d > 1) return [0, 0, 0, 0]; const rt = 0.14 * Math.sin(TAU * t) + 0.22 * Math.sin(d * 3 + TAU * t) * d, c = Math.cos(rt), s = Math.sin(rt), x = X * c - Y * s, y = X * s + Y * c; const n = ns(x * 4 + 9 + Math.cos(TAU * t) * 0.4, y * 4 + 3 + Math.sin(TAU * t) * 0.4) - 0.5; const yy = (y + 0.66) / 1.34, lw = 0.68 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(Math.min(1, Math.max(0, yy)), 1.35))), 0.7); let m = 0; if (yy > 0 && yy < 1) { const ax = Math.abs(x), q = ax / (lw + 0.001), k = yy * 8 - Math.pow(ax, 0.8) * 5.2 + n * 0.8 - t * 2, f = k - Math.floor(k), th = 0.36 + 0.1 * q; m = ss(0.0, 0.08, f) * (1 - ss(th + 0.12, th + 0.24, f)) * (1 - ss(0.88, 1, q)); m *= ss(0.016, 0.034, ax + 0.0) * 1; m = Math.max(m, (1 - ss(0.014, 0.028, ax)) * ss(0.02, 0.1, yy) * ss(1, 0.93, yy)); } const ht = Math.max(0, 1 - Math.hypot((x) / 0.2, (y + 0.7) / 0.15)); m = Math.max(m, ss(0.02, 0.2, ht)); const ring = Math.exp(-(((d - 0.95) / 0.03) ** 2)); const br = 1 - 0.25 * ss(0.86, 1, d), sp = ns(x * 90, y * 90) * 0.06; const cf = [lerp(176, 120, d * 0.8) + n * 26, lerp(104, 60, d * 0.8) + n * 20, lerp(54, 26, d * 0.8) + n * 12], w = [255, 246, 230]; const o = cf.map((p, i) => (lerp(p, w[i], m) * (1 - sp) + ring * 24) * br); return [o[0], o[1], o[2], 255 * ss(1, 0.985, d)]; }, cx - 322, cy - 322, 644, 644);
    const sh = g.createRadialGradient(cx + 60, cy + 90, 220, cx, cy, 330); sh.addColorStop(0, 'rgba(60,20,8,0)'); sh.addColorStop(1, 'rgba(60,20,8,.34)'); g.fillStyle = sh; g.beginPath(); g.arc(cx, cy, 322, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 9; g.beginPath(); g.arc(cx, cy, 337, 2.6, 4.7); g.stroke(); g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.ellipse(cx - 150, cy - 190, 110, 40, -0.7, 0, TAU); g.fill();
    const bn = (x: number, y: number, a: number) => { g.save(); g.translate(x, y); g.rotate(a + wave(t, 1, a) * 0.08); g.fillStyle = 'rgba(150,64,70,.35)'; g.beginPath(); g.ellipse(6, 10, 32, 23, 0, 0, TAU); g.fill(); const q = g.createRadialGradient(-10, -8, 2, 0, 0, 34); q.addColorStop(0, '#a8683c'); q.addColorStop(1, '#4a2010'); g.fillStyle = q; g.beginPath(); g.ellipse(0, 0, 32, 23, 0, 0, TAU); g.fill(); g.strokeStyle = '#2c0f06'; g.lineWidth = 4; g.beginPath(); g.moveTo(-26, 3); g.bezierCurveTo(-8, -10, 8, 12, 27, -2); g.stroke(); g.restore(); }; bn(760, 930, 0.5); bn(830, 980, 2.1); bn(700, 1000, 1.2); bn(1770, 130, 2.6); bn(1830, 190, 0.9);
  };
  return <Cv draw={draw} />;
};
