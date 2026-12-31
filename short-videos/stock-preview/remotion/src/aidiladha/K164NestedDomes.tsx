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

/** 3D pastel: kubah bersarang seperti matryoshka, terangkat satu demi satu mendedahkan kubah lebih kecil. */
const ease = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x * x * x * (x * (x * 6 - 15) + 10));
const CX = 960, BY = 852;
const P5 = [['#ffd9c9', '#f6a78c', '#c86f5a'], ['#fff0cf', '#f7cf8a', '#cf9546'], ['#d5f1e2', '#8fd1b2', '#4f9a7c'], ['#d6e6fb', '#93b8e6', '#5680b8'], ['#eadcf8', '#bb9fdf', '#8064ab']];
/** Profil kubah bawang: u 0 bawah .. 1 puncak -> jejari relatif. */
const prof = (u: number) => u < 0.26 ? 0.9 + 0.1 * Math.sin((u / 0.26) * Math.PI / 2) : Math.pow(Math.max(0, 1 - Math.pow((u - 0.26) / 0.74, 1.9)), 0.72) * (1 - 0.1 * Math.sin(((u - 0.26) / 0.74) * Math.PI));

const Dome = (c: C, x: number, y: number, R: number, k: number, hollow: number, sq: number) => {
  const [A, B, D] = P5[k], Hh = R * 1.42 * sq, el = 0.2; const sidePath = () => { c.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40; c.lineTo(x - R * prof(u), y - Hh * u); } for (let i = 40; i >= 0; i--) { const u = i / 40; c.lineTo(x + R * prof(u), y - Hh * u); } c.ellipse(x, y, R * 0.9, R * 0.9 * el, 0, 0, Math.PI); c.closePath(); };
  sidePath(); c.fillStyle = lin(c, x - R, 0, x + R, 0, [0, D], [0.16, B], [0.36, A], [0.6, B], [1, D]); c.fill(); c.save(); sidePath(); c.clip();
  // alur lengkung dan jalur corak
  for (let i = -5; i < 6; i++) { const a = (i / 6) * 1.5; c.strokeStyle = i < -1 ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.16)'; c.lineWidth = R * 0.012 + 1; c.beginPath(); for (let j = 0; j <= 24; j++) { const u = j / 24, X = x + Math.sin(a) * R * prof(u), Y = y - Hh * u + Math.cos(a) * R * prof(u) * el; j ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.stroke(); }
  const band = (u: number, w: number, col: string) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.ellipse(x, y - Hh * u, R * prof(u), R * prof(u) * el, 0, 0, Math.PI); c.stroke(); }; band(0.1, R * 0.12, 'rgba(255,255,255,0.4)'); band(0.045, R * 0.015, '#fff'); band(0.155, R * 0.015, '#fff'); for (let i = 0; i < 15; i++) { const a = Math.PI * (0.03 + (i / 14) * 0.94), X = x + Math.cos(a) * R * prof(0.1), Y = y - Hh * 0.1 + Math.sin(a) * R * prof(0.1) * el, s = R * 0.04; c.save(); c.translate(X, Y); c.scale(Math.max(0.15, Math.sin(a)), 1); c.rotate(TAU / 8); c.fillStyle = D; c.fillRect(-s, -s, s * 2, s * 2); c.restore(); }
  c.fillStyle = rad(c, x - R * 0.4, y - Hh * 0.62, R * 0.62, [0, 'rgba(255,255,255,0.75)'], [1, 'rgba(255,255,255,0)']); c.fillRect(x - R * 1.1, y - Hh * 1.05, R * 2.2, Hh * 1.4); c.fillStyle = lin(c, 0, y - Hh * 0.2, 0, y + R * 0.2, [0, 'rgba(90,50,90,0)'], [1, 'rgba(90,50,90,0.24)']); c.fillRect(x - R * 1.1, y - Hh * 0.2, R * 2.2, Hh * 0.5); c.restore();
  // bukaan bawah kelihatan bila terangkat
  if (hollow > 0.01) { c.fillStyle = D; c.beginPath(); c.ellipse(x, y, R * 0.9, R * 0.9 * el * (1 - 0.12 * hollow), 0, 0, Math.PI); c.fill(); c.fillStyle = `rgba(70,36,70,${0.42 * hollow})`; c.beginPath(); c.ellipse(x, y - 2, R * 0.84, R * 0.84 * el * 0.92, 0, 0, Math.PI); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.ellipse(x, y, R * 0.9, R * 0.9 * el, 0, 0, Math.PI); c.stroke(); }
  // mercu emas
  const t0 = y - Hh, g = R * 0.055 + 2; c.fillStyle = lin(c, x - g * 1.6, 0, x + g * 1.6, 0, [0, '#fff3cf'], [0.4, '#f0bd5c'], [1, '#a86f1e']); c.fillRect(x - g * 0.32, t0 - g * 5.4, g * 0.64, g * 6); c.beginPath(); c.arc(x, t0 - g * 1.3, g * 1.15, 0, TAU); c.fill(); c.beginPath(); c.arc(x, t0 - g * 3.3, g * 0.72, 0, TAU); c.fill(); c.strokeStyle = '#e6ad48'; c.lineWidth = g * 0.5; c.beginPath(); c.arc(x, t0 - g * 6.6, g * 1.2, -0.7, Math.PI + 0.7); c.stroke();
};

