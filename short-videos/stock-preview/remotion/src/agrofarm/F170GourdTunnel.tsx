import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Terowong para peria: kamera maju 3 gerbang setiap loop; tiga corak gerbang berulang. */
const NL = 17, ST = 3, VX = 960, VY = 610;
const VAR = Array.from({length: 3}, (_, v) => { const r = mulberry32(v * 31 + 4); return {
  leaves: Array.from({length: 74}, (_, i) => { const u = i / 73; return {u, off: (r() - 0.35) * 0.16, s: 0.1 + r() * 0.12, a: r() * TAU, p: r()}; }),
  gourds: Array.from({length: 7}, (_, i) => ({x: -0.72 + i * 0.24 + (r() - 0.5) * 0.1, l: 0.1 + r() * 0.24, s: 0.7 + r() * 0.5, p: r(), y: r() > 0.72})),
  grass: Array.from({length: 40}, () => ({x: (r() > 0.5 ? 1 : -1) * (0.46 + r() * 0.9), h: 0.08 + r() * 0.16, b: (r() - 0.5) * 0.08})),
}; });
const mix = (a: number[], b: number[], k: number) => a.map((x, i) => Math.round(x + (b[i] - x) * k));
const STOPS = [[7, 34, 26], [14, 68, 44], [38, 116, 58], [110, 172, 72], [206, 222, 112], [252, 240, 170]];
const col = (k: number, d = 0) => { const x = Math.max(0, Math.min(4.999, k * 5)), i = Math.floor(x), c = mix(STOPS[i], STOPS[i + 1], x - i); return `rgb(${c.map((v) => Math.max(0, Math.min(255, v + d))).join(',')})`; };
const arch = (u: number) => { const a = Math.PI * (1.12 - u * 1.24); return [Math.cos(a) * 0.98, -Math.max(-0.52, Math.sin(a)) * 0.92 + 0.1]; };

