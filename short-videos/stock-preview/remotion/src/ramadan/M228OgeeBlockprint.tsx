import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W} from '../lib';
import {Ctx, Cv, Grain, mod1} from './M201CompassConstruct';

/** Cetak blok indigo atas linen: lajur ogee berpalmet bergerak naik dan turun berselang, jalur tengah kosong. */
const IN = '#1f2f6b', PALE = '#f3e8d2', RED = '#b4432c', P = 360, CW = 232;
const ogee = (g: Ctx, w: number, h: number) => { g.beginPath(); g.moveTo(0, -h); g.bezierCurveTo(w * 0.08, -h * 0.62, w, -h * 0.5, w, 0); g.bezierCurveTo(w, h * 0.5, w * 0.08, h * 0.62, 0, h); g.bezierCurveTo(-w * 0.08, h * 0.62, -w, h * 0.5, -w, 0); g.bezierCurveTo(-w, -h * 0.5, -w * 0.08, -h * 0.62, 0, -h); g.closePath(); };
const leaf = (g: Ctx, l: number, w: number) => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(w, -l * 0.2, w * 1.1, -l * 0.7, 0, -l); g.bezierCurveTo(-w * 0.5, -l * 0.62, -w * 0.45, -l * 0.25, 0, 0); g.closePath(); };
const motif = (g: Ctx, inv: boolean) => {
  const A = inv ? PALE : IN, B = inv ? IN : PALE;
  ogee(g, 108, 172); g.fillStyle = A; g.fill(); ogee(g, 97, 155); g.strokeStyle = B; g.lineWidth = 3.4; g.stroke();
  g.fillStyle = B; for (const s of [-1, 1]) for (const [a, l, w, y] of [[1.18, 78, 17, 46], [0.8, 92, 18, 34], [0.42, 98, 17, 20]]) { g.save(); g.scale(s, 1); g.translate(4, y); g.rotate(a); leaf(g, l, w); g.fill(); g.strokeStyle = A; g.lineWidth = 2.2; g.beginPath(); g.moveTo(0, -8); g.quadraticCurveTo(w * 0.3, -l * 0.5, 0, -l * 0.8); g.stroke(); g.restore(); }
  g.save(); g.translate(0, 14); for (const s of [-1, 1]) { g.save(); g.scale(s, 1); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(26, -30, 22, -82, 0, -122); g.lineTo(0, 0); g.fill(); g.restore(); } g.restore();
  g.fillStyle = RED; g.beginPath(); g.moveTo(0, -8); g.bezierCurveTo(12, -28, 10, -54, 0, -76); g.bezierCurveTo(-10, -54, -12, -28, 0, -8); g.fill();
  g.beginPath(); g.arc(0, 48, 12, 0, 7); g.fill(); g.fillStyle = B; g.beginPath(); g.arc(0, 48, 4.6, 0, 7); g.fill();
  g.strokeStyle = B; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 66); g.lineTo(0, 118); g.stroke(); for (const s of [-1, 1]) { g.lineWidth = 4.4; g.beginPath(); g.moveTo(0, 112); g.bezierCurveTo(s * 26, 104, s * 42, 82, s * 28, 70); g.stroke(); }
  g.beginPath(); g.fillStyle = B; g.arc(0, -134, 4.6, 0, 7); g.fill(); g.beginPath(); g.arc(0, 136, 4.6, 0, 7); g.fill();
};
const small = (g: Ctx) => { g.fillStyle = IN; for (let i = 0; i < 8; i++) { g.save(); g.rotate((i * Math.PI) / 4); g.beginPath(); g.moveTo(0, -5); g.bezierCurveTo(9, -14, 6, -24, 0, -31); g.bezierCurveTo(-6, -24, -9, -14, 0, -5); g.fill(); g.restore(); } g.fillStyle = RED; g.beginPath(); g.arc(0, 0, 5.4, 0, 7); g.fill(); };
const strip = (g: Ctx, x: number) => { g.fillStyle = IN; g.fillRect(x - 11, -20, 22, H + 40); g.fillStyle = PALE; for (let y = 6; y < H; y += 27) { g.beginPath(); g.moveTo(x, y - 9); g.lineTo(x + 7, y); g.lineTo(x, y + 9); g.lineTo(x - 7, y); g.fill(); } g.fillStyle = IN; g.fillRect(x - 18, -20, 2.6, H + 40); g.fillRect(x + 15.4, -20, 2.6, H + 40); };
const draw = (g: Ctx, t: number) => {
  const X = [98, 98 + CW + 12, 98 + 2 * (CW + 12), W - 98 - 2 * (CW + 12), W - 98 - CW - 12, W - 98];
  X.forEach((x, c) => {
    const off = mod1((c & 1 ? -1 : 1) * t) * P;
    for (let k = -1; k < 5; k++) { g.save(); g.translate(x, k * P + off - 40); motif(g, false); g.restore(); for (const s of [-1, 1]) { g.save(); g.translate(x + s * 82, k * P + off - 40 + P / 2); small(g); g.restore(); } }
  });
  for (const i of [0, 1, 3, 4]) strip(g, (X[i] + X[i + 1]) / 2); strip(g, X[2] + CW / 2 + 6); strip(g, X[3] - CW / 2 - 6);
};
export const M228OgeeBlockprint: React.FC = () => {
  const lin = 'repeating-linear-gradient(0deg, rgba(120,92,52,0.16) 0 1px, rgba(255,250,236,0.1) 1px 3px, rgba(120,92,52,0.05) 3px 4px), repeating-linear-gradient(90deg, rgba(120,92,52,0.15) 0 1px, rgba(255,250,236,0.1) 1px 3px, rgba(120,92,52,0.04) 3px 5px)';
  return (
    <AbsoluteFill style={{background: '#efe2c8'}}>
      <Cv draw={draw} style={{mixBlendMode: 'multiply'}} />
      <Grain o={0.18} size={1.7} seed={6} blend="screen" /><Grain o={0.1} size={5} seed={11} blend="screen" />
      <AbsoluteFill style={{background: lin}} /><AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, rgba(255,250,235,0.3) 0%, rgba(80,54,20,0) 50%, rgba(80,54,20,0.24) 110%)'}} />
    </AbsoluteFill>
  );
};
