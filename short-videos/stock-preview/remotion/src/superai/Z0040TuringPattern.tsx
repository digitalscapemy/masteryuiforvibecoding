import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Corak bintik dan jalur lahir dari medan kelabu: jalur bergerak dan bertukar. Teknik: simulasi corak. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const GW = 480, GH = 270, rg = mulberry32(73), WV = A(26, (i) => { const a = (i / 26) * TAU + rg() * 0.16, f = 0.3 + rg() * 0.05; return [Math.cos(a) * f, Math.sin(a) * f, rg() * TAU, Math.floor(rg() * 3) - 1]; }); let cv: HTMLCanvasElement | null = null;

const draw = (c: Ctx, t: number) => {
  const SC = 2; if (!cv) { cv = document.createElement('canvas'); cv.width = GW * SC; cv.height = GH * SC; } const g = cv.getContext('2d')!, im = g.createImageData(GW * SC, GH * SC), d = im.data, cols = GW * SC, rows = GH * SC; const ph = WV.map((w) => w[2] + TAU * t * (w[3] || 1));
  const cx = WV.map((w, k) => Float64Array.from({length: cols}, (_, x) => Math.cos((w[0] * x) / SC + ph[k]))), sx = WV.map((w, k) => Float64Array.from({length: cols}, (_, x) => Math.sin((w[0] * x) / SC + ph[k])));
  for (let y = 0; y < rows; y++) { const cy = WV.map((w) => Math.cos((w[1] * y) / SC)), sy = WV.map((w) => Math.sin((w[1] * y) / SC)); for (let x = 0; x < cols; x++) { let v = 0; for (let k = 0; k < 26; k++) v += cx[k][x] * cy[k] - sx[k][x] * sy[k]; const bias = 1.5 * Math.sin((x / cols) * 3.2 + 0.4 + 0.9 * Math.sin(TAU * t)) + 1.2 * Math.cos((y / rows) * 3 + 1), q = (v + bias) / 1.5, s = 1 / (1 + Math.exp(-q * 3.2)), rim = Math.exp(-((q - 0.25) ** 2) * 3), dp = Math.min(1, Math.max(0, (q - 0.6) / 3)), i = (y * cols + x) * 4; d[i] = 11 + s * (226 + dp * 18) + rim * 20; d[i + 1] = 58 + s * (46 + dp * 84) + rim * 46; d[i + 2] = 66 + s * (22 + dp * 58) + rim * 40; d[i + 3] = 255; } }
  g.putImageData(im, 0, 0); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(cv, 0, 0, W, H); c.fillStyle = LG(c, 0, 0, W, H, '#ffffff22', '#00000000', '#00141c66'); c.fillRect(0, 0, W, H);
};

export const Z0040TuringPattern: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
