import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Tulang span: rangka trabekula menipis (osteoporosis) dan menebal semula. Medan jarak ke liang, dilorek per piksel. */
const r = mulberry32(29);
const NW = 640, NH = 360;
type C = {x: number; y: number; p: number; q: number; e: number};
const CEL: C[] = [];
for (let n = 0; n < 9000 && CEL.length < 46; n++) {const x = r() * (NW + 80) - 40, y = r() * (NH + 80) - 40, m = 48 + (y / NH) * 6; if (CEL.every((c) => Math.hypot(c.x - x, c.y - y) > m)) CEL.push({x, y, p: r(), q: r(), e: 0.8 + r() * 0.4});}
const N2 = Array.from({length: 5}, () => [r() * 0.09 + 0.03, r() * 0.09 + 0.03, r() * TAU]);
const NS = Float32Array.from({length: 65536}, () => r());
export const D230SpongyBone: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const cv = ref.current!, g = cv.getContext('2d', {willReadFrequently: true})!;
    const im = g.createImageData(NW * 2, NH * 2), D = im.data, w2 = NW * 2, h2 = NH * 2;
    const th = 0.5 - 0.5 * Math.cos(TAU * (t + 0.42)); // 0 nipis, 1 tebal
    const P = CEL.map((c) => [c.x + Math.sin(TAU * (t + c.p)) * 3.4, c.y + Math.cos(TAU * (t + c.q)) * 3.4, c.e]);
    // medan ketinggian pada grid separuh
    const F = new Float32Array((NW + 2) * (NH + 2));
    for (let y = 0; y < NH + 2; y++) for (let x = 0; x < NW + 2; x++) {
      let a = 1e9, b = 1e9; const wx = x + 5 * Math.sin(y * 0.06 + N2[0][2]) + 2 * Math.sin(y * 0.17), wy = y + 5 * Math.sin(x * 0.055 + N2[1][2]) + 2 * Math.sin(x * 0.15 + 1);
      for (const [px, py, e] of P) {const dx = wx - px, dy = (wy - py) * 1.12, d = Math.sqrt(dx * dx + dy * dy) * e; if (d < a) {b = a; a = d;} else if (d < b) b = d;}
      F[y * (NW + 2) + x] = b - a; // 0 di dinding, besar di tengah liang
    }
    const at = (x: number, y: number) => {const i = x | 0, j = y | 0, f = x - i, k = y - j, o = j * (NW + 2) + i; return (F[o] * (1 - f) + F[o + 1] * f) * (1 - k) + (F[o + NW + 2] * (1 - f) + F[o + NW + 3] * f) * k;};
    for (let y = 0; y < h2; y++) for (let x = 0; x < w2; x++) {
      const X = x / 2, Y = y / 2, v = at(X, Y), T = 8 + th * 12 + (X / NW) * 0, o = (y * w2 + x) * 4;
      const nx = at(X + 1, Y) - at(X, Y), ny = at(X, Y + 1) - at(X, Y);
      const depth = v - T; let R0: number, G0: number, B0: number;
      if (depth < 0) {
        const h = Math.sqrt(Math.max(0, 1 - (v / T) ** 2)), sl = (v / T) * 0.95, l = Math.max(0, 0.32 + 0.66 * h + (nx * -0.5 + ny * -0.62) * -sl * 0.62), gr = 0.94 + 0.1 * NS[(y % 256) * 256 + (x % 256)], sp = Math.max(0, l - 0.93) * 2.4, k = Math.min(1.12, l) * gr;
        R0 = 250 * k + sp * 60; G0 = 226 * k + sp * 60; B0 = 184 * k + sp * 70;
      } else {
        // dalam liang: lapisan kedua lebih gelap + sumsum merah
        const v2 = at(((X * 0.86 + 70) % NW), ((Y * 0.86 + 40) % NH)), T2 = T * 0.75, dk = Math.min(1, depth / 22), ao = 0.35 + 0.65 * dk;
        if (v2 < T2) {const h = Math.sqrt(1 - (v2 / T2) ** 2); R0 = (150 + 50 * h) * ao * 0.8; G0 = (84 + 44 * h) * ao * 0.8; B0 = (70 + 34 * h) * ao * 0.8;}
        else {const m = 0.82 + 0.16 * Math.sin(X * 0.035 + Y * 0.021 + TAU * t) * Math.sin(Y * 0.043 - X * 0.017 - TAU * t) + 0.12 * NS[(y % 256) * 256 + (x % 256)]; R0 = 128 * ao * m; G0 = 26 * ao * m; B0 = 38 * ao * m;}
      }
      const vg = (1 - 0.62 * Math.min(1, Math.max(0, (X / NW - 0.52) / 0.42))) * 1 - 0.35 * (((X - NW * 0.42) / NW) ** 2 + ((Y - NH / 2) / NH) ** 2) * 1.6;
      D[o] = R0 * vg; D[o + 1] = G0 * vg; D[o + 2] = B0 * vg; D[o + 3] = 255;
    }
    g.putImageData(im, 0, 0);
  });
  const q = mulberry32(5);
  const CAL = Array.from({length: 46}, () => ({x: q() * W, y: q() * H, p: q(), s: 5 + q() * 9}));
  const add = Math.max(0, Math.sin(TAU * (t + 0.42)));
  return (
    <AbsoluteFill style={{background: '#3a0d16'}}>
      <canvas ref={ref} width={NW * 2} height={NH * 2} style={{width: W, height: H}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><radialGradient id="c"><stop offset="0" stopColor="#ffffff" /><stop offset="0.35" stopColor="#bfeaff" stopOpacity="0.9" /><stop offset="1" stopColor="#7fd0ff" stopOpacity="0" /></radialGradient></defs>
        {CAL.map((c, i) => {const u = (t * 3 + c.p) % 1; return <circle key={i} cx={c.x + Math.sin(c.p * 40) * (1 - u) * 120} cy={c.y - (1 - u) * 150} r={c.s * 2.2} fill="url(#c)" opacity={add * Math.sin(u * Math.PI)} />;})}
      </svg>
    </AbsoluteFill>
  );
};
