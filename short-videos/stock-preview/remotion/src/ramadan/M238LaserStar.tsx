import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, TAU, W, wave} from '../lib';
import {Ctx, Cv, P2, poly} from './M201CompassConstruct';

/** Pancaran laser memantul antara 16 cermin kecil dalam bilik berkabus: dua bintang {8/3} hijau dan magenta. */
const CX = 960, CY = 560, RX = 760, RY = 285, MH = 96;
const at = (a: number, r: number, z: number): P2 => { const k = 1 / (1 - Math.sin(a) * r * 0.17); return [CX + Math.cos(a) * RX * r * k, CY + Math.sin(a) * RY * r * k - z * k]; };
const beam = (g: Ctx, a: P2, b: P2, c: string, o: number, ph: number, t: number) => {
  for (const [w, q] of [[54, 0.035], [26, 0.07], [11, 0.2], [4.5, 0.75]]) { g.strokeStyle = `rgba(${c},${q * o})`; g.lineWidth = w; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }
  g.strokeStyle = `rgba(255,255,255,${0.85 * o})`; g.lineWidth = 1.8; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke();
  for (let k = 0; k < 2; k++) { const u = (((t * 4 + ph + k / 2) % 1) + 1) % 1, x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u, l = g.createRadialGradient(x, y, 0, x, y, 46); l.addColorStop(0, 'rgba(255,255,255,0.85)'); l.addColorStop(0.2, `rgba(${c},0.5)`); l.addColorStop(1, `rgba(${c},0)`); g.fillStyle = l; g.fillRect(x - 46, y - 46, 92, 92); }
};
const GR = '60,255,150', MG = '255,60,200';
const draw = (g: Ctx, t: number) => {
  const r0 = (t * TAU) / 8 + 0.1, A = (i: number) => r0 + (i * TAU) / 8, B = (i: number) => -r0 + ((i + 0.5) * TAU) / 8;
  g.globalCompositeOperation = 'lighter';
  // pantulan pada lantai
  for (let i = 0; i < 8; i++) { for (const [c, F, q] of [[GR, A, 1], [MG, B, 0.72]] as const) { const a = at(F(i), q, -70), b = at(F(i + 3), q, -70); g.strokeStyle = `rgba(${c},0.09)`; g.lineWidth = 30; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); g.strokeStyle = `rgba(${c},0.2)`; g.lineWidth = 5; g.stroke(); } }
  g.globalCompositeOperation = 'source-over';
  const ms = [...Array(8).keys()].flatMap((i) => [{a: A(i), r: 1, c: GR}, {a: B(i), r: 0.72, c: MG}]).sort((p, q) => Math.sin(p.a) * p.r - Math.sin(q.a) * q.r);
  const post = (m: (typeof ms)[0]) => { const p = at(m.a, m.r, MH), f = at(m.a, m.r, -34), k = 1 / (1 - Math.sin(m.a) * m.r * 0.17), w = 30 * k, h = 44 * k, s = Math.cos(m.a) * 0.55; g.fillStyle = '#0c1020'; g.beginPath(); g.ellipse(f[0], f[1], 34 * k, 11 * k, 0, 0, TAU); g.fill(); g.strokeStyle = '#2a3252'; g.lineWidth = 2; g.stroke(); const l = g.createLinearGradient(f[0] - 6 * k, 0, f[0] + 6 * k, 0); l.addColorStop(0, '#0b0f1e'); l.addColorStop(0.4, '#5a6690'); l.addColorStop(1, '#0b0f1e'); g.fillStyle = l; g.fillRect(f[0] - 5 * k, p[1], 10 * k, f[1] - p[1]); const q: P2[] = [[p[0] - w, p[1] - h - w * s * 0.4], [p[0] + w, p[1] - h + w * s * 0.4], [p[0] + w, p[1] + h + w * s * 0.4], [p[0] - w, p[1] + h - w * s * 0.4]], mg = g.createLinearGradient(...q[0], ...q[2]); mg.addColorStop(0, '#c9d8ff'); mg.addColorStop(0.35, '#33406c'); mg.addColorStop(0.6, `rgb(${m.c})`); mg.addColorStop(1, '#131a33'); poly(g, q, mg, '#8fa2dc', 2.6 * k); };
  ms.filter((m) => Math.sin(m.a) <= 0).forEach(post);
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 8; i++) { beam(g, at(A(i), 1, MH), at(A(i + 3), 1, MH), GR, 0.9 + 0.1 * wave(t, 3), 0, t); beam(g, at(B(i), 0.72, MH), at(B(i + 3), 0.72, MH), MG, 0.85, 0.3, t); }
  g.globalCompositeOperation = 'source-over'; ms.filter((m) => Math.sin(m.a) > 0).forEach(post); g.globalCompositeOperation = 'lighter';
  for (const m of ms) { const p = at(m.a, m.r, MH), R = 60 + 12 * wave(t, 4), l = g.createRadialGradient(...p, 0, ...p, R); l.addColorStop(0, 'rgba(255,255,255,0.9)'); l.addColorStop(0.15, `rgba(${m.c},0.55)`); l.addColorStop(1, `rgba(${m.c},0)`); g.fillStyle = l; g.fillRect(p[0] - R, p[1] - R, 2 * R, 2 * R); }
};
const FG = (() => { const r = mulberry32(8); return Array.from({length: 26}, () => ({x: r() * W, y: 300 + r() * 520, R: 180 + r() * 300, p: r(), o: 0.05 + r() * 0.07, c: r() > 0.5})); })();
const fog = (g: Ctx, t: number) => { for (const f of FG) { const x = f.x + 110 * wave(t, 1, f.p), y = f.y + 26 * wave(t, 1, f.p * 3), l = g.createRadialGradient(0, 0, 0, 0, 0, f.R); l.addColorStop(0, f.c ? `rgba(90,220,190,${f.o})` : `rgba(190,90,210,${f.o})`); l.addColorStop(1, 'rgba(60,60,120,0)'); g.save(); g.translate(x, y); g.scale(1.6, 0.5); g.fillStyle = l; g.fillRect(-f.R, -f.R, 2 * f.R, 2 * f.R); g.restore(); } };
export const M238LaserStar: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, #04050d 0%, #0a0d20 36%, #11152c 48%, #070917 100%)'}}><Cv res={0.25} draw={fog} /><Cv draw={draw} /><Cv res={0.25} draw={fog} style={{opacity: 0.6, transform: 'scaleX(-1)'}} /></AbsoluteFill>;
