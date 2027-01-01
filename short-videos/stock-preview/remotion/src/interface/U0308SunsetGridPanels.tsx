import {useLayoutEffect, useRef} from 'react';
import {H, TAU, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;

const draw = (c: any, t: number) => {
let g = c.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, '#12072e'); g.addColorStop(0.55, '#5a1478'); g.addColorStop(1, '#ff4f8b'); c.fillStyle = g; c.fillRect(0, 0, W, 640); for (let i = 0; i < 110; i++) { c.fillStyle = `rgba(255,255,255,${0.35 + 0.35 * wave(t, 2, i / 13)})`; c.fillRect(mod(i * 0.618) * W, mod(i * 0.414) * 420, 2.6, 2.6); }
g = c.createLinearGradient(0, 270, 0, 640); g.addColorStop(0, '#ffe45e'); g.addColorStop(0.5, '#ff8a5c'); g.addColorStop(1, '#ff2e93'); c.save(); c.beginPath(); c.arc(960, 560, 250, 0, TAU); c.clip(); c.fillStyle = g; c.fillRect(680, 290, 560, 350); c.fillStyle = '#9a2a84'; for (let i = 0; i < 7; i++) { const y = 400 + mod(i + t * 3, 7) * 36; c.fillStyle = `rgba(150,36,128,${cl((y - 400) / 60)})`; c.fillRect(680, y, 560, 3 + (y - 400) * 0.075); } c.restore();
c.fillStyle = '#250a4a'; c.beginPath(); c.moveTo(0, 642); [[0, 560], [150, 500], [290, 590], [420, 530], [560, 610], [640, 642], [1290, 642], [1380, 590], [1520, 510], [1680, 600], [1800, 520], [1920, 580], [1920, 642]].forEach(([x, y]) => c.lineTo(x, y)); c.fill(); c.strokeStyle = '#35e6ff'; c.lineWidth = 2.5; c.globalAlpha = 0.6; c.stroke(); c.globalAlpha = 1;
g = c.createLinearGradient(0, 640, 0, H); g.addColorStop(0, '#3a0a5a'); g.addColorStop(1, '#0c0522'); c.fillStyle = g; c.fillRect(0, 640, W, 440); for (const [w, a] of [[9, 0.18], [3, 1]]) { c.strokeStyle = `rgba(255,60,200,${a})`; c.lineWidth = w; c.beginPath(); for (let i = -22; i <= 22; i++) { c.moveTo(960 + i * 34, 640); c.lineTo(960 + i * 330, H); } for (let i = 1; i < 90; i++) { const z = (i - mod(t * 16)) / 16, y = 640 + 440 / (1 + z * 15); if (y < H) { c.moveTo(0, y); c.lineTo(W, y); } } c.stroke(); }
const palm = (x: number, y: number, s: number, d: number) => { c.save(); c.translate(x, y); c.scale(s * d, s); c.fillStyle = '#0b0418'; c.beginPath(); c.moveTo(-16, 0); c.quadraticCurveTo(-20, -260, 60, -470); c.lineTo(82, -464); c.quadraticCurveTo(14, -250, 20, 0); c.fill(); for (let i = 0; i < 8; i++) { c.save(); c.translate(72, -468); c.rotate(-3.5 + i * 0.58 + 0.04 * wave(t, 1, i / 8)); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(110, -70, 230, 20); for (let k = 0; k < 9; k++) c.lineTo(212 - k * 24, 46 - k * 5 - (k % 2) * 26); c.fill(); c.restore(); } c.restore(); }; palm(190, 1090, 1.5, 1); palm(1750, 1090, 1.45, -1);
const pan = (x: number, y: number, w: number, h: number, i: number, col: string) => { y += 12 * wave(t, 1, i / 3); c.fillStyle = 'rgba(20,6,52,.72)'; c.fillRect(x, y, w, h); for (const [lw, a] of [[14, 0.12], [8, 0.25], [3.5, 1]]) { c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = lw; c.strokeRect(x, y, w, h); } c.globalAlpha = 1; c.fillStyle = col; c.fillRect(x, y, w, 30); c.fillStyle = '#140634'; for (let k = 0; k < 3; k++) c.fillRect(x + w - 26 - k * 24, y + 9, 13, 13); };
pan(470, 690, 330, 210, 0, '#35e6ff'); for (let i = 0; i < 7; i++) { const h = 40 + 90 * (0.5 + 0.5 * wave(t, 3, i * 0.17)); c.fillStyle = i % 2 ? '#ff3cc8' : '#35e6ff'; c.fillRect(496 + i * 42, 880 - h + 12 * wave(t, 1, 0), 28, h); } pan(1120, 720, 330, 190, 1, '#ffe45e'); c.strokeStyle = '#ffe45e'; c.lineWidth = 5; c.beginPath(); for (let i = 0; i <= 60; i++) { const X = 1140 + i * 4.8, y = 830 + 12 * wave(t, 1, 1 / 3) + 36 * Math.sin(i * 0.28 - TAU * t * 3); i ? c.lineTo(X, y) : c.moveTo(X, y); } c.stroke();
};
const Canvas = ({t}: {t: number}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true}) as any; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

export const U0308SunsetGridPanels = () => { const t = useT(); return <><Canvas t={t} /></>; };
