// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const fr = (x) => ((x % 1) + 1) % 1;
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };



const draw = (c, t) => {
re(c, 0, 0, W, H, '#f8eed8'); const B = (y0, x0, r, L, d, cols, sp, p) => { const w = 15, n = cols.length, off = 120 * wave(t, 1, p) * d; c.save(); c.translate(x0 + off, y0); c.scale(d, 1); const ext = L + 90 * wave(t, 1, p + 0.35); for (let i = 0; i < n; i++) { const q = r - i * w * 1.28, U = (e) => { c.beginPath(); c.moveTo(-2600, r - q - e); c.lineTo(ext, r - q - e); c.arc(ext, r, q + e, -Math.PI / 2, Math.PI / 2); c.lineTo(-2600, r + q + e); }; if (!i) { U(18); c.fillStyle = '#f8eed8'; c.fill(); } U(0); c.strokeStyle = cols[i]; c.lineWidth = w; c.stroke(); } void sp; c.restore(); const ph = fr(t * 2 + p); void ph; };
const R1 = ['#c9262c', '#e8553e', '#f5a24a', '#f8cf7a', '#274b94'], R2 = ['#274b94', '#3f7cc0', '#8dbde0', '#f5a24a', '#c9262c'], R3 = ['#a31d2a', '#e8553e', '#8dbde0', '#3f7cc0', '#274b94']; B(70, 2140, 105, 620, -1, R2, 330, 0.1); B(190, 2100, 118, 1010, -1, R1, 480, 0.45); B(360, 2200, 110, 760, -1, R3, 300, 0.8); B(520, 2150, 120, 1180, -1, R2, 620, 0.25); B(700, 2120, 112, 860, -1, R1, 400, 0.6); B(850, 2180, 118, 1290, -1, R3, 540, 0.95); B(880, -240, 92, 640, 1, R1, 260, 0.5);
for (const [x, y, R, s, d] of [[1330, 250, 118, 0, 1]]) void [x, y, R, s, d]; const sx = 560 + 20 * wave(t, 1), sy = 330 + 14 * wave(t, 1, 0.25); void sx; void sy; for (let i = 0; i < 5; i++) ci(c, 1560, 560, 1, '#f8eed8');
};

/** Jalur awan bergaris lima memanjang dan bersilang gaya retro. */
export const X0974CloudTrailWeave: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
