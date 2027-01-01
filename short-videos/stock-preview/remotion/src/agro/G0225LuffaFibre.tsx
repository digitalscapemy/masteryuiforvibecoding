import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0225LuffaFibre: React.FC = () => {
  const t = useT(), k = hold(t + 0.35, 0.08, 0.42, 0.6, 0.94);
  const wd = (u: number) => 150 * Math.pow(Math.sin(Math.PI * (0.05 + u * 0.9)), 0.55) * (0.8 + 0.25 * u);
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createLinearGradient(0, 0, W, H); b.addColorStop(0, '#f8f2e0'); b.addColorStop(1, '#e9e0c2'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    g.fillStyle = '#dbe3c0'; g.beginPath(); g.arc(700, 520, 430, 0, TAU); g.fill();
    g.save(); g.translate(700, 540); g.rotate(0.52 + wave(t, 1) * 0.03); g.translate(0, -410);
    g.fillStyle = 'rgba(90,90,50,.16)'; g.beginPath(); g.ellipse(50, 450, 170, 400, 0, 0, TAU); g.fill();
    g.beginPath(); for (let i = 0; i <= 40; i++) g.lineTo(wd(i / 40), i * 20.5); for (let i = 40; i >= 0; i--) g.lineTo(-wd(i / 40), i * 20.5); g.closePath(); g.fillStyle = '#f6ebc6'; g.fill();
    const q = mulberry32(3), rot = t * TAU; g.lineCap = 'round';
    for (let m = 0; m < 30; m++) { const a0 = (m / 30) * TAU, tw = m % 2 ? 2.6 : -2.6, ps = q() * 6; for (const back of [1, 0]) { g.strokeStyle = back ? 'rgba(190,160,90,.35)' : '#a9853c'; g.lineWidth = back ? 1.6 : 2.6; g.beginPath(); let on = false; for (let i = 0; i <= 80; i++) { const u = i / 80, a = a0 + tw * u + rot + Math.sin(u * 24 + ps) * 0.07, z = Math.sin(a), x = Math.cos(a) * wd(u) * 0.97, y = u * 820 + z * 10 + Math.sin(u * 40 + ps) * 3; if ((z < 0) === !!back) { if (on) g.lineTo(x, y); else g.moveTo(x, y); on = true; } else on = false; } g.stroke(); } }
    g.strokeStyle = 'rgba(169,133,60,.55)'; g.lineWidth = 1.5; for (let m = 0; m < 46; m++) { const u = 0.03 + m * 0.0207; g.beginPath(); for (let i = 0; i <= 30; i++) { const a = (i / 30) * Math.PI, x = Math.cos(a) * wd(u) * 0.97, y = u * 820 + Math.sin(a) * 15 + Math.sin(a * 9 + m * 2) * 5; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
    for (const s of [-1, 1]) { g.save(); g.translate(s * k * 210, k * 30); g.rotate(s * k * 0.24); g.beginPath(); g.moveTo(0, 0); for (let i = 0; i <= 40; i++) g.lineTo(s * wd(i / 40) * 1.07, i * 20.5); g.lineTo(0, 824); for (let i = 40; i >= 0; i--) g.lineTo(s * Math.sin((i / 40) * Math.PI) * 60 * k + Math.sin(i * 1.3) * 3 * k, i * 20.5); g.closePath(); const c = g.createLinearGradient(0, 0, s * 170, 0); c.addColorStop(0, '#8cc06a'); c.addColorStop(0.6, '#4f9450'); c.addColorStop(1, '#2c6b42'); g.fillStyle = c; g.fill(); g.strokeStyle = '#1f4f34'; g.lineWidth = 4; g.stroke(); g.strokeStyle = 'rgba(214,240,170,.55)'; g.lineWidth = 4; for (const f of [0.45, 0.68, 0.88]) { g.beginPath(); for (let i = 3; i <= 37; i++) g.lineTo(s * wd(i / 40) * lerp(f, 0.5 + f * 0.5, k), i * 20.5); g.stroke(); } g.restore(); }
    g.strokeStyle = '#2c6b42'; g.lineWidth = 16; g.beginPath(); g.moveTo(0, 14); g.bezierCurveTo(-4, -30, 20, -70, 70, -90); g.stroke(); g.strokeStyle = '#4f9450'; g.lineWidth = 5; g.beginPath(); for (let i = 0; i < 60; i++) { const u = i / 60; g.lineTo(-4 - u * 190 + Math.cos(u * 30 + rot) * 17 * (1 - u * 0.4), -30 - u * 50 + Math.sin(u * 30 + rot) * 17 * (1 - u * 0.4)); } g.stroke();
    g.restore();
    for (let i = 0; i < 15; i++) { const u = fr(t + i / 15), x = 180 + ((i * 211) % 1060), y = 1120 - u * 1200, r = 12 + (i % 4) * 9; g.globalAlpha = Math.sin(u * Math.PI); g.strokeStyle = '#8fb8a8'; g.lineWidth = 2.5; g.beginPath(); g.arc(x + Math.sin(u * 8 + i) * 20, y, r, 0, TAU); g.stroke(); g.beginPath(); g.arc(x + Math.sin(u * 8 + i) * 20, y, r * 0.66, 3.5, 4.6); g.stroke(); } g.globalAlpha = 1;
  };
  return <Cv draw={draw} />;
};
