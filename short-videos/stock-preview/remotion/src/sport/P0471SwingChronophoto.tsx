import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W} from '../lib';
import {mod, lerp, ss, rgba, rnd, shuttleCv, headPath, stringsD, Cv, Grain, glow, vig, vgrad, strokeP} from './bm';

export const P0471SwingChronophoto: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = vgrad(c, [[0, '#cfae7c'], [1, '#a37c49']]); c.fillRect(0, 0, W, H); glow(c, 1150, 560, 1000, '#f3deb2', 0.75); c.fillStyle = '#7d5a30'; c.fillRect(0, 930, W, 150); strokeP(c, `M0 930H${W}`, '#4e351a', 5); for (let i = 0; i < 17; i++) { strokeP(c, `M${i * 120 + 20} 952v${i % 5 ? 20 : 40}`, '#4e351a', 4); }
    const N = 22, PX = 1000, PY = 880, h = mod(t + 0.6) * (N + 9) - 2; for (let pass = 0; pass < 2; pass++) for (let i = 0; i < N; i++) { const u = i / (N - 1), a = lerp(-1.75, 1.35, u), d = h - i, lit = d < 0 ? 0 : Math.exp(-d / 6.5), al = 0.16 + 0.84 * lit * (1 - ss(N + 4, N + 7, h)); if ((lit > 0.5) !== (pass === 1)) continue; const ex = PX + Math.sin(a) * 290, ey = PY - 120 - Math.cos(a) * 250; c.save(); c.globalAlpha = al; c.translate(ex, ey); c.rotate(a * 1.16); c.scale(1.02, 1.02); c.translate(0, -470); strokeP(c, headPath(), '#fff6df', 15); strokeP(c, headPath(), '#3b2410', 8); strokeP(c, stringsD(12), 'rgba(255,246,223,.85)', 1.6); strokeP(c, 'M0 124V352', '#3b2410', 7); strokeP(c, 'M0 372V540', '#2a1808', 25); strokeP(c, 'M0 372V540', '#6e4b26', 9); c.restore(); }
    for (let i = 0; i < 9; i++) { const u = i / 8, d = h - 14 - i * 0.9, lit = d < 0 ? 0 : Math.exp(-d / 5), x = 1120 + u * 680, y = 190 + u * u * 420 + u * 60; shuttleCv(c, x, y, 1.5, 24 + u * 34, 0.25, i, {v: '#fff6df', v2: '#c9a878', ln: '#5a3a1c', cork: '#fff0d0', cork2: '#b08a58', band: '#3b2410', th: '#5a3a1c'}, 0.14 + 0.86 * lit * (1 - ss(N + 4, N + 7, h))); }
    const fl = Math.floor(mod(t) * 120); for (let i = 0; i < 16; i++) { const q = rnd(Math.floor(fl / 3) * 31 + i); strokeP(c, `M${q() * W} ${q() * H}q${(q() - 0.5) * 30} ${(q() - 0.5) * 30} ${(q() - 0.5) * 50} ${(q() - 0.5) * 60}`, `rgba(60,36,14,${0.12 + q() * 0.25})`, 1.5); } const q2 = rnd(Math.floor(fl / 12)); strokeP(c, `M${200 + q2() * 1500} 0V${H}`, 'rgba(255,246,223,.2)', 2); vig(c, 0.62, '#2a1606', 420);
  };
  return <AbsoluteFill><Cv draw={draw} /><Grain a={0.16} dark="#3b2410" light="#fff3d6" /></AbsoluteFill>;
};
