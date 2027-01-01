import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, clamp, mix, rgba, rnd, arr, shuttleCv, camera, d3, quad, linesD, floorD, netD, at3, Cv, render3, lathe, vgrad, fillP, strokeP, V3, Face} from './bm';

const cam = camera([-15, -13, 10.5], [1.5, 1.5, 0.6], 50);
const Q0 = rnd(17), TR = arr(7, (i) => ({x: 12 + Q0() * 16, y: -14 + i * 6 + Q0() * 3, s: 1.2 + Q0() * 0.9}));
const RICE = arr(620, () => { let x = 0, y = 0; do { x = -13 + Q0() * 34; y = -15 + Q0() * 34; } while (Math.abs(x) < 8.6 && Math.abs(y) < 5); return {x, y, h: 0.55 + Q0() * 0.5, p: Q0(), c: Q0()}; });
export const P0418PaddyFieldCourt: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = vgrad(c, [[0, '#8fd6f0'], [0.42, '#e5f7d8']]); c.fillRect(0, 0, W, H);
    const o = {amb: 0.5, sky: '#1d5a3a', light: [-0.4, -0.7, 0.9] as V3, fog: '#d5f0d0', f0: 24, f1: 70}; const f: Face[] = [];
    for (let i = 0; i < 9; i++) { const a = -24 + i * 9, h = 5 + ((i * 5) % 4) * 1.9; f.push({p: [[44, a - 9, 0], [44, a + 9, 0], [44, a, h]], c: '#5fa88a', bias: 20}, {p: [[40, a - 2, 0], [44, a + 9, 0], [44, a, h]], c: '#4f9a7c', bias: 20}); } render3(c, cam, f, o);
    for (let k = 0; k < 4; k++) { const x = mod(k / 4 + t * 1 / 1, 1) * 2500 - 300, y = 90 + k * 52; c.globalAlpha = 0.9; for (const [dx, r] of [[0, 40], [50, 56], [110, 44], [160, 28]]) { c.fillStyle = '#fff'; c.beginPath(); for (let j = 0; j < 7; j++) c.lineTo(x + dx + Math.cos((j / 7) * TAU) * r * 1.25, y + Math.sin((j / 7) * TAU) * r * 0.6); c.fill(); } c.globalAlpha = 1; }
    const g: Face[] = [], N = 18; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const x = -16 + i * 3.1, y = -18 + j * 2.9; g.push({p: quad([x, y, x + 3.1, y + 2.9], -0.05), c: mix('#7fbf4a', '#a8d65a', ((i * 3 + j * 7) % 5) / 5)}); } render3(c, cam, g, {...o, amb: 0.8});
    for (const q of [[-16, 5.1, 40, 5.6], [-16, -5.6, 40, -5.1], [8.8, -18, 9.3, 34], [-9.3, -18, -8.8, 34]]) fillP(c, d3(cam, quad(q)), '#c99f63');
    fillP(c, floorD(cam, 1.7), '#d9b070'); fillP(c, floorD(cam, 0.7), '#e6a14e'); fillP(c, linesD(cam, 1.7), '#fffdf0');
    const R = RICE.map((r) => ({r, z: cam.to([r.x, r.y, 0])[2]})).sort((a, b) => b.z - a.z); let net = false; const nn = netD(cam, (u, v) => 0.08 * wave(t, 1, u) * v, 40, 7), drawNet = () => { strokeP(c, nn.mesh, 'rgba(60,70,50,.55)', 1.1); strokeP(c, nn.post, '#8a5a34', nn.pw * 1.6); fillP(c, nn.tape, '#fff'); };
    for (const {r, z} of R) { if (!net && z < cam.to([0, 0, 0])[2]) { net = true; drawNet(); } const w = 0.3 * (wave(t, 2, -(r.x + r.y) / 16) * 0.8 + 0.35 * wave(t, 3, r.p)), b = cam.p([r.x, r.y, 0]), k = cam.px([r.x, r.y, 0]); for (const a of [-0.32, 0, 0.32]) { const e = cam.p([r.x + w + a, r.y + w * 0.5, r.h * (1 - Math.abs(a) * 0.5)]); c.fillStyle = mix(mix('#3f9a3a', '#9ed84a', r.c), '#f0e070', clamp(w * 1.6 + 0.1)); c.beginPath(); c.moveTo(b[0] - k * 0.07, b[1]); c.lineTo(e[0], e[1]); c.lineTo(b[0] + k * 0.07, b[1]); c.fill(); } }
    for (const q of TR) render3(c, cam, [...lathe([[0.18, 0], [0.13, 1.6 * q.s]], '#8a5a3a', 6, 0, [q.x, q.y, 0]), ...lathe([[0.01, 4 * q.s], [1.0 * q.s, 2.6 * q.s], [1.2 * q.s, 1.8 * q.s], [0.01, 1.2 * q.s]], '#3f9f5a', 7, 0, [q.x + 0.12 * wave(t, 1, q.x), q.y, 0])], o);
    const s = at3(cam, [-3.5 + 1.2 * wave(t, 1), -1, 2.5 + 0.3 * wave(t, 2)], [0.8, 0.2, -0.5 + 0.2 * wave(t, 1)], 4.4), g0 = cam.p([-3.5 + 1.2 * wave(t, 1), -1, 0]); c.fillStyle = 'rgba(110,60,20,.3)'; c.beginPath(); c.ellipse(g0[0], g0[1], 20, 9, 0, 0, TAU); c.fill(); shuttleCv(c, s.x, s.y, s.s, s.rot, s.tilt, TAU * t * 2, {band: '#e2543f'});
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
