import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kait: fabrik bulu krim dengan jalur corak kapsul, daun dan hati yang berjalan; gelombang lembut mengalun permukaan. */
const CW = 24, CH = 20, NX = 84, NY = 57;
const CO: Record<string, number[]> = {'.': [205, 186, 150], r: [206, 58, 62], w: [255, 252, 244], g: [58, 128, 92], n: [38, 62, 104], y: [232, 172, 62]};
const CAP = ['....rrrrrwwwww....', '..rrrrrrrwwwwwww..', '.rrwrrrrrwwwwwwww.', '.rwrrrrrrwwwwwwww.', '.rrrrrrrrwwwwwwww.', '..rrrrrrrwwwwwww..', '....rrrrrwwwww....'];
const LEF = ['.....gg.....', '...gggggg...', '..ggwgggg...', '.ggggwgggg..', '.gggggwgggg.', '..gggggwggg.', '...ggggggw..', '.....ggg.w..'];
const HRT = ['..rr...rr...', '.rrrr.rrrr..', '.rrrrrrrrr..', '.rrrrrrrrr..', '..rrrrrrr...', '...rrrrr....', '....rrr.....', '.....r......'];
const TAB = ['...yyyyy....', '..yyyyyyy...', '.yyyyyyyyy..', '.ywwwwwwwy..', '.yyyyyyyyy..', '..yyyyyyy...', '...yyyyy....'];
const cellAt = (x: number, y: number, f: number): string => {
  // baris jalur menegak: 57 baris dibahagi; f = anjakan lajur (0..42)
  const m = (a: number, b: number) => ((a % b) + b) % b;
  if (y < 3 || y > 53) return m(x + y, 4) < 2 ? 'n' : '.';
  if (y === 5 || y === 51) return 'r';
  if ((y >= 7 && y <= 9) || (y >= 47 && y <= 49)) {const s = m(x + (y < 20 ? f : -f), 6), d = y < 20 ? y - 7 : y - 47; return Math.abs(s - 3) === d || Math.abs(s - 3) === 2 - d ? 'g' : '.';}
  const band = (P: string[], y0: number, per: number, off: number) => {const yy = y - y0; if (yy < 0 || yy >= P.length) return ''; const s = m(x + off, per), q = P[yy][s]; return q && q !== '.' ? q : '';};
  const a = band(CAP, 13, 42, f) || band(TAB, 13, 42, f - 23) || band(CAP, 37, 42, -f + 21) || band(TAB, 37, 42, -f - 2);
  if (a) return a;
  const b = band(LEF, 25, 28, f * 2 + 3) || band(HRT, 25, 28, f * 2 - 12); if (b) return b;
  if (y === 22 || y === 35) return m(x, 3) === 0 ? 'r' : '.';
  return m(x * 7 + y * 13, 97) === 0 ? 'w' : '.';
};
const RN = (() => {const r = mulberry32(300); return Float32Array.from({length: NX * NY * 4}, () => r());})();
export const D300KnitPills: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#b9a57c'; g.fillRect(0, 0, W, H); g.lineCap = 'round';
    const f = t * 42 + 0.25, fi = Math.floor(f + 1e-6), fr = f - fi; // corak bergerak; peralihan halus antara lajur
    const e = fr < 0.55 ? 0 : (fr - 0.55) / 0.45, k = e * e * (3 - 2 * e);
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const c0 = CO[cellAt(i, j, fi)], c1 = k > 0 ? CO[cellAt(i, j, fi + 1)] : c0, bx = i * CW - 30, by = j * CH - 24, h = Math.sin(TAU * (i / 38 + j / 60 - 2 * t)) * 0.6 + Math.sin(TAU * (j / 27 - i / 70 + t)) * 0.4, x = bx + h * 5, y = by + h * 6, q = (j * NX + i) * 4, l = 0.86 + RN[q] * 0.1 + h * 0.12;
      const cc = [0, 1, 2].map((m) => c0[m] + (c1[m] - c0[m]) * k), sh = (v: number) => `rgb(${cc.map((m) => Math.min(255, Math.max(0, m * v)) | 0).join(',')})`;
      for (const s of [-1, 1]) {
        const x0 = x + CW / 2 + s * 10.4, y0 = y - 1, x1 = x + CW / 2 + s * 1.9, y1 = y + CH + 5, mx = x + CW / 2 + s * 9.6, my = y + CH * 0.66;
        g.strokeStyle = sh(l * 0.56); g.lineWidth = 11.6; g.beginPath(); g.moveTo(x0, y0 + 1.6); g.quadraticCurveTo(mx, my + 1.6, x1, y1 + 1.6); g.stroke();
        g.strokeStyle = sh(l * (s < 0 ? 1.03 : 0.93)); g.lineWidth = 9; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(mx, my, x1, y1); g.stroke();
        g.strokeStyle = sh(l * (s < 0 ? 1.22 : 1.08)); g.lineWidth = 2; for (const o of [-2.4, 1]) {g.beginPath(); g.moveTo(x0 + o, y0 + 1); g.quadraticCurveTo(mx + o, my, x1 + o * 0.6, y1 - 3); g.stroke();}
      }
      if (RN[q + 1] > 0.8) {g.strokeStyle = 'rgba(255,255,255,0.3)'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(x + RN[q + 2] * CW, y + 4); g.lineTo(x + RN[q + 2] * CW + (RN[q + 3] - 0.5) * 16, y - 7); g.stroke();}
    }
    // lipatan cahaya lembut
    const sx = (Math.sin(TAU * t) * 0.5 + 0.5) * 500; const a = g.createLinearGradient(-300 + sx, 0, 1500 + sx, H); a.addColorStop(0, 'rgba(255,248,226,0.2)'); a.addColorStop(0.45, 'rgba(255,248,226,0)'); a.addColorStop(1, 'rgba(60,36,14,0.3)'); g.fillStyle = a; g.fillRect(0, 0, W, H);
    const v = g.createRadialGradient(960, 500, 520, 960, 540, 1180); v.addColorStop(0, 'rgba(50,30,12,0)'); v.addColorStop(1, 'rgba(50,30,12,0.42)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  });
  return <AbsoluteFill style={{background: '#b9a57c'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
