import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Mikroskopi terkutub: osteon tulang padat. Gelang lamela berwarna interferens, palang pemadaman berputar bersama penapis. */
const r = mulberry32(77), NW = 960, NH = 540;
type O = {x: number; y: number; s: number; e: number; a: number; h: number; p: number};
const OS: O[] = [{x: 330, y: 280, s: 1.5, e: 1.1, a: 0.4, h: 0.1, p: 0}];
for (let n = 0; n < 8000 && OS.length < 34; n++) {const x = r() * (NW + 160) - 80, y = r() * (NH + 160) - 80, s = 0.72 + r() * 0.4; if (OS.every((o) => Math.hypot(o.x - x, o.y - y) > 72 * (o.s + s))) OS.push({x, y, s, e: 1 + r() * 0.35, a: r() * 3.14, h: r(), p: r()});}
const NS = Float32Array.from({length: 65536}, () => r());
// pengiraan statik: indeks osteon, jejari, sudut
const PRE = (() => {
  const id = new Uint8Array(NW * NH), rd = new Float32Array(NW * NH), an = new Float32Array(NW * NH), ed = new Float32Array(NW * NH);
  for (let y = 0; y < NH; y++) for (let x = 0; x < NW; x++) {
    let b = 1e9, b2 = 1e9, k = 0, A = 0;
    const wx = x + 6 * Math.sin(y * 0.031) + 3 * Math.sin(y * 0.083 + 1), wy = y + 6 * Math.sin(x * 0.027 + 2) + 3 * Math.sin(x * 0.09);
    for (let i = 0; i < OS.length; i++) {const o = OS[i], dx = wx - o.x, dy = wy - o.y, c = Math.cos(o.a), s = Math.sin(o.a), u = dx * c + dy * s, v = (-dx * s + dy * c) * o.e, d = Math.hypot(u, v) / o.s; if (d < b) {b2 = b; b = d; k = i; A = Math.atan2(dy, dx);} else if (d < b2) b2 = d;}
    const q = y * NW + x; id[q] = k; rd[q] = b; an[q] = A; ed[q] = b2 - b;
  }
  return {id, rd, an, ed};
})();
// warna interferens (Michel-Levy bergaya)
const PAL = [[20, 14, 40], [90, 40, 130], [40, 90, 210], [40, 200, 200], [250, 230, 90], [255, 130, 60], [220, 50, 130], [60, 60, 190], [70, 210, 150], [255, 240, 150]];
const pal = (v: number) => {const x = (((v % 1) + 1) % 1) * PAL.length, i = Math.floor(x), f = x - i, a = PAL[i], b = PAL[(i + 1) % PAL.length]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];};
const LUT = Array.from({length: 512}, (_, i) => pal(i / 512));

export const D236OsteonRings: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!, im = g.createImageData(NW, NH), D = im.data, {id, rd, an, ed} = PRE;
    const rot = TAU * t * 0.5; // palang simetri 90 darjah: setengah pusingan
    for (let q = 0; q < NW * NH; q++) {
      const o = OS[id[q]], R = rd[q], n = NS[(q % NW % 256) * 256 + (Math.floor(q / NW) % 256)], O4 = q * 4;
      if (R < 11) {const k = R / 11; D[O4] = 14 + 40 * k * k; D[O4 + 1] = 8 + 14 * k * k; D[O4 + 2] = 22 + 30 * k * k; D[O4 + 3] = 255; continue;}
      const lam = 0.5 + 0.5 * Math.cos(R * 0.98 + Math.sin(an[q] * 3 + o.h * 9) * 0.6), ex = Math.sin(2 * (an[q] - rot + o.h * 0.5)) ** 2;
      const c = LUT[((Math.floor((o.h + R * 0.0052 + ex * 0.1 + 0.05 * Math.sin(TAU * (t + o.p))) * 512) % 512) + 512) % 512];
      let l = (0.16 + 0.9 * ex) * (0.62 + 0.5 * lam) * (0.9 + 0.2 * n);
      // lakuna: bintik gelap atas gelang
      const lk = Math.sin(R * 0.49 + 0.4) * Math.sin(an[q] * Math.round(5 + R * 0.16) + Math.floor(R / 12.8) * 1.7); if (lk > 0.93) l *= 0.25;
      const w = ed[q]; if (w < 3.4) l = l * 0.3 + 0.32 * (w < 1.4 ? 1 : 0.4);
      const rim = R < 15 ? 0.5 : 0;
      D[O4] = c[0] * l + rim * 200; D[O4 + 1] = c[1] * l + rim * 170; D[O4 + 2] = c[2] * l + rim * 120; D[O4 + 3] = 255;
    }
    const tmp = document.createElement('canvas'); tmp.width = NW; tmp.height = NH; tmp.getContext('2d', {willReadFrequently: true})!.putImageData(im, 0, 0);
    g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingQuality = 'high'; g.drawImage(tmp, 0, 0, W, H);
    const v = g.createRadialGradient(700, 540, 380, 760, 540, 1150); v.addColorStop(0, 'rgba(8,4,20,0)'); v.addColorStop(0.7, 'rgba(8,4,20,0.72)'); v.addColorStop(1, 'rgba(8,4,20,0.95)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  });
  return <AbsoluteFill style={{background: '#080414'}}><canvas ref={ref} width={W} height={H} style={{width: W, height: H}} /></AbsoluteFill>;
};
