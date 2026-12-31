import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Zarah canvas: ribuan titik peranti merah mengalir melalui pautan ke satu nod sian yang bertahan. */
const r0 = mulberry32(170), CX = 640, CY = 540;
const SRC = Array.from({length: 64}, () => { let a = 0, d = 0; do { a = r0() * TAU; d = 330 + r0() * 1100; } while (CX + Math.cos(a) * d > W + 40 || CX + Math.cos(a) * d < -40 || CY + Math.sin(a) * d * 0.8 < -20 || CY + Math.sin(a) * d * 0.8 > H + 20); return {x: CX + Math.cos(a) * d, y: CY + Math.sin(a) * d * 0.8, a, b: (r0() - 0.5) * 0.9, p: r0(), n: 5 + Math.floor(r0() * 7), s: 3 + r0() * 5}; });
const PT = Array.from({length: 1500}, (_, i) => ({s: i % 64, p: r0(), k: 1 + Math.floor(r0() * 2), j: (r0() - 0.5) * 34, r: 0.8 + r0() * 1.9, h: r0()}));
const RING = 170;

export const Y170BotnetConverge: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    const b = g.createRadialGradient(CX, CY, 60, CX, CY, 1300); b.addColorStop(0, '#0d2433'); b.addColorStop(0.22, '#120c18'); b.addColorStop(1, '#050408'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,90,90,.07)'; for (let y = 0; y < 27; y++) for (let x = 0; x < 48; x++) g.fillRect(x * 40 + 19, y * 40 + 19, 2, 2);
    const R = RING + 7 * Math.sin(TAU * t * 4);
    const Q = SRC.map((s) => { const ex = CX + Math.cos(s.a) * R, ey = CY + Math.sin(s.a) * R, mx = (s.x + ex) / 2 - (ey - s.y) * s.b * 0.5, my = (s.y + ey) / 2 + (ex - s.x) * s.b * 0.5; return {s, ex, ey, mx, my, at: (u: number) => { const v = 1 - u; return [v * v * s.x + 2 * v * u * mx + u * u * ex, v * v * s.y + 2 * v * u * my + u * u * ey]; }}; });
    Q.forEach((q) => { const l = g.createLinearGradient(q.s.x, q.s.y, q.ex, q.ey); l.addColorStop(0, 'rgba(255,60,70,.05)'); l.addColorStop(1, 'rgba(255,80,80,.34)'); g.strokeStyle = l; g.lineWidth = 1.3; g.beginPath(); g.moveTo(q.s.x, q.s.y); g.quadraticCurveTo(q.mx, q.my, q.ex, q.ey); g.stroke(); });
    PT.forEach((p) => { const q = Q[p.s], u0 = (t * p.k + p.p) % 1, u = u0 ** 1.25, [x, y] = q.at(u), nx = -(q.ey - q.s.y), ny = q.ex - q.s.x, l = Math.hypot(nx, ny), w = p.j * Math.sin(Math.PI * u), a = Math.min(1, u0 * 8) * Math.min(1, (1 - u0) * 20); g.fillStyle = p.h > 0.9 ? `rgba(255,210,150,${a})` : `rgba(255,${60 + u * 70},${70 + u * 20},${a * (0.45 + u * 0.55)})`; const r = p.r * (0.8 + u * 0.7); g.beginPath(); g.arc(x + (nx / l) * w, y + (ny / l) * w, r, 0, TAU); g.fill(); });
    // peranti sumber
    Q.forEach((q, i) => { const f = 0.5 + 0.5 * Math.sin(TAU * (t * 3 + q.s.p)), s = q.s.s; g.fillStyle = `rgba(255,70,80,${0.16 + f * 0.14})`; g.beginPath(); g.arc(q.s.x, q.s.y, s * 3.6, 0, TAU); g.fill(); g.fillStyle = '#1a0d14'; g.strokeStyle = `rgba(255,${90 + f * 60},96,.95)`; g.lineWidth = 2; g.beginPath(); const w = s * (i % 3 === 0 ? 1.7 : 1.1), h = s * (i % 3 === 1 ? 1.8 : 1.1); g.roundRect(q.s.x - w, q.s.y - h, w * 2, h * 2, 3); g.fill(); g.stroke(); g.fillStyle = `rgba(255,120,110,${0.5 + f * 0.5})`; g.fillRect(q.s.x - w * 0.5, q.s.y - h * 0.4, w, h * 0.8); });
    // percikan pada perisai
    Q.forEach((q) => { for (let k = 0; k < 2; k++) { const u = (t * 4 + q.s.p + k / 2) % 1, a = q.s.a; g.strokeStyle = `rgba(255,170,120,${(1 - u) * 0.85})`; g.lineWidth = 2; for (const d of [-0.7, 0.7]) { const x = q.ex + Math.cos(a + d) * u * 44, y = q.ey + Math.sin(a + d) * u * 44; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a + d) * 9, y + Math.sin(a + d) * 9); g.stroke(); } } });
    const sh = g.createRadialGradient(CX, CY, R * 0.5, CX, CY, R * 1.12); sh.addColorStop(0, 'rgba(60,220,255,.04)'); sh.addColorStop(0.82, 'rgba(60,220,255,.26)'); sh.addColorStop(0.9, 'rgba(160,245,255,.6)'); sh.addColorStop(1, 'rgba(60,220,255,0)'); g.fillStyle = sh; g.beginPath(); g.arc(CX, CY, R * 1.12, 0, TAU); g.fill();
    for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU + t * TAU / 9, gl = Math.max(0, Math.sin(TAU * (t * 3 + i * 0.37))); g.strokeStyle = `rgba(150,245,255,${0.35 + gl * 0.65})`; g.lineWidth = 6; g.beginPath(); g.arc(CX, CY, R, a + 0.03, a + TAU / 18 - 0.03); g.stroke(); }
    // nod pelayan
    g.save(); g.translate(CX, CY); for (let i = 0; i < 3; i++) { const y = -62 + i * 44; g.fillStyle = '#e9fbff'; g.beginPath(); g.roundRect(-70, y, 140, 36, 8); g.fill(); g.fillStyle = '#0e5f78'; g.beginPath(); g.roundRect(-58, y + 10, 62, 16, 4); g.fill(); for (let k = 0; k < 3; k++) { g.fillStyle = `rgba(${k === 2 ? '255,120,90' : '20,170,200'},${0.3 + 0.7 * Math.max(0, Math.sin(TAU * (t * (3 + k) + i * 0.3)))})`; g.beginPath(); g.arc(22 + k * 17, y + 18, 5.5, 0, TAU); g.fill(); } } g.restore();
  }, [t]);
  return <AbsoluteFill style={{background: '#050408'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
