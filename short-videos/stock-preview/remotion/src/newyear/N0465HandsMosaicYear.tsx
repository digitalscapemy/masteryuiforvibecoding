import React from 'react';
import {TAU, useT} from '../lib';
import {along, cl, Cv, ez, fr, lerp, row} from './N0401Kit';

/** 32x15 jam kecil loyang: setiap jarum sejajar dengan garis tengah digit terdekat membentuk 2028; luar digit jarum jadi gelombang; beralih melalui putaran bersih integer. */
const NX = 32, NY = 15, S = 59, OX = (1920 - (NX - 1) * S) / 2, OY = (1080 - (NY - 1) * S) / 2;
const TG = (() => { const gs = row('G', '2028', 960, OY + 3 * S, 4 * S, 8 * S, 3 * S), pts = gs.flatMap((g) => along(g.d, 900)); return Array.from({length: NX * NY}, (_, n) => { const x = OX + (n % NX) * S, y = OY + Math.floor(n / NX) * S; let on = false; const d = [0, 0, 0, 0]; for (const [a, b] of pts) { const u = a - x, v = b - y, q = Math.hypot(u, v); if (q < S * 0.56) { on = true; if (q > S * 0.3) { const k = Math.abs(u) > Math.abs(v) ? (u > 0 ? 0 : 2) : v > 0 ? 1 : 3; d[k]++; } } } const dirs = [0, 1, 2, 3].filter((k) => d[k] > 0).map((k) => (k * TAU) / 4); return {x, y, on, a: dirs[0] ?? 0, b: dirs[1] ?? dirs[0] ?? 0, c: dirs[2]}; }); })();
export const N0465HandsMosaicYear: React.FC = () => {
  const t = fr(useT() + 0.58);
  return <Cv draw={(c) => {
    const g = c.createRadialGradient(960, 480, 100, 960, 540, 1150); g.addColorStop(0, '#22407a'); g.addColorStop(0.6, '#132852'); g.addColorStop(1, '#0a1733'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
    for (const q of TG) { const dl = (q.x / 1920) * 0.1, k = ez(t, 0.08 + dl, 0.3 + dl) * (1 - ez(t, 0.78 + dl, 0.96 + dl * 0.3)), ph = 0.7 * Math.sin(q.x * 0.004 + TAU * t) + 0.7 * Math.cos(q.y * 0.006 - TAU * t) + TAU * t, r = S * 0.45;
      c.fillStyle = 'rgba(4,10,28,.5)'; c.beginPath(); c.arc(q.x + 3, q.y + 5, r, 0, TAU); c.fill(); const lit = q.on ? k : 0; c.fillStyle = lit > 0.02 ? `rgb(${lerp(26, 250, lit)},${lerp(48, 240, lit)},${lerp(92, 214, lit)})` : '#1a305c'; c.beginPath(); c.arc(q.x, q.y, r, 0, TAU); c.fill(); c.strokeStyle = '#c99a4a'; c.lineWidth = 2; c.stroke();
      const wa = ph, wb = ph + Math.PI, near = (w: number, d: number) => d + TAU * Math.round((w - d) / TAU), ta = q.on ? q.a : Math.PI * 0.75, tb = q.on ? q.b : Math.PI * 0.75, ko = q.on ? k : 0, A = lerp(wa, near(wa, ta), ko), B = lerp(wb, near(wb, tb), ko);
      const hand = (a: number, w: number, col: string) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(q.x, q.y); c.lineTo(q.x + r * 0.86 * Math.cos(a), q.y + r * 0.86 * Math.sin(a)); c.stroke(); };
      const col = lit > 0.5 ? '#c8431f' : !q.on && k > 0.02 ? `rgba(242,208,138,${1 - 0.6 * k})` : '#f2d08a', w = lerp(5, q.on ? 15 : 4, k); hand(A, w, col); hand(B, w, col); if (q.on && q.c !== undefined && k > 0.5) { c.globalAlpha = cl((k - 0.5) * 2); hand(q.c, w, col); c.globalAlpha = 1; }
      c.fillStyle = lit > 0.5 ? '#8a2a10' : '#c99a4a'; c.beginPath(); c.arc(q.x, q.y, 4, 0, TAU); c.fill(); }
  }} />;
};
