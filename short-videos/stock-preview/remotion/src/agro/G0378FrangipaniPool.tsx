import React, {useLayoutEffect, useRef} from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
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

export const G0378FrangipaniPool: React.FC = () => {
  const t = useT();
  const F = [[430, 330, 1.25, 1, 0], [880, 620, 1.45, -1, 0.3], [330, 800, 1.05, -1, 0.55], [1080, 250, 0.9, 1, 0.75], [760, 930, 0.8, 1, 0.15], [1220, 850, 0.72, -1, 0.9]];
  const pos = F.map(([x, y, s, d, p]) => [x + Math.cos(TAU * (t * d + p)) * 34, y + Math.sin(TAU * (t * d + p)) * 26, s, TAU * t * d + p * 6, p]);
  const draw = (g: CanvasRenderingContext2D) => {
    const c = Math.cos(TAU * t), s = Math.sin(TAU * t);
    px(g, 560, 315, (u, v) => { const X = u * 1920, Y = v * 1080, x = u * 8, y = v * 4.5; let h = 0, k = 0; for (const [fx, fy, fs, , p] of pos) { const d = Math.hypot(X - fx, Y - fy), e = d / 64; k += Math.sin(e * 3.1 - TAU * (t * 4 + p)) * Math.exp(-d / (230 * fs)) * ss(90 * fs, 150 * fs, d); } const a = Math.sin(x * 1.7 + Math.sin(y * 1.9 + c * 1.1) * 1.3 + s * 0.9), b = Math.sin(y * 2.1 + Math.sin(x * 1.6 - s * 1.1) * 1.5 - c * 0.9), q = Math.sin((x + y) * 1.3 + a * 1.1 + TAU * t), ca = Math.pow(1 - Math.abs((a + b + q) / 3), 7); h = k; const dp = 0.5 + 0.5 * Math.sin(x * 0.5 + y * 0.4), sh = 1 - 0.2 * ss(0.6, 1, Math.hypot(u - 0.45, v - 0.5) * 1.3); return [(lerp(14, 40, dp) + ca * 128 + h * 46) * sh, (lerp(126, 168, dp) + ca * 92 + h * 50) * sh, (lerp(138, 172, dp) + ca * 82 + h * 48) * sh]; });
    for (let i = 0; i < 5; i++) { const q = fr(t * 2 + i / 5); g.strokeStyle = `rgba(255,255,255,${0.35 * (1 - q)})`; g.lineWidth = 3; g.beginPath(); g.ellipse(1560, 420, 20 + q * 240, 16 + q * 200, 0, 0, TAU); g.stroke(); }
    for (const [x, y, sz, a, p] of pos) { g.save(); g.translate(x + 26 * sz, y + 36 * sz); g.rotate(a); g.fillStyle = 'rgba(0,50,62,.28)'; for (let i = 0; i < 5; i++) { g.save(); g.rotate(i * TAU / 5); g.beginPath(); g.ellipse(12 * sz, -74 * sz, 42 * sz, 74 * sz, 0.25, 0, TAU); g.fill(); g.restore(); } g.restore(); g.save(); g.translate(x, y); g.rotate(a); const br = 1 + wave(t, 2, p) * 0.015; g.scale(sz * br, sz * br); const pt = () => { g.beginPath(); g.moveTo(0, 4); g.bezierCurveTo(-46, -20, -54, -104, -4, -148); g.bezierCurveTo(30, -158, 70, -120, 62, -74); g.bezierCurveTo(56, -36, 28, -10, 0, 4); g.closePath(); }; for (let i = 0; i < 5; i++) { g.save(); g.rotate((i * TAU) / 5); g.save(); g.translate(5, 6); g.fillStyle = 'rgba(120,120,90,.3)'; pt(); g.fill(); g.restore(); const q = g.createRadialGradient(0, 0, 6, 6, -40, 130); q.addColorStop(0, '#f79a1c'); q.addColorStop(0.22, '#ffcf3c'); q.addColorStop(0.5, '#fff3b8'); q.addColorStop(0.75, '#ffffff'); q.addColorStop(1, '#f3f1ee'); g.fillStyle = q; pt(); g.fill(); g.strokeStyle = 'rgba(206,196,176,.6)'; g.lineWidth = 2; pt(); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(-30, -72); g.quadraticCurveTo(-26, -120, 2, -136); g.stroke(); g.strokeStyle = 'rgba(214,196,150,.4)'; g.lineWidth = 2; g.beginPath(); g.moveTo(4, -16); g.quadraticCurveTo(14, -70, 20, -128); g.stroke(); g.restore(); } const m = g.createRadialGradient(0, 0, 0, 0, 0, 18); m.addColorStop(0, '#d9700c'); m.addColorStop(1, 'rgba(247,154,28,0)'); g.fillStyle = m; g.beginPath(); g.arc(0, 0, 18, 0, TAU); g.fill(); g.restore(); }
    for (let i = 0; i < 26; i++) { const k = pulse(t * 2, fr(i * 0.173), 0.07), x = (i * 331) % 1900, y = (i * 197) % 1060, z = 20 * k; if (k < 0.1) continue; g.strokeStyle = `rgba(255,255,255,${0.85 * k})`; g.lineWidth = 2.4; g.beginPath(); g.moveTo(x - z, y); g.lineTo(x + z, y); g.moveTo(x, y - z); g.lineTo(x, y + z); g.stroke(); }
  };
  return <Cv draw={draw} />;
};
