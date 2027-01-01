import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const fr = (x: number) => ((x % 1) + 1) % 1;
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

export const G0311CoffeeRust: React.FC = () => {
  const t = useT();
  const S = useMemo(() => { const r = mulberry32(58); return R(34).map(() => ({x: 760 + r() * 1120, y: 60 + r() * 960, s: 34 + r() * 74, p: r() * 0.34, d: R(70).map(() => [Math.pow(r(), 0.6), r() * TAU, 3 + r() * 6, r()])})); }, []);
  const draw = (g: CanvasRenderingContext2D) => {
    px(g, 960, 540, (u, v) => { const x = u * 1920, y = v * 1080, w = Math.sin(y / 260) * 16, mx = 1330 + (y - 540) * -0.32 + w, d = (x - mx), ad = Math.abs(d), k = y + ad * 0.62, vn = Math.abs(((k / 122) % 1 + 1) % 1 - 0.5) * 2, vein = Math.pow(1 - Math.min(1, (1 - vn) * 6.5 * (0.7 + ad / 900)), 2), fine = ns(x / 15, y / 15), cell = Math.abs(ns(x / 7 + 40, y / 7) - 0.5) * 2, mid = Math.exp(-((d / 13) ** 2)), puff = 1 - Math.pow(Math.abs(vn - 0) , 3) * 0.3, ed = ss(540, 640, x + Math.sin(y / 120) * 30 + Math.abs(y - 540) * 0.2 + ns(3, y / 46) * 24), L = (0.76 + 0.3 * puff - 0.22 * (1 - vn < 0.16 ? 1 : 0) * 0 + (fine - 0.5) * 0.14 + (cell - 0.5) * 0.1) * (1.05 - ad / 2600); const c = [34 * L + vein * 76 + mid * 120, 110 * L + vein * 76 + mid * 96, 56 * L + vein * 44 + mid * 60]; const bg = [14 + v * 8, 18 + v * 8, 46 + v * 18]; return [lerp(bg[0], c[0], ed), lerp(bg[1], c[1], ed), lerp(bg[2], c[2], ed)]; });
    for (const q of S) { const k = hold(t + 0.35 - q.p, 0.02, 0.3, 0.42, 0.66); if (k < 0.01) continue; const e = Math.hypot(0, 0), R0 = q.s * (0.3 + 0.7 * k); void e; if (q.x - R0 < 640) continue; const h = g.createRadialGradient(q.x, q.y, R0 * 0.3, q.x, q.y, R0 * 1.35); h.addColorStop(0, `rgba(250,214,70,${0.75 * k})`); h.addColorStop(0.6, `rgba(214,214,60,${0.45 * k})`); h.addColorStop(1, 'rgba(180,210,70,0)'); g.fillStyle = h; g.beginPath(); g.arc(q.x, q.y, R0 * 1.35, 0, TAU); g.fill(); for (const [a, b, s, c] of q.d) { if (a > k * 1.1) continue; const X = q.x + Math.cos(b) * a * R0 * 0.86, Y = q.y + Math.sin(b) * a * R0 * 0.86, z = s * (0.5 + k * 0.6); g.fillStyle = 'rgba(70,20,0,.4)'; g.beginPath(); g.arc(X + 2, Y + 3, z, 0, TAU); g.fill(); ball(g, X, Y, z, '#ffe0a0', c > 0.4 ? '#f58a1e' : '#e0620f', '#8a2f05'); } }
    for (let i = 0; i < 60; i++) { const r = mulberry32(i + 200), q = S[i % 34], u = fr(t * 2 + r()), k = hold(t + 0.35 - q.p, 0.02, 0.3, 0.42, 0.66), x = q.x - u * (180 + r() * 420), y = q.y - u * (60 - r() * 160) + Math.sin(u * 8 + i) * 22, z = 5 + r() * 9; if (k < 0.1) continue; g.globalAlpha = k * Math.sin(u * Math.PI); ball(g, x, y, z, '#fff0c0', '#ffa63c', '#b84a0a'); g.strokeStyle = 'rgba(255,220,150,.6)'; g.lineWidth = 1.4; for (let j = 0; j < 9; j++) { const a = j * 0.7 + u * 4; g.beginPath(); g.moveTo(x + Math.cos(a) * z, y + Math.sin(a) * z); g.lineTo(x + Math.cos(a) * z * 1.3, y + Math.sin(a) * z * 1.3); g.stroke(); } } g.globalAlpha = 1;
  };
  return <Cv draw={draw} />;
};
