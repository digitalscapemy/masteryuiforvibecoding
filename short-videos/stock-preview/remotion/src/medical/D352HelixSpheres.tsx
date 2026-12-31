import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** DNA bola 3D (canvas): dua helai sfera + anak tangga, paksi diagonal, disusun kedalaman; bokeh biru di belakang. */
const r = mulberry32(352), N = 62;
const BG = Array.from({length: 46}, () => ({x: r() * W, y: r() * H, s: 10 + r() * 70, p: r()}));
const mix = (a: number[], b: number[], u: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * Math.max(0, Math.min(1, u)))).join(',')})`;
const FOG = [14, 44, 96];

export const D352HelixSpheres: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    const b = g.createLinearGradient(0, 0, W, H); b.addColorStop(0, '#0a1f4d'); b.addColorStop(0.5, '#1a5aa8'); b.addColorStop(1, '#0a2457'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    BG.forEach((q) => { const x = q.x + 20 * wave(t, 1, q.p), y = q.y + 20 * wave(t, 1, q.p + 0.3), f = g.createRadialGradient(x, y, 0, x, y, q.s); f.addColorStop(0, 'rgba(120,200,255,.22)'); f.addColorStop(0.8, 'rgba(120,200,255,.1)'); f.addColorStop(1, 'rgba(120,200,255,0)'); g.fillStyle = f; g.fillRect(x - q.s, y - q.s, q.s * 2, q.s * 2); });
    const ax = -0.56, ca = Math.cos(ax), sa = Math.sin(ax), A: {x: number; y: number; z: number; s: number; c: number[]; h: number[]}[] = [], RD = 168;
    // putar + gelongsor satu ruang asas supaya bersambung
    for (let i = -2; i < N; i++) { const u = (i - N / 2) * 39, ph = i * 0.33 + TAU * t, w = 1 + u / 2600;
      const put = (k: number, s: number, c: number[], h: number[]) => { const yy = Math.cos(ph) * RD * k, z = Math.sin(ph) * k, X = u * ca - yy * sa, Y = u * sa + yy * ca, pr = (1 + z * 0.13) * w; A.push({x: 960 + X * w, y: 560 + Y * pr, z, s: s * pr, c, h}); };
      put(1, 27, [214, 74, 72], [255, 190, 160]); put(-1, 27, [34, 128, 214], [176, 232, 255]);
      if (i % 2 === 0) { const cc = [[[245, 190, 70], [120, 214, 180]], [[236, 120, 160], [150, 130, 240]]][(Math.abs(i) / 2) % 2]; for (let k = 1; k <= 7; k++) { put(k * 0.123, 11, cc[0], [255, 255, 240]); put(-k * 0.123, 11, cc[1], [255, 255, 255]); } }
    }
    A.sort((p, q) => p.z - q.z); A.forEach((p) => { if (p.x < -60 || p.x > W + 60 || p.y < -60 || p.y > H + 60) return; const d = 0.5 + 0.5 * p.z, f = (1 - d) * 0.62, c = p.c.map((v, i) => v + (FOG[i] - v) * f), h = p.h.map((v, i) => v + (FOG[i] - v) * f * 0.8), dk = c.map((v) => v * 0.32), G = g.createRadialGradient(p.x - p.s * 0.35, p.y - p.s * 0.4, p.s * 0.05, p.x, p.y, p.s); G.addColorStop(0, mix(h, h, 0)); G.addColorStop(0.35, mix(c, h, 0.25)); G.addColorStop(0.75, mix(c, dk, 0.35)); G.addColorStop(1, mix(dk, [90, 170, 240], 0.25)); g.fillStyle = G; g.beginPath(); g.arc(p.x, p.y, p.s, 0, TAU); g.fill(); });
    const v = g.createRadialGradient(960, 540, 420, 960, 540, 1150); v.addColorStop(0, 'rgba(4,12,34,0)'); v.addColorStop(1, 'rgba(4,12,34,.7)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
