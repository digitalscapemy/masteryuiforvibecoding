import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kipas wang kertas generik terbakar dari atas: tepi hangus menyala, lidah api zarah dan bara terbang. Canvas deterministik. */
const r = mulberry32(153), PX = 640, PY = 1010, NW = 330, NH = 660;
const NT = [-0.62, -0.36, -0.12, 0.12, 0.36, 0.6].map((a, i) => ({a, i, b: 0.24 + 0.07 * Math.sin(i * 2.1), ph: r() * 6}));
const FL = Array.from({length: 330}, () => ({n: Math.floor(r() * 6), x: r(), p: r(), k: 5 + Math.floor(r() * 5), s: 0.5 + r() * 0.8, d: r() - 0.5}));
const EM = Array.from({length: 90}, () => ({x: r(), p: r(), k: 1 + Math.floor(r() * 3), s: 1.5 + r() * 4, w: r() * 6, a: 60 + r() * 220}));
const edge = (n: any, u: number, t: number) => n.b + 0.035 * Math.sin(u * 11 + n.ph) + 0.022 * Math.sin(u * 27 + n.ph * 2) + 0.012 * Math.sin(TAU * t * 3 + u * 8 + n.ph) + 0.03 * Math.sin(TAU * t + n.ph);
export const W053BurningNotes: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; const base = () => g.setTransform(2, 0, 0, 2, 0, 0); base();
    const bg = g.createRadialGradient(640, 620, 50, 640, 620, 1300); bg.addColorStop(0, '#3d1a0c'); bg.addColorStop(0.4, '#1a0b08'); bg.addColorStop(1, '#060405'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const pt = (n: any, x: number, y: number) => { const X = (x - 0.5) * NW, Y = -NH * (1 - y) - 30; return [PX + X * Math.cos(n.a) - Y * Math.sin(n.a), PY + X * Math.sin(n.a) + Y * Math.cos(n.a)]; };
    for (const n of NT) {
      g.save(); g.translate(PX, PY); g.rotate(n.a); g.translate(-NW / 2, -NH - 30);
      g.beginPath(); g.moveTo(0, NH); g.lineTo(0, edge(n, 0, t) * NH); for (let i = 1; i <= 40; i++) g.lineTo((i / 40) * NW, edge(n, i / 40, t) * NH); g.lineTo(NW, NH); g.closePath();
      g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 0; const c = g.createLinearGradient(0, NH * 0.2, 0, NH); c.addColorStop(0, '#1a120c'); c.addColorStop(0.05, '#4a2f1a'); c.addColorStop(0.13, '#8f9a62'); c.addColorStop(0.3, n.i % 2 ? '#8fb98c' : '#a5c79b'); c.addColorStop(1, n.i % 2 ? '#4f8060' : '#5f9270'); g.fillStyle = c; g.fill(); g.clip();
      g.strokeStyle = 'rgba(24,62,42,.75)'; g.lineWidth = 6; g.strokeRect(20, 20, NW - 40, NH - 40); g.lineWidth = 2; g.strokeRect(32, 32, NW - 64, NH - 64);
      for (let k = 0; k < 9; k++) { g.beginPath(); g.ellipse(NW / 2, NH / 2, 104 - k * 9, 138 - k * 12, k * 0.35, 0, TAU); g.stroke(); }
      g.fillStyle = 'rgba(24,62,42,.6)'; for (const y of [0.76, 0.8, 0.84]) g.fillRect(60, NH * y, NW - 120 - (y > 0.8 ? 60 : 0), 9); g.beginPath(); g.arc(66, NH - 66, 20, 0, 7); g.arc(NW - 66, NH - 66, 20, 0, 7); g.fill();
      const sh = g.createLinearGradient(0, 0, NW, 0); sh.addColorStop(0, 'rgba(255,190,110,.28)'); sh.addColorStop(0.4, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.45)'); g.fillStyle = sh; g.fillRect(0, 0, NW, NH);
      g.restore(); g.save(); g.translate(PX, PY); g.rotate(n.a); g.translate(-NW / 2, -NH - 30);
      for (const [w, col] of [[22, 'rgba(255,110,30,.35)'], [10, 'rgba(255,160,60,.9)'], [4, '#fff0b8']] as any) { g.beginPath(); for (let i = 0; i <= 40; i++) g.lineTo((i / 40) * NW, edge(n, i / 40, t) * NH); g.strokeStyle = col; g.lineWidth = w; g.lineJoin = 'round'; g.stroke(); }
      g.restore();
    }
    g.globalCompositeOperation = 'lighter';
    for (const f of FL) { const u = (t * f.k + f.p) % 1, n = NT[f.n], q = pt(n, f.x, edge(n, f.x, t)), rise = 330 * f.s * u ** 1.15, x = q[0] + Math.sin(u * 5 + f.p * 9) * 26 * u + f.d * 40 * u + (PX - q[0]) * 0.22 * u, y = q[1] + 14 - rise, R = (64 * f.s + 14) * (1 - u) ** 0.8 * Math.min(1, u * 7 + 0.25); if (R < 2) continue;
      const a = 0.34 * (1 - u) * Math.min(1, u * 8), G = g.createRadialGradient(x, y, 0, x, y, R); const c = u < 0.25 ? '255,205,110' : u < 0.55 ? '255,130,35' : '205,50,14'; G.addColorStop(0, `rgba(${c},${a})`); G.addColorStop(1, `rgba(${c},0)`); g.fillStyle = G; g.beginPath(); g.ellipse(x, y, R * 0.72, R * 1.25, 0, 0, TAU); g.fill(); }
    for (const e of EM) { const u = (t * e.k + e.p) % 1, x = PX - 480 + e.x * 960 + Math.sin(u * 7 + e.w) * e.a * 0.5 + u * e.a, y = 620 - u * 760 + 160 * (1 - u), a = Math.sin(u * Math.PI); g.fillStyle = `rgba(255,${150 + 60 * Math.sin(e.w + u * 20)},60,${a})`; g.beginPath(); g.arc(x, y, e.s * a, 0, 7); g.fill(); }
    const gl = g.createRadialGradient(PX, 500, 0, PX, 500, 800), I = 0.2 + 0.03 * Math.sin(TAU * t * 7) + 0.02 * Math.sin(TAU * t * 11); gl.addColorStop(0, `rgba(255,130,40,${I})`); gl.addColorStop(1, 'rgba(255,90,20,0)'); g.fillStyle = gl; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
    const fl = g.createLinearGradient(0, 960, 0, 1080); fl.addColorStop(0, 'rgba(8,4,4,0)'); fl.addColorStop(0.7, 'rgba(8,4,4,.95)'); g.fillStyle = fl; g.fillRect(0, 960, W, 120);
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