export const F170GourdTunnel: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round';
    const bg = g.createRadialGradient(VX, VY - 40, 10, VX, VY, 900); bg.addColorStop(0, '#fffbe0'); bg.addColorStop(0.18, '#fdf0ac'); bg.addColorStop(0.5, '#dce77f'); bg.addColorStop(1, '#8cbc58'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (let j = NL; j >= 0; j--) {
      const z = 0.42 + (j - t * ST + 0) * 0.52; if (z < 0.4) continue;
      const v = VAR[j % ST], p = 760 / z, k = Math.min(1, Math.pow((z - 0.4) / 8.4, 0.62)), X = (x: number) => VX + x * p, Y = (y: number) => VY + y * p, last = Math.min(1, (NL - ST - 0 - (j - t * ST)) * 1 + 3), near = Math.min(1, (z - 0.4) / 0.4);
      g.globalAlpha = Math.max(0, Math.min(1, last)) * near;
      const c = col(k), cl = col(k, 22), cd = col(k, -14);
      // tanah + rumput
      g.fillStyle = cd; g.beginPath(); g.moveTo(X(-3), Y(0.62)); g.quadraticCurveTo(X(-1), Y(0.5), X(-0.42), Y(0.64)); g.lineTo(X(-0.966), Y(1.472)); g.lineTo(X(-3), Y(1.5)); g.moveTo(X(3), Y(0.62)); g.quadraticCurveTo(X(1), Y(0.5), X(0.42), Y(0.64)); g.lineTo(X(0.966), Y(1.472)); g.lineTo(X(3), Y(1.5)); g.fill();
      g.strokeStyle = c; for (const q of v.grass) { g.lineWidth = Math.max(1, 0.016 * p); g.beginPath(); g.moveTo(X(q.x), Y(0.66)); g.quadraticCurveTo(X(q.x), Y(0.62 - q.h * 0.6), X(q.x + q.b + wave(t, 2, q.x) * 0.012), Y(0.6 - q.h)); g.stroke(); }
      // rangka buluh
      g.strokeStyle = cd; g.lineWidth = Math.max(1.5, 0.045 * p); g.beginPath(); for (let i = 0; i <= 40; i++) { const [x, y] = arch(i / 40); i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y)); } g.stroke(); g.beginPath(); g.moveTo(X(-0.96), Y(0.1)); g.lineTo(X(-0.98), Y(0.75)); g.moveTo(X(0.96), Y(0.1)); g.lineTo(X(0.98), Y(0.75)); g.stroke();
      // kanopi luar
      g.fillStyle = c; g.beginPath(); g.rect(X(-6), Y(-6), 12 * p, 6.75 * p); const a0 = arch(0); g.moveTo(X(a0[0]), Y(0.75)); for (let i = 0; i <= 40; i++) { const [x, y] = arch(i / 40); g.lineTo(X(x * 1.06), Y(y * 1.05)); } g.lineTo(X(arch(1)[0]), Y(0.75)); g.closePath(); g.fill('evenodd');
      for (const q of v.leaves) {
        const [x, y] = arch(q.u), m = 1.02 - q.off, s = q.s * p, px = X(x * m), py = Y(y * m + 0.02), a = q.a + wave(t, 1, q.p) * 0.14;
        g.fillStyle = q.p > 0.6 ? cl : c; g.beginPath(); for (let i = 0; i <= 20; i++) { const th = (i / 20) * TAU, r = s * (0.62 + 0.38 * Math.abs(Math.cos(2.5 * th))); g.lineTo(px + Math.cos(th + a) * r, py + Math.sin(th + a) * r); } g.fill();
      }
      for (const q of v.gourds) {
        const yt = -Math.sqrt(Math.max(0.02, 1 - (q.x / 1.0) ** 2)) * 0.92 + 0.12, sw = wave(t, 1, q.p) * 0.04, x = q.x + sw * 1, y = yt + q.l, s = q.s * 0.13;
        g.strokeStyle = c; g.lineWidth = Math.max(1, 0.012 * p); g.beginPath(); g.moveTo(X(q.x), Y(yt - 0.05)); g.quadraticCurveTo(X(q.x), Y(yt + q.l * 0.6), X(x), Y(y)); g.stroke();
        g.save(); g.translate(X(x), Y(y)); g.rotate(-sw * 2.2); g.scale(p * s, p * s);
        g.fillStyle = q.y ? `rgb(${mix([206, 146, 22], [250, 226, 130], k).join(',')})` : `rgb(${mix([120, 186, 70], [226, 236, 140], k).join(',')})`; g.beginPath(); g.moveTo(0, -0.1);
        const n = 22; for (let i = 0; i <= n; i++) { const u = i / n, w = 0.4 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.93 + 0.05)), 0.7) + 0.045 * Math.sin(u * 44); g.lineTo(w, u * 2.5); } for (let i = n; i >= 0; i--) { const u = i / n, w = 0.4 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.93 + 0.05)), 0.7) + 0.045 * Math.sin(u * 44 + 2); g.lineTo(-w, u * 2.5); } g.fill();
        g.strokeStyle = q.y ? 'rgba(255,240,170,.7)' : 'rgba(236,250,180,.75)'; g.lineWidth = 0.055; for (const d of [-0.22, -0.02, 0.18]) { g.beginPath(); for (let i = 1; i < n; i++) { const u = i / n, w = d * Math.pow(Math.sin(Math.PI * u), 0.6) * 1.5 + 0.03 * Math.sin(u * 50 + d * 20); i > 1 ? g.lineTo(w, u * 2.5) : g.moveTo(w, u * 2.5); } g.stroke(); }
        g.restore();
      }
    }
    g.globalAlpha = 1; const gl = g.createRadialGradient(VX, VY - 30, 10, VX, VY - 30, 640); gl.addColorStop(0, 'rgba(255,250,205,.85)'); gl.addColorStop(0.35, 'rgba(255,246,180,.32)'); gl.addColorStop(1, 'rgba(255,240,160,0)'); g.fillStyle = gl; g.fillRect(0, 0, W, H);
  });
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
void H;
