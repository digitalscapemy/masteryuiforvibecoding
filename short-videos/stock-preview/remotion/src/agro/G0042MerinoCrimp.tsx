import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Makro: gentian bulu Merino berkeriting selari, gelombang halus mengalir, kilauan lanolin. */
const LY = [[90, 0.25, 7, 1, '#54708f'], [110, 0.5, 11, 1, '#a9a594'], [120, 0.8, 15, 2, '#e6dcc4']] as const;
const FB = LY.map(([n], k) => R(4 + k, n, (r) => [r(), r(), r(), r()]));
const DRP = R(9, 34, (r) => [r(), r(), r()]);
export const G0042MerinoCrimp: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(165deg,#16304f,#2f5f8a 45%,#8fb0c4)'}}><Cv draw={(c) => {
      c.scale(2, 2); c.lineCap = 'round'; c.lineJoin = 'round';
      LY.forEach(([n, dp, lw, k, col], L) => FB[L].forEach(([a, b, q, z], i) => {
        const u = i / n, yb = 400 + u * 760 + (a - 0.5) * 60, amp = (9 + dp * 13) * (0.8 + q * 0.4), wl = 74 + dp * 46, w0 = lw * (0.6 + z * 0.7), pts: [number, number][] = [];
        for (let x = -40; x <= W + 40; x += 12) { const env = Math.sin(x * 0.0022 + b * 0.8 + L) * 120 + Math.sin(TAU * (t * 1) + x * 0.003 + b * 0.6) * 26 * dp; const th = Math.exp(-(((x - 1500) / 900) ** 2)); pts.push([x, yb - 250 * th + env * 0.6 + Math.sin((x / wl) * TAU - TAU * t * (k + 1) + b * 1.2 + u * 3) * amp]); }
        const path = (dx: number, dy: number) => { c.beginPath(); pts.forEach(([x, y], j) => j ? c.lineTo(x + dx, y + dy) : c.moveTo(x + dx, y + dy)); };
        path(0, 5); c.strokeStyle = 'rgba(18,26,40,.38)'; c.lineWidth = w0 + 5; c.stroke(); path(0, 0); c.strokeStyle = mix(col, '#8f7f62', q * 0.35); c.lineWidth = w0; c.stroke(); path(0, -w0 * 0.2); c.strokeStyle = mix(col, '#ffffff', 0.55); c.lineWidth = w0 * 0.34; c.stroke();
        if (L === 2) { const g = (t * 1 + a) % 1, X = g * (W + 600) - 300; c.save(); path(0, -w0 * 0.15); const gr = c.createLinearGradient(X - 200, 0, X + 200, 0); gr.addColorStop(0, 'rgba(255,240,190,0)'); gr.addColorStop(0.5, 'rgba(255,244,205,.95)'); gr.addColorStop(1, 'rgba(255,240,190,0)'); c.strokeStyle = gr; c.lineWidth = w0 * 0.6; c.stroke(); c.restore(); }
      }));
      for (const [a, b, q] of DRP) { const x = ((a + t) % 1) * (W + 200) - 100, y = 90 + b * 900 + Math.sin(TAU * (t * 2 + q)) * 24, r = 3 + q * 12, g = c.createRadialGradient(x, y, 0, x, y, r * 2.4); g.addColorStop(0, 'rgba(255,240,200,.75)'); g.addColorStop(1, 'rgba(255,240,200,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 2.4, 0, 7); c.fill(); }
    }} /></AbsoluteFill>
  );
};
