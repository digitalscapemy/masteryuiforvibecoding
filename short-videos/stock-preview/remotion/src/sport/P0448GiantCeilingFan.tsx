import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, clamp, mix, rgba, arr, shuttleCv, camera, d3, quad, Cv, render3, lathe, tube, fillP, strokeP, V3, Face} from './bm';

const LK = camera([0, 0, 0], [0.18, 0.05, 1], 92);
export const P0448GiantCeilingFan: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = '#eef3f4'; c.fillRect(0, 0, W, H);
    fillP(c, d3(LK, quad([-26, -18, 26, 18], 9.5)), '#e3eaec');
    for (let i = -4; i <= 4; i++) { const x = i * 5.2; fillP(c, d3(LK, quad([x - 1.1, -18, x + 1.1, 18], 9.5)), '#9fd6f2'); for (let j = 0; j < 3; j++) { const y = mod(j / 3 + i * 0.27 + t) * 44 - 22; fillP(c, d3(LK, arr(14, (k) => { const a = (k / 14) * TAU, r = 1 + 0.25 * Math.sin(k * 2.4 + j); return [clamp(x + Math.cos(a) * 1.5 * r, x - 1.1, x + 1.1), clamp(y + Math.sin(a) * 2.2 * r, -18, 18), 9.5] as V3; })), 'rgba(255,255,255,.8)'); } for (let y = -18; y <= 18; y += 3) fillP(c, d3(LK, quad([x - 1.1, y - 0.06, x + 1.1, y + 0.06], 9.48)), '#f7fafb'); }
    const o = {amb: 0.5, sky: '#5f7480', light: [0.5, 0.3, -1] as V3}; const f: Face[] = [];
    for (let i = -4; i <= 4; i++) { const x = i * 5.2 + 2.6; f.push(...tube([[x, -18, 9.0], [x, 18, 9.0]], 0.14, '#ffffff', 6), ...tube([[x, -18, 7.9], [x, 18, 7.9]], 0.11, '#ffffff', 6)); for (let y = -18; y < 18; y += 2.4) f.push(...tube([[x, y, 9], [x, y + 1.2, 7.9], [x, y + 2.4, 9]], 0.055, '#d9e3e7', 5)); } render3(c, LK, f, o);
    const a0 = t * TAU, cx = 1.3, cy = 0.5, z = 6.4; const blade = (a: number, zz: number, R0: number): V3[] => { const co = Math.cos(a), s = Math.sin(a), P = (r: number, w: number): V3 => [cx + co * r - s * w, cy + s * r + co * w, zz]; return [P(R0, -0.34), P(5.2, -0.24), P(5.55, 0.12), P(5.2, 0.3), P(R0, 0.36)]; };
    c.globalAlpha = 0.16; for (let b = 0; b < 6; b++) fillP(c, d3(LK, blade((b / 6) * TAU + a0 + 0.04, 9.45, 0.5)), '#33505f'); c.globalAlpha = 1;
    for (let g = 3; g >= 0; g--) for (let b = 0; b < 6; b++) { const a = (b / 6) * TAU + a0 - g * 0.028; c.globalAlpha = g ? 0.12 : 1; const d = d3(LK, blade(a, z, 0.5)), l = 0.5 + 0.5 * Math.cos(a - 0.6); fillP(c, d, mix('#a9bcc6', '#ffffff', l)); if (!g) { strokeP(c, d, '#7d94a1', 2); const tip = blade(a, z, 4.3); fillP(c, d3(LK, [tip[0], tip[1], tip[2], tip[3], tip[4]]), b % 2 ? '#f0763a' : '#2f8fa8'); } } c.globalAlpha = 1;
    render3(c, LK, lathe([[0.01, -0.55], [0.4, -0.5], [0.62, -0.2], [0.62, 0.3], [0.2, 0.5], [0.14, 2.6]], (j) => (j < 2 ? '#f0763a' : '#e8eef1'), 32, 2, [cx, cy, z], a0), o);
    const s = LK.p([-2.4 + 0.7 * wave(t, 1), -1.5 + 0.35 * wave(t, 1, 0.25), 3.6]); shuttleCv(c, s[0], s[1], 1.9, 205 + 18 * wave(t, 1, 0.4), -0.7, TAU * t * 2, {band: '#f0763a', v2: '#b3c6d2'});
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
