import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, lerp, ss, mix, rgba, rnd, add, camera, d3, quad, linesD, floorD, netD, Cv, vig, vgrad, fillP, strokeP, V3} from './bm';

const cam = camera([-9.6, -5.9, 1.25], [1.2, 0.6, 0.75], 62);
export const P0441PerimeterLedBoards: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = vgrad(c, [[0, '#04050b'], [0.5, '#0a0d1a'], [1, '#05060c']]); c.fillRect(0, 0, W, H);
    for (let i = 0; i < 60; i++) { const q = rnd(i + 11), x = q() * W, y = 60 + q() * 330; c.fillStyle = rgba(['#6fe7ff', '#ff7bd5', '#ffe08a'][i % 3], 0.08 + 0.08 * wave(t, 1 + (i % 2), q())); c.beginPath(); c.arc(x, y, 8 + q() * 26, 0, TAU); c.fill(); }
    fillP(c, d3(cam, quad([-30, -30, 40, 40])), '#0a0d18');
    const hue = (s: number) => { const u = mod(s - t * 2 / 1), a = ['#1fd6ff', '#7a5cff', '#ff4fa8', '#ffb24a', '#25e0a0'], k = mod(u * 5, 5), i = Math.floor(k); return mix(a[i], a[(i + 1) % 5], ss(0.55, 1, k - i)); };
    const runs: [V3, V3][] = [[[10.2, -5.2, 0], [10.2, 5.4, 0]], [[10.2, 5.4, 0], [-10, 5.4, 0]]]; let acc = 0; const seg: {a: V3; b: V3; s: number}[] = [];
    for (const [a, b] of runs) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 0.3); for (let i = 0; i < n; i++) { const f = (k: number): V3 => [lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n), 0]; seg.push({a: f(i), b: f(i + 1), s: (acc + (L * i) / n) / 15.4}); } acc += L; }
    fillP(c, floorD(cam, 1.6), '#0d2536'); const mat = new Path2D(floorD(cam, 1)); c.fillStyle = '#123a52'; c.fill(mat);
    for (const s of seg) { const n: V3 = s.a[0] === s.b[0] ? [-1, 0, 0] : [0, -1, 0], col = hue(s.s); for (let k = 0; k < 7; k++) fillP(c, d3(cam, [add(s.a, n, k * 0.62), add(s.b, n, k * 0.62), add(s.b, n, k * 0.62 + 0.62), add(s.a, n, k * 0.62 + 0.62)]), rgba(col, 0.4 * (1 - k / 7) ** 2)); }
    for (const s of seg) { const col = hue(s.s), u = (z: number, p: V3): V3 => [p[0], p[1], z]; fillP(c, d3(cam, [u(0, s.a), u(0, s.b), u(1.02, s.b), u(1.02, s.a)]), '#05060c'); fillP(c, d3(cam, [u(0.08, s.a), u(0.08, s.b), u(0.95, s.b), u(0.95, s.a)]), col); const h = 0.5 + 0.3 * Math.sin(TAU * (s.s * 4 - t * 3)); fillP(c, d3(cam, [u(h - 0.07, s.a), u(h - 0.07, s.b), u(h + 0.07, s.b), u(h + 0.07, s.a)]), mix(col, '#ffffff', 0.75)); for (let z = 0.2; z < 0.95; z += 0.15) strokeP(c, d3(cam, [u(z, s.a), u(z, s.b)], false), 'rgba(4,6,14,.28)', 2); }
    for (let i = 0; i < 8; i++) { const a: V3 = i < 4 ? [10.1, -5.2 + i * 2.65, 0] : [10.2 - (i - 3) * 2.9, 5.3, 0]; strokeP(c, d3(cam, [a, add(a, [0, 0, 1], 1.02)], false), '#05060c', cam.px(a) * 0.05); }
    fillP(c, linesD(cam, 1.3), 'rgba(240,250,255,.92)'); const n = netD(cam, (u, v) => 0.03 * wave(t, 1, u) * v, 60, 9); strokeP(c, n.mesh, 'rgba(210,230,250,.4)', 1.1); strokeP(c, d3(cam, [[0, -3.05, 0], [0, -3.05, 1.55]], false), '#e8eef6', n.pw * 1.1); strokeP(c, d3(cam, [[0, 3.05, 0], [0, 3.05, 1.55]], false), '#e8eef6', n.pw2 * 1.1); fillP(c, n.tape, '#ffffff'); vig(c, 0.55);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
