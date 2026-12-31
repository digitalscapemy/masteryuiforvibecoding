import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Osiloskop bulat fosfor hijau: titik cahaya melukis gelung vektor jantung (P, QRS, T) dengan ekor memudar. */
const gs = (u: number, c: number, w: number) => { let d = (((u - c) % 1) + 1.5) % 1 - 0.5; return Math.exp(-((d / w) ** 2)); };
const vec = (u: number, k: number) => { // laluan tertutup: gelung P kecil, QRS besar, T sederhana
  const m = 1 + 0.06 * Math.sin(TAU * k);
  return [m * (62 * gs(u, 0.16, 0.05) - 60 * gs(u, 0.375, 0.02) + 330 * gs(u, 0.425, 0.034) - 130 * gs(u, 0.48, 0.022) + 150 * gs(u, 0.7, 0.075)), m * (46 * gs(u, 0.18, 0.045) - 46 * gs(u, 0.38, 0.02) + 250 * gs(u, 0.445, 0.032) - 170 * gs(u, 0.4, 0.016) + 62 * gs(u, 0.73, 0.062))];
};
export const D139VectorLoop: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    let q: CanvasGradient = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#2b3130'); q.addColorStop(0.5, '#1b201f'); q.addColorStop(1, '#0d100f'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 5) { g.fillStyle = y % 10 ? 'rgba(255,255,255,0.012)' : 'rgba(0,0,0,0.09)'; g.fillRect(0, y, W, 2); }
    const CX = 1290, CY = 530, RD = 430;
    for (const [r, a, b] of [[RD + 66, '#4a5452', '#0c0f0e'], [RD + 44, '#0a0c0b', '#57625f'], [RD + 22, '#39423f', '#101312']] as [number, string, string][]) { q = g.createLinearGradient(CX - r, CY - r, CX + r, CY + r); q.addColorStop(0, a); q.addColorStop(1, b); g.fillStyle = q; g.beginPath(); g.arc(CX, CY, r, 0, TAU); g.fill(); }
    q = g.createRadialGradient(CX, CY, 30, CX, CY, RD); q.addColorStop(0, '#0d3a28'); q.addColorStop(0.7, '#072217'); q.addColorStop(1, '#020b07'); g.fillStyle = q; g.beginPath(); g.arc(CX, CY, RD, 0, TAU); g.fill();
    g.save(); g.beginPath(); g.arc(CX, CY, RD, 0, TAU); g.clip();
    g.strokeStyle = 'rgba(110,230,160,0.16)'; g.lineWidth = 1.6; g.beginPath(); for (let i = -5; i <= 5; i++) { g.moveTo(CX + i * 80, CY - RD); g.lineTo(CX + i * 80, CY + RD); g.moveTo(CX - RD, CY + i * 80); g.lineTo(CX + RD, CY + i * 80); } g.stroke();
    g.strokeStyle = 'rgba(130,245,180,0.3)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(CX - RD, CY); g.lineTo(CX + RD, CY); g.moveTo(CX, CY - RD); g.lineTo(CX, CY + RD); for (let i = -26; i <= 26; i++) { g.moveTo(CX + i * 16, CY - 6); g.lineTo(CX + i * 16, CY + 6); g.moveTo(CX - 6, CY + i * 16); g.lineTo(CX + 6, CY + i * 16); } g.stroke();
    for (const r of [140, 280]) { g.beginPath(); g.arc(CX, CY, r, 0, TAU); g.setLineDash([6, 12]); g.stroke(); g.setLineDash([]); }
    const OX = CX - 90, OY = CY - 60, B = 5, head = t * B, S = 900, tail = 1.7;
    for (const [w, a, c] of [[26, 0.05, '60,255,140'], [12, 0.16, '80,255,150'], [4.4, 0.95, '190,255,210']] as [number, number, string][]) for (let i = 0; i < S; i++) { const f = i / S, h = head - (1 - f) * tail, h2 = h + tail / S, k = (x: number) => ((Math.floor(((x % B) + B) % B)) / B); const [x1, y1] = vec(h, k(h)), [x2, y2] = vec(h2, k(h)); const o = f ** 2.6; if (o < 0.01) continue; g.strokeStyle = `rgba(${c},${a * o})`; g.lineWidth = w; g.beginPath(); g.moveTo(OX + x1, OY + y1); g.lineTo(OX + x2, OY + y2); g.stroke(); }
    const [hx, hy] = vec(head, Math.floor(head % B) / B); q = g.createRadialGradient(OX + hx, OY + hy, 0, OX + hx, OY + hy, 90); q.addColorStop(0, 'rgba(245,255,248,1)'); q.addColorStop(0.09, 'rgba(180,255,205,0.9)'); q.addColorStop(0.35, 'rgba(70,255,150,0.25)'); q.addColorStop(1, 'rgba(70,255,150,0)'); g.fillStyle = q; g.fillRect(OX + hx - 90, OY + hy - 90, 180, 180);
    // garis sapu lembut
    g.save(); g.translate(CX, CY); q = g.createRadialGradient(-150, -190, 10, 0, 0, RD); q.addColorStop(0, 'rgba(255,255,255,0.13)'); q.addColorStop(0.5, 'rgba(255,255,255,0.025)'); q.addColorStop(1, 'rgba(0,0,0,0.5)'); g.fillStyle = q; g.beginPath(); g.arc(0, 0, RD, 0, TAU); g.fill(); g.restore();
    g.fillStyle = 'rgba(255,255,255,0.06)'; g.beginPath(); g.ellipse(CX - 170, CY - 230, 190, 90, -0.68, 0, TAU); g.fill(); g.restore();
    for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + (i * Math.PI) / 2, x = CX + Math.cos(a) * (RD + 45), y = CY + Math.sin(a) * (RD + 45); g.fillStyle = '#7c8784'; g.beginPath(); g.arc(x, y, 13, 0, TAU); g.fill(); g.strokeStyle = '#1b201f'; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 8, y - 5); g.lineTo(x + 8, y + 5); g.stroke(); }
    // tombol kiri bawah
    [[190, 880, 58], [350, 880, 58], [510, 880, 42]].forEach(([x, y, r], i) => { q = g.createRadialGradient(x - r * 0.3, y - r * 0.4, 4, x, y, r * 1.1); q.addColorStop(0, '#6f7a77'); q.addColorStop(0.6, '#343c3a'); q.addColorStop(1, '#141817'); g.fillStyle = 'rgba(0,0,0,0.5)'; g.beginPath(); g.arc(x + 6, y + 10, r + 4, 0, TAU); g.fill(); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); const a = -2.2 + i * 1.3 + 0.16 * Math.sin(TAU * (t + i / 3)); g.strokeStyle = '#b9ffd2'; g.lineWidth = 6; g.beginPath(); g.moveTo(x + Math.cos(a) * r * 0.35, y + Math.sin(a) * r * 0.35); g.lineTo(x + Math.cos(a) * r * 0.82, y + Math.sin(a) * r * 0.82); g.stroke(); for (let k = 0; k < 11; k++) { const b = Math.PI * 0.78 + (k / 10) * Math.PI * 1.44; g.strokeStyle = 'rgba(200,215,210,0.45)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + Math.cos(b) * (r + 13), y + Math.sin(b) * (r + 13)); g.lineTo(x + Math.cos(b) * (r + 22), y + Math.sin(b) * (r + 22)); g.stroke(); } });
    const pl = gs(head, 0.43, 0.07); q = g.createRadialGradient(650, 880, 0, 650, 880, 60); q.addColorStop(0, `rgba(120,255,170,${0.35 + 0.65 * pl})`); q.addColorStop(0.3, `rgba(60,230,130,${0.2 + 0.4 * pl})`); q.addColorStop(1, 'rgba(60,230,130,0)'); g.fillStyle = q; g.fillRect(590, 820, 120, 120); g.fillStyle = pl > 0.4 ? '#e6fff0' : '#3c8f62'; g.beginPath(); g.arc(650, 880, 12, 0, TAU); g.fill();
  }, [t]);
  return <AbsoluteFill style={{background: '#1b201f'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
