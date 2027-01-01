import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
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
const ns = (x: number, y: number) => { const h = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); }, i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b; };

export const G0259BlackRiceBowl: React.FC = () => {
  const t = useT();
  const G = useMemo(() => { const r = mulberry32(19); return R(520).map(() => { const x = (r() * 2 - 1); return [x, r(), r(), r()]; }); }, []);
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#ffffff'); b.addColorStop(0.72, '#f0ecf4'); b.addColorStop(0.73, '#e2dbea'); b.addColorStop(1, '#f6f2f8'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    const s = g.createRadialGradient(0, 0, 30, 0, 0, 560); s.addColorStop(0, 'rgba(84,40,120,.5)'); s.addColorStop(1, 'rgba(84,40,120,0)'); g.save(); g.translate(720, 960); g.scale(1, 0.15); g.fillStyle = s; g.fillRect(-600, -600, 1200, 1200); g.restore();
    const bowl = () => { g.beginPath(); g.moveTo(210, 300); g.bezierCurveTo(220, 700, 400, 950, 700, 950); g.bezierCurveTo(1000, 950, 1180, 700, 1190, 300); g.closePath(); };
    g.save(); bowl(); g.clip(); const c = Math.cos(TAU * t), n = Math.sin(TAU * t);
    px(g, 500, 340, (u, v) => { const y0 = (v - 0.13) / 0.87; if (y0 < 0) return [255, 255, 255, 90]; const x = u * 5, y = v * 4, a = ns(x + c * 0.5, y * 0.8 + n * 0.5 + 3), e = ns(x * 1.6 + a * 3 - n * 0.4, y * 1.3 + a * 3 + c * 0.4 + 11), f = ns(x * 3 + e * 3.4 + c * 0.3 + 30, y * 1.6 + e * 2.4 - n * 0.3), pl = Math.pow(f, 1.5) * 1.25, d = Math.min(1, Math.max(0, pl * (0.12 + y0 * 1.15) + ss(0.55, 1, y0) * 0.5)), w = [246, 242, 252], p = d < 0.5 ? [lerp(w[0], 176, d * 2), lerp(w[1], 108, d * 2), lerp(w[2], 208, d * 2)] : [lerp(176, 58, d * 2 - 1), lerp(108, 18, d * 2 - 1), lerp(208, 96, d * 2 - 1)]; return [p[0], p[1], p[2], 240]; }, 200, 300, 1000, 660);
    for (const [x, a, d, e] of G) { const q = Math.abs(x), top = 880 - 190 * (1 - q * q) * (0.9 + 0.1), y = lerp(950, top, Math.pow(a, 0.8)) - q * q * 40, X = 700 + x * 380, an = d * 3.1 + wave(t, 1, e) * 0.1, hp = Math.max(0, wave(t, 2, e)) ** 8 * 26; g.save(); g.translate(X, y - hp); g.rotate(an); const m = g.createLinearGradient(0, -10, 0, 10); m.addColorStop(0, '#6a4a80'); m.addColorStop(0.4, '#2a1436'); m.addColorStop(1, '#0c0512'); g.fillStyle = m; g.beginPath(); g.ellipse(0, 0, 29, 9.5, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(224,196,240,.55)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-16, -4); g.quadraticCurveTo(0, -7, 16, -4); g.stroke(); g.restore(); }
    for (let i = 0; i < 26; i++) { const q = fr(t * 2 + i / 26), x = 420 + (i * 97) % 560 + Math.sin(q * 9 + i) * 14, y = 800 - q * 410; g.globalAlpha = Math.min(1, q * 6, (1 - q) * 12) * 0.8; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 4 + (i % 4) * 2.4, 0, TAU); g.stroke(); } g.globalAlpha = 1; g.restore();
    g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.ellipse(700, 388, 484, 24 + wave(t, 2) * 2, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(150,110,190,.55)'; g.lineWidth = 3; g.stroke();
    g.lineWidth = 10; g.strokeStyle = 'rgba(190,176,210,.75)'; bowl(); g.stroke(); g.lineWidth = 3; g.strokeStyle = '#fff'; bowl(); g.stroke(); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(700, 300, 492, 36, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(160,140,190,.9)'; g.lineWidth = 5; g.stroke(); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 20; g.lineCap = 'round'; g.beginPath(); g.moveTo(268, 420); g.bezierCurveTo(296, 600, 350, 720, 430, 806); g.stroke();
  };
  return <Cv draw={draw} />;
};
