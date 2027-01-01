// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;

/** dewan data tenang dalam ribut | hujan, kilat, lampu kekal | padang | depan | canvas hujan | biru kelabu, kuning | atas */
export const U0583StormHall: React.FC = () => {
  const t = (useT() + 0.1) % 1;
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    const fl = Math.max(...[0.14, 0.175, 0.56].map((p, i) => { const d = fr(t - p); return d < 0.07 ? (1 - d / 0.07) * [0.6, 1, 0.9][i] * (d < 0.004 ? d / 0.004 : 1) : 0; })); const m = (a, b) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * fl)).join(',')})`;
    const g = c.createLinearGradient(0, 0, 0, 800); g.addColorStop(0, m([22, 31, 45], [120, 140, 172])); g.addColorStop(0.7, m([54, 72, 94], [178, 198, 222])); g.addColorStop(1, m([72, 92, 114], [200, 216, 232])); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const bolt = (x, y, sd, o, n, w) => { if (o < 0.02) return; const r = mulberry32(sd); let px = x, py = y; const P = [[px, py]]; for (let i = 0; i < n; i++) { px += (r() - 0.5) * 110; py += 40 + r() * 18; P.push([px, py]); } [[w * 5, 'rgba(160,200,255,0.25)'], [w * 2.2, 'rgba(200,225,255,0.5)'], [w, '#ffffff']].forEach(([q, s]) => { c.globalAlpha = o; c.strokeStyle = s; c.lineWidth = q; c.lineJoin = 'round'; c.beginPath(); P.forEach((v, i) => i ? c.lineTo(...v) : c.moveTo(...v)); c.stroke(); c.globalAlpha = 1; }); if (w > 5) { bolt(P[4][0], P[4][1], sd + 9, o, 6, w * 0.5); bolt(P[7][0], P[7][1], sd + 5, o, 4, w * 0.45); } };
    const dd = (p, L) => { const d = fr(t - p); return d < L ? (1 - d / L) * Math.min(1, d / 0.003) : 0; }; bolt(420, 190, 11, dd(0.14, 0.03) + dd(0.175, 0.055), 12, 8); bolt(1560, 190, 31, dd(0.56, 0.06), 11, 7);
    for (let L = 0; L < 3; L++) { c.fillStyle = m([[44, 56, 74], [34, 45, 61], [26, 35, 49]][L], [[170, 186, 208], [140, 156, 182], [104, 120, 146]][L]); for (let i = 0; i < 15; i++) { const r = mulberry32(L * 30 + i), u = fr(i / 15 + t * (L === 2 ? 1 : 1) * (L % 2 ? -1 : 1)), x = -220 + u * 2360; c.beginPath(); c.ellipse(x, 150 - L * 62 + r() * 26, 170 + r() * 50, 72 + r() * 34, 0, 0, TAU); c.fill(); } } c.fillRect(0, 0, W, 40);
    c.fillStyle = m([36, 48, 64], [110, 128, 152]); c.beginPath(); c.moveTo(0, 760); c.lineTo(260, 660); c.lineTo(520, 730); c.lineTo(840, 640); c.lineTo(1200, 720); c.lineTo(1560, 630); c.lineTo(1920, 740); c.lineTo(1920, 900); c.lineTo(0, 900); c.fill();
    c.fillStyle = m([30, 41, 55], [80, 96, 116]); c.fillRect(0, 850, W, 230);
    const bx = 470, by = 500, bw = 980, bh = 360; c.fillStyle = m([64, 82, 104], [150, 168, 190]); c.fillRect(bx, by, bw, bh); c.fillStyle = m([44, 58, 76], [112, 130, 152]); c.fillRect(bx - 16, by - 20, bw + 32, 26); for (let i = 0; i < 5; i++) { c.fillStyle = m([50, 65, 84], [124, 142, 164]); c.fillRect(bx + 80 + i * 180, by - 72, 110, 54); c.fillStyle = m([36, 48, 64], [90, 106, 126]); for (let k = 0; k < 4; k++) c.fillRect(bx + 90 + i * 180, by - 62 + k * 11, 90, 5); }
    c.fillStyle = m([54, 70, 90], [134, 152, 174]); for (let i = 1; i < 10; i++) c.fillRect(bx + i * 98 - 2, by + 8, 5, bh - 8);
    for (let j = 0; j < 2; j++) for (let i = 0; i < 10; i++) { if (j === 1 && (i === 4 || i === 5)) continue; const x = bx + 20 + i * 98, y = by + 50 + j * 140; c.fillStyle = '#1d2836'; c.fillRect(x - 5, y - 5, 68, 100); c.fillStyle = '#ffcf66'; c.fillRect(x, y, 58, 90); c.fillStyle = '#e39a2e'; for (let k = 0; k < 3; k++) c.fillRect(x + 6 + k * 17, y + 24, 12, 66); c.fillStyle = '#fff2c4'; for (let k = 0; k < 9; k++) { c.globalAlpha = 0.3 + 0.7 * Math.max(0, wave(t, 3 + (k + i) % 4, (i * 3 + j * 5 + k) * 0.13)); c.fillRect(x + 8 + (k % 3) * 17, y + 32 + Math.floor(k / 3) * 18, 8, 5); } c.globalAlpha = 1; }
    c.fillStyle = '#ffe08c'; c.fillRect(bx + 400, by + 190, 180, 170); c.fillStyle = '#8a5a1c'; c.fillRect(bx + 487, by + 190, 6, 170); const gl = c.createRadialGradient(960, 800, 20, 960, 800, 520); gl.addColorStop(0, 'rgba(255,207,102,0.34)'); gl.addColorStop(1, 'rgba(255,207,102,0)'); c.fillStyle = gl; c.fillRect(400, 280, 1120, 800);
    for (let i = 0; i < 11; i++) { const x = bx + 20 + i * 94, h = 120 + (i % 3) * 30; c.fillStyle = `rgba(255,207,102,${0.16 + 0.05 * wave(t, 6, i * 0.3)})`; for (let k = 0; k < 7; k++) { const w = 50 - k * 3 + 10 * wave(t, 5, k * 0.2 + i * 0.1); c.fillRect(x + 20 - w / 2 + 6 * wave(t, 4, k * 0.3), 868 + k * h / 7, w, h / 9); } }
    c.lineCap = 'round'; for (let L = 0; L < 3; L++) { c.strokeStyle = ['rgba(170,195,220,0.28)', 'rgba(190,212,234,0.42)', 'rgba(222,236,250,0.6)'][L]; c.lineWidth = [2, 3, 4.5][L]; c.beginPath(); for (let i = 0; i < [150, 110, 60][L]; i++) { const r = mulberry32(L * 400 + i), u = fr(r() + t * (9 + L * 3)), len = [46, 70, 110][L], x = r() * 2300 - 60 - u * 260, y = -140 + u * 1360; c.moveTo(x, y); c.lineTo(x - len * 0.19, y + len); } c.stroke(); }
    c.strokeStyle = 'rgba(214,230,246,0.7)'; c.lineWidth = 3; for (let i = 0; i < 46; i++) { const r = mulberry32(i + 900), u = fr(r() + t * 8), x = r() * W, y = 880 + r() * 190; c.globalAlpha = (1 - u) * 0.8; c.beginPath(); c.ellipse(x, y, 4 + 24 * u, 1.5 + 7 * u, 0, 0, TAU); c.stroke(); } c.globalAlpha = 1;
  });
  return (
    <AbsoluteFill style={{background: '#1d2836'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
    </AbsoluteFill>
  );
};
