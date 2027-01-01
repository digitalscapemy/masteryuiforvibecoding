// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const P = 7, QQ = 3, cq = Math.cos(Math.PI / QQ), sp = Math.sin(Math.PI / P), DC = Math.sqrt(cq * cq / (cq * cq - sp * sp)), RC2 = sp * sp / (cq * cq - sp * sp), CX = 1300, CY = 540, RD = 490, WD = Math.PI / P;
const N = 1, pw = W / N, ph = H / N;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const A = 0.24, aR = A * Math.cos(TAU * t), aI = A * Math.sin(TAU * t);
  const off = document.createElement('canvas'); off.width = pw; off.height = ph;
  const q = off.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(pw, ph), d = im.data;
  for (let j = 0, o = 0; j < ph; j++) for (let i = 0; i < pw; i++, o += 4) {
    const x = (i + 0.5) * N, y = (j + 0.5) * N; let r = 0, g = 0, b = 0;
    const dx = (x - CX) / RD, dy = (y - CY) / RD, q0 = dx * dx + dy * dy, bgk = 1 - 0.1 * ((x - 700) / 1200) ** 2 - 0.08 * (y / H);
    const sh = Math.exp(-Math.max(0, Math.hypot(x - CX - 14, y - CY - 24) - RD) / 26) * 0.34; r = 238 * bgk * (1 - sh); g = 221 * bgk * (1 - sh); b = 190 * bgk * (1 - sh);
    if (q0 < 1) { const ex = 1 + aR * dx + aI * dy, ey = aR * dy - aI * dx, nx = dx + aR, ny = dy + aI, D = ex * ex + ey * ey; let u = (nx * ex + ny * ey) / D, v = (ny * ex - nx * ey) / D, n = 0, fl = 0, im0 = 0;
      for (; n < 26; n++) { let an = Math.atan2(v, u), rr = Math.hypot(u, v); const k = Math.round(an / (2 * WD)); an -= k * 2 * WD; if (an < 0) { an = -an; fl++; } u = rr * Math.cos(an); v = rr * Math.sin(an); const ddx = u - DC, d2 = ddx * ddx + v * v; if (d2 >= RC2) break; const s = RC2 / d2; u = DC + ddx * s; v = v * s; fl++; im0++; }
      const rr = Math.hypot(u, v), an = Math.atan2(v, u), ed = Math.sqrt((u - DC) ** 2 + v * v) - Math.sqrt(RC2), odd = fl % 2, star = rr * (1 + 0.5 * Math.cos(an * P)), px = 1.6 / RD * (1 + 2.2 * q0 / (1.02 - q0) * 0), edge = Math.pow(1 - q0, 0.5);
      let C = odd ? [44, 42, 122] : [84, 78, 176]; if (star < 0.13) C = odd ? [246, 190, 92] : [255, 218, 140]; else if (ed < 0.016) C = [240, 226, 198]; else if (rr > 0.3 && Math.abs(an - WD) < 0.045) C = [222, 104, 92];
      const L = (0.72 + 0.4 * edge) * (1 - 0.18 * (dx * 0.6 + dy * 0.8)); r = C[0] * L; g = C[1] * L; b = C[2] * L; const aa = cl((1 - Math.sqrt(q0)) * RD / 7); r = lp(34, r, aa); g = lp(30, g, aa); b = lp(84, b, aa); }
    d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = 255;
  }
  q.putImageData(im, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(off, 0, 0, W, H);

};

/** jubin hiperbola cakera Poincare: tesselasi bergelongsor ke tepi. */
export const Z0846HyperbolicTiles: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
