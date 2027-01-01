import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
/** Kira gambar piksel demi piksel pada resolusi kecil, kemudian besarkan licin. */
const px = (g: CanvasRenderingContext2D, w: number, h: number, f: (x: number, y: number) => number[], X = 0, Y = 0, WW = W, HH = H) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const k = c.getContext('2d', {willReadFrequently: true})!, m = k.createImageData(w, h);
  for (let j = 0, i = 0; j < h; j++) for (let u = 0; u < w; u++, i += 4) { const v = f((u + 0.5) / w, (j + 0.5) / h); m.data[i] = v[0]; m.data[i + 1] = v[1]; m.data[i + 2] = v[2]; m.data[i + 3] = v.length > 3 ? v[3] : 255; }
  k.putImageData(m, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(c, X, Y, WW, HH);
};

export const G0226ChayoteFence: React.FC = () => {
  const t = useT(), jig = Math.floor(t * 40) % 4;
  const draw = (g: CanvasRenderingContext2D) => {
    g.fillStyle = '#fbf8ee'; g.fillRect(0, 0, W, H); g.lineCap = 'round'; g.lineJoin = 'round';
    const scr = (x: number, y: number, w: number, h: number, c: string, sd: number, n: number, inside?: (x: number, y: number) => boolean, ang = -0.6) => { const r = mulberry32(sd + jig); g.strokeStyle = c; for (let i = 0; i < n; i++) { const px = x + r() * w, py = y + r() * h, L = 18 + r() * 44; if (inside && !(inside(px - Math.cos(ang) * L * 0.5, py - Math.sin(ang) * L * 0.5) && inside(px + Math.cos(ang) * L * 0.5, py + Math.sin(ang) * L * 0.5))) continue; g.globalAlpha = 0.3 + r() * 0.5; g.lineWidth = 3 + r() * 5; g.beginPath(); g.moveTo(px - Math.cos(ang) * L * 0.5, py - Math.sin(ang) * L * 0.5); g.lineTo(px + Math.cos(ang) * L * 0.5, py + Math.sin(ang) * L * 0.5); g.stroke(); } g.globalAlpha = 1; };
    const line = (p: number[][], c: string, w: number, sd: number) => { for (let k = 0; k < 3; k++) { const r = mulberry32(sd * 7 + k + jig * 31); g.strokeStyle = c; g.globalAlpha = 0.65; g.lineWidth = w * (0.5 + r() * 0.4); g.beginPath(); p.forEach((q, i) => { const X = q[0] + (r() - 0.5) * w * 0.7, Y = q[1] + (r() - 0.5) * w * 0.7; i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.stroke(); } g.globalAlpha = 1; };
    scr(0, 0, W, 640, '#9fd0ef', 3, 900); scr(0, 800, W, 300, '#9ccf6e', 5, 900, undefined, -1.3); scr(0, 860, W, 240, '#5fa84e', 6, 360, undefined, -1.4);
    scr(1480, 60, 260, 260, '#ffc93c', 9, 260, (x, y) => Math.hypot(x - 1610, y - 190) < 105); R(12).forEach((i) => { const a = i / 12 * TAU + wave(t, 1) * 0.15, l = 160 + 24 * wave(t, 3, i * 0.5); line([[1610 + Math.cos(a) * 124, 190 + Math.sin(a) * 124], [1610 + Math.cos(a) * l, 190 + Math.sin(a) * l]], '#f5a623', 9, 70 + i); });
    R(12).forEach((i) => { const x = 60 + i * 164; scr(x - 30, 560, 60, 370, '#c98b52', 20 + i, 130, (X, Y) => Math.abs(X - x) < 27 && Y > 560 + Math.abs(X - x) * 0.9, 1.5); line([[x - 30, 930], [x - 30, 585], [x, 552], [x + 30, 585], [x + 30, 930]], '#7a4a26', 8, 90 + i); });
    line(R(20).map((i) => [i * 104 - 20, 660]), '#7a4a26', 12, 130); line(R(20).map((i) => [i * 104 - 20, 820]), '#7a4a26', 12, 131);
    const V = (u: number) => [u * 2000 - 40, 690 + Math.sin(u * 19) * 62 + wave(t, 1, u * 2) * 8]; line(R(70).map((i) => V(i / 69)), '#3d7f3a', 12, 140);
    R(19).forEach((i) => { const [x, y] = V((i + 0.5) / 19), s = 46 + (i % 3) * 12, a = (i % 2 ? 1 : -1) * 0.7 + wave(t, 1, i * 0.13) * 0.16, L = [[0, 10], [-44, 2], [-52, -34], [-22, -44], [0, -82], [22, -44], [52, -34], [44, 2], [0, 10]].map(([p, q]) => { const k = s / 60, yy = q * k * (i % 2 ? -1 : 1); return [x + (p * k * Math.cos(a) - yy * Math.sin(a)), y + (p * k * Math.sin(a) + yy * Math.cos(a))]; }); g.fillStyle = i % 2 ? 'rgba(104,176,84,.75)' : 'rgba(66,140,70,.75)'; g.beginPath(); L.forEach((q, j) => (j ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.fill(); line(L, '#2f6b32', 6, 160 + i); });
    R(7).forEach((i) => { const [x, y0] = V((i + 0.9) / 7.6), k = 0.85 + (i % 3) * 0.13, y = y0 + 60 + Math.abs(wave(t, 1, i * 0.21)) * 34, rot = wave(t, 1, i * 0.21 + 0.1) * 0.22; line([[x, y0], [x + 4, y + 4]], '#3d7f3a', 9, 200 + i); const P = R(25).map((j) => { const a = (j / 24) * TAU - Math.PI / 2, rr = (62 + 22 * Math.sin(a)) * k * (1 + 0.05 * Math.cos(a * 5)), X = Math.cos(a) * rr, Y = Math.sin(a) * rr * 1.3 + 70 * k; return [x + X * Math.cos(rot) - Y * Math.sin(rot), y + X * Math.sin(rot) + Y * Math.cos(rot)]; }); g.fillStyle = '#d5eda0'; g.beginPath(); P.forEach((q, j) => (j ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.fill(); scr(x - 80, y, 160, 190, '#a5cf62', 220 + i, 130, (X, Y) => Math.hypot((X - x - 12) / 48, (Y - y - 88 * k) / 62) < k); line(P, '#5a8f34', 7, 240 + i); line([[x - 4, y + 120 * k], [x + 2, y + 140 * k]], '#5a8f34', 6, 260 + i); line([[x - 24 * k, y + 50 * k], [x - 34 * k, y + 90 * k]], '#f4fbd8', 9, 270 + i); });
    const q = t * TAU, bx = 700 + Math.cos(q) * 420, by = 400 + Math.sin(q * 2) * 90, f = Math.abs(wave(t, 12)) * 0.7 + 0.3; for (const s of [-1, 1]) { g.fillStyle = '#ff8fb1'; g.beginPath(); g.ellipse(bx + s * 30 * f, by - 12, 30 * f, 34, s * 0.4, 0, TAU); g.fill(); g.fillStyle = '#ffc93c'; g.beginPath(); g.ellipse(bx + s * 22 * f, by + 22, 20 * f, 22, 0, 0, TAU); g.fill(); } line([[bx, by - 30], [bx, by + 34]], '#4a2f4a', 10, 300);
  };
  return <Cv draw={draw} />;
};
