import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dua AI bertembung: arus biru dan jingga berpusar masuk bertentangan, garis pertembungan memercik di tengah. */
const PT = (() => { const r = mulberry32(21); return Array.from({length: 3400}, (_, i) => ({s: i % 2, u: r(), j: (r() + r() + r() - 1.5) / 1.5, z: 0.6 + r() ** 2 * 2.6, k: 1 + Math.floor(r() * 2), p: r()})); })();
const SPK = (() => { const r = mulberry32(3); return Array.from({length: 130}, () => ({a: r() * TAU, l: 90 + r() * 330, p: r(), k: 3 + Math.floor(r() * 4), c: r() > 0.5})); })();
export const Y456AiDuelVortex: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalCompositeOperation = 'source-over';
    c.fillStyle = '#05060f'; c.fillRect(0, 0, W, H); const CX = 960, CY = 540, push = 40 * wave(t, 2);
    [['30,110,255', 420], ['255,110,30', 1500]].forEach(([col, x]) => { const g = c.createRadialGradient(+x, CY, 0, +x, CY, 900); g.addColorStop(0, `rgba(${col},.34)`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(0, 0, W, H); });
    c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
    const pos = (q: (typeof PT)[number], u: number) => { const R = 1050 * (1 - u) ** 0.85 + 34, a = (q.s ? Math.PI : 0) + 2.3 * u * TAU * 0.62 + 0.5, w = q.j * (26 + 150 * (1 - u)), x = (R + w) * Math.cos(a), y = (R + w) * Math.sin(a) * 0.56 - w * 0.25; return [CX - x + push * u, CY - y]; };
    for (const q of PT) { const u = (q.u + t * q.k) % 1, a = pos(q, u), b = pos(q, Math.max(0, u - 0.012)), o = Math.min(1, u * 5) * Math.min(1, (1 - u) * 6) * (0.35 + 0.5 * (1 - Math.abs(q.j))); if (a[0] < -40 || a[0] > W + 40 || a[1] < -40 || a[1] > H + 40) continue; c.strokeStyle = q.s ? `rgba(255,${120 + Math.round(90 * u)},${40 + Math.round(60 * u)},${o})` : `rgba(${50 + Math.round(80 * u)},${140 + Math.round(70 * u)},255,${o})`; c.lineWidth = q.z; c.beginPath(); c.moveTo(b[0], b[1]); c.lineTo(a[0], a[1]); c.stroke(); }
    // percikan
    const X = CX + push; for (const s of SPK) { const e = (t * s.k + s.p) % 1, r0 = 24 + s.l * e, r1 = r0 + 34 * (1 - e), cx = Math.cos(s.a), sy = Math.sin(s.a) * 0.75; c.strokeStyle = s.c ? `rgba(255,190,110,${(1 - e) * 0.9})` : `rgba(140,200,255,${(1 - e) * 0.9})`; c.lineWidth = 3.4 * (1 - e) + 0.6; c.beginPath(); c.moveTo(X + cx * r0, CY + sy * r0); c.lineTo(X + cx * r1, CY + sy * r1); c.stroke(); }
    [260, 130].forEach((r, i) => { const g = c.createRadialGradient(X, CY, 0, X, CY, r * (1 + 0.08 * wave(t, 7, i * 0.3))); g.addColorStop(0, i ? 'rgba(255,255,255,1)' : 'rgba(255,220,255,.55)'); g.addColorStop(0.3, i ? 'rgba(255,240,230,.7)' : 'rgba(200,140,255,.24)'); g.addColorStop(1, 'rgba(180,120,255,0)'); c.fillStyle = g; c.fillRect(X - 300, CY - 300, 600, 600); });
    // teras setiap AI: poligon berputar
    [[-1, '120,190,255', 6], [1, '255,170,90', 5]].forEach(([s, col, n]) => { const x = X + +s * 96, sp = +s * TAU * t; for (let k = 0; k < 3; k++) { c.strokeStyle = `rgba(${col},${0.95 - k * 0.27})`; c.lineWidth = 6 - k * 1.6; c.beginPath(); for (let i = 0; i <= +n; i++) { const a = (i / +n) * TAU + sp * (k % 2 ? -1 : 1), r = 40 + k * 22; i ? c.lineTo(x + r * Math.cos(a), CY + r * Math.sin(a)) : c.moveTo(x + r * Math.cos(a), CY + r * Math.sin(a)); } c.stroke(); } });
    // kilat pertembungan
    for (let k = 0; k < 3; k++) { const n = Math.floor(t * 30) % 30, r = mulberry32(n * 7 + k); c.strokeStyle = `rgba(245,235,255,${0.8 - k * 0.22})`; c.lineWidth = 4 - k; c.beginPath(); let y = CY - 250; c.moveTo(X + (r() - 0.5) * 60, y); while (y < CY + 250) { y += 22 + r() * 26; c.lineTo(X + (r() - 0.5) * 74 * (1 - Math.abs(y - CY) / 330), y); } c.stroke(); }
    c.globalCompositeOperation = 'source-over';
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
