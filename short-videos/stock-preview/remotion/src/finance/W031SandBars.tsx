import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Zarah pasir: enam bar carta luruh menjadi busut dari kiri ke kanan, kemudian angin membinanya semula. */
const r = mulberry32(404), GY = 900, N = 22000;
const HB = [560, 480, 510, 360, 270, 170];
const DUNE = (x: number) => 26 + 60 * Math.exp(-(((x - 700) / 520) ** 2)) + 34 * Math.exp(-(((x - 300) / 180) ** 2)) + 10 * Math.sin(x / 90);
const P = Array.from({length: N}, () => { const tot = HB.reduce((a, b) => a + b, 0); let v = r() * tot, b = 0; while (v > HB[b]) v -= HB[b++]; const hx = 200 + b * 190 + r() * 130, h = v, spread = (r() + r() - 1) * 250, dx = hx + spread + 60, dy = GY - r() ** 0.7 * DUNE(dx);
  return {hx, hy: GY - h, dx, dy, s: 0.06 + (hx - 200) / 1080 * 0.16 + (1 - h / HB[b]) * 0.05 + r() * 0.05, u: 0.6 + (hx - 200) / 1080 * 0.12 + (h / HB[b]) * 0.1 + r() * 0.05, sz: 3 + r() * 3, c: Math.floor(r() * 6), w: r(), a: r()}; });
const COL = ['#f6d9a4', '#e9b872', '#d5924c', '#b96f38', '#fff0cf', '#9a5630'];
const ez = (v: number) => v * v * (3 - 2 * v), cl = (v: number) => Math.max(0, Math.min(1, v));
export const W031SandBars: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#5b2c22'); bg.addColorStop(0.55, '#a4583a'); bg.addColorStop(0.84, '#e2a365'); bg.addColorStop(1, '#c98650'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const sun = g.createRadialGradient(1500, 380, 0, 1500, 380, 620); sun.addColorStop(0, 'rgba(255,226,170,.75)'); sun.addColorStop(0.16, 'rgba(255,214,150,.5)'); sun.addColorStop(1, 'rgba(255,200,130,0)'); g.fillStyle = sun; g.fillRect(0, 0, W, H);
    g.fillStyle = '#b87447'; g.beginPath(); g.moveTo(0, 880); g.quadraticCurveTo(480, 800, 1000, 868); g.quadraticCurveTo(1500, 930, 1920, 830); g.lineTo(1920, 1080); g.lineTo(0, 1080); g.fill();
    g.fillStyle = '#d3955c'; g.beginPath(); g.moveTo(0, 906); g.quadraticCurveTo(900, 884, 1920, 912); g.lineTo(1920, 1080); g.lineTo(0, 1080); g.fill();
    g.strokeStyle = 'rgba(120,64,34,.35)'; g.lineWidth = 4; for (let i = 0; i < 8; i++) { g.beginPath(); for (let x = 0; x <= W; x += 30) g.lineTo(x, 932 + i * 20 + 5 * Math.sin(x / 70 + i * 1.7 - TAU * t)); g.stroke(); }
    const lots: number[][] = COL.map(() => []);
    for (const p of P) {
      const f = cl((t - p.s) / 0.16), b = cl((t - p.u) / 0.12); let x: number, y: number, s = p.sz;
      if (b > 0) { const e = ez(b), arc = Math.sin(e * Math.PI); x = p.dx + (p.hx - p.dx) * e + arc * (90 + p.w * 150) * Math.sin(p.a * 6 + e * 5); y = p.dy + (p.hy - p.dy) * e - arc * (60 + p.w * 160); s *= 1 - 0.3 * arc; }
      else { const e = f * f; x = p.hx + (p.dx - p.hx) * (1 - (1 - f) ** 1.6) + Math.sin(f * 9 + p.a * 6) * 8 * f * (1 - f); y = p.hy + (p.dy - p.hy) * e; }
      if (f === 0 || b === 1) { const m = (p.hx - 200) % 190; lots[m > 104 ? (p.c === 4 ? 3 : 5) : m < 22 ? (p.c === 5 ? 1 : 4) : p.c].push(x, y, s); } else lots[p.c].push(x, y, s);
    }
    lots.forEach((l, i) => { g.fillStyle = COL[i]; for (let k = 0; k < l.length; k += 3) g.fillRect(l[k] - l[k + 2] / 2, l[k + 1] - l[k + 2] / 2, l[k + 2], l[k + 2]); });
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
