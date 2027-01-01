import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, hold, rgba, arr, shuttleCv, ortho, d3, quad, linesD, floorD, netD, rally, Cv, Grain, render3, box, lathe, vgrad, fillP, strokeP, V3, Face} from './bm';

const cam = ortho(34, -52, 33, 1130, 690);
export const P0409HallRoofLiftOff: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = vgrad(c, [[0, '#c9efe0'], [1, '#8fd3bd']]); c.fillRect(0, 0, W, H);
    fillP(c, d3(cam, quad([-60, -60, 60, 60])), '#a5dcc6'); fillP(c, d3(cam, quad([-60, -19, 60, -14.5])), '#6b8f92'); for (let i = -12; i < 12; i++) fillP(c, d3(cam, quad([i * 3, -16.9, i * 3 + 1.5, -16.6])), '#eef7f2');
    fillP(c, d3(cam, quad([-10, -14, 13.5, 14.8])), 'rgba(20,70,60,.22)');
    const X = 8.6, Y = 12.3, hh = 4.2, lift = hold(mod(t + 0.46), 0.06, 0.36, 0.6, 0.92) * 9.5, off = [-7.9, 0, 7.9];
    const o = {amb: 0.6, sky: '#1f5a50', light: [0.7, -0.5, 1.1] as V3};
    fillP(c, d3(cam, quad([-X, -Y, X, Y])), '#f3d9b0');
    off.forEach((y, i) => { fillP(c, floorD(cam, 0.45, [0, y, 0]), ['#1f9a72', '#f08a3c', '#2b7fb8'][i]); fillP(c, linesD(cam, 1.9, [0, y, 0]), '#fff'); });
    render3(c, cam, [...box(-X, 0, 0, 0.35, Y * 2, hh, '#fdf6e8', '#fff'), ...box(0, Y, 0, X * 2, 0.35, hh, '#f5e7cf', '#fff')], o);
    for (let i = 0; i < 9; i++) fillP(c, d3(cam, [[-X + 0.2, -11 + i * 2.6, 2.4], [-X + 0.2, -9.4 + i * 2.6, 2.4], [-X + 0.2, -9.4 + i * 2.6, 3.6], [-X + 0.2, -11 + i * 2.6, 3.6]]), '#9fe0ef');
    [...off].reverse().forEach((y, i) => { const cm = {...cam, to: (v: V3) => cam.to([v[0], v[1] + y, v[2]])}; const n = netD(cm as never, undefined, 30, 6); strokeP(c, n.mesh, 'rgba(40,70,70,.5)', 1); strokeP(c, n.post, '#3a4a50', 4); fillP(c, n.tape, '#fff'); const r = rally(t, 6 + i * 2, -4.5, 4.5, 1, 3.4, i * 0.37), s = cam.p([r.x, y + wave(t, 1, i / 3) * 1.4, 1 + (1 - r.y)]), g = cam.p([r.x, y + wave(t, 1, i / 3) * 1.4, 0]); c.fillStyle = 'rgba(10,50,40,.3)'; c.beginPath(); c.ellipse(g[0], g[1], 11, 5, 0, 0, TAU); c.fill(); shuttleCv(c, s[0], s[1], 0.36, r.rot, 0.2, TAU * t * 2); });
    render3(c, cam, [...box(0, -Y, 0, X * 2, 0.35, 1.1, '#f5e7cf', '#fff'), ...box(X, 0, 0, 0.35, Y * 2, 1.1, '#fdf6e8', '#fff')], o);
    // bumbung lengkung
    const R: Face[] = [], K = 12; for (let i = 0; i < K; i++) { const P = (u: number, y: number): V3 => { const a = Math.PI * (u / K); return [-Math.cos(a) * (X + 0.5), y, hh + lift + Math.sin(a) * 2.6]; }; for (let j = 0; j < 8; j++) { const a = -Y - 0.4 + (j * (Y * 2 + 0.8)) / 8, b = a + (Y * 2 + 0.8) / 8; R.push({p: [P(i, a), P(i + 1, a), P(i + 1, b), P(i, b)], c: i > 4 && i < 7 && j % 2 ? '#c8f3ff' : j % 2 ? '#f79a4f' : '#f28c3e'}); } } R.push({p: [...arr(K + 1, (i) => [-Math.cos(Math.PI * (i / K)) * (X + 0.5), -Y - 0.4, hh + lift + Math.sin(Math.PI * (i / K)) * 2.6] as V3)], c: '#fff1dc', bias: -3});
    render3(c, cam, R, o);
    for (const [x, y, s] of [[13, -9, 1], [13.5, -2, 1.25], [13, 6, 0.95], [-4, -13.3, 0.8], [4, -13.3, 0.9]]) render3(c, cam, [...lathe([[0.14, 0], [0.12, 1.1 * s]], '#8a5a3a', 8, 0, [x, y, 0]), ...lathe([[0.01, 3.6 * s], [0.75 * s, 2.5 * s], [1.0 * s, 1.5 * s], [0.5 * s, 0.9 * s], [0.01, 0.8 * s]], '#2fa37c', 9, 0, [x, y, 0], 0.06 * wave(t, 1, x))], o);
  };
  return <AbsoluteFill><Cv draw={draw} /><Grain a={0.04} /></AbsoluteFill>;
};
