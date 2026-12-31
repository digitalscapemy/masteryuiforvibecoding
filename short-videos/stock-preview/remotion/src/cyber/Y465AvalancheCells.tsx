import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kesan runtuhan: satu sel terbalik di kiri bawah, gelombang menukar separuh grid; gelombang kedua mengembalikannya. */
const S = 40, NX = W / S, NY = H / S, r0 = mulberry32(73), C = Array.from({length: NX * NY}, (_, k) => ({i: k % NX, j: Math.floor(k / NX), a: r0() > 0.5, f: r0() > 0.42, e: r0(), v: r0()}));
const O1 = [9, 18], O2 = [38, 7];
export const Y465AvalancheCells: React.FC = () => {
  const t = (useT() + 0.2) % 1, ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.fillStyle = '#060a07'; c.fillRect(0, 0, W, H);
    const F1 = ((t - 0.06) / 0.4) * 48, F2 = ((t - 0.56) / 0.4) * 48;
    for (const q of C) {
      const d1 = Math.hypot(q.i - O1[0], (q.j - O1[1]) * 1.1) + q.e * 3.4, d2 = Math.hypot(q.i - O2[0], (q.j - O2[1]) * 1.1) + q.e * 3.4, p1 = F1 > d1, p2 = F2 > d2, on = q.f && p1 && !p2 ? !q.a : q.a;
      const w = Math.max(p1 ? Math.max(0, 1 - (F1 - d1) / 5) : 0, p2 ? Math.max(0, 1 - (F2 - d2) / 5) : 0) * (q.f ? 1 : 0.35), b = 0.5 + 0.5 * wave(t, 1 + Math.floor(q.v * 3), q.v), x = q.i * S, y = q.j * S, s = S - 6, z = 1 - 0.32 * Math.sin(Math.PI * Math.min(1, w));
      const col = [Math.round((on ? 120 : 14) + 110 * w), Math.round((on ? 190 + 40 * b : 30 + 10 * b) + (on ? 25 : 150) * w), Math.round((on ? 40 : 20) + (on ? 110 : 60) * w)];
      const o = (S - s * z) / 2; c.fillStyle = `rgb(${col})`; c.fillRect(x + o, y + o, s * z, s * z);
      c.fillStyle = `rgba(255,255,255,${on ? 0.28 : 0.05})`; c.fillRect(x + o, y + o, s * z, 5); c.fillRect(x + o, y + o, 5, s * z); c.fillStyle = `rgba(0,0,0,${on ? 0.3 : 0.4})`; c.fillRect(x + o, y + o + s * z - 5, s * z, 5); c.fillRect(x + o + s * z - 5, y + o, 5, s * z);
      if (on) { c.fillStyle = 'rgba(8,30,10,.5)'; c.fillRect(x + 16, y + 16, 8, 8); }
    }
    // sel pencetus
    [[O1, 0.06], [O2, 0.56]].forEach(([o, a]) => { const [i, j] = o as number[], k = Math.max(0, 1 - Math.abs(t - (a as number)) / 0.07), x = i * S, y = j * S; if (k > 0) { c.strokeStyle = `rgba(255,255,255,${k})`; c.lineWidth = 6; const m = 8 + 26 * (1 - k); c.strokeRect(x - m + 3, y - m + 3, S + 2 * m - 6, S + 2 * m - 6); c.fillStyle = `rgba(255,90,70,${k})`; c.fillRect(x + 3, y + 3, S - 6, S - 6); } });
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(3,6,4,.55)'); g.addColorStop(0.35, 'rgba(3,6,4,.05)'); g.addColorStop(0.7, 'rgba(3,6,4,.05)'); g.addColorStop(1, 'rgba(3,6,4,.6)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const y = ((t * 2) % 1) * (H + 200) - 100; c.fillStyle = 'rgba(180,255,160,.06)'; c.fillRect(0, y, W, 60);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
