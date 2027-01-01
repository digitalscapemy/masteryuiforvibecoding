import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0339DillUmbel: React.FC = () => {
  const t = useT();
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#0a1230'); b.addColorStop(1, '#16264f'); g.fillStyle = b; g.fillRect(0, 0, W, H); g.lineCap = 'round'; const r = mulberry32(3); for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + 0.2 * wave(t, 1 + (i % 2), r())})`; g.beginPath(); g.arc(r() * W, r() * H, 1 + r() * 1.4, 0, TAU); g.fill(); }
    const U = (x: number, y: number, s: number, ph: number, c: string[], n: number) => { const q = fr(t + ph), k = ss(0.06, 0.4, q), fd = 1 - ss(0.72, 0.97, q), st = ss(0, 0.1, q); if (fd <= 0) return; const dr = ss(0.45, 1, q) * 46 * s; g.globalAlpha = fd * st; g.strokeStyle = mix(c[0], '#1f4a3c', 0.5); g.lineWidth = 6 * s; const by = Math.min(H + 20, y + 620 * s), sg = ss(0, 0.16, q); g.beginPath(); g.moveTo(x + 30 * s, by); g.quadraticCurveTo(x - 20 * s, lerp(by, (y + by) / 2, sg), lerp(x + 30 * s, x, sg), lerp(by, y, sg)); g.stroke(); for (let m = 0; m < 5; m++) { const u = 0.25 + m * 0.14; if (u > sg) continue; const Y = lerp(by, y, u), X = x + 30 * s * (1 - u) ** 2 - 10 * s * Math.sin(u * Math.PI), d = m % 2 ? 1 : -1; g.lineWidth = 2.4 * s; for (let f = 0; f < 7; f++) { const a = -Math.PI / 2 + d * (0.45 + f * 0.11), L = (120 - f * 8) * s; g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X + Math.cos(a) * L * 0.5, Y + Math.sin(a) * L * 0.5 - 8 * s, X + Math.cos(a) * L, Y + Math.sin(a) * L * 0.8); g.stroke(); } }
      for (let i = 0; i < n; i++) { const a = (i / n) * TAU, ly = [1, 0.72, 0.46][i % 3], L = 250 * s * ly * k, dx = Math.cos(a) * L, dy = Math.sin(a) * L * 0.94 + dr * ly * ly; g.strokeStyle = c[i % 3]; g.lineWidth = 2.5 * s + 0.5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + dx * 0.55, y + dy * 0.45 - 16 * s * k, x + dx, y + dy); g.stroke(); const k2 = ss(0.28, 0.56, q); if (k2 <= 0) continue; for (let j = 0; j < 11; j++) { const e = (j / 11) * TAU + a, l2 = (j % 2 ? 42 : 28) * s * k2, ex = x + dx + Math.cos(e) * l2, ey = y + dy + Math.sin(e) * l2 + dr * 0.12; g.lineWidth = 1.5 * s + 0.3; g.beginPath(); g.moveTo(x + dx, y + dy); g.lineTo(ex, ey); g.stroke(); const tw = 0.6 + 0.4 * wave(t, 3, i * 0.13 + j * 0.09); g.fillStyle = mix(c[(i + j) % 3], '#ffffff', tw * 0.5); g.beginPath(); g.arc(ex, ey, (4.4 * s + 0.8) * k2 * (0.7 + tw * 0.5), 0, TAU); g.fill(); } } const h = g.createRadialGradient(x, y, 0, x, y, 300 * s); h.addColorStop(0, `rgba(226,255,120,${0.28 * (1 - k * 0.6)})`); h.addColorStop(1, 'rgba(226,255,120,0)'); g.fillStyle = h; g.beginPath(); g.arc(x, y, 300 * s, 0, TAU); g.fill(); g.globalAlpha = 1; };
    const A = ['#e9f25c', '#b9dc4a', '#fff3a0'], B = ['#a8e06c', '#dff58a', '#6fc26a'], C = ['#ffd84f', '#f6f0a0', '#cfe05a'];
    U(330, 320, 0.9, 0.3, B, 36); U(1620, 300, 1.05, 0.62, C, 42); U(960, 380, 1.3, 0.05 + 0.45, A, 51); U(620, 690, 0.75, 0.88, C, 33); U(1310, 680, 0.8, 0.12, B, 36); U(110, 690, 0.65, 0.66, A, 30); U(1800, 700, 0.68, 0.36, A, 30); U(700, 160, 0.5, 0.14, A, 27); U(1260, 170, 0.5, 0.78, B, 27);
  };
  return <Cv draw={draw} />;
};
