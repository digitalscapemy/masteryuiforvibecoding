import React, {useEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Canvas: sejarah harga di kiri, kemudian kipas ratusan laluan kebarangkalian mekar dari titik "sekarang". */
const NX = 780, NY = 560, ST = 70;
const PA = (() => { const r = mulberry32(31); return Array.from({length: 210}, () => { let v = 0; const dr = (r() - 0.5) * 1.6; const p = [0]; for (let i = 1; i <= ST; i++) { v += (r() - 0.5) * 15 + dr; p.push(v); } return {p, ph: r(), k: r() > 0.6 ? 2 : 1, e: p[ST]}; }).sort((a, b) => Math.abs(b.e) - Math.abs(a.e)); })();
const HI = (() => { const r = mulberry32(8), p: number[] = []; let v = 0; for (let i = 0; i <= 90; i++) { p.push(v); v += (r() - 0.5) * 46 + (i > 55 && i < 72 ? -14 : 1.5); } const e = p[90]; return p.map((x) => x - e); })();
export const W447ForecastFan: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return; const c = cv.getContext('2d', {willReadFrequently: true}); if (!c) return; const K = cv.width / W; c.setTransform(K, 0, 0, K, 0, 0);
    const g = c.createRadialGradient(NX + 300, NY, 60, NX + 200, NY, 1300); g.addColorStop(0, '#12305a'); g.addColorStop(0.5, '#0a1a38'); g.addColorStop(1, '#040a1a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(120,170,230,.10)'; c.lineWidth = 2; c.beginPath(); for (let x = 60; x < W; x += 120) { c.moveTo(x, 90); c.lineTo(x, 990); } for (let y = 90; y <= 990; y += 100) { c.moveTo(60, y); c.lineTo(W - 60, y); } c.stroke();
    const X = (i: number) => NX + (i / ST) * (W - NX - 40), br = 0.86 + 0.14 * wave(t, 1), open = (u: number) => Math.min(1, u * 1.2 + 0.1);
    // jalur kuantil
    for (const [q, al] of [[1.9, 0.07], [1.2, 0.1], [0.62, 0.15]] as const) { c.beginPath(); for (let i = 0; i <= ST; i++) c.lineTo(X(i), NY - q * Math.sqrt(i) * 33 * br + 0.9 * i * wave(t, 1, 0.2) * 0.6); for (let i = ST; i >= 0; i--) c.lineTo(X(i), NY + q * Math.sqrt(i) * 33 * br + 0.9 * i * wave(t, 1, 0.2) * 0.6); c.closePath(); c.fillStyle = `rgba(70,190,255,${al})`; c.fill(); }
    for (const w of PA) { const e = Math.min(1, Math.abs(w.e) / 190), dn = w.e > 0; c.beginPath(); for (let i = 0; i <= ST; i++) c.lineTo(X(i), NY + w.p[i] * br * 1.55 + wave(t, w.k, w.ph + i / 60) * i * 0.16 + 0.55 * i * wave(t, 1, 0.2)); const col = e > 0.45 ? (dn ? [255, 116, 72] : [255, 190, 92]) : [98, 214, 255]; c.strokeStyle = `rgba(${col.join(',')},${0.1 + 0.18 * (1 - e) + 0.1 * e})`; c.lineWidth = 2; c.stroke(); void open; }
    // denyut bergerak sepanjang laluan
    PA.forEach((w, n) => { if (n % 3) return; const u = (t * w.k + w.ph) % 1, i = u * ST, j = Math.floor(i), f = i - j, v = w.p[j] + ((w.p[Math.min(ST, j + 1)] ?? 0) - w.p[j]) * f, x = X(i), y = NY + v * br * 1.55 + wave(t, w.k, w.ph + i / 60) * i * 0.16 + 0.55 * i * wave(t, 1, 0.2), a = Math.sin(Math.PI * u); const e = Math.abs(w.e) / 190 > 0.45; c.fillStyle = e ? `rgba(255,180,100,${a})` : `rgba(190,244,255,${a})`; c.beginPath(); c.arc(x, y, 5, 0, TAU); c.fill(); c.fillStyle = e ? `rgba(255,140,70,${a * 0.2})` : `rgba(90,210,255,${a * 0.2})`; c.beginPath(); c.arc(x, y, 14, 0, TAU); c.fill(); });
    // median
    c.setLineDash([22, 16]); c.lineDashOffset = -38 * 6 * t; c.beginPath(); for (let i = 0; i <= ST; i++) c.lineTo(X(i), NY + 0.55 * i * wave(t, 1, 0.2)); c.strokeStyle = '#fff'; c.lineWidth = 5; c.stroke(); c.setLineDash([]);
    // sejarah
    const hx = (i: number) => 60 + (i / 90) * (NX - 60); c.beginPath(); HI.forEach((v, i) => c.lineTo(hx(i), NY + v)); c.lineTo(NX, 990); c.lineTo(60, 990); c.closePath(); const hg = c.createLinearGradient(0, 300, 0, 990); hg.addColorStop(0, 'rgba(90,200,255,.28)'); hg.addColorStop(1, 'rgba(90,200,255,0)'); c.fillStyle = hg; c.fill();
    for (const [w, cl] of [[20, 'rgba(80,200,255,.14)'], [10, 'rgba(110,220,255,.3)'], [5, '#e6fbff']] as const) { c.beginPath(); HI.forEach((v, i) => c.lineTo(hx(i), NY + v)); c.lineWidth = w; c.lineJoin = 'round'; c.strokeStyle = cl; c.stroke(); }
    const s = (t * 2) % 1, si = s * 90, sj = Math.floor(si), sv = HI[sj] + ((HI[Math.min(90, sj + 1)]) - HI[sj]) * (si - sj); c.fillStyle = `rgba(255,255,255,${Math.sin(Math.PI * s)})`; c.beginPath(); c.arc(hx(si), NY + sv, 9, 0, TAU); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; c.setLineDash([6, 12]); c.beginPath(); c.moveTo(NX, 90); c.lineTo(NX, 990); c.stroke(); c.setLineDash([]);
    for (let k = 0; k < 3; k++) { const u = (t * 3 + k / 3) % 1; c.strokeStyle = `rgba(255,176,80,${1 - u})`; c.lineWidth = 5 * (1 - u) + 1; c.beginPath(); c.arc(NX, NY, 16 + u * 80, 0, TAU); c.stroke(); } c.fillStyle = '#ffb050'; c.beginPath(); c.arc(NX, NY, 17, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(NX, NY, 8, 0, TAU); c.fill();
  }, [t]);
  return <AbsoluteFill style={{background: '#040a1a'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
