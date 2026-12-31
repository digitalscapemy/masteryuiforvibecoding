import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const Cv: React.FC<{draw: (c: C) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = r.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; draw(c); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
const lin = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rad = (c: C, x: number, y: number, r: number, ...s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const poly = (c: C, f: string | CanvasGradient, ...p: number[][]) => { c.fillStyle = f; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Mendongak ke siling serambi lama: deretan kubah berjalur bata dan kipas berputar. */
const G = 640;
const SPK = (() => { const r = mulberry32(4); return Array.from({length: 1500}, () => [r() * W, r() * H, r() * 3 + 1, r()]); })();

export const K107PorticoFans: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = '#e9dcc3'; c.fillRect(0, 0, W, H);
    for (let gx = -1; gx < 4; gx++) for (let gy = -1; gy < 3; gy++) {
      const x = 320 + gx * G, y = 540 + (gy - 0.5) * G + G / 2, odd = (gx + gy) & 1;
      c.save(); c.translate(x, y);
      // rusuk pelengkung dengan jalur dua warna
      for (let s = 0; s < 4; s++) { c.save(); c.rotate((s * TAU) / 4); for (let i = 0; i < 13; i++) { const a = -320 + i * (640 / 13); poly(c, i % 2 ? '#b4553a' : '#f3e6cc', [a, -320], [a + 640 / 13, -320], [(a + 640 / 13) * 0.86, -276], [a * 0.86, -276]); } c.restore(); }
      c.fillStyle = '#d9c5a2'; c.fillRect(-276, -276, 552, 552);
      // pendentif
      for (let s = 0; s < 4; s++) { c.save(); c.rotate((s * TAU) / 4); poly(c, '#2f7d78', [-268, -268], [-150, -268], [-268, -150]); c.fillStyle = '#f3e6cc'; for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(-246 + k * 30, -246, 7, 0, TAU); c.fill(); c.beginPath(); c.arc(-246, -246 + k * 30, 7, 0, TAU); c.fill(); } poly(c, '#e2b04e', [-226, -226], [-206, -214], [-186, -186], [-214, -206]); c.restore(); }
      c.fillStyle = 'rgba(70,40,26,0.35)'; c.beginPath(); c.arc(8, 12, 252, 0, TAU); c.fill();
      const rings: [number, string][] = [[248, '#f6ebd3'], [232, odd ? '#2f7d78' : '#b4553a'], [206, '#f6ebd3'], [198, odd ? '#8fc0b4' : '#e0a07c']];
      for (const [r, k] of rings) { c.fillStyle = k; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); }
      for (let i = 0; i < 32; i++) { const a = (i / 32) * TAU; poly(c, i % 2 ? (odd ? '#3b8f88' : '#c4674a') : '#f3e4c6', [Math.cos(a) * 196, Math.sin(a) * 196], [Math.cos(a + TAU / 32) * 196, Math.sin(a + TAU / 32) * 196], [Math.cos(a + TAU / 32) * 62, Math.sin(a + TAU / 32) * 62], [Math.cos(a) * 62, Math.sin(a) * 62]); }
      for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; c.fillStyle = '#e2b04e'; c.beginPath(); c.arc(Math.cos(a) * 219, Math.sin(a) * 219, 7, 0, TAU); c.fill(); }
      // teduhan cekung kubah: cahaya beredar perlahan
      const la = TAU * t + gx * 0.9 + gy * 0.6; c.fillStyle = rad(c, Math.cos(la) * 90, Math.sin(la) * 90, 270, [0, 'rgba(255,246,214,0.6)'], [0.5, 'rgba(255,240,200,0.05)'], [1, 'rgba(70,36,22,0.42)']); c.beginPath(); c.arc(0, 0, 248, 0, TAU); c.fill();
      c.fillStyle = '#fff6de'; c.beginPath(); c.arc(0, 0, 60, 0, TAU); c.fill(); c.fillStyle = odd ? '#2f7d78' : '#b4553a'; for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; c.beginPath(); c.ellipse(Math.cos(a) * 36, Math.sin(a) * 36, 17, 8, a, 0, TAU); c.fill(); }
      // kipas: bayang, bilah, hab
      const fan = (ox: number, oy: number, col: (i: number) => string) => { for (let i = 0; i < 4; i++) { c.save(); c.translate(ox, oy); c.rotate(TAU * ((odd ? -3 : 3) * t + i / 4) + (gx * 0.7 + gy)); c.fillStyle = col(i); c.beginPath(); c.moveTo(24, -11); c.lineTo(66, -15); c.quadraticCurveTo(150, -36, 200, -26); c.quadraticCurveTo(212, 2, 198, 24); c.quadraticCurveTo(140, 20, 66, 14); c.lineTo(24, 11); c.fill(); c.restore(); } };
      fan(26, 34, () => 'rgba(60,34,24,0.26)');
      fan(0, 0, () => '#5c3a27'); c.save(); c.scale(0.985, 0.985); fan(-3, -4, () => '#8a5b39'); c.restore();
      for (let i = 0; i < 4; i++) { c.save(); c.rotate(TAU * ((odd ? -3 : 3) * t + i / 4) + (gx * 0.7 + gy)); c.strokeStyle = 'rgba(255,220,170,0.45)'; c.lineWidth = 3; c.beginPath(); c.moveTo(72, -10); c.quadraticCurveTo(150, -27, 192, -20); c.stroke(); c.fillStyle = '#d9a94c'; c.fillRect(22, -6, 48, 12); c.restore(); }
      c.fillStyle = '#7a5020'; c.beginPath(); c.arc(3, 5, 34, 0, TAU); c.fill(); c.fillStyle = '#d9a94c'; c.beginPath(); c.arc(0, 0, 32, 0, TAU); c.fill(); c.fillStyle = '#ffe6a6'; c.beginPath(); c.arc(-7, -8, 13, 0, TAU); c.fill(); c.fillStyle = '#a8772a'; c.beginPath(); c.arc(0, 0, 8, 0, TAU); c.fill();
      c.restore();
    }
    for (const [x, y, s, o] of SPK) { c.fillStyle = o > 0.5 ? 'rgba(255,250,235,0.16)' : 'rgba(80,46,30,0.10)'; c.fillRect(x, y, s, s * 0.7); }
    c.fillStyle = rad(c, 960, 540, 1150, [0.5, 'rgba(50,24,16,0)'], [1, 'rgba(50,24,16,0.4)']); c.fillRect(0, 0, W, H);
  }} /></AbsoluteFill>;
};
