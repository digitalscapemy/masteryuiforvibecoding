import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, lerp, clamp, mix, rgba, shuttleCv, Cv, glow, vgrad} from './bm';

export const P0454AirflowStreamlines: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = vgrad(c, [[0, '#070d24'], [1, '#0c1838']]); c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(120,160,255,.07)'; c.lineWidth = 1.5; for (let i = 0; i < 33; i++) { c.beginPath(); c.moveTo(i * 60, 0); c.lineTo(i * 60, H); c.stroke(); } for (let i = 0; i < 19; i++) { c.beginPath(); c.moveTo(0, i * 60); c.lineTo(W, i * 60); c.stroke(); }
    const S = 5.2, X = 760, Y = 600, bodyR = (x: number) => { const a = (X - x) / S; return a < -25 ? 0 : a < -12 ? S * 13 * Math.sqrt(Math.max(0, 1 - ((-a - 12) / 13) ** 2)) : a < 0 ? S * 13 : a < 66 ? S * (11 + (a / 66) * 22.5) : -1; };
    const col = (v: number) => { const p = ['#2b5bff', '#1fc7ff', '#35e6a0', '#ffe14d', '#ff7a3c', '#ff3d6e'], k = clamp(v) * 4.999, i = Math.floor(k); return mix(p[i], p[i + 1], k - i); };
    const N = 30; for (let n = 0; n < N; n++) { const o = ((n + 0.5) / N - 0.5) * 2, y0 = o * 440, sg = Math.sign(o), ao = Math.abs(y0); const P: number[][] = []; for (let i = 0; i <= 120; i++) { const x = W - i * 18 + 60, d = x - X, infl = Math.exp(-(((d + 110) / 330) ** 2)), R = 200; let y = Math.sqrt(ao * ao + R * R * infl * 0.72) * (1) * sg; const wk = clamp((X - 360 - x) / 500); y = lerp(y, y0 * (1 - 0.25 * wk * Math.exp(-ao / 240)), wk) + wk * Math.exp(-ao / 170) * 54 * Math.sin(TAU * (x / 300 + t * 2 + (sg > 0 ? 0.25 : 0))) * clamp(wk * 2); const sp = clamp(0.3 + 0.62 * infl * Math.exp(-(ao - 20) / 210) - wk * Math.exp(-ao / 150) * 0.34); P.push([x, Y + y, sp]); }
      for (let i = 0; i < 120; i += 2) { const a = P[i], b = P[i + 1], e = P[i + 2]; const rr = bodyR(a[0]); if (rr > 0 && Math.abs(a[1] - Y) < rr * 0.98) continue; const ph = mod(i / 40 + 0 - t * 4 + n * 0.37), hot = ph < 0.35 ? 1 - ph / 0.35 : 0; c.strokeStyle = rgba(col(a[2]), 0.42 + 0.58 * hot); c.lineWidth = 3 + 3 * hot; c.lineCap = 'round'; c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(b[0], b[1], e[0], e[1]); c.stroke(); } }
    glow(c, X + 130, Y, 200, '#ff3d6e', 0.45 + 0.1 * wave(t, 2)); shuttleCv(c, X, Y, S, 0, 0.14, TAU * t, {v: '#ffffff', v2: '#8fa9d6', ln: '#5f78a8', band: '#ff3d6e'});
    for (let i = 0; i < 60; i++) { c.fillStyle = col(i / 59); c.fillRect(1480 + i * 5, 1000, 5.5, 16); } for (let i = 0; i < 6; i++) { c.fillStyle = '#9fb4e6'; c.fillRect(1480 + i * 59, 1020, 2.5, 10); }
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
