// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT} from '../lib';


/** anjing pandu berjalan ikut laluan blok | anjing berjalan, jubin menyala di hadapan | labirin antara muka | sisi | pixel | ungu, hijau | atas */
export const U0497GuideDogMaze: React.FC = () => {
  const t = useT();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    const Q = 10, R = (x, y, w, h, f) => { c.fillStyle = f; c.fillRect(Math.round(x) * Q, Math.round(y) * Q, Math.round(w) * Q, Math.round(h) * Q); }, F = Math.floor(t * 80 + 1e-6);
    R(0, 0, 192, 108, '#2b1f4d'); R(0, 40, 192, 30, '#35275e'); R(0, 58, 192, 20, '#412f70'); for (let i = 0; i < 34; i++) { const r = mulberry32(i + 3), x = r() * 192, y = r() * 50; if ((F + i * 3) % 20 > 3) R(x, y, 1, 1, i % 4 ? '#8f7bd0' : '#fff'); }
    const sc = (per, sp) => (F * sp) % per;
    for (let i = -1; i < 7; i++) { const x = i * 40 - sc(40, 1) * 1; R(x + 4, 50, 22, 28, '#4b377f'); R(x + 4, 50, 22, 3, '#5d46998'.slice(0, 7)); R(x + 8, 57, 14, 2, '#6a53ab'); R(x + 8, 62, 10, 2, '#6a53ab'); R(x + 8, 68, 6, 4, '#7ee08a'); R(x + 30, 62, 8, 16, '#3f2d6e'); }
    const off = sc(16, 2); for (let i = -1; i < 14; i++) { const x = i * 16 - off, on = x > 96 && x < 158, a = on ? 1 - (x - 96) / 70 : 0, lit = x + 8 <= 104; const f = lit ? '#5fcf74' : on ? ((F >> 1) % 2 && a < 0.5 ? '#4a9a6a' : '#8ff0a0') : '#57429a'; R(x, 82, 15, 6, f); R(x, 82, 15, 1, lit ? '#a6f5b0' : on ? '#d8ffdd' : '#7460bd'); R(x, 88, 15, 20, lit ? '#3a8f55' : on ? '#3f9a62' : '#3b2b70'); R(x + 5, 94, 5, 2, lit ? '#5fcf74' : '#57429a'); R(x + 5, 99, 5, 2, lit ? '#5fcf74' : '#57429a'); }
    const g = Math.floor(F / 2) % 4, b = g % 2, X = 66, Y = 50 - b, Yl = '#f0cf8a', Ys = '#d4a75c', Yd = '#a87a3c';
    const leg = (x, o, f) => { const s = [[-3, 0], [0, 0], [3, 0], [0, -2]][(g + o) % 4]; R(x + s[0] / 2, Y + 22, 4, 6, f); R(x + s[0], Y + 27 + s[1] + b, 4, 5, f); R(x + s[0], Y + 31 + s[1] + b, 5, 1, Yd); };
    leg(X + 7, 2, Ys); leg(X + 29, 0, Ys); R(X - 6, Y + 6 - [0, 2, 3, 2][g], 3, 6, Yl); R(X - 4, Y + 9 - [0, 1, 2, 1][g], 7, 4, Yl); R(X, Y + 10, 36, 13, Yl); R(X + 2, Y + 9, 32, 1, '#ffe3a8'); R(X, Y + 20, 36, 3, Ys); leg(X + 2, 0, Yl); leg(X + 25, 2, Yl);
    R(X + 32, Y + 2, 8, 14, Yl); R(X + 34, Y - 7, 15, 13, Yl); R(X + 47, Y - 2, 8, 7, '#ffe3a8'); R(X + 53, Y - 3, 3, 3, '#2a1a12'); R(X + 44, Y - 4, 2, (F % 40) < 2 ? 1 : 3, '#2a1a12'); R(X + 34, Y - 7, 5, 12, Ys); R(X + 35, Y + 4, 3, 2, Yd); R(X + 49, Y + 4, 5, 1, Yd);
    R(X + 22, Y + 8, 4, 15, '#e5484d'); R(X + 30, Y + 9, 3, 12, '#e5484d'); R(X + 22, Y + 8, 11, 3, '#e5484d'); R(X + 14, Y + 9, 10, 2, '#e5484d'); for (let i = 0; i < 9; i++) R(X + 22 - i, Y + 6 - i, 2, 2, '#fff'); R(X + 9, Y - 4, 7, 2, '#fff'); R(X + 23, Y + 13, 2, 2, '#fff');
    for (let i = 0; i < 3; i++) { const u = (F + i * 7) % 20, y = Y - 12 - u * 0.6; if (u < 15 && i === 0) { R(X + 60, y, 2, 2, '#ff8fb0'); R(X + 63, y, 2, 2, '#ff8fb0'); R(X + 60, y + 1, 5, 2, '#ff8fb0'); R(X + 61, y + 3, 3, 1, '#ff8fb0'); R(X + 62, y + 4, 1, 1, '#ff8fb0'); } }
  });
  return (
    <AbsoluteFill style={{background: '#2b1f4d'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
    </AbsoluteFill>
  );
};
