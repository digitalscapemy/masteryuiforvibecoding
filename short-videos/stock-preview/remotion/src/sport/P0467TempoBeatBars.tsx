import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, lerp, mix, shuttleCv, camera, quad, at3, Cv, render3, box, lathe, glow, vgrad, V3} from './bm';

const cam = camera([0.4, -11.5, 5.0], [0.4, 0, 1.5], 50);
export const P0467TempoBeatBars: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = vgrad(c, [[0, '#ffe9a8'], [1, '#ffd36b']]); c.fillRect(0, 0, W, H); const o = {amb: 0.68, sky: '#a5622a', light: [-0.5, -0.8, 1] as V3}; const C = ['#3f8fe0', '#ffffff', '#ff8a6b', '#7fd0c4', '#ffb52e'];
    render3(c, cam, [{p: quad([-14, -5, 14, 6], 0), c: '#ffe08a'}], {...o, amb: 1}); const N = 10, X = (i: number) => -4.35 + i * 1.05, q = mod(t) * 20, seq = (k: number) => { const m = mod(k, 20); return m < 10 ? m : 19 - m; }; const i0 = Math.floor(q), fr = q - i0;
    const h = (i: number) => { let b = 0; for (let k = i0 - 7; k <= i0; k++) if (seq(k) === i) { const a = q - k; b += Math.exp(-a * 0.62) * Math.cos(a * 2.3) ; } return 0.95 + 0.35 * Math.sin(i * 1.7) + 0.3 * wave(t, 2, i / 10) + (b > 0 ? -0.55 * b : -0.35 * b); };
    for (let i = 0; i < N; i++) { const s = cam.p([X(i), 0, 0]), r = cam.px([X(i), 0, 0]); glow(c, s[0] + r * 0.5, s[1] + r * 0.18, r * 1.4, '#a5622a', 0.3, 0.4); }
    for (let i = 0; i < N; i++) { const z = h(i) + 0.5; render3(c, cam, [...box(X(i), 0, 0, 0.84, 0.84, z, C[i % 5], mix(C[i % 5], '#ffffff', 0.4))], o); }
    for (let j = 0; j < 12; j++) render3(c, cam, lathe([[0.3, 0], [0.3, 0.16], [0.01, 0.2]], C[(j * 3) % 5], 20, 0, [-7 + j * 1.35, -2.6, 0.0 + 0.3 * Math.max(0, wave(t, 5, j / 12))]), o);
    const a = seq(i0), b = seq(i0 + 1), x = lerp(X(a), X(b), fr), za = h(a) + 0.5, zb = h(b) + 0.5, z = lerp(za, zb, fr) + 2.1 * (1 - (2 * fr - 1) ** 2) + 0.35, dir: V3 = [(X(b) - X(a)) / 1.05, 0, -(2 * fr - 1) * 6]; const s = at3(cam, [x, 0, z], a === b ? [0.05, 0, -1] : dir, 1); shuttleCv(c, s.x, s.y, cam.px([x, 0, z]) * 0.0155, s.rot, s.tilt, TAU * t * 2, {v: '#ffffff', v2: '#e5cfa0', ln: '#c9a66a', band: '#3f8fe0'});
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
