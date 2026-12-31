import React from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kanvas zarah: cakera pengudara di dasar tangki melepaskan tirai buih yang naik, mengembang dan berpusar. */
const r = mulberry32(99), CX = 1290, BY = 960;
const B = Array.from({length: 1500}, () => ({a: r() * TAU, q: Math.sqrt(r()), ph: r(), k: 1 + Math.floor(r() * 3), s: 2 + Math.pow(r(), 2.6) * 17, w: r(), n: r()}));
const DUST = Array.from({length: 150}, () => ({x: r() * W, y: r() * H, s: 0.8 + r() * 2.4, ph: r(), k: 1 + Math.floor(r() * 2)}));
export const F350DiffuserColumn: React.FC = () => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalCompositeOperation = 'source-over';
    let g: CanvasGradient = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1b7fc4'); g.addColorStop(0.3, '#0c4a8c'); g.addColorStop(0.7, '#062552'); g.addColorStop(1, '#030f28'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    // cahaya permukaan dan sinar
    g = c.createRadialGradient(CX - 60, -80, 0, CX - 60, -80, 900); g.addColorStop(0, 'rgba(190,240,255,.85)'); g.addColorStop(0.35, 'rgba(80,180,240,.35)'); g.addColorStop(1, 'rgba(20,80,160,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 11; i++) { const x = CX - 760 + i * 140, sw = 60 * Math.sin(TAU * (t + i * 0.19)), o = 0.05 + 0.045 * Math.sin(TAU * ((1 + (i % 2)) * t + i * 0.31)); g = c.createLinearGradient(0, 0, 0, 980); g.addColorStop(0, `rgba(150,225,255,${o * 2.2})`); g.addColorStop(1, 'rgba(150,225,255,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x, -10); c.lineTo(x + 70, -10); c.lineTo(x + 170 + (i - 5) * 60 + sw, 1000); c.lineTo(x - 60 + (i - 5) * 60 + sw, 1000); c.fill(); }
    g = c.createRadialGradient(CX, BY - 120, 0, CX, BY - 120, 520); g.addColorStop(0, 'rgba(90,210,255,.4)'); g.addColorStop(1, 'rgba(90,210,255,0)'); c.fillStyle = g; c.fillRect(0, 300, W, 780);
    c.globalCompositeOperation = 'source-over';
    // dasar tangki berjubin
    g = c.createLinearGradient(0, 900, 0, H); g.addColorStop(0, '#0a2f5c'); g.addColorStop(1, '#041630'); c.fillStyle = g; c.beginPath(); c.moveTo(0, 940); c.quadraticCurveTo(W / 2, 900, W, 940); c.lineTo(W, H); c.lineTo(0, H); c.fill();
    c.strokeStyle = 'rgba(120,190,240,.16)'; c.lineWidth = 3; for (let i = -9; i < 13; i++) { c.beginPath(); c.moveTo(CX + i * 110, 918); c.lineTo(CX + i * 300, H); c.stroke(); } [952, 990, 1040].forEach((y) => { c.beginPath(); c.moveTo(0, y); c.quadraticCurveTo(W / 2, y - 30, W, y); c.stroke(); });
    // hos udara
    c.lineCap = 'round'; [[26, '#02101f'], [17, '#2b5f8c'], [5, '#9fd6f5']].forEach(([w, s]) => { c.lineWidth = w as number; c.strokeStyle = s as string; c.beginPath(); c.moveTo(1960, 1040); c.bezierCurveTo(1760, 1060, 1640, 990, CX + 190, BY + 24); c.stroke(); });
    const el = (x: number, y: number, a: number, b: number, col: string | CanvasGradient) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, a, b, 0, 0, TAU); c.fill(); };
    el(CX, BY + 46, 270, 42, 'rgba(1,8,20,.55)'); el(CX, BY + 26, 214, 44, '#123a63'); g = c.createLinearGradient(CX - 210, 0, CX + 210, 0); g.addColorStop(0, '#2f6ea3'); g.addColorStop(0.35, '#a9dcf7'); g.addColorStop(1, '#1b4a78'); el(CX, BY + 8, 210, 42, g); el(CX, BY + 3, 184, 34, '#0d2c50');
    for (let k = 1; k < 6; k++) for (let i = 0; i < k * 10; i++) { const a = (i / (k * 10)) * TAU; el(CX + Math.cos(a) * k * 33, BY + 3 + Math.sin(a) * k * 6, 2.6, 1.6, 'rgba(170,230,255,.75)'); }
    // buih: isih ikut kedalaman
    const P = B.map((b) => { const u = (t * b.k + b.ph) % 1, sp = 1 + 1.75 * Math.pow(u, 1.35), tw = 1.5 * u + 0.35 * Math.sin(TAU * (t + u)), a = b.a + tw, x = CX + Math.cos(a) * b.q * 172 * sp + 34 * Math.sin(TAU * (2 * t - u * 1.2)) * u + 6 * Math.sin(TAU * (5 * u + b.w)) * (1 + b.s / 9), z = Math.sin(a) * b.q, y = BY - 2 + z * 30 * sp - u * (BY + 60); return {x, y, z, s: b.s * (0.42 + 0.85 * u) * (1 + 0.22 * z), o: Math.min(1, u * 14), wob: 0.09 * Math.sin(TAU * (6 * u + b.n)), n: b.n}; }).sort((p, q) => p.z - q.z);
    for (const p of P) { const d = 0.45 + 0.55 * (p.z * 0.5 + 0.5), s = p.s; c.globalAlpha = p.o * d; if (s < 4) { el(p.x, p.y, s, s, p.n > 0.5 ? '#d9f6ff' : '#7fd0f7'); continue; } c.fillStyle = 'rgba(110,205,250,.2)'; c.beginPath(); c.ellipse(p.x, p.y, s * (1 + p.wob), s * (1 - p.wob), 0, 0, TAU); c.fill(); c.lineWidth = Math.max(1.3, s * 0.13); c.strokeStyle = 'rgba(200,242,255,.92)'; c.stroke(); c.lineWidth = Math.max(1, s * 0.16); c.strokeStyle = 'rgba(60,150,230,.65)'; c.beginPath(); c.arc(p.x, p.y, s * 0.72, 0.2, 1.7); c.stroke(); el(p.x - s * 0.34, p.y - s * 0.38, s * 0.24, s * 0.16, '#ffffff'); }
    c.globalAlpha = 1;
    // permukaan bergelora di atas
    for (let j = 0; j < 4; j++) { c.strokeStyle = `rgba(220,248,255,${0.5 - j * 0.1})`; c.lineWidth = 7 - j; c.beginPath(); for (let i = 0; i <= 64; i++) { const x = i * 30, d = Math.exp(-(((x - CX) / 420) ** 2)), y = 14 + j * 17 + (5 + 15 * d) * Math.sin(TAU * (x / 320 - 3 * t + j * 0.27)) * 0.7 + 5 * Math.sin(TAU * (x / 140 + 2 * t + j * 0.4)); if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); }
    for (const d of DUST) { c.globalAlpha = 0.25 + 0.3 * Math.sin(TAU * (d.k * t + d.ph)) ** 2; el(d.x + 18 * Math.sin(TAU * (t + d.ph)), d.y + 14 * Math.sin(TAU * (t + d.ph * 2)), d.s, d.s, '#bfeaff'); } c.globalAlpha = 1;
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
