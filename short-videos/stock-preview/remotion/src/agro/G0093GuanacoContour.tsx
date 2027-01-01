import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Garis kontur: profil guanaco muncul daripada ratusan garis mendatar yang terangkat mengikut bentuk. */
const CW = 240, CH = 135;
let F: Float32Array | null = null;
const field = () => { const c = document.createElement('canvas'); c.width = CW; c.height = CH; const g = c.getContext('2d', {willReadFrequently: true})!; const out = new Float32Array(CW * CH); const L: [string, number, number][] = [
  [sm([620, 1100, 640, 900, 700, 700, 730, 520, 740, 380, 790, 280, 880, 230, 980, 250, 1060, 300, 1150, 350, 1190, 400, 1170, 450, 1090, 460, 1000, 450, 950, 500, 940, 640, 970, 800, 1060, 950, 1100, 1100]), 1, 5], [sm([780, 380, 850, 270, 960, 270, 1000, 360, 940, 440, 830, 460]), 0.5, 4], [tube([820, 260, 780, 160, 800, 60, 830, 130], [34, 34, 4, 6]), 1, 1.6], [tube([900, 240, 890, 150, 930, 60, 940, 130], [32, 32, 4, 6]), 1, 1.6], [sm([1080, 350, 1170, 380, 1180, 430, 1100, 440]), 0.4, 3]];
  for (const [d, k, b] of L) { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, CW, CH); g.filter = `blur(${b}px)`; g.scale(CW / W, CH / H); g.fillStyle = '#fff'; g.fill(new Path2D(d)); const q = g.getImageData(0, 0, CW, CH).data; for (let i = 0; i < out.length; i++) out[i] += (q[i * 4 + 3] / 255) * k; } return out; };
export const G0093GuanacoContour: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 46% 45%,#1f6b5a,#0b2f2a 75%)'}}><Cv draw={(c) => {
      if (!F) F = field(); c.scale(2, 2); c.lineJoin = 'round'; const br = 0.88 + 0.12 * Math.sin(t * TAU);
      const S = (x: number, y: number) => { const u = Math.max(0, Math.min(CW - 1.01, (x / W) * CW)), v = Math.max(0, Math.min(CH - 1.01, (y / H) * CH)), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j; return (F![j * CW + i] * (1 - a) + F![j * CW + i + 1] * a) * (1 - b) + (F![(j + 1) * CW + i] * (1 - a) + F![(j + 1) * CW + i + 1] * a) * b; };
      for (let n = 0; n < 76; n++) { const y0 = 20 + n * 14.6; const P: [number, number, number][] = []; for (let x = -10; x <= W + 10; x += 7) { const h = S(x, y0), wv = Math.sin(x * 0.006 + n * 0.16 + t * TAU) * 7 + Math.sin(x * 0.013 - n * 0.09 - t * TAU * 2) * 4; P.push([x, y0 + wv - h * 46 * br, h]); }
        c.beginPath(); c.moveTo(-10, H + 40); P.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(W + 10, H + 40); c.fillStyle = 'rgba(11,47,42,.5)'; c.fill();
        for (let k = 0; k < P.length - 1; k += 3) { const h = P[k][2], sw = Math.exp(-(((P[k][0] - ((t * 2 + n / 76) % 1) * 2500 + 290) / 200) ** 2)); c.beginPath(); c.moveTo(P[k][0], P[k][1]); for (let m = 1; m <= 3 && k + m < P.length; m++) c.lineTo(P[k + m][0], P[k + m][1]); c.strokeStyle = mix(mix('#3f9a84', '#f6efdc', Math.min(1, h * 1.1)), '#ffd98a', sw * 0.9); c.lineWidth = 1.6 + h * 2.6 + sw * 1.2; c.globalAlpha = 0.55 + Math.min(0.45, h * 0.5); c.stroke(); } c.globalAlpha = 1; }
      const ey = 352 - 46 * br * 1.2; c.fillStyle = '#071a17'; c.beginPath(); c.ellipse(946, ey, 24, 17, 0.2, 0, 7); c.fill(); c.fillStyle = '#ffd98a'; c.beginPath(); c.arc(953, ey - 5, 5, 0, 7); c.fill();
    }} /></AbsoluteFill>
  );
};
