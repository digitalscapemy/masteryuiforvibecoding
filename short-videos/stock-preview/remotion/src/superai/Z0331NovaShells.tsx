// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const Cv = ({draw, k = 2}) => { const r = useRef(null), t = useT(); useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(k, 0, 0, k, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; draw(g, t); }); return <canvas ref={r} width={W * k} height={H * k} style={{position: 'absolute', width: W, height: H}} />; };
const r = mulberry32(331), N = 4200, D = Array.from({length: N}, () => [r() * TAU, r(), r(), r()]), NS = 5, SD = Array.from({length: NS}, (_, k) => [r() * TAU, r() * TAU, r() * TAU]);
const draw = (g, t) => {
  g.fillStyle = '#0d0b0c'; g.fillRect(0, 0, W, H); const CX = 960, CY = 540; for (let i = 0; i < 500; i++) { const [a, b, c, d] = D[i]; g.fillStyle = `rgba(240,228,205,${0.2 + 0.4 * c})`; g.beginPath(); g.arc(b * W, d * H, 0.8 + c * 1.4, 0, TAU); g.fill(); }
  for (let k = NS - 1; k >= 0; k--) { const u = (t + k / NS) % 1, R = 90 + 1080 * Math.pow(u, 0.8), al = Math.min(1, u * 7) * Math.min(1, (1 - u) * 3.2), S = SD[k], n = N, hot = k % 2; for (let i = 0; i < n; i++) { const [a, b, c, d] = D[i], a2 = a + k * 1.7, lump = 1 + 0.075 * Math.sin(a2 * 5 + S[0]) + 0.05 * Math.sin(a2 * 9 + S[1]) + 0.035 * Math.sin(a2 * 17 + S[2]), th = (b * b * b) * 0.34, q = R * lump * (1 - th), x = CX + Math.cos(a2) * q * 1.12, y = CY + Math.sin(a2) * q * 0.94; if (x < -6 || x > W + 6 || y < -6 || y > H + 6) continue; const s = (1 - b * 0.75) * (1.2 + 3.2 * c) * (0.6 + 0.7 * u); g.fillStyle = (hot ? c > 0.25 : c > 0.82) ? `rgba(226,58,44,${al})` : `rgba(246,232,206,${al * 0.95})`; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); } }
  for (let i = 0; i < 90; i++) { const a = i * TAU / 90, [, b, c, d] = D[i + 700], u = (t * 2 + b) % 1; for (let j = 0; j < 9; j++) { const q = 70 + (u * 300 + j * 15) * (0.5 + c * 0.7); g.fillStyle = `rgba(246,232,206,${Math.sin(Math.PI * u) * (1 - j / 9) * 0.9})`; g.beginPath(); g.arc(CX + Math.cos(a) * q * 1.12, CY + Math.sin(a) * q * 0.94, 2.6 - j * 0.2, 0, TAU); g.fill(); } }
  for (let i = 0; i < 900; i++) { const q = 74 * Math.sqrt(i / 900), a = i * 2.39996 + TAU * t, s = 2.9 - q * 0.02 + 0.5 * Math.sin(TAU * (t * 4 - q / 60)); g.fillStyle = q > 54 ? '#e23a2c' : '#fff4dc'; g.beginPath(); g.arc(CX + Math.cos(a) * q, CY + Math.sin(a) * q, Math.max(0.6, s), 0, TAU); g.fill(); }
};
/** Letupan nova berlapis; cangkerang titik mengembang berterusan, gaya stipple. */
export const Z0331NovaShells: React.FC = () => {
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
