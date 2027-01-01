import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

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

export const G0232RadicchioCore: React.FC = () => {
  const t = useT();
  const draw = (g: CanvasRenderingContext2D) => {
    const c1 = Math.cos(TAU * t), s1 = Math.sin(TAU * t);
    px(g, 960, 540, (u, v) => {
      const X = (u * 1920 - 690) / 430, Y = (v * 1080 - 545) / 430, rr = Math.hypot(X, Y * 1.04), a = Math.atan2(Y, X), e = 1 + 0.035 * Math.sin(a * 5 + 1) + 0.02 * Math.sin(a * 11);
      const sh = Math.hypot(X - 0.07, Y - 0.1);
      if (rr > e) { const k = 1 - 0.55 * ss(1.35, 0.95, sh), n = ns(u * 90, v * 300) * 5 + ns(u * 11, v * 7) * 9; return [(40 + n) * k, (40 + n) * k, (46 + n) * k]; }
      const q = rr / e, n1 = ns(X * 2.2 + 9 + c1 * 0.35, Y * 2.2 + 4 + s1 * 0.35), n2 = ns(X * 5 + 30 - s1 * 0.25, Y * 5 + 11 + c1 * 0.25);
      const ph = Math.pow(q, 0.8) * 9 + (a / TAU) * 2 + n1 * 2.6 + n2 * 0.7 - t * 2, f = ph - Math.floor(ph), id = Math.floor(ph);
      let w = ss(0.0, 0.07, f) * (1 - ss(0.16, 0.34, f)); w = Math.max(w, (1 - ss(0.05, 0.42, q + n1 * 0.16)) * 0.85); const rib = Math.pow(Math.max(0, Math.sin(a * 7 + n1 * 5 + q * 2)), 14) * (1 - ss(0.5, 0.95, q)); w = Math.min(1, Math.max(w, rib * 0.9));
      const dark = 0.62 + 0.38 * ss(0.2, 0.9, f) - 0.3 * ss(0.93, 1, f), tone = 0.5 + 0.5 * Math.sin(ph * 6.283 * 0 + n2 * 6), edge = ss(1, 0.94, q), lit = 1.06 - 0.22 * (X + Y) * 0.5;
      const R0 = lerp(104, 158, tone) * dark, G0 = lerp(14, 32, tone) * dark, B0 = lerp(46, 74, tone) * dark;
      return [lerp(R0, 250, w) * lit * (0.55 + 0.45 * edge), lerp(G0, 238, w) * lit * (0.55 + 0.45 * edge), lerp(B0, 232, w) * lit * (0.55 + 0.45 * edge)];
    });
  };
  return <Cv draw={draw} />;
};
