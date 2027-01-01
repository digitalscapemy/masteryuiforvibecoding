import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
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

export const G0290BorlottiSpeckle: React.FC = () => {
  const t = useT();
  const sp = useMemo(() => R(8).map((v) => { const c = document.createElement('canvas'); c.width = 360; c.height = 260; const g = c.getContext('2d', {willReadFrequently: true})!, r = mulberry32(v * 13 + 5); g.translate(180, 130); g.scale(1.5, 1.5); const bn = () => { g.beginPath(); g.moveTo(-100, 8); g.bezierCurveTo(-104, -50, -60, -68, -14, -56); g.bezierCurveTo(8, -50, 24, -54, 46, -60); g.bezierCurveTo(90, -68, 110, -20, 102, 16); g.bezierCurveTo(90, 66, 30, 74, -16, 68); g.bezierCurveTo(-60, 66, -96, 50, -100, 8); g.closePath(); }; const q = g.createRadialGradient(-30, -34, 8, 0, 6, 120); q.addColorStop(0, '#fff3e9'); q.addColorStop(0.5, '#f4cfc4'); q.addColorStop(1, '#c98a88'); g.fillStyle = q; bn(); g.fill(); g.save(); bn(); g.clip(); for (let i = 0; i < 46; i++) { const x = r() * 220 - 110, y = r() * 150 - 75, s = 3 + Math.pow(r(), 2.4) * 22; g.fillStyle = ['rgba(140,20,54,.85)', 'rgba(178,44,80,.75)', 'rgba(104,14,42,.85)'][i % 3]; g.beginPath(); for (let k = 0; k < 9; k++) { const a = (k / 9) * TAU, e = s * (0.6 + r() * 0.7); g.lineTo(x + Math.cos(a) * e * 1.5, y + Math.sin(a) * e * 0.8); } g.fill(); } const sh = g.createLinearGradient(0, -60, 0, 72); sh.addColorStop(0, 'rgba(255,255,255,.22)'); sh.addColorStop(0.5, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(80,10,40,.38)'); g.fillStyle = sh; g.fillRect(-110, -80, 220, 160); g.restore(); g.fillStyle = '#fff8ee'; g.beginPath(); g.ellipse(6, -51, 17, 6, 0.05, 0, TAU); g.fill(); g.strokeStyle = 'rgba(140,40,60,.5)'; g.lineWidth = 2; g.stroke(); g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.ellipse(-56, -26, 20, 7, -0.6, 0, TAU); g.fill(); return c; }), []);
  const B = useMemo(() => { const r = mulberry32(12), o: number[][] = []; for (let k = 0; k < 9000 && o.length < 74; k++) { const x = r() * W, y = r() * (H + 300), s = 0.72 + r() * 0.34; if (o.every((b) => { const dx = Math.min(Math.abs(b[0] - x), W - Math.abs(b[0] - x)), dy = Math.min(Math.abs(b[1] - y), H + 300 - Math.abs(b[1] - y)); return Math.hypot(dx, dy) > 118 * (s + b[2]) * 0.79; })) o.push([x, y, s, r() * TAU, r() < 0.5 ? 1 : -1, r()]); } return o; }, []);
  const draw = (g: CanvasRenderingContext2D) => {
    px(g, 480, 270, (u, v) => { const n = ns(u * 5 + ns(u * 9, v * 6) * 2, v * 4 + ns(u * 7 + 9, v * 5) * 2), l = Math.pow(1 - Math.abs(n * 2 - 1), 9), m = ns(u * 2.4 + 4, v * 2); return [lerp(250, 226, m) - l * 46, lerp(226, 196, m) - l * 66, lerp(220, 192, m) - l * 56]; });
    for (const pass of [0, 1]) for (const [x, y, s, a, d, k] of B) { const Y = ((y + (t) * (H + 300)) % (H + 300)) - 150, X = x + Math.sin(TAU * (t + k)) * 16; for (const ox of [-W, 0, W]) { if (X + ox < -170 || X + ox > W + 170) continue; g.save(); g.translate(X + ox + (pass ? 0 : 13), Y + (pass ? 0 : 20)); g.rotate(a + d * TAU * t); g.scale(s, s); if (pass) g.drawImage(sp[Math.floor(k * 8)], -120, -86.7, 240, 173.3); else { g.fillStyle = 'rgba(122,50,66,.26)'; g.beginPath(); g.ellipse(0, 4, 102, 64, 0, 0, TAU); g.fill(); } g.restore(); } }
  };
  return <Cv draw={draw} />;
};
