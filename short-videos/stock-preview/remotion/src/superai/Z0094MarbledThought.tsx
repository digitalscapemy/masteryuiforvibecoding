import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Corak ebru berlipat seperti korteks: warna meleret dan beralun. Teknik: ebru marbling. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
let cb: HTMLCanvasElement | null = null; const GW = 960, GH = 540, PL = [[92, 18, 34], [244, 232, 208], [20, 92, 100], [214, 158, 62], [150, 34, 48], [244, 232, 208], [10, 58, 70], [122, 24, 38]], ST8 = [0, 0.13, 0.19, 0.36, 0.42, 0.56, 0.62, 0.82, 1];

const draw = (c: Ctx, t: number) => {
  if (!cb) { cb = document.createElement('canvas'); cb.width = GW; cb.height = GH; } const g = cb.getContext('2d')!, im = g.createImageData(GW, GH), d = im.data, a1 = TAU * t; const s1 = Math.sin(a1), c1 = Math.cos(a1); for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) { let u = x / 190, v = y / 190; for (let k = 1; k < 5; k++) { const f = k * 1.15, n = 1 / k; const nu = u + 0.62 * n * Math.sin(f * v + k * 1.7 + 0.42 * s1 * (k % 2 ? 1 : -1)), nv = v + 0.62 * n * Math.cos(f * nu * 0.96 + k * 2.3 + 0.42 * c1); u = nu; v = nv; } const q = u * 0.52 + v * 0.34 + 0.18 * Math.sin(u * 2.2 - v * 1.6), z = ((q + t) % 1 + 1) % 1; let m = 0; while (m < 7 && z > ST8[m + 1]) m++; const e0 = z - ST8[m], e1 = ST8[m + 1] - z, p = PL[m], o = e0 < e1 ? PL[(m + 7) % 8] : PL[(m + 1) % 8], e = Math.min(e0, e1), w = Math.max(0, 0.5 - e / 0.014 * 0.5), sh = 0.86 + 0.2 * Math.min(1, e0 * 7) + 0.05 * Math.sin(z * 170), i = (y * GW + x) * 4; for (let j = 0; j < 3; j++) d[i + j] = (p[j] * (1 - w) + o[j] * w) * sh; d[i + 3] = 255; } g.putImageData(im, 0, 0); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(cb, 0, 0, W, H); GR(c, 0.07);
};

export const Z0094MarbledThought: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
