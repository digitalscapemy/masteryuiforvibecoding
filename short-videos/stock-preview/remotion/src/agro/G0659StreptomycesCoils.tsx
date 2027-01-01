import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas SEM: rantai spora berpilin dirender bola berlorek, berputar pada paksinya. */
const r = mulberry32(88);
const CH = R(13, (i) => ({x: [1180, 1480, 1000, 1700, 1330, 860, 1610, 1130, 1810, 1420, 740, 1250, 1560][i], y: [420, 620, 760, 300, 860, 480, 900, 180, 720, 250, 860, 620, 130][i], a: -1.1 + r() * 2.2 + (i % 2 ? Math.PI : 0), n: 32 + Math.floor(r() * 14), R: 30 + r() * 16, z: [2.1, 1.9, 1.7, 1.35, 2.3, 1, 1.5, 1.1, 1.2, 1, 1.2, 0.9, 0.8][i], p: r(), d: r() > 0.5 ? 1 : -1})).sort((a, b) => a.z - b.z);
const FB = R(40, () => { let x = r() * W, y = r() * H, a = r() * TAU; const p = [[x, y]]; for (let i = 0; i < 12; i++) { a += (r() - 0.5) * 0.7; x += Math.cos(a) * 80; y += Math.sin(a) * 80; p.push([x, y]); } return {p, w: 7 + r() * 13, l: 14 + r() * 22}; }).sort((a, b) => a.l - b.l);
const NS = R(2600, () => [r() * W, r() * H, r()]);
export const G0659StreptomycesCoils: React.FC = () => {
  const t = useT();
  return <Cv d={(c) => {
    const g = c.createRadialGradient(1250, 500, 60, 1200, 540, 1200); g.addColorStop(0, '#4a5f72'); g.addColorStop(1, '#141d28'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.lineCap = 'round'; c.lineJoin = 'round';
    for (const f of FB) { for (const [o, w, l] of [[3, 1.25, -8], [0, 1, 0], [-0.22, 0.45, 12], [-0.3, 0.16, 26]]) { c.strokeStyle = `hsl(208,16%,${Math.max(3, f.l + l)}%)`; c.lineWidth = f.w * w; c.beginPath(); f.p.forEach((q, i) => { const X = q[0] + o * (Math.abs(o) < 1 ? f.w : 1) + 3 * wave(t, 1, i * 0.1), Y = q[1] + o * (Math.abs(o) < 1 ? f.w : 1); i ? c.lineTo(X, Y) : c.moveTo(X, Y); }); c.stroke(); } }
    for (const k of CH) {
      const ca = Math.cos(k.a + 0.05 * wave(t, 1, k.p)), sa = Math.sin(k.a + 0.05 * wave(t, 1, k.p)), pt = R(k.n, (i) => { const s = i * 0.52, th = s + TAU * k.d * t * 1 + k.p * 6, gr = Math.min(1, i / 7), ax = i * 9.5 * k.z + 10 * gr, rr = k.R * k.z * gr * (1 - (i / k.n) * 0.35); const u = Math.cos(th) * rr, z = Math.sin(th); return {x: k.x + ca * ax - sa * u, y: k.y + sa * ax + ca * u, z, s: (11.5 + 2 * z) * k.z * (1 - (i / k.n) * 0.2), i}; });
      c.strokeStyle = `hsl(208,14%,${20 + 26 * k.z}%)`; c.lineWidth = 9 * k.z; c.beginPath(); c.moveTo(k.x - ca * 190, k.y - sa * 190 + 40); c.quadraticCurveTo(k.x - ca * 80, k.y - sa * 80 + 10, k.x, k.y); c.stroke();
      for (const q of [...pt].sort((a, b) => a.z - b.z)) { const l = (38 + 24 * q.z) * (0.75 + 0.3 * k.z); c.fillStyle = 'rgba(3,6,10,.45)'; c.beginPath(); c.arc(q.x + 3, q.y + 5, q.s * 1.1, 0, TAU); c.fill(); const e = c.createRadialGradient(q.x - q.s * 0.35, q.y - q.s * 0.45, q.s * 0.1, q.x, q.y, q.s * 1.05); e.addColorStop(0, `hsl(204,26%,${Math.min(97, l + 36)}%)`); e.addColorStop(0.5, `hsl(208,18%,${l}%)`); e.addColorStop(0.85, `hsl(212,24%,${l * 0.4}%)`); e.addColorStop(1, `hsl(206,26%,${l * 0.95}%)`); c.fillStyle = e; c.beginPath(); c.arc(q.x, q.y, q.s, 0, TAU); c.fill(); if (k.z > 0.65) { c.strokeStyle = `hsla(204,30%,${Math.min(95, l + 26)}%,.55)`; c.lineWidth = 1.5; for (let n = 0; n < 7; n++) { const a = n * 0.9 + q.i; c.beginPath(); c.moveTo(q.x + Math.cos(a) * q.s * 0.9, q.y + Math.sin(a) * q.s * 0.9); c.lineTo(q.x + Math.cos(a) * q.s * 1.22, q.y + Math.sin(a) * q.s * 1.22); c.stroke(); } } }
    }
    c.fillStyle = '#fff'; for (const n of NS) { c.globalAlpha = 0.05 * n[2]; c.fillRect(n[0], n[1], 2, 2); } c.globalAlpha = 1;
    const v = c.createLinearGradient(0, 0, 820, 0); v.addColorStop(0, 'rgba(8,12,18,.85)'); v.addColorStop(1, 'rgba(8,12,18,0)'); c.fillStyle = v; c.fillRect(0, 0, 820, H);
  }} />;
};
