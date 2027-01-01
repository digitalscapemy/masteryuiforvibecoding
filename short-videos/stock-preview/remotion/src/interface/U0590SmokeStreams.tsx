// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';


const BK = [[620, 330, 70, 120], [620, 760, 70, 120], [1000, 540, 70, 150], [1390, 310, 70, 110], [1390, 770, 70, 110]];
const SL = (() => { const out: number[][][] = []; for (let i = 0; i < 66; i++) { const y0 = -60 + i * 1200 / 65; const P: number[][] = []; for (let x = -40; x <= 1960; x += 20) { let y = y0; for (let it = 0; it < 7; it++) { let d = 0; for (const [bx, by, hw, hh] of BK) { const ry = (y0 - by) / (hh * 1.05), u = (x - bx) / (hw * (x > bx ? 3.4 : 2.2)), g = 1 / (1 + Math.pow(Math.abs(u), 2.6)); d += (ry >= 0 ? 1 : -1) * hh * 1.16 * Math.exp(-Math.abs(ry) * 0.72) * g; } y = y0 + d; } P.push([x, y]); } out.push(P); } return out; })();

/** ujian asap aliran udara antara rak | garis asap mengelilingi blok | terowong ujian | atas | simulasi canvas | putih, hitam | tepi */
export const U0590SmokeStreams: React.FC = () => {
  const t = (useT() + 0.3) % 1;
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    c.fillStyle = '#060607'; c.fillRect(0, 0, W, H); const vg = c.createRadialGradient(1000, 540, 100, 1000, 540, 1200); vg.addColorStop(0, '#1b1c20'); vg.addColorStop(1, '#060607'); c.fillStyle = vg; c.fillRect(0, 0, W, H);
    c.lineCap = 'butt'; SL.forEach((P, i) => { const r = mulberry32(i + 3), a = r(), sp = 2 + (i % 3), pt = (j) => { const [x, y] = P[j]; let w = 0; for (const [bx, by, hw, hh] of BK) { const dx = x - bx - hw; if (dx > 0) w += Math.exp(-(((y - by) / (hh * 1.3)) ** 2)) * Math.min(1, dx / 160) * Math.exp(-dx / 520); } return [x, y + 15 * w * Math.sin(TAU * (x / 210 - t * 6) + i * 0.35)]; }; const Q = P.map((_, j) => pt(j)); [[11, 0.1], [3.6, 0.8]].forEach(([w, al]) => { c.lineWidth = w; const lg = c.createLinearGradient(-40, 0, 1960, 0); for (let q = 0; q <= 30; q++) { const m = 0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(TAU * (q / 30 * 3 - t * sp + a)), 2); lg.addColorStop(q / 30, `rgba(245,247,255,${(al * m).toFixed(3)})`); } c.strokeStyle = lg; c.beginPath(); Q.forEach((v, k) => k ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1])); c.stroke(); }); });
    BK.forEach(([x, y, w, h], b) => { c.fillStyle = 'rgba(0,0,0,0.6)'; c.fillRect(x - w + 10, y - h + 14, w * 2, h * 2); c.fillStyle = '#2b2d33'; c.fillRect(x - w, y - h, w * 2, h * 2); c.strokeStyle = '#e9ebf2'; c.lineWidth = 5; c.strokeRect(x - w, y - h, w * 2, h * 2); const n = Math.round(h * 2 / 42); for (let i = 0; i < n; i++) { const yy = y - h + 9 + i * (h * 2 - 10) / n; c.fillStyle = '#44474f'; c.fillRect(x - w + 12, yy, w * 2 - 24, (h * 2 - 10) / n - 9); c.fillStyle = '#fff'; for (let k = 0; k < 3; k++) { c.globalAlpha = 0.2 + 0.8 * Math.max(0, wave(t, 2 + (i + k) % 3, (i * 3 + k * 5 + b * 7) * 0.13)); c.beginPath(); c.arc(x + w - 28 - k * 18, yy + ((h * 2 - 10) / n - 9) / 2, 4.5, 0, TAU); c.fill(); } c.globalAlpha = 1; } });
  });
  return (
    <AbsoluteFill style={{background: '#060607'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
    </AbsoluteFill>
  );
};
