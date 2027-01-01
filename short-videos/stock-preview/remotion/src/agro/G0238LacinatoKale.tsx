import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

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

export const G0238LacinatoKale: React.FC = () => {
  const t = useT();
  const hm = useMemo(() => { const w = 960, h = 540, a = new Float32Array(w * h), m = new Uint8Array(w * h); const Ls = [[0.90, 1.12, -0.30, 1.0, 0.12], [0.50, 1.12, 0.34, 0.86, 0.1], [0.72, 1.14, 0.02, 1.12, 0.115]]; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = (i / w) * 1.7778, Y = j / h; let z = ns(X * 46, Y * 46) * 0.0016 + ns(X * 9, Y * 9) * 0.004, k = 0; for (const [lx, ly, an, L, wd] of Ls) { const dx = X - lx * 1.7778, dy = Y - ly, v = -(dy * Math.cos(an) + dx * Math.sin(-an) * 1) / L, u0 = dx * Math.cos(an) + dy * Math.sin(an); const bend = Math.sin(v * 2.6) * 0.03, u = u0 - bend; if (v < 0 || v > 1) continue; const ed = wd * Math.pow(Math.sin(Math.PI * Math.min(1, 0.12 + v * 0.88)), 0.6) * (1 + 0.07 * Math.sin(v * 70) + 0.05 * Math.sin(v * 31 + 1)) * (v < 0.16 ? v / 0.16 * 0.9 + 0.1 : 1), q = Math.abs(u) / Math.max(0.001, ed), rib = Math.exp(-((u / 0.011) ** 2)) * 0.018 * (1 - v * 0.6); if (q < 1 || rib > 0.004) { const e = Math.sqrt(Math.max(0, 1 - q ** 4)), sv = v * 52 - Math.abs(u) * 30, b = Math.abs(Math.sin(sv)) ** 0.7 * Math.abs(Math.sin(Math.abs(u) * 62 + 0.3)) ** 0.7; z = 0.024 * e + 0.018 * b * e * Math.min(1, Math.abs(u) / 0.02) + rib + (k ? 0.012 : 0) + ns(X * 60, Y * 60) * 0.001; k++; m[j * w + i] = k; } } a[j * w + i] = z; } return {a, m, w, h}; }, []);
  const draw = (g: CanvasRenderingContext2D) => {
    const {a, m, w, h} = hm, lx = Math.cos(TAU * t) * 0.62, ly = -0.45 + Math.sin(TAU * t) * 0.3, lz = 0.62, ll = Math.hypot(lx, ly, lz);
    px(g, w, h, (U, V) => { const i = Math.floor(U * w), j = Math.floor(V * h), p = j * w + i, z = a[p], dx = (a[j * w + Math.min(w - 1, i + 1)] - a[j * w + Math.max(0, i - 1)]) * 270, dy = (a[Math.min(h - 1, j + 1) * w + i] - a[Math.max(0, j - 1) * w + i]) * 270, n = Math.hypot(dx, dy, 1); const d = Math.max(0, (-dx * lx - dy * ly + lz) / (n * ll)), sp = Math.pow(Math.max(0, (-dx * lx - dy * ly + (lz + ll) * 0.95) / (n * ll * 1.75)), 22); const pat = m[p] ? Math.min(1, Math.max(0, 1.15 - z * 34)) : 0.25 + ns(U * 16, V * 9) * 0.4; const vg = 1 - 0.55 * Math.hypot(U - 0.62, V - 0.5); const r = lerp(lerp(60, 205, 0.7), 52, pat), gg = lerp(108, 138, pat), bb = lerp(64, 128, pat), base = m[p] ? 2.1 : 0.95; return [(r * (0.18 + d * 1.05) * base + sp * 235) * vg, (gg * (0.18 + d * 1.05) * base + sp * 190) * vg, (bb * (0.18 + d * 1.05) * base + sp * 140) * vg]; });
  };
  return <Cv draw={draw} />;
};
