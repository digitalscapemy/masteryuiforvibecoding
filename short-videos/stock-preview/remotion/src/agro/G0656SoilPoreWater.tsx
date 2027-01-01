import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas: agregat tanah bulat berlapis; air cyan mengalir menerusi liang, meniskus bercahaya. */
const r = mulberry32(66);
const AG: {x: number; y: number; s: number; n: number; a: number; c: number}[] = []; for (let k = 0; k < 2600 && AG.length < 92; k++) { const s = 46 + r() * 96 * (k < 300 ? 1 : 0.5), x = r() * (W + 160) - 80, y = r() * (H + 160) - 80; if (AG.every((g) => Math.hypot(g.x - x, g.y - y) > g.s + s + 17)) AG.push({x, y, s, n: r() * 9, a: r() * TAU, c: r()}); }
const FLW = R(260, () => ({x: r() * W, p: r(), k: 1 + Math.floor(r() * 2), s: 2 + r() * 3.6, w: r()}));
const shp = (g: typeof AG[0], q: number) => R(26, (i) => { const a = (i / 26) * TAU, m = g.s * q * (1 + 0.1 * Math.sin(3 * a + g.n) + 0.07 * Math.sin(5 * a + g.n * 2)); return [g.x + Math.cos(a) * m, g.y + Math.sin(a) * m]; });
export const G0656SoilPoreWater: React.FC = () => {
  const t = useT();
  return <Cv d={(c) => {
    const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0f6f8c'); g.addColorStop(0.5, '#1798b4'); g.addColorStop(1, '#0b5474'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 26; i++) { c.strokeStyle = i % 2 ? 'rgba(160,240,250,.16)' : 'rgba(4,50,80,.2)'; c.lineWidth = 26; c.beginPath(); for (let x = -20; x <= W + 20; x += 40) { const y = -60 + i * 46 + 26 * Math.sin(x / 170 + i + TAU * t) + 12 * Math.sin(x / 70 - TAU * t); x < 0 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); }
    const P = (q: number[][]) => { c.beginPath(); q.forEach((v, i) => { const w = q[(i + 1) % q.length], m = [(v[0] + w[0]) / 2, (v[1] + w[1]) / 2]; if (!i) { const l = q[q.length - 1]; c.moveTo((l[0] + v[0]) / 2, (l[1] + v[1]) / 2); } c.quadraticCurveTo(v[0], v[1], m[0], m[1]); }); c.closePath(); };
    // zarah air turun, terpesong oleh agregat
    c.lineCap = 'round'; for (const f of FLW) { const u = fr(t * f.k + f.p); let x = f.x + 40 * Math.sin(u * 9 + f.w * 6), y = -40 + (H + 80) * u; for (const a of AG) { const dx = x - a.x, dy = y - a.y, d = Math.hypot(dx, dy) || 1, m = a.s * 1.12 + 8; if (d < m) { x = a.x + (dx / d) * m; y = a.y + (dy / d) * m; } } c.globalAlpha = 0.9 * hp(u); c.fillStyle = f.w > 0.6 ? '#ffffff' : '#a9f2fa'; c.beginPath(); c.arc(x, y, f.s, 0, TAU); c.fill(); } c.globalAlpha = 1;
    for (const a of AG) { c.fillStyle = 'rgba(190,250,255,.5)'; P(shp(a, 1.115 + 0.022 * Math.sin(TAU * (t * 2 + a.n)))); c.fill(); c.fillStyle = 'rgba(3,40,60,.5)'; c.save(); c.translate(7, 11); P(shp(a, 1.03)); c.fill(); c.restore(); const q = c.createRadialGradient(a.x - a.s * 0.35, a.y - a.s * 0.4, a.s * 0.1, a.x, a.y, a.s * 1.1); const l = 34 + a.c * 14; q.addColorStop(0, `hsl(27,48%,${l + 20}%)`); q.addColorStop(0.55, `hsl(23,50%,${l}%)`); q.addColorStop(1, `hsl(18,52%,${l - 17}%)`); c.fillStyle = q; P(shp(a, 1)); c.fill(); c.save(); P(shp(a, 1)); c.clip(); const n = Math.round(a.s / 3.4); for (let i = 0; i < n; i++) { const an = i * 2.4 + a.a, m = Math.sqrt(i / n) * a.s * 0.95, s = 5 + ((i * 7) % 9) * 1.5; c.fillStyle = ['#d9a66b', '#4a2a18', '#8a5a34', '#f0d3a0'][i % 4]; c.globalAlpha = 0.4; c.beginPath(); c.ellipse(a.x + Math.cos(an) * m, a.y + Math.sin(an) * m, s, s * 0.7, an, 0, TAU); c.fill(); } c.globalAlpha = 1; c.restore(); }
    // gelembung udara di liang
    for (let i = 0; i < 34; i++) { let x = (i * 347) % W, y = (i * 211) % H; for (let k = 0; k < 3; k++) for (const a of AG) { const dx = x - a.x, dy = y - a.y, d = Math.hypot(dx, dy) || 1, m = a.s * 1.08 + 15; if (d < m) { x = a.x + (dx / d) * m; y = a.y + (dy / d) * m; } } const s = (10 + (i % 4) * 4) * (1 + 0.1 * wave(t, 2, i * 0.3)), yy = y + 7 * wave(t, 1, i * 0.17); c.fillStyle = 'rgba(235,255,255,.28)'; c.strokeStyle = '#e9ffff'; c.lineWidth = 3.4; c.beginPath(); c.arc(x, yy, s, 0, TAU); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x - s * 0.34, yy - s * 0.36, s * 0.22, 0, TAU); c.fill(); }
  }} />;
};
