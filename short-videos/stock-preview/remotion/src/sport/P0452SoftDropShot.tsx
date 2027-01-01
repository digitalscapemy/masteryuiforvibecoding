import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, lerp, clamp, ss, rgba, rnd, pts, shuttleCv, Cv, Grain, strokeP, wash} from './bm';

export const P0452SoftDropShot: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = '#fbf8fb'; c.fillRect(0, 0, W, H); wash(c, [[-60, -60], [W + 60, -60], [W + 60, 620], [-60, 560]], '#d9cdef', 0.6, 2, 30); wash(c, [[500, -60], [W + 60, -60], [W + 60, 420], [700, 300]], '#f6d6e0', 0.5, 4, 40); wash(c, [[-60, 760], [W + 60, 740], [W + 60, H + 60], [-60, H + 60]], '#9fcfae', 0.8, 6, 16); wash(c, [[-60, 860], [W + 60, 880], [W + 60, H + 60], [-60, H + 60]], '#76b492', 0.4, 8, 26);
    strokeP(c, `M-20 905C600 896 1300 900 ${W + 20} 892`, 'rgba(255,255,255,.95)', 15); strokeP(c, 'M1230 905L1390 1100', 'rgba(255,255,255,.9)', 13);
    // net serong
    const x0 = 700, y0 = 470, x1 = 900, y1 = 380; for (let i = 0; i <= 15; i++) { const u = i / 15, w = 6 * wave(t, 1, u); strokeP(c, `M${lerp(x0, x1, u)} ${lerp(y0, y1, u)}Q${lerp(x0, x1, u) + w} ${lerp(y0, y1, u) + 90} ${lerp(x0, x1, u) + w * 0.6} ${lerp(y0 + 200, y1 + 160, u)}`, 'rgba(96,84,130,.55)', 2.2); } for (let j = 1; j <= 9; j++) strokeP(c, `M${x0} ${y0 + j * 22}Q800 ${lerp(y0, y1, 0.5) + j * 20 + 5 * wave(t, 1)} ${x1} ${y1 + j * 17.6}`, 'rgba(96,84,130,.55)', 2.2); wash(c, [[x0, y0 - 14], [x1, y1 - 12], [x1, y1 + 14], [x0, y0 + 18]], '#ffffff', 1, 5, 2, 8); strokeP(c, pts([[x0, y0 - 14], [x1, y1 - 12], [x1, y1 + 14], [x0, y0 + 18]]), 'rgba(96,84,130,.5)', 2.5); wash(c, [[x0 - 13, y0 - 30], [x0 + 9, y0 - 30], [x0 + 11, 930], [x0 - 13, 930]], '#8a6fb5', 1, 7, 2, 6); wash(c, [[x1 - 7, y1 - 22], [x1 + 7, y1 - 22], [x1 + 8, 770], [x1 - 7, 770]], '#a58bc9', 1, 9, 2, 6);
    const P = (u: number) => { const e = u; return [lerp(330, 1180, 1 - (1 - e) ** 1.6), 420 - 200 * Math.sin(Math.min(1, e * 2.1) * Math.PI * 0.5) * (1 - ss(0.35, 1, e)) + 470 * ss(0.3, 1, e) ** 1.3]; }; const u = mod(t + 0.55), fl = clamp(u / 0.72), v = P(fl), w = P(Math.min(1, fl + 0.02)), w0 = P(Math.max(0, fl - 0.02)), fa = ss(0, 0.04, u) * (1 - ss(0.9, 0.99, u));
    for (let i = 0; i < 24; i++) { const k = i / 24; if (k > fl) break; const p = P(k); c.fillStyle = `rgba(150,110,190,${0.34 * fa})`; c.beginPath(); c.arc(p[0], p[1], 5, 0, TAU); c.fill(); }
    const shd = 1 - clamp((880 - v[1]) / 700); c.fillStyle = `rgba(60,90,80,${0.28 * fa * (0.3 + shd)})`; c.beginPath(); c.ellipse(v[0], 922, 36 + 50 * shd, 9 + 6 * shd, 0, 0, TAU); c.fill();
    const bn = fl >= 1 ? Math.abs(Math.sin(ss(0.72, 0.86, u) * Math.PI * 2)) * 24 * (1 - ss(0.72, 0.86, u)) : 0; for (let g = 0; g < 2; g++) shuttleCv(c, v[0] + g * 2, v[1] - bn - g * 2, 2.5, fl < 1 ? (Math.atan2(w[1] - w0[1], w[0] - w0[0]) * 360) / TAU : 78, 0.25, TAU * t * 2, {v: g ? '#fffdff' : '#e6dcf4', v2: '#b6a6d6', ln: '#9a88c0', band: '#6fae8c', cork: '#fff6ea', cork2: '#e3c9b0', th: '#c9bce6'}, fa * (g ? 0.85 : 0.6));
    for (let i = 0; i < 26; i++) { const q = rnd(i + 60), x = q() * W, y = q() * 700, r = 3 + q() * 11; c.fillStyle = rgba(['#b59ad6', '#f0a8bf', '#9fcfae'][i % 3], 0.22 + 0.1 * wave(t, 1, q())); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  };
  return <AbsoluteFill><Cv draw={draw} /><Grain a={0.1} dark="#7a6a90" k={0.5} fib={500} /></AbsoluteFill>;
};
