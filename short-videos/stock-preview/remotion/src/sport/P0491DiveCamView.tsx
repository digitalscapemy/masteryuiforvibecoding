import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, mix, rgba, rnd, shuttleCv, camera, d3, quad, linesD, floorD, netD, Cv, glow, vig, fillP, strokeP} from './bm';

export const P0491DiveCamView: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    const z = 9.5 + 3.4 * wave(t, 1, 0.25), a = t * TAU, cam = camera([0.9 * Math.cos(a), 0.9 * Math.sin(a), z], [0.15 * Math.cos(a + 1), 0.15 * Math.sin(a + 1), 0], 74, W / 2, H / 2, 0); c.fillStyle = '#0c1f5c'; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 5; i++) for (let j = 0; j < 9; j++) { const q = rnd(i * 20 + j); void q; } fillP(c, d3(cam, quad([-16, -11, 16, 11])), '#12308a'); for (let k = 0; k < 5; k++) for (let i = 0; i < 44; i++) for (const s of [-1, 1]) { const x = -13 + i * 0.6, y = s * (5.7 + k * 0.75), p = cam.p([x, y, k * 0.3]), r = cam.px([x, y, 0]) * 0.22, q = rnd(i * 9 + k * 90 + s); c.fillStyle = mix('#1c49b8', '#ffd02e', q() > 0.8 ? 1 : 0); c.beginPath(); c.roundRect(p[0] - r, p[1] - r, r * 2, r * 2, r * 0.5); c.fill(); }
    fillP(c, floorD(cam, 1.5), '#1a46b0'); fillP(c, floorD(cam, 0.75), '#2b6df0'); const g0 = cam.p([0, 0, 0]); glow(c, g0[0], g0[1], 620, '#8fc0ff', 0.4); fillP(c, linesD(cam, 1.6), '#ffffff'); const n = netD(cam, undefined, 44, 6); strokeP(c, n.mesh, 'rgba(230,240,255,.55)', 1.4); strokeP(c, n.post, '#ffd02e', 12); fillP(c, n.tape, '#fff');
    const sh = cam.p([2.2, 1.0, 0]), h = 1 / z; c.fillStyle = `rgba(6,16,60,${0.18 + h})`; c.beginPath(); c.ellipse(sh[0], sh[1], 30 + 260 * h, 26 + 220 * h, 0, 0, TAU); c.fill();
    for (let i = 0; i < 70; i++) { const q = rnd(i + 4), b = q() * TAU, u = mod(q() + t * (3 + (i % 3))), r0 = 420 + u * 800; strokeP(c, `M${960 + Math.cos(b) * r0} ${540 + Math.sin(b) * r0}L${960 + Math.cos(b) * (r0 + 60 + u * 190)} ${540 + Math.sin(b) * (r0 + 60 + u * 190)}`, `rgba(220,235,255,${0.5 * Math.sin(Math.PI * u) * (0.35 + 0.65 * Math.max(0, -wave(t, 1)))})`, 3 + u * 4); }
    const S = 4.4, rr = t * 360; shuttleCv(c, 960 + 10 * wave(t, 3), 560 + 8 * wave(t, 2), S, rr + 60, -1.22, TAU * t * 2, {band: '#ffd02e', v2: '#a9bfe6', ln: '#7f9bd0'}); vig(c, 0.4, '#040c2c');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
