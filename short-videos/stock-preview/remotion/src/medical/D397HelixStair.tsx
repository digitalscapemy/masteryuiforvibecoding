import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Seni bina top-down (canvas): tangga pilin berkembar menyerupai DNA; anak tangga menuruni tengah tanpa henti (simetri 180°). */
const CX = 760, CY = 540, NS = 30; // anak tangga setiap pusingan setiap helai
const mix = (a: number[], b: number[], u: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * Math.max(0, Math.min(1, u)))).join(',')})`;

export const D397HelixStair: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.globalAlpha = 1; g.lineJoin = 'round';
    // lantai atrium batu
    const b = g.createLinearGradient(0, 0, W, H); b.addColorStop(0, '#f1ebe0'); b.addColorStop(1, '#c9bda8'); g.fillStyle = b; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(140,122,96,.35)'; g.lineWidth = 3; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(1220 + (i % 2) * 0, i * 140 - 20); g.lineTo(W, i * 140 - 20); g.stroke(); for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(1240 + k * 220 + (i % 2) * 110, i * 140 - 20); g.lineTo(1240 + k * 220 + (i % 2) * 110, i * 140 + 120); g.stroke(); } }
    const sh = g.createRadialGradient(CX + 40, CY + 50, 480, CX + 40, CY + 50, 660); sh.addColorStop(0, 'rgba(70,50,26,.6)'); sh.addColorStop(1, 'rgba(70,50,26,0)'); g.fillStyle = sh; g.fillRect(0, 0, W, H);
    g.fillStyle = '#17120c'; g.beginPath(); g.arc(CX, CY, 575, 0, TAU); g.fill();
    // turun: kedalaman s = i + anjakan; jejari mengecut secara geometri
    const TURN = 4.5, tot = Math.round(TURN * NS), mv = t * NS, fl = Math.floor(mv), fr = mv - fl, K = 0.9775, cx = (z: number) => CX + 12 * Math.sin(TAU * t) * (z / tot) * 2, cy = (z: number) => CY + 10 * Math.cos(TAU * t) * (z / tot) * 2;
    for (let i = tot + 1; i >= -1; i--) { const z = i - fr + 1, R = 566 * K ** z, R2 = 566 * K ** (z + 1); if (R < 10) continue; g.globalAlpha = Math.max(0, Math.min(1, (z + 1) / 4)); const id = i + fl, a0 = (id / NS) * TAU, da = TAU / NS, li = Math.exp(-z / 62), Ri = R * 0.43;
      for (const s of [0, 1]) { const a = a0 + s * Math.PI, m = a + da / 2, sun = 0.5 + 0.5 * Math.cos(m - 3.9), X = cx(z), Y = cy(z), L = li * (0.42 + 0.58 * sun);
        // anak tangga (muka atas) + penaik gelap
        g.fillStyle = mix([26, 17, 9], s ? [246, 236, 218] : [233, 196, 138], L); g.beginPath(); g.arc(X, Y, R * 0.965, a, a + da * 1.02); g.arc(X, Y, Ri, a + da * 1.02, a, true); g.closePath(); g.fill();
        g.strokeStyle = mix([12, 8, 4], [120, 92, 54], L); g.lineWidth = Math.max(0.8, 5 * (R / 566)); g.beginPath(); g.moveTo(X + Math.cos(a) * Ri, Y + Math.sin(a) * Ri); g.lineTo(X + Math.cos(a) * R * 0.965, Y + Math.sin(a) * R * 0.965); g.stroke(); g.strokeStyle = mix([40, 26, 12], [255, 248, 232], L); g.lineWidth = Math.max(0.5, 2.4 * (R / 566)); const a2 = a + 0.012; g.beginPath(); g.moveTo(X + Math.cos(a2) * Ri, Y + Math.sin(a2) * Ri); g.lineTo(X + Math.cos(a2) * R * 0.965, Y + Math.sin(a2) * R * 0.965); g.stroke();
        // rel luar & dalam: pita emas/biru
        for (const [rr, w] of [[0.985, 21], [0.43, 15]] as const) { g.strokeStyle = mix([30, 16, 6], s ? [70, 140, 176] : [236, 178, 70], li * (0.4 + 0.75 * sun)); g.lineWidth = w * (R / 566); g.beginPath(); g.arc(X, Y, R * rr, a - 0.004, a + da + 0.006); g.stroke(); g.strokeStyle = mix([60, 40, 20], [255, 246, 214], li * sun * 1.15); g.lineWidth = w * 0.22 * (R / 566); g.beginPath(); g.arc(X, Y, (R * rr) - w * 0.2 * (R / 566), a - 0.004, a + da + 0.006); g.stroke(); }
        // tiang susur setiap 3
        if (id % 3 === 0) { const p = [X + Math.cos(m) * R * 0.985, Y + Math.sin(m) * R * 0.985]; g.fillStyle = mix([40, 24, 10], [255, 236, 190], li); g.beginPath(); g.arc(p[0], p[1], 8 * (R / 566), 0, TAU); g.fill(); } }
      void R2; }
    g.globalAlpha = 1; // cahaya di dasar
    const c = g.createRadialGradient(CX, CY, 0, CX, CY, 120); c.addColorStop(0, 'rgba(255,232,170,.95)'); c.addColorStop(0.3, 'rgba(255,206,120,.4)'); c.addColorStop(1, 'rgba(255,206,120,0)'); g.fillStyle = c; g.globalAlpha = 0.8 + 0.12 * wave(t, 2); g.fillRect(CX - 120, CY - 120, 240, 240); g.globalAlpha = 1;
    // bibir batu
    g.strokeStyle = '#fffaf0'; g.lineWidth = 26; g.beginPath(); g.arc(CX, CY, 586, 0, TAU); g.stroke(); g.strokeStyle = '#b3a488'; g.lineWidth = 5; g.beginPath(); g.arc(CX, CY, 600, 0, TAU); g.stroke(); g.beginPath(); g.arc(CX, CY, 572, 0, TAU); g.stroke();
    // jalur cahaya tingkap bergerak di lantai
    g.fillStyle = 'rgba(255,255,255,.3)'; for (let i = 0; i < 3; i++) { const x = 1400 + i * 170 + 34 * Math.sin(TAU * t); g.beginPath(); g.moveTo(x, -10); g.lineTo(x + 90, -10); g.lineTo(x + 330, H + 10); g.lineTo(x + 240, H + 10); g.closePath(); g.fill(); }
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
