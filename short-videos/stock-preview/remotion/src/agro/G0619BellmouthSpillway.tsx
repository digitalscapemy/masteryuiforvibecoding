import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas radial: air takungan melimpah bibir bulat dan jatuh ke lubang hitam. */
const r = mulberry32(90), CX = 1130, CY = 560, RO = 330;
const SL = R(1500, () => ({a: r() * TAU, p: r(), k: 2 + Math.floor(r() * 2), w: 1 + r() * 4, c: r(), o: 0.3 + r() * 0.7})), RP = R(900, () => ({a: r() * TAU, q: r(), p: r(), w: 1 + r() * 2.4, l: 0.02 + r() * 0.07}));
export const G0619BellmouthSpillway: React.FC = () => {
  const t = useT();
  return <Cv d={(c) => {
    const g = c.createRadialGradient(CX, CY, RO, CX, CY, 1350); g.addColorStop(0, '#2b8a8c'); g.addColorStop(0.3, '#12606a'); g.addColorStop(1, '#062a35'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.lineCap = 'round';
    // permukaan tasik mengalir ke dalam
    for (const p of RP) { const u = fr(t + p.p), d = RO + 30 + 1250 * (1 - u) ** 1.5 * (0.35 + 0.65 * p.q), a = p.a + 0.28 * u * u, e = Math.min(1, u * 5) * Math.min(1, (1 - u) * 6); c.globalAlpha = 0.34 * e; c.strokeStyle = p.q > 0.5 ? '#7fd0cc' : '#03202a'; c.lineWidth = p.w * (1.6 + 2 * u); c.beginPath(); c.ellipse(CX, CY, d, d * 0.985, 0, a, a + p.l * (1.6 - u)); c.stroke(); }
    for (let i = 0; i < 9; i++) { const u = fr(t * 2 + i / 9), d = RO + 20 + 620 * (1 - u); c.globalAlpha = 0.2 * hp(u); c.strokeStyle = '#a8ece4'; c.lineWidth = 3 + 7 * u; c.beginPath(); for (let k = 0; k <= 120; k++) { const a = (k / 120) * TAU, q = d + 7 * Math.sin(a * 9 + i * 2 + TAU * t) + 4 * Math.sin(a * 17 - TAU * t); k ? c.lineTo(CX + Math.cos(a) * q, CY + Math.sin(a) * q) : c.moveTo(CX + Math.cos(a) * q, CY + Math.sin(a) * q); } c.stroke(); }
    c.globalAlpha = 1;
    // corong
    const f = c.createRadialGradient(CX - 30, CY - 40, 40, CX, CY, RO + 26); f.addColorStop(0, '#000305'); f.addColorStop(0.3, '#02141a'); f.addColorStop(0.62, '#0f4f58'); f.addColorStop(0.9, '#8fd4cf'); f.addColorStop(1, '#2b8a8c'); c.fillStyle = f; c.beginPath(); c.arc(CX, CY, RO + 26, 0, TAU); c.fill();
    // gelang konkrit bawah air
    c.strokeStyle = 'rgba(225,240,232,.5)'; c.lineWidth = 16; c.beginPath(); c.arc(CX, CY, RO + 4, 0, TAU); c.stroke();
    for (const s of SL) { const u = fr(t * s.k + s.p), v = u * u * (0.55 + 0.45 * u), d = mix(RO + 18, 96, v), d2 = mix(RO + 18, 96, Math.max(0, (u - 0.035) ** 2 * (0.55 + 0.45 * u))) + 6, a = s.a + 0.1 * u; c.globalAlpha = s.o * Math.min(1, u * 6) * (1 - v) ** 1.1; c.strokeStyle = s.c > 0.35 ? '#ffffff' : '#9fe3de'; c.lineWidth = s.w * (1.35 - v); c.beginPath(); c.moveTo(CX + Math.cos(a - 0.012) * d2, CY + Math.sin(a - 0.012) * d2); c.lineTo(CX + Math.cos(a) * d, CY + Math.sin(a) * d); c.stroke(); }
    c.globalAlpha = 1;
    const h = c.createRadialGradient(CX, CY, 40, CX, CY, 190); h.addColorStop(0, '#000304'); h.addColorStop(0.55, 'rgba(0,6,8,.92)'); h.addColorStop(1, 'rgba(0,10,12,0)'); c.fillStyle = h; c.beginPath(); c.arc(CX, CY, 190, 0, TAU); c.fill();
    // sirip antipusar
    for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + 0.2; c.save(); c.translate(CX + Math.cos(a) * (RO + 22), CY + Math.sin(a) * (RO + 22)); c.rotate(a); c.fillStyle = 'rgba(2,20,26,.5)'; c.fillRect(-50, -4, 124, 30); c.fillStyle = '#d5d8cc'; c.fillRect(-58, -12, 120, 24); c.fillStyle = '#f4f3e6'; c.fillRect(-58, -12, 120, 8); c.restore(); for (let k = 0; k < 3; k++) { const u = fr(t * 4 + k / 3 + i * 0.13); c.globalAlpha = 0.6 * (1 - u); c.strokeStyle = '#fff'; c.lineWidth = 4; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(CX + Math.cos(a) * (RO + 84), CY + Math.sin(a) * (RO + 84)); c.lineTo(CX + Math.cos(a + s * 0.09 * (0.4 + u)) * (RO + 74 - 100 * u), CY + Math.sin(a + s * 0.09 * (0.4 + u)) * (RO + 74 - 100 * u)); c.stroke(); } } c.globalAlpha = 1; }
    const v = c.createRadialGradient(CX, CY, 500, CX, CY, 1400); v.addColorStop(0, 'rgba(0,14,20,0)'); v.addColorStop(1, 'rgba(0,14,20,.6)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  }} />;
};
