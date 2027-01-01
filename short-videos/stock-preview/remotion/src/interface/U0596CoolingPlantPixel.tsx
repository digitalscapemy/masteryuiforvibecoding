// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;

/** loji penyejuk piksel dengan tangki | air terjun, stim, kipas | loji | sisi | pixel | teal, jingga | atas */
export const U0596CoolingPlantPixel: React.FC = () => {
  const t = useT();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    const Q = 8, R = (x, y, w, h, f) => { c.fillStyle = f; c.fillRect(Math.round(x) * Q, Math.round(y) * Q, Math.round(w) * Q, Math.round(h) * Q); }, F = Math.floor(t * 120 + 1e-6);
    R(0, 0, 240, 135, '#123844'); [[0, '#f49a52'], [18, '#f2b06a'], [34, '#e8c48a'], [50, '#a9c9a4'], [64, '#6fb5a8'], [78, '#4a9c9c']].forEach(([y, f]) => R(0, y, 240, 20, f)); for (let y = 0; y < 78; y += 1) if (y % 16 > 12) for (let x = y % 2; x < 240; x += 2) R(x, y + 2, 1, 1, ['#f2b06a', '#e8c48a', '#a9c9a4', '#6fb5a8', '#4a9c9c'][Math.min(4, Math.floor(y / 16))]); for (let y = -15; y <= 15; y++) { const w = Math.floor(Math.sqrt(15.5 * 15.5 - y * y)); R(206 - w, 24 + y, w * 2, 1, '#fff0c4'); }
    for (let i = 0; i < 16; i++) { const h = [22, 34, 18, 40, 28, 14, 30, 24][i % 8]; R(i * 16 - 3, 104 - h, 13, h, '#3a7f88'); for (let j = 0; j < h / 6 - 1; j++) for (let k = 0; k < 2; k++) if ((i * 5 + j * 3 + k) % 3) R(i * 16 + k * 5, 108 - h + j * 6, 2, 2, '#8fd0b8'); }
    const puff = (x, y, s, n) => { for (let i = 0; i < n; i++) { const u = fr((F + i * 120 / n) / 120), r = Math.round(3 + 9 * u * s), X = x + Math.round(18 * u * u + 3 * Math.sin(u * 9 + i)), Y = y - Math.round(44 * u * s); if (u > 0.93) continue; const f = ['#ffffff', '#f2f5ea', '#e0ebe0', '#cfe2d8'][Math.floor(u * 4)]; for (let d = -r; d <= r; d++) { const w = Math.floor(Math.sqrt(r * r - d * d)); for (let q = -w; q <= w; q++) if (u < 0.55 || (X + q + Y + d) % 2 === 0) R(X + q, Y + d, 1, 1, f); } } };
    [[18, 0], [84, 1]].forEach(([x, n]) => { puff(x + 24, 38, 1, 6); for (let y = 0; y < 66; y++) { const w = 20 + Math.round(6 * Math.pow(Math.abs(y - 20) / 46, 1.5) * (y > 20 ? 1 : 0.5)); R(x + 24 - w, 38 + y, w * 2, 1, '#1f6a74'); R(x + 24 - w, 38 + y, 4, 1, '#3f98a0'); R(x + 24 + w - 7, 38 + y, 7, 1, '#15505c'); } R(x + 2, 36, 44, 3, '#0e3440'); R(x + 4, 37, 40, 1, '#5fc4c0'); R(x + 4, 46, 40, 8, '#f08a3c'); R(x + 4, 46, 40, 2, '#ffb266'); R(x + 4, 52, 40, 2, '#c4642a');
     R(x + 2, 66, 44, 36, '#0e3440'); for (let q = 0; q < 42; q++) for (let y = 0; y < 34; y++) { const v = (y * 1 - F * 1 * (1 + (q * 7 % 3)) * 1 + q * q * 7 + q * 29 + 1200) % 12; if (v < 7) R(x + 3 + q, 67 + y, 1, 1, v < 1 ? '#ffffff' : v < 3 ? '#a9f0ec' : (q % 3 ? '#4fc4cc' : '#35a5b5')); } for (let q = 0; q < 5; q++) R(x + 2 + q * 11, 66, 2, 36, '#1f6a74'); R(x - 6, 100, 60, 6, '#15505c'); R(x - 4, 100, 56, 3, '#4fc4cc'); for (let q = 0; q < 14; q++) R(x - 4 + ((q * 4 + Math.floor(F * 32 / 120)) % 56), 100 + (q % 2), 2, 1, '#d6fbf5'); for (let q = 0; q < 8; q++) if (((F >> 1) + q * 3) % 6 < 3) R(x + 2 + q * 6, 97 - ((F >> 1) + q) % 3, 1, 1, '#fff'); });
    R(148, 62, 78, 44, '#e9dcc0'); R(148, 62, 78, 3, '#fff6e0'); R(222, 62, 4, 44, '#c4ae88'); R(146, 58, 82, 5, '#c4642a'); R(146, 58, 82, 2, '#f08a3c'); for (let i = 0; i < 3; i++) { const X = 154 + i * 24; R(X, 44, 20, 14, '#15505c'); R(X, 44, 20, 2, '#3f98a0'); const cx = X + 10, cy = 52, an = TAU * ((F % 24) / 24) / 1; R(cx - 5, cy - 5, 10, 10, '#0e3440'); for (let b = 0; b < 4; b++) for (let q = 1; q < 6; q++) R(Math.round(cx - 0.5 + q * Math.cos(an + b * TAU / 4)), Math.round(cy - 0.5 + q * Math.sin(an + b * TAU / 4)), 1, 1, '#ffb266'); R(cx - 1, cy - 1, 2, 2, '#fff6e0'); }
    for (let i = 0; i < 5; i++) { const X = 153 + i * 14; R(X, 70, 11, 30, '#12333f'); for (let j = 0; j < 7; j++) { R(X + 1, 72 + j * 4, 9, 3, '#24596a'); for (let k = 0; k < 3; k++) { const on = ((F >> 2) * (1 + (i + k) % 2) + i * 3 + j * 5 + k * 7) % 6 < 3; R(X + 3 + k * 2, 73 + j * 4, 1, 1, on ? ['#7dffb0', '#ffb266', '#a9f0ec'][k] : '#12333f'); } } }
    R(132, 92, 16, 5, '#c4642a'); R(132, 92, 16, 2, '#ffb266'); R(66, 92, 12, 5, '#c4642a'); R(66, 92, 12, 2, '#ffb266'); for (let q = 0; q < 4; q++) R(132 + (q * 4 + (F >> 1)) % 16, 94, 2, 1, '#fff6e0'); for (let q = 0; q < 3; q++) R(66 + (q * 4 + (F >> 1)) % 12, 94, 2, 1, '#fff6e0');
    R(0, 106, 240, 29, '#0e3440'); R(0, 106, 240, 2, '#3f98a0'); for (let i = 0; i < 30; i++) R(i * 8, 110, 7, 4, '#1a4c58'); R(0, 120, 240, 5, '#f08a3c'); R(0, 120, 240, 1, '#ffb266'); R(0, 124, 240, 1, '#c4642a'); for (let i = 0; i < 15; i++) R((i * 16 + F * 2) % 240, 122, 6, 1, '#fff6e0'); for (let i = 0; i < 8; i++) R(12 + i * 30, 118, 3, 9, '#c4642a');
  });
  return (
    <AbsoluteFill style={{background: '#123844'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
    </AbsoluteFill>
  );
};