export const K164NestedDomes: React.FC = () => {
  const t = fr(useT() + 0.47), N = 5, RS = [250, 200, 156, 116, 80], SPOT = [[-640, 24], [640, 24], [-345, 62], [350, 62], [0, 40]];
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#fdf1ec'], [0.62, '#fbe0d8'], [0.7, '#f4cfc6'], [1, '#fdeae3']); c.fillRect(0, 0, W, H); c.fillStyle = rad(c, 960, 380, 900, [0, 'rgba(255,255,255,0.85)'], [1, 'rgba(255,255,255,0)']); c.fillRect(0, 0, W, H);
    // lingkaran latar pastel dan gerbang
    c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 30; c.beginPath(); c.arc(960, 520, 430 + 6 * wave(t, 1), 0, TAU); c.stroke(); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + (TAU * t) / 8, x = 960 + Math.cos(a) * 520, y = 520 + Math.sin(a) * 520; c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = 'rgba(255,255,255,0.7)'; for (let k = 0; k < 2; k++) { c.rotate(TAU / 8); c.fillRect(-16, -16, 32, 32); } c.restore(); }
    // pelantar rendah
    const pl = (x: number, y: number, r: number, h: number) => { c.fillStyle = 'rgba(150,84,90,0.2)'; c.beginPath(); c.ellipse(x + 16, y + h + 12, r * 1.06, r * 0.22, 0, 0, TAU); c.fill(); c.fillStyle = lin(c, x - r, 0, x + r, 0, [0, '#f0c6bd'], [0.3, '#fff4ef'], [1, '#e3aea6']); c.beginPath(); c.ellipse(x, y + h, r, r * 0.2, 0, 0, Math.PI); c.lineTo(x - r, y); c.lineTo(x + r, y); c.fill(); c.fillStyle = '#fff8f4'; c.beginPath(); c.ellipse(x, y, r, r * 0.2, 0, 0, TAU); c.fill(); };
    pl(CX, BY, 300, 36);
    // setiap kubah kecuali terakhir terangkat, bergerak ke tempatnya, kemudian pulang
    const L = RS.map((R, i) => { if (i === N - 1) return {i, R, x: CX, y: BY, h: 0, g: 0}; const a = ease((t - 0.04 - i * 0.075) / 0.16), b = ease((t - 0.58 - (N - 2 - i) * 0.07) / 0.16), k = a * (1 - b), up = Math.sin(Math.PI * Math.min(1, k)), [sx, sy] = SPOT[i], mv = ease((k - 0.3) / 0.7); return {i, R, x: CX + sx * mv, y: BY + sy * mv - up * (170 + R * 1.05), h: up, g: mv}; });
    // bayang
    for (const d of L) { const gy = BY + SPOT[d.i][1] * d.g * (d.i === N - 1 ? 0 : 1); c.fillStyle = `rgba(150,84,90,${0.26 * (1 - 0.65 * d.h)})`; c.beginPath(); c.ellipse(d.x + 14 + 26 * d.h, gy + 6, d.R * (0.98 + 0.2 * d.h), d.R * 0.2, 0, 0, TAU); c.fill(); }
    // susun: yang di tempat jauh (y kecil) dahulu; kubah luar di atas yang dalam bila bertindih
    const order = [...L].sort((p, q) => (p.y + (p.g > 0.5 ? 0 : 0) - (q.y)) || q.i - p.i); const inner = [...order].sort((p, q) => { const pc = p.g < 0.5, qc = q.g < 0.5; if (pc && qc) return q.i - p.i; return p.y - q.y; }); for (const d of inner) { const land = d.h < 0.12 && d.h > 0 ? 1 - 0.03 * Math.sin((d.h / 0.12) * Math.PI) : 1; Dome(c, d.x, d.y, d.R, d.i, Math.min(1, d.h * 3), land); }
    // kilau kecil pada kubah paling dalam bila terdedah
    const ex = Math.min(1, L.slice(0, 4).reduce((m, d) => m * Math.min(1, d.g * 1.2), 1)); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU + TAU * t, r = 140 + 26 * wave(t, 2, i * 0.3), s = 13 * ex * (0.5 + 0.5 * wave(t, 3, i * 0.21)); if (s < 0.5) continue; const x = CX + Math.cos(a) * r, y = BY - 70 + Math.sin(a) * r * 0.8; c.fillStyle = '#f7c766'; c.beginPath(); for (let k = 0; k < 8; k++) { const g = (k / 8) * TAU, q = k % 2 ? s * 0.3 : s; c.lineTo(x + Math.cos(g) * q, y + Math.sin(g) * q); } c.fill(); }
  }} /></AbsoluteFill>;
};
