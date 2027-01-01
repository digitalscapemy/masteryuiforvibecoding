import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, clamp, mix, rgba, rnd, arr, shuttleCv, camera, d3, quad, at3, Cv, glow, vig, vgrad, fillP, strokeP, V3} from './bm';

const cam = camera([-5.6, -0.7, 0.55], [1.5, 0.5, 0.0], 48);
const PL = (() => { const q = rnd(9), o: {y: number; x: number; l: number; c: string; g: number}[] = []; for (let j = -46; j < 62; j++) { let x = -5.4 + q() * -1; while (x < 18) { const l = 1.1 + q() * 1.6; o.push({y: j * 0.11, x, l, c: mix('#b9783c', '#e2aa66', q()), g: q()}); x += l; } } return o; })();
export const P0422PolishedFloorGleam: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = vgrad(c, [[0, '#2a1a12'], [0.34, '#6b4327']]); c.fillRect(0, 0, W, H);
    for (let i = 0; i < 26; i++) { const q = rnd(i + 60), x = q() * W, y = 30 + q() * 300, r = 24 + q() * 62; c.fillStyle = rgba(['#ffe2a8', '#fff6e0', '#e89a4a'][i % 3], 0.14 + 0.08 * wave(t, 1, q())); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
    for (const p of PL) { const d = d3(cam, quad([p.x, p.y, p.x + p.l - 0.006, p.y + 0.107])); if (d) fillP(c, d, mix(p.c, '#7a4a28', clamp((p.x - 3) / 14))); }
    for (const p of PL) { if (p.x > 7 || p.g < 0.3) continue; strokeP(c, d3(cam, arr(5, (i) => [p.x + (p.l * i) / 4, p.y + 0.03 + 0.05 * p.g + 0.012 * Math.sin(i * 2 + p.g * 9), 0.001] as V3), false), 'rgba(110,62,26,.3)', 1.4); }
    fillP(c, d3(cam, quad([-5.5, -0.1, 18, 0.0], 0.001)), 'rgba(255,255,255,.93)'); fillP(c, d3(cam, quad([1.1, -9, 1.2, 9], 0.001)), 'rgba(255,255,255,.9)'); fillP(c, d3(cam, quad([-5.5, 1.9, 18, 2.0], 0.001)), 'rgba(255,255,255,.88)');
    for (let i = 0; i < 6; i++) { const x = mod(i / 6 + t) * 21 - 4, y = ((i * 37) % 7) * 0.5 - 1.2, p = cam.p([x, y, 0]); if (p[2] < 0.3) continue; const e = Math.sin(Math.PI * mod(i / 6 + t)) ** 0.6, r = Math.min(900, cam.px([x, y, 0]) * 1.5); glow(c, p[0], p[1], r, '#fff6dc', 0.62 * e, 0.16); }
    c.save(); const g = c.createLinearGradient(0, 300, 0, 620); g.addColorStop(0, 'rgba(255,226,170,.55)'); g.addColorStop(1, 'rgba(255,226,170,0)'); c.fillStyle = g; c.fillRect(0, 335, W, 300); c.restore();
    const s = at3(cam, [-3.25, 0.62, 0.062], [-0.75, -0.6, -0.33], 2.3), b = cam.p([-3.25, 0.62, 0]); glow(c, b[0] + 60, b[1] + 10, 330, '#3a1c08', 0.75, 0.2);
    c.save(); c.globalAlpha = 0.16; c.translate(0, 2 * b[1] + 40); c.scale(1, -1); shuttleCv(c, s.x, s.y, s.s, s.rot, s.tilt, 0.3); c.restore(); shuttleCv(c, s.x, s.y, s.s, s.rot, s.tilt, 0.3, {v: '#fffaf0', v2: '#c9b79e', ln: '#9a8468'}); vig(c, 0.5, '#1a0c04');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
