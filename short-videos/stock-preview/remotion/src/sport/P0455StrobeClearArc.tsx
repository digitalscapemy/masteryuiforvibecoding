import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, W} from '../lib';
import {mod, lerp, ss, rgba, arr, pts, shuttleCv, headPath, stringsD, Cv, glow, vig, fillP, strokeP} from './bm';

export const P0455StrobeClearArc: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = '#05070c'; c.fillRect(0, 0, W, H); glow(c, 960, 1100, 1300, '#0f4a66', 0.5); fillP(c, `M0 930H${W}V${H}H0Z`, '#07131d'); strokeP(c, `M0 930H${W}`, 'rgba(160,230,255,.35)', 3); const N = 17, P = (u: number) => { const e = 1 - (1 - u) ** 1.3; return [lerp(170, 1740, e), 860 - 690 * (1 - (2 * u ** 1.25 - 1) ** 2)]; };
    strokeP(c, pts(arr(60, (i) => P(i / 59)), false), 'rgba(120,220,255,.14)', 3); const h = mod(t + 0.55) * (N + 5) - 1;
    for (let i = 0; i < N; i++) { const u = i / (N - 1), p = P(u), a = P(Math.max(0, u - 0.01)), b = P(Math.min(1, u + 0.01)), d = h - i, lit = d < 0 ? 0 : Math.exp(-d / 5), al = 0.2 + 0.8 * lit * (1 - ss(N + 2, N + 4, h)); let rot = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 360) / TAU; if (i === 0) rot -= 40; if (lit > 0.5) glow(c, p[0], p[1], 190, '#8fe6ff', (lit - 0.5) * 1.1); shuttleCv(c, p[0], p[1], 1.75, rot, 0.22, i * 0.7, {v: '#ffffff', v2: '#7fb0c8', ln: '#4a7a92', band: '#2fd0ff', th: '#dff6ff'}, al); c.fillStyle = `rgba(140,225,255,${al * 0.8})`; c.fillRect(p[0] - 1.5, 930, 3, 16); }
    const r = (x: number, rot: number, f: number, col: string) => { c.save(); c.translate(x, 800); c.rotate(rot); c.globalAlpha = 0.35 + 0.65 * f; strokeP(c, headPath(), col, 10); strokeP(c, stringsD(14), 'rgba(230,248,255,.6)', 1); strokeP(c, 'M0 124V352', '#9fb8c6', 8); strokeP(c, 'M0 374V540', '#3a5464', 26); c.restore(); }; r(70, -0.25, pulse(mod(t + 0.55), 0.045, 0.03), '#2fd0ff'); r(1860, 0.35, pulse(mod(t + 0.55), 0.77, 0.03), '#ff5a7a');
    const sx = 60 + mod(t + 0.55) * 0; void sx; vig(c, 0.5);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
