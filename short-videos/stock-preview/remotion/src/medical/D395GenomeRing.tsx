import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Seni data (canvas): carta genom bulat; cincin segmen, bar, titik dan reben penghubung; cincin berputar berlawanan. */
const r = mulberry32(395), CX = 960, CY = 540, N = 24;
const SG = (() => { const w = Array.from({length: N}, () => 0.6 + r()), s = w.reduce((a, b) => a + b, 0); let a = 0; return w.map((v, i) => { const l = (v / s) * (TAU - N * 0.026), o = {a, b: a + l, h: (i / N) * 360}; a += l + 0.026; return o; }); })();
const inS = (q: number) => { const s = SG[Math.floor(r() * N)]; void q; return {a: s.a + r() * (s.b - s.a), h: s.h}; };
const LK = Array.from({length: 70}, () => { const p = inS(0), q = inS(1); return {p, q, w: 0.006 + r() * 0.03, o: r(), k: 1 + Math.floor(r() * 2)}; });
const BAR = SG.flatMap((s) => { const n = Math.floor((s.b - s.a) / 0.0165); return Array.from({length: n}, (_, i) => ({a: s.a + ((i + 0.5) / n) * (s.b - s.a), v: 0.2 + 0.8 * Math.abs(Math.sin(i * 0.4 + s.h)) * r(), h: s.h, p: r()})); });
const DT = Array.from({length: 620}, () => { const q = inS(0); return {...q, d: r(), s: 1.2 + r() * 2.6, p: r()}; });

export const D395GenomeRing: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.globalAlpha = 1; const b = g.createRadialGradient(CX, CY, 0, CX, CY, 1100); b.addColorStop(0, '#15182a'); b.addColorStop(0.5, '#0b0c16'); b.addColorStop(1, '#040409'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    // cincin hiasan jauh ke tepi (bucu lebar)
    for (let k = 0; k < 7; k++) { g.strokeStyle = `hsla(${200 + k * 24},70%,65%,${0.16 - k * 0.015})`; g.lineWidth = 2; g.setLineDash([3 + k * 4, 14 + k * 3]); g.lineDashOffset = (k % 2 ? 1 : -1) * t * (17 + k * 7) * 4; g.beginPath(); g.arc(CX, CY, 560 + k * 74, 0, TAU); g.stroke(); } g.setLineDash([]);
    g.save(); g.translate(CX, CY); g.rotate(TAU * t); const P = (a: number, R: number) => [Math.cos(a) * R, Math.sin(a) * R];
    // reben
    LK.forEach((l) => { const e = 0.5 + 0.5 * Math.sin(TAU * (t * l.k + l.o)), R = 262, a = P(l.p.a - l.w, R), a2 = P(l.p.a + l.w, R), c = P(l.q.a - l.w, R), c2 = P(l.q.a + l.w, R), G = g.createLinearGradient(a[0], a[1], c[0], c[1]); G.addColorStop(0, `hsla(${l.p.h},90%,62%,${0.12 + 0.5 * e})`); G.addColorStop(1, `hsla(${l.q.h},90%,62%,${0.12 + 0.5 * e})`); g.fillStyle = G; g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo(0, 0, c2[0], c2[1]); g.lineTo(c[0], c[1]); g.quadraticCurveTo(0, 0, a2[0], a2[1]); g.closePath(); g.fill();
      const q = (t * 2 + l.o) % 1, m = 1 - q, x = m * m * P(l.p.a, R)[0] + q * q * P(l.q.a, R)[0], y = m * m * P(l.p.a, R)[1] + q * q * P(l.q.a, R)[1]; g.globalAlpha = Math.sin(Math.PI * q) * 0.9; g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill(); g.globalAlpha = 1; });
    SG.forEach((s) => { g.lineWidth = 15; g.strokeStyle = `hsl(${s.h},85%,60%)`; g.beginPath(); g.arc(0, 0, 278, s.a, s.b); g.stroke(); }); g.restore();
    // cincin titik berputar berlawanan
    g.save(); g.translate(CX, CY); g.rotate(-TAU * t); DT.forEach((d) => { const R = 300 + d.d * 52, p = P(d.a, R); g.globalAlpha = 0.4 + 0.6 * Math.max(0, Math.sin(TAU * (t * 3 + d.p))); g.fillStyle = `hsl(${d.h},90%,70%)`; g.beginPath(); g.arc(p[0], p[1], d.s, 0, TAU); g.fill(); }); g.globalAlpha = 1; g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 1.5; [296, 326, 356].forEach((R) => { g.beginPath(); g.arc(0, 0, R, 0, TAU); g.stroke(); }); g.restore();
    // bar luar + jalur sitogenetik
    g.save(); g.translate(CX, CY); g.rotate(TAU * t); BAR.forEach((d) => { const v = d.v * (0.62 + 0.38 * Math.sin(TAU * (t * 2 + d.p))), a = P(d.a, 370), c = P(d.a, 370 + 66 * Math.max(0.05, v)); g.strokeStyle = `hsl(${d.h},88%,${56 + 18 * v}%)`; g.lineWidth = 4.2; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(c[0], c[1]); g.stroke(); });
    SG.forEach((s, i) => { g.lineWidth = 25; g.strokeStyle = `hsl(${s.h},45%,24%)`; g.beginPath(); g.arc(0, 0, 464, s.a, s.b); g.stroke(); const n = 5 + (i % 4); for (let k = 0; k < n; k++) { const x = s.a + ((k + 0.3) / n) * (s.b - s.a), w = ((s.b - s.a) / n) * (0.25 + 0.4 * Math.abs(Math.sin(k * 3 + i))); g.strokeStyle = `hsl(${s.h},85%,${k % 2 ? 72 : 52}%)`; g.beginPath(); g.arc(0, 0, 464, x, x + w); g.stroke(); } g.lineWidth = 3; g.strokeStyle = `hsl(${s.h},90%,75%)`; g.beginPath(); g.arc(0, 0, 484, s.a, s.b); g.stroke(); }); g.restore();
    // penuding imbasan
    const q = -TAU * t * 2 - 1.2, a = P(q, 494), h = g.createRadialGradient(CX + a[0], CY + a[1], 0, CX + a[0], CY + a[1], 46); h.addColorStop(0, 'rgba(255,255,255,.9)'); h.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = h; g.fillRect(CX + a[0] - 46, CY + a[1] - 46, 92, 92);
    const c = g.createRadialGradient(CX, CY, 0, CX, CY, 90); c.addColorStop(0, 'rgba(255,255,255,.2)'); c.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = c; g.fillRect(CX - 90, CY - 90, 180, 180);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
