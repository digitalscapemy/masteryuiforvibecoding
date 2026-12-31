import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Gelombang tekanan arteri: tiub elastik condong mengembang bila bonjolan denyut merambat, sel merah ditolak ke hadapan. */
const N = 220, K = 3; // 3 bonjolan serentak
const bump = (s: number, t: number) => { const u = (((s * K - t * 5) % 1) + 1) % 1; return Math.exp(-(((u - 0.5) / 0.13) ** 2)); };
const P = (s: number) => { const x = -160 + s * 2240; return [x, 760 - s * 300 + Math.sin(s * TAU * 0.9 + 0.5) * 95]; };
const tint = (c: number[], k: number) => `rgb(${c.map((v) => Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k))))).join()})`;

export const D103PressureWave: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    g.setTransform(2, 0, 0, 2, 0, 0);
    let q: CanvasGradient = g.createLinearGradient(0, 0, W * 0.5, H);
    q.addColorStop(0, '#fdeee0'); q.addColorStop(0.6, '#f7d3bf'); q.addColorStop(1, '#eeb5a2'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    const S = Array.from({length: N + 1}, (_, i) => {
      const s = i / N, [x, y] = P(s), [x2, y2] = P(s + 0.002), a = Math.atan2(y2 - y, x2 - x);
      return {s, x, y, a, r: 104 * (1 + 0.62 * bump(s, t)), b: bump(s, t)};
    });
    // bayang di lantai
    for (let k = 0; k < 6; k++) { g.beginPath(); S.forEach((p, i) => (i ? g.lineTo : g.moveTo).call(g, p.x + 60, p.y + 210 - p.r * 0.35 + k * 6)); [...S].reverse().forEach((p) => g.lineTo(p.x + 60, p.y + 210 + p.r * 0.5 - k * 6)); g.fillStyle = 'rgba(150,70,70,0.055)'; g.fill(); }
    // tiub: jalur melintang bertindih, setiap jalur ada cahaya silinder
    const stops: [number, number][] = [[0, -0.55], [0.12, -0.2], [0.26, 0.18], [0.36, 0.55], [0.46, 0.2], [0.7, -0.12], [0.9, -0.42], [0.97, -0.3], [1, -0.5]];
    for (let i = 0; i < N; i++) {
      const p = S[i], n = S[i + 1], nx = -Math.sin(p.a), ny = Math.cos(p.a), mx = -Math.sin(n.a), my = Math.cos(n.a), base = [226 + 16 * p.b, 92 + 26 * p.b, 88];
      q = g.createLinearGradient(p.x - nx * p.r, p.y - ny * p.r, p.x + nx * p.r, p.y + ny * p.r);
      stops.forEach(([o, k]) => q.addColorStop(o, tint(base, k * (1 + 0.3 * p.b))));
      const ex = Math.cos(n.a) * 1.2, ey = Math.sin(n.a) * 1.2;
      g.fillStyle = q; g.beginPath(); g.moveTo(p.x - nx * p.r, p.y - ny * p.r); g.lineTo(n.x - mx * n.r + ex, n.y - my * n.r + ey); g.lineTo(n.x + mx * n.r + ex, n.y + my * n.r + ey); g.lineTo(p.x + nx * p.r, p.y + ny * p.r); g.fill();
    }
    // gentian elastik pada dinding: garis melilit yang merenggang
    for (let j = 0; j < 58; j++) {
      const s = j / 58, i = Math.round(s * N), p = S[i]; g.strokeStyle = `rgba(255,226,206,${0.24 + 0.3 * p.b})`; g.lineWidth = 3; g.beginPath();
      for (let k = 0; k <= 16; k++) { const v = -1 + k / 8, dx = Math.sqrt(1 - v * v) * p.r * 0.28; g.lineTo(p.x - Math.sin(p.a) * p.r * v + Math.cos(p.a) * dx, p.y + Math.cos(p.a) * p.r * v + Math.sin(p.a) * dx); } g.stroke();
    }
    // tingkap potongan memanjang yang memperlihatkan sel
    const win = S.filter((p) => p.s > 0.2 && p.s < 0.86), ed = (p: {s: number}) => Math.min(1, (p.s - 0.2) * 14, (0.86 - p.s) * 14) ** 0.5;
    const path = (k: number) => { g.beginPath(); win.forEach((p) => g.lineTo(p.x + Math.sin(p.a) * p.r * (0.02 + k) * ed(p) * -1 + 0, p.y - Math.cos(p.a) * p.r * -0.06 - Math.cos(p.a) * p.r * k * ed(p))); [...win].reverse().forEach((p) => g.lineTo(p.x + Math.sin(p.a) * p.r * (k) * ed(p), p.y + Math.cos(p.a) * p.r * 0.06 + Math.cos(p.a) * p.r * (k) * ed(p))); g.closePath(); };
    path(0.62); g.fillStyle = '#ffd9c6'; g.fill(); path(0.54); g.fillStyle = '#7a1226'; g.fill(); g.save(); g.clip();
    for (let j = 0; j < 45; j++) {
      const k = (((j + t * 15) / 45) % 1), s = 0.12 + 0.82 * (k + 0.012 * Math.sin(TAU * (k * 0.82 * K + 0.12 * K - 5 * t))), i = Math.min(N, Math.round(s * N)), p = S[i], [x, y] = P(s), o = Math.sin(j * TAU / 3) * 0.3 * p.r + Math.sin(j * TAU * 2 / 5 * 1) * 0.1 * p.r, a = p.a + j * 0 + TAU * (t * 2 + (j % 3) / 3), R = 25;
      const cx = x - Math.sin(p.a) * o, cy = y + Math.cos(p.a) * o; g.save(); g.translate(cx, cy); g.rotate(a);
      q = g.createRadialGradient(-6, -6, 2, 0, 0, R); q.addColorStop(0, '#ff9b86'); q.addColorStop(0.6, '#ea4a48'); q.addColorStop(1, '#b51f30'); g.fillStyle = q; g.beginPath(); g.ellipse(0, 0, R, R * 0.72, 0, 0, TAU); g.fill();
      g.fillStyle = 'rgba(130,14,32,0.6)'; g.beginPath(); g.ellipse(0, 0, R * 0.45, R * 0.27, 0, 0, TAU); g.fill(); g.restore();
    }
    g.restore();
    // gelang teal sensor pada tiub yang mengesan denyut
    for (const s of [0.13, 0.93]) { const p = S[Math.round(s * N)]; g.save(); g.translate(p.x, p.y); g.rotate(p.a); q = g.createLinearGradient(0, -p.r - 14, 0, p.r + 14); q.addColorStop(0, '#0f5e63'); q.addColorStop(0.35, '#8fe3da'); q.addColorStop(0.6, '#27989a'); q.addColorStop(1, '#0b444b'); g.fillStyle = q; g.beginPath(); g.roundRect(-30, -p.r - 14, 60, p.r * 2 + 28, 20); g.fill();
      g.fillStyle = `rgba(255,245,200,${0.35 + 0.65 * p.b})`; g.beginPath(); g.arc(0, -p.r * 0.3, 11, 0, TAU); g.fill(); g.restore(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#fdeee0'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
