import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, W} from '../lib';
import {Ctx, Cv, P2} from './M201CompassConstruct';

/** Bandul loyang menoreh lengkung ros lapan kelopak dalam dulang pasir; alur lama perlahan-lahan terisi semula. */
const CX = 1190, CY = 700, A = 520, SQ = 0.47, SEG = 900;
const rose = (u: number): P2 => { const th = u * TAU, r = 0.84 * Math.cos(4 * th); return [r * Math.cos(th), r * Math.sin(th)]; };
const pj = ([x, y]: P2): P2 => { const k = 1 / (1 - y * 0.2); return [CX + x * A * k, CY + y * A * SQ * k]; };
const PTS = Array.from({length: SEG + 1}, (_, i) => pj(rose(i / SEG)));
const Bed: React.FC = React.memo(() => (
  <canvas width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} ref={(el) => {
    if (!el) return; const g = el.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); const r = mulberry32(6);
    // meja
    const tb = g.createLinearGradient(0, 380, 0, H); tb.addColorStop(0, '#2b211c'); tb.addColorStop(1, '#120c0a'); g.fillStyle = tb; g.fillRect(0, 380, W, H);
    const wl = g.createLinearGradient(0, 0, W, 0); wl.addColorStop(0, '#5f4a3b'); wl.addColorStop(0.62, '#a78468'); wl.addColorStop(1, '#6b5241'); g.fillStyle = wl; g.fillRect(0, 0, W, 392);
    const ws = g.createLinearGradient(0, 180, 0, 392); ws.addColorStop(0, 'rgba(20,12,8,0)'); ws.addColorStop(1, 'rgba(20,12,8,0.6)'); g.fillStyle = ws; g.fillRect(0, 180, W, 212);
    const E = (rx: number, ry: number, y: number, f: string | CanvasGradient) => { g.beginPath(); g.ellipse(CX, y, rx, ry, 0, 0, TAU); g.fillStyle = f; g.fill(); };
    g.filter = 'blur(16px)'; E(655, 322, CY + 62, 'rgba(0,0,0,0.75)'); g.filter = 'none';
    const rim = g.createLinearGradient(CX - 640, 0, CX + 640, 0); rim.addColorStop(0, '#2e1c12'); rim.addColorStop(0.35, '#8f5e38'); rim.addColorStop(0.6, '#6a4125'); rim.addColorStop(1, '#22130b');
    E(632, 304, CY + 38, rim); E(632, 304, CY + 4, '#a06b41'); E(604, 286, CY + 6, '#3a2415');
    g.save(); g.beginPath(); g.ellipse(CX, CY + 12, 598, 280, 0, 0, TAU); g.clip();
    const sd = g.createRadialGradient(CX - 200, CY - 120, 40, CX, CY, 640); sd.addColorStop(0, '#fae3b6'); sd.addColorStop(0.55, '#e6bf86'); sd.addColorStop(1, '#a87848'); g.fillStyle = sd; g.fillRect(0, 300, W, H);
    for (let i = 0; i < 60000; i++) { const x = CX + (r() - 0.5) * 1210, y = CY + 12 + (r() - 0.5) * 570, q = r(); g.fillStyle = q > 0.6 ? 'rgba(255,248,224,0.4)' : q > 0.2 ? 'rgba(130,86,44,0.26)' : 'rgba(70,40,20,0.35)'; g.fillRect(x, y, 1 + r() * 1.3, 0.8 + r()); }
    const inn = g.createLinearGradient(0, CY - 280, 0, CY - 200); inn.addColorStop(0, 'rgba(50,26,10,0.75)'); inn.addColorStop(1, 'rgba(50,26,10,0)'); g.fillStyle = inn; g.fillRect(0, CY - 290, W, 100); g.restore();
  }} />
));
const draw = (g: Ctx, t: number) => {
  g.lineCap = 'round'; g.lineJoin = 'round';
  // alur ikut umur: segmen paling lama dahulu
  const B = 60, step = SEG / B;
  for (const [dx, dy, w, c, o] of [[-3, -5, 13, '92,54,22', 0.75], [2, 6, 12, '255,246,216', 0.85], [0, 0, 11, '176,122,70', 0.9], [-1, -2, 5, '120,76,38', 0.7]] as const)
    for (let b = 0; b < B; b++) {
      const age = 1 - (b + 1) / B, i0 = Math.round((t * SEG + b * step)) , d = Math.min(1, (1 - age) * 5) * (0.35 + 0.65 * (1 - age));
      g.beginPath(); for (let k = 0; k <= step; k++) { const p = PTS[(((i0 + k) % SEG) + SEG) % SEG]; k ? g.lineTo(p[0] + dx * d, p[1] + dy * d) : g.moveTo(p[0] + dx * d, p[1] + dy * d); }
      g.strokeStyle = `rgba(${c},${o * d})`; g.lineWidth = w * (0.5 + 0.5 * d); g.lineCap = 'butt'; g.stroke();
    }
  const p = pj(rose(t)), ap: P2 = [CX, -760], ux = ap[0] - p[0], uy = ap[1] - p[1], L = Math.hypot(ux, uy), ax = ux / L, ay = uy / L, nx = -ay, ny = ax;
  const Q = (d: number, w: number): P2 => [p[0] + ax * d + nx * w, p[1] + ay * d + ny * w];
  // bayang
  g.save(); g.filter = 'blur(8px)'; g.fillStyle = 'rgba(66,34,12,0.5)'; g.beginPath(); g.ellipse(p[0] + 74, p[1] + 26, 78, 20, 0.3, 0, TAU); g.fill(); g.restore();
  // butir terhambur
  const r = mulberry32(77); for (let i = 0; i < 26; i++) { const f = (t * 12 + r()) % 1, a = r() * TAU, q = 8 + 26 * f; g.fillStyle = `rgba(250,222,170,${(1 - f) * f * 3.4})`; g.fillRect(p[0] + Math.cos(a) * q, p[1] + Math.sin(a) * q * 0.45 - 26 * f * (1 - f) * 2, 2.6, 2.6); }
  // tali
  g.strokeStyle = '#3a2a1e'; g.lineWidth = 5; g.beginPath(); g.moveTo(...Q(214, 0)); g.lineTo(...ap); g.stroke(); g.strokeStyle = '#d9b98c'; g.lineWidth = 2.4; g.stroke();
  // badan bandul: profil berpusing
  const prof: [number, number][] = [[0, 0], [26, 7], [52, 20], [84, 40], [116, 54], [140, 56], [158, 48], [170, 30], [176, 16], [190, 14], [194, 20], [204, 20], [210, 12], [216, 5]];
  const gr = g.createLinearGradient(...Q(100, -56), ...Q(100, 56)); [['#4b2f0b', 0], ['#a8741f', 0.14], ['#fff3c0', 0.34], ['#e0ad48', 0.48], ['#8a5a17', 0.76], ['#d29b3e', 0.93], ['#5b390d', 1]].forEach(([c, o]) => gr.addColorStop(o as number, c as string));
  g.beginPath(); prof.forEach(([d, w], i) => (i ? g.lineTo(...Q(d, w)) : g.moveTo(...Q(d, w)))); [...prof].reverse().forEach(([d, w]) => g.lineTo(...Q(d, -w))); g.closePath(); g.fillStyle = gr; g.fill();
  for (const [d, w] of [[84, 40], [140, 56], [158, 48]]) { g.beginPath(); const a = Q(d, w), b = Q(d, -w), m = Q(d - 12, 0); g.moveTo(...a); g.quadraticCurveTo(...m, ...b); g.strokeStyle = 'rgba(74,44,8,0.7)'; g.lineWidth = 2.4; g.stroke(); }
};
export const M211SandPendulum: React.FC = () => (
  <AbsoluteFill><Bed /><Cv draw={draw} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 56% 52%, rgba(255,220,160,0.14) 0%, rgba(0,0,0,0) 45%, rgba(14,8,4,0.6) 105%)'}} /></AbsoluteFill>
);
