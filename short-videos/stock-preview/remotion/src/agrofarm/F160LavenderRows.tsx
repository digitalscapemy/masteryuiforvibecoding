import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kamera menyusur barisan lavender; semuanya titik cat (pointilisme) pada canvas. */
const HOR = 430, VX = 1080, ROWS = 11, NZ = 78, GAP = 1.5;
const dabs = (() => { const r = mulberry32(17); return Array.from({length: 120}, () => ({x: (r() - 0.5) * 0.78, y: r(), z: r(), s: 0.6 + r() * 0.7, c: r(), p: r()})); })();
const sky = (() => { const r = mulberry32(5); return Array.from({length: 2300}, () => ({x: r() * W, y: r() * (HOR + 30), s: 7 + r() * 15, c: r(), p: r()})); })();
const hill = (() => { const r = mulberry32(6); return Array.from({length: 1500}, () => ({x: r() * W, k: r(), s: 4 + r() * 8, c: r(), l: r() > 0.5})); })();
const PUR = ['#3b1f73', '#5a33a0', '#7a4fc4', '#9a72dc', '#bd9bf0', '#dcc3ff', '#e79ad0'];
const ridge = (x: number) => 46 + 26 * Math.sin(x / 210) + 16 * Math.sin(x / 90 + 1);
const ridge2 = (x: number) => 96 + 40 * Math.sin(x / 330 + 2) + 14 * Math.sin(x / 120);

export const F160LavenderRows: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0);
    const lg = g.createLinearGradient(0, 0, 0, HOR + 40); lg.addColorStop(0, '#f2a47e'); lg.addColorStop(0.5, '#f9c79a'); lg.addColorStop(1, '#fff0c9'); g.fillStyle = lg; g.fillRect(0, 0, W, HOR + 60);
    const dab = (x: number, y: number, a: number, b: number, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, TAU); g.fill(); };
    for (const s of sky) {
      const v = s.y / HOR, sun = Math.hypot(s.x - 1420, s.y - 300); g.globalAlpha = 0.5;
      g.fillStyle = sun < 78 ? '#fffbe6' : sun < 190 && s.c < 0.6 ? '#ffe9a8' : v < 0.4 ? ['#e58a7c', '#c98ab0', '#f7b48c', '#f2c2a0'][Math.floor(s.c * 4)] : ['#ffd9a0', '#ffe8bf', '#f9bd92', '#f3a99c'][Math.floor(s.c * 4)];
      dab(s.x + wave(t, 1, s.p) * 7, s.y + wave(t, 1, s.p + 0.25) * 3, s.s, s.s * 0.55, 0.2);
    }
    g.globalAlpha = 1;
    for (const [f, base, pal] of [[ridge2, '#a77fb8', ['#b78fc4', '#9a76b4', '#c9a0c0']], [ridge, '#6d5a96', ['#7a66a6', '#5f5a8c', '#8a78a8', '#6a7f86']]] as const) {
      g.fillStyle = base; g.beginPath(); g.moveTo(0, HOR + 60); for (let x = 0; x <= W; x += 20) g.lineTo(x, HOR - f(x)); g.lineTo(W, HOR + 60); g.fill();
      for (const h of hill) if (h.l === (f === ridge)) { g.fillStyle = pal[Math.floor(h.c * pal.length)]; dab(h.x, HOR - f(h.x) * h.k, h.s, h.s * 0.6); }
    }
    const gr = g.createLinearGradient(0, HOR, 0, H); gr.addColorStop(0, '#9c79b8'); gr.addColorStop(0.2, '#7d5a72'); gr.addColorStop(1, '#5b3a36'); g.fillStyle = gr; g.fillRect(0, HOR, W, H - HOR);
    const cell = 0.34, sh = (t * 6) % 1; // 6 sel setiap loop, corak dabs sama setiap sel
    for (let k = NZ; k >= 0; k--) {
      for (let r = -ROWS; r <= ROWS; r++) {
        const u = k - sh, zc = 0.42 + u * cell * (1 + u * 0.012);
        if (zc < 0.36) continue;
        const fade = Math.min(1, (NZ - u) / 6), N = Math.min(120, 8 + 300 / zc ** 1.25), n = Math.ceil(N);
        const bp = 760 / (zc + cell / 2); g.globalAlpha = fade; g.fillStyle = '#2c4632'; const bx = VX + (r * GAP + 0.2) * bp; if (bx < -400 || bx > W + 400) continue; dab(bx, HOR + 0.66 * bp, 0.4 * bp, 0.24 * bp);
        for (let i = 0; i < n; i++) {
          const d = dabs[i], z = zc + d.z * cell, p = 760 / z, bush = Math.sqrt(Math.max(0, 1 - (d.x / 0.4) ** 2)), sway = wave(t, 2, r * 0.13 + d.p * 0.2) * 0.03 * d.y;
          const X = VX + (r * GAP + d.x + 0.2 + sway) * p, Y = HOR + (0.8 - d.y * bush * 0.66) * p; if (X < -60 || X > W + 60 || Y > H + 70) continue;
          const lum = d.y * bush + (d.x > 0 ? 0.12 : -0.08) + d.c * 0.28, far = Math.min(1, zc / 22);
          g.globalAlpha = fade * Math.min(1, N - i); g.fillStyle = lum < 0.2 ? '#3d5a3c' : PUR[Math.min(6, Math.floor(lum * 4.6 + far * 1.6))];
          const s = Math.min(44, d.s * p * 0.021 * Math.max(1, Math.sqrt(60 / N))) + 0.7; dab(X, Y, s * 0.72, s * 1.35, d.x * 0.7);
        }
      }
    }
    g.globalAlpha = 1; const gl = g.createRadialGradient(1420, 330, 20, 1420, 330, 900); gl.addColorStop(0, 'rgba(255,236,170,.55)'); gl.addColorStop(1, 'rgba(255,220,150,0)'); g.fillStyle = gl; g.fillRect(0, 0, W, H);
  });
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
