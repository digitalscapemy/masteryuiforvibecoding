import React from 'react';
import {TAU, useT} from '../lib';
import {Cv, fr} from './N0401Kit';

/** Jam Droste: pita muka jam melilit spiral logaritma; faktor skala satu lilitan = K; zum + putaran menggerakkan pita tepat satu lilitan dalam 10 s. */
const K = 2.35, CX = 1060, CY = 540;
export const N0492SpiralDroste: React.FC = () => {
  const t = useT(), B = Math.log(K) / TAU;
  return <Cv draw={(c) => {
    c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, 1920, 1080); const P = (r: number, a: number) => { const q = r * Math.exp(B * a); return [CX + q * Math.cos(a), CY + q * Math.sin(a)]; };
    const INK = '#1d2f6b', a0 = -TAU * 4, a1 = TAU * 2.3, sh = t * TAU, st = TAU / 120; // semua sudut bergerak sh; kandungan berkala setiap TAU/12
    const band = (r0: number, r1: number, f: (i: number) => string | null, n: number, s: number) => { const d = TAU / n, off = fr((sh * 1) / d) * d; for (let i = Math.floor(a0 / d); i < a1 / d; i++) { const col = f((((i - Math.floor(sh / d)) % s) + s) % s); if (!col) continue; const b = i * d + off; c.fillStyle = col; c.beginPath(); const m = Math.max(2, Math.ceil(d / st)); for (let k = 0; k <= m; k++) { const [x, y] = P(r0, b + (d * 1.02 * k) / m); c.lineTo(x, y); } for (let k = m; k >= 0; k--) { const [x, y] = P(r1, b + (d * 1.02 * k) / m); c.lineTo(x, y); } c.fill(); } };
    const R = 150; band(R, R * K, (i) => ['#fffaf0', '#fbf3e2'][i % 2], 12, 2); band(R * 1.0, R * 1.07, () => INK, 60, 1); band(R * K * 0.9, R * K * 0.96, (i) => (i % 2 ? '#d9a441' : '#e9c478'), 48, 2); band(R * K * 0.955, R * K * 1.003, () => '#b8442f', 60, 1);
    // penanda jam
    const d = TAU / 12, off = fr(sh / d) * d, base = Math.floor(sh / d); for (let i = Math.floor(a0 / d); i < a1 / d; i++) { const id = (((i - base) % 12) + 12) % 12, b = i * d + off, s = Math.exp(B * b), [x, y] = P(R * K * 0.78, b), big = id % 3 === 0; c.save(); c.translate(x, y); c.rotate(b + Math.PI / 2 + Math.atan(B)); c.scale(s, s); c.fillStyle = id === 0 ? '#b8442f' : INK; if (big) { c.beginPath(); c.moveTo(0, -34); c.lineTo(15, 0); c.lineTo(0, 44); c.lineTo(-15, 0); c.fill(); } else { c.beginPath(); c.roundRect(-5, -24, 10, 46, 5); c.fill(); } c.restore(); }
    const dm = TAU / 60, om = fr(sh / dm) * dm; c.fillStyle = INK; for (let i = Math.floor(a0 / dm); i < a1 / dm; i++) { const b = i * dm + om, s = Math.exp(B * b), [x, y] = P(R * K * 0.865, b); c.beginPath(); c.arc(x, y, 3.4 * s, 0, TAU); c.fill(); }
    // jarum melilit sepanjang pita (3 setiap lilitan)
    for (let k = -5; k < 3; k++) for (const [o, w, l, col] of [[0.9, 15, 0.52, INK], [2.9, 10, 0.72, INK], [4.6, 4, 0.8, '#b8442f']] as [number, number, number, string][]) { const b = k * TAU + o + sh; if (b < a0 || b > a1) continue; const r0 = R * 1.1; c.strokeStyle = col; c.lineCap = 'round'; for (let q = 0; q < 14; q++) { const [x0, y0] = P(r0 * (1 + (l * 1.2 * q) / 14), b + (q / 14) * 0.4), [x1, y1] = P(r0 * (1 + (l * 1.2 * (q + 1)) / 14), b + ((q + 1) / 14) * 0.4); c.lineWidth = w * Math.exp(B * b) * (1 - 0.6 * (q / 14)); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); } const [x, y] = P(r0, b); c.fillStyle = '#d9a441'; c.beginPath(); c.arc(x, y, (w + 5) * Math.exp(B * b), 0, TAU); c.fill(); }
    c.strokeStyle = 'rgba(29,47,107,.25)'; c.lineWidth = 3; c.beginPath(); for (let a = a0; a < a1; a += st) { const [x, y] = P(R * 1.075, a); c.lineTo(x, y); } c.stroke();
    const g = c.createRadialGradient(CX, CY, 260, CX, CY, 1250); g.addColorStop(0, 'rgba(80,50,10,0)'); g.addColorStop(1, 'rgba(80,50,10,.34)'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080); const h = c.createRadialGradient(CX, CY, 0, CX, CY, 130); h.addColorStop(0, 'rgba(29,47,107,.55)'); h.addColorStop(1, 'rgba(29,47,107,0)'); c.fillStyle = h; c.fillRect(CX - 130, CY - 130, 260, 260);
  }} />;
};
