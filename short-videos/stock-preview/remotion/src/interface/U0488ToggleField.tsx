// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };

/** padang suis kecil membentuk gambar | suis bertukar beramai membentuk bulatan | dinding suis | atas | corak UI | hijau, putih | penuh */
export const U0488ToggleField: React.FC = () => {
  const t = useT();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    c.fillStyle = '#eef3ef'; c.fillRect(0, 0, W, H); const sx = 80, sy = 54;
    for (let j = 0; j < 20; j++) for (let i = 0; i < 24; i++) { const x = i * sx + 8, y = j * sy + 10, d = Math.hypot(x + 32 - 960, (y + 17 - 540) * 1.05), a = Math.atan2(y - 540, x - 960), v = Math.sin(TAU * (d / 620 - t * 2)) , k = ss(-0.18, 0.18, v), m = 4 * k * (1 - k), w = 64, h = 34;
      c.fillStyle = `rgb(${Math.round(203 - 173 * k)},${Math.round(212 - 32 * k)},${Math.round(207 - 92 * k)})`; c.beginPath(); c.roundRect(x, y, w, h, 17); c.fill(); c.fillStyle = 'rgba(10,60,40,0.22)'; c.beginPath(); c.arc(x + 17 + 30 * k + 1, y + 19.5, 14, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.ellipse(x + 17 + 30 * k, y + 17, 13 + 4 * m, 13, 0, 0, TAU); c.fill(); }
  });
  return (
    <AbsoluteFill style={{background: '#eef3ef'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
    </AbsoluteFill>
  );
};
