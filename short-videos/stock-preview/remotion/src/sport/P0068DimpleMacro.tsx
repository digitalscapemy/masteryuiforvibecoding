import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Permukaan lekuk bola dekat: lorekan setiap lekuk dikira dari arah cahaya yang menyapu; bola berputar satu petak simetri. */
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
const PT = (() => { const o: number[][] = [], N = 620; for (let i = 0; i < N; i++) { const y = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y * y), a = i * 2.399963; o.push([q * Math.cos(a), y, q * Math.sin(a)]); } return o; })();

export const P0068DimpleMacro: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#0c1420'}}>
      <Cv d={(c) => {
        const R = 1180, X = 1330, Y = 1060, L = [Math.cos(TAU * t) * 0.75 - 0.15, -0.62, 0.5 + 0.35 * Math.sin(TAU * t)], m = Math.hypot(L[0], L[1], L[2]), l = L.map((v) => v / m);
        const bg = c.createRadialGradient(300 + 900 * (l[0] + 0.5), 160, 20, 700, 400, 1500); bg.addColorStop(0, '#3f6a94'); bg.addColorStop(0.5, '#16263a'); bg.addColorStop(1, '#080d16'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
        const g = c.createRadialGradient(X + l[0] * R * 0.72, Y + l[1] * R * 0.72, 30, X, Y, R * 1.02); g.addColorStop(0, '#ffffff'); g.addColorStop(0.35, '#e6edf3'); g.addColorStop(0.7, '#9fb0c2'); g.addColorStop(0.92, '#4c6078'); g.addColorStop(1, '#22344a'); c.fillStyle = g; c.beginPath(); c.arc(X, Y, R, 0, TAU); c.fill();
        const a = TAU * t, ca = Math.cos(a), sa = Math.sin(a), s = R * 0.066;
        for (const [x0, y0, z0] of PT) { const x = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.06) continue; const px = X + x * R, py = Y + y0 * R; if (px < -90 || px > W + 90 || py < -90 || py > H + 90) continue; const h = Math.hypot(x, y0) || 1, an = Math.atan2(y0, x), d = Math.max(0, x * l[0] + y0 * l[1] + z * l[2]), tx = l[0] - d * x, ty = l[1] - d * y0; c.save(); c.translate(px, py); c.rotate(an); c.scale(z, 1); c.rotate(-an); const gx = tx * s * 0.95, gy = ty * s * 0.95, q = c.createLinearGradient(gx, gy, -gx, -gy), k = 0.25 + 0.75 * d; void h; q.addColorStop(0, `rgba(26,44,68,${0.5 * k + 0.12})`); q.addColorStop(0.5, `rgba(120,142,166,${0.26})`); q.addColorStop(1, `rgba(255,255,255,${0.85 * k})`); c.fillStyle = q; c.beginPath(); c.arc(0, 0, s, 0, TAU); c.fill(); c.strokeStyle = `rgba(255,255,255,${0.35 * k})`; c.lineWidth = 2; c.stroke(); c.restore(); }
        const v = c.createLinearGradient(0, 0, 900, 0); v.addColorStop(0, 'rgba(8,13,22,0.55)'); v.addColorStop(1, 'rgba(8,13,22,0)'); c.fillStyle = v; c.fillRect(0, 0, 900, H); const r = mulberry32(6); for (let i = 0; i < 50; i++) { const x = (r() * W + 120 * Math.sin(TAU * (t + r()))) % W, y = r() * 700; c.fillStyle = `rgba(200,225,255,${0.12 + 0.16 * Math.sin(TAU * (t * 2 + r()))})`; c.beginPath(); c.arc(x, y, 2 + r() * 5, 0, TAU); c.fill(); }
      }} />
    </AbsoluteFill>
  );
};
