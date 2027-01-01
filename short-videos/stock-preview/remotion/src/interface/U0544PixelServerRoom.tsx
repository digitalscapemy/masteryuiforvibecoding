// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT} from '../lib';


/** bilik pelayan piksel dengan robot kecil | robot berjalan, lampu kelip | bilik | sisi | pixel | nila, hijau | atas */
export const U0544PixelServerRoom: React.FC = () => {
  const t = useT();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    const Q = 10, R = (x, y, w, h, f) => { c.fillStyle = f; c.fillRect(Math.round(x) * Q, Math.round(y) * Q, Math.round(w) * Q, Math.round(h) * Q); }, F = Math.floor(t * 100 + 1e-6);
    R(0, 0, 192, 108, '#1a1b45'); R(0, 0, 192, 22, '#14153a'); for (let i = 0; i < 6; i++) { R(i * 34 + 4, 8, 22, 2, '#c9f7ff'); R(i * 34 + 2, 10, 26, 1, '#5f7fd0'); } for (let i = 0; i < 24; i++) R(i * 8, 24 + (i % 2), 7, 2, ['#3f4590', '#4a52a8'][i % 2]); R(0, 27, 192, 1, '#2a2d66');
    for (let k = 0; k < 7; k++) { const x = 3 + k * 27; R(x, 32, 24, 54, '#0d0e28'); R(x + 1, 33, 22, 52, '#343a7a'); R(x + 2, 35, 20, 49, '#20234f'); for (let j = 0; j < 8; j++) { const y = 36 + j * 6; R(x + 3, y, 18, 5, j % 3 === 2 ? '#4a52a8' : '#2c316a'); R(x + 4, y + 1, 7, 1, '#6a74cf'); R(x + 4, y + 3, 4, 1, '#454c9a'); for (let d = 0; d < 3; d++) { const r = mulberry32(k * 97 + j * 11 + d)(), p = [10, 20, 25, 50][Math.floor(r * 4)], on = (F + Math.floor(r * 400)) % p < p * 0.6; R(x + 14 + d * 2, y + 2, 1, 1, on ? ['#5fff9a', '#5fff9a', '#ffd34a', '#ff6f8a'][Math.floor(r * 37) % 4] : '#1a1b45'); } } }
    R(0, 86, 192, 22, '#3a3f8a'); R(0, 86, 192, 1, '#6a74cf'); for (let i = 0; i < 20; i++) { R(i * 10 + 2, 89, 7, 1, '#4a52a8'); R(i * 10 - 2, 95, 7, 1, '#4a52a8'); R(i * 10 + 3, 102, 7, 1, '#4a52a8'); }
    const u = F % 100, rt = u < 50, x = Math.round(rt ? 16 + u * 2.6 : 146 - (u - 50) * 2.6), X = x, Y = 66 - (Math.floor(F / 5) % 2), dr = rt ? 1 : -1, m = (a, w) => rt ? X + a : X + 22 - a - w, B = (a, y, w, h, f) => R(m(a, w), y, w, h, f);
    R(X + 1, 93, 20, 1, '#262a66'); B(3, 88, 5, 5, '#0d0e28'); B(14, 88, 5, 5, '#0d0e28'); B(4 + (F >> 1) % 2, 89 + (F >> 2) % 2, 2, 2, '#8fa0e0'); B(15 + (F >> 1) % 2, 89 + (F >> 2) % 2, 2, 2, '#8fa0e0'); B(2, Y + 10, 18, 12, '#e9eefc'); B(2, Y + 19, 18, 3, '#a9b4e6'); B(6, Y + 13, 6, 4, '#ff8a4d'); B(14, Y + 13, 3, 1, '#5fff9a'); B(14, Y + 15, 3, 1, '#5fd6ff'); B(4, Y, 15, 9, '#e9eefc'); B(8, Y + 2, 10, 5, '#14153a'); const bl = (F % 50) < 2; B(10, Y + (bl ? 4 : 3), 2, bl ? 1 : 3, '#5fffea'); B(14, Y + (bl ? 4 : 3), 2, bl ? 1 : 3, '#5fffea'); B(9, Y + 9, 5, 1, '#a9b4e6'); B(10, Y - 4, 1, 4, '#a9b4e6'); B(9, Y - 6, 3, 2, (F >> 2) % 2 ? '#ffd34a' : '#ff8a4d'); B(18, Y + 12, 7, 2, '#a9b4e6'); B(24, Y + 9 + (F >> 2) % 2, 3, 6, '#ff8a4d'); B(27, Y + 9 + (F >> 2) % 2, 2, 2, '#ff8a4d'); B(27, Y + 13 + (F >> 2) % 2, 2, 2, '#ff8a4d');
  });
  return (
    <AbsoluteFill style={{background: '#1a1b45'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
    </AbsoluteFill>
  );
};
