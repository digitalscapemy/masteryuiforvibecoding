import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Line art: 46 baris barli, rambut halus beralun seperti ombak; dua warna dakwat sahaja. */
const INK = '#1f4636', PAP = '#f3ead6';
const ROWS = 46;
const JIT = (() => { const r = mulberry32(14); return Array.from({length: 9000}, () => r()); })();
const land = (x: number, k: number) => Math.sin(x / 420 + k * 2.1) * 26 + Math.sin(x / 190 + k * 5) * 9;

export const F215BarleyLines: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = PAP; g.fillRect(0, 0, W, H); g.lineCap = 'round'; g.lineJoin = 'round';
    // matahari garisan sepusat separuh tenggelam
    g.strokeStyle = '#d2763a'; for (let i = 0; i < 17; i++) { const r = 210 - i * 12.5; g.lineWidth = 1.2 + (16 - i) * 0.16 + 0.8 * Math.sin(TAU * (t * 2 - i / 9)); g.beginPath(); g.arc(1370, 392, r, Math.PI, TAU); g.stroke(); }
    // awan garisan
    g.strokeStyle = INK; for (let c = 0; c < 4; c++) for (let j = 0; j < 5; j++) { const x = [240, 760, 1060, 1690][c] + Math.sin(TAU * (t + c * 0.27)) * 34, y = [170, 110, 238, 150][c] + j * 13, w = [150, 110, 90, 120][c] * (1 - Math.abs(j - 2.4) * 0.22); g.lineWidth = 2; g.beginPath(); g.moveTo(x - w + j * 12, y); g.bezierCurveTo(x - w * 0.3, y - 7, x + w * 0.4, y + 6, x + w + j * 8, y); g.stroke(); }
    // bukit
    for (let j = 0; j < 9; j++) { g.lineWidth = 1.5; g.beginPath(); for (let x = -10; x <= W + 10; x += 14) { const y = 392 + j * 9 - Math.max(0, Math.sin(x / 330 + 0.8) * 74 + Math.sin(x / 120) * 13) * (1 - j / 9); x < 0 ? g.moveTo(x, y) : g.lineTo(x, y); } if (j === 0) { g.save(); g.lineTo(W, 480); g.lineTo(0, 480); g.closePath(); g.fillStyle = PAP; g.fill(); g.restore(); } g.stroke(); }
    let n = 0;
    for (let k = 0; k < ROWS; k++) {
      const d = k / (ROWS - 1), y0 = 452 + d ** 1.75 * 700, s = 0.13 + d ** 1.3 * 1.12, gap = 15 + d * 62;
      // topeng supaya baris belakang tersorok
      g.fillStyle = PAP; g.beginPath(); g.moveTo(-10, H + 200); for (let x = -10; x <= W + 20; x += 40) g.lineTo(x, y0 + land(x, d) * s - 14 * s); g.lineTo(W + 20, H + 200); g.closePath(); g.globalAlpha = 0.5; g.fill(); g.globalAlpha = 1;
      const cnt = Math.ceil((W + 200) / gap);
      for (let i = 0; i < cnt; i++) {
        const j1 = JIT[n % 9000], j2 = JIT[(n + 3571) % 9000]; n++;
        const x = -100 + (i + j1 * 0.8) * gap, y = y0 + land(x, d) * s, h = (120 + j2 * 40) * s;
        const ph = x / 760 + d * 1.3, gust = Math.sin(TAU * (ph - t)) * 0.6 + Math.sin(TAU * (ph * 2.3 + d - 2 * t)) * 0.25 + Math.sin(TAU * (ph * 0.45 + 0.3 - t)) * 0.45, b = (0.35 + gust * 0.62) * h;
        const tx = x + b, ty = y - h + Math.abs(b) * 0.34, crest = gust > 0.55;
        g.strokeStyle = INK; g.lineWidth = Math.max(0.7, 2.6 * s); g.beginPath(); g.moveTo(x, y + 40 * s); g.quadraticCurveTo(x + b * 0.12, y - h * 0.6, tx, ty); g.stroke();
        const a = Math.atan2(ty - (y - h * 0.6), tx - (x + b * 0.12)), L = 62 * s, ca = Math.cos(a), sa = Math.sin(a);
        if (s < 0.26) { g.strokeStyle = crest ? '#d2763a' : INK; g.lineWidth = 3.4 * s + 0.6; g.beginPath(); g.moveTo(tx, ty); g.lineTo(tx + ca * L, ty + sa * L); g.stroke(); continue; }
        // butir + misai
        g.lineWidth = Math.max(0.8, 2 * s); g.strokeStyle = INK; g.fillStyle = crest ? '#d2763a' : PAP;
        for (let m = 0; m < 6; m++) { const u = m / 6 * L, w = (8.5 - m * 0.7) * s; for (const e of [-1, 1]) { const px = tx + ca * u - sa * e * w * 0.8, py = ty + sa * u + ca * e * w * 0.8; g.beginPath(); g.ellipse(px, py, 8 * s, 4.4 * s, a + e * 0.42, 0, TAU); g.fill(); g.stroke(); } }
        g.lineWidth = Math.max(0.6, 1.3 * s); g.beginPath(); for (let m = 0; m < 9; m++) { const u = (0.15 + m / 10) * L, e = (m - 4) / 4 * 0.42, al = L * (1.5 - Math.abs(m - 4) * 0.08), aa = a + e + gust * 0.12; g.moveTo(tx + ca * u, ty + sa * u); g.quadraticCurveTo(tx + ca * u + Math.cos(a + e * 1.6) * al * 0.5, ty + sa * u + Math.sin(a + e * 1.6) * al * 0.5, tx + ca * u + Math.cos(aa) * al, ty + sa * u + Math.sin(aa) * al); } g.stroke();
      }
    }
  }, [t]);
  return <AbsoluteFill style={{background: PAP}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
