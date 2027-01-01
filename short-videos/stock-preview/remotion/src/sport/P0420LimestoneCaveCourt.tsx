import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, lerp, ss, mix, rgba, rnd, arr, shuttleCv, add, dot, camera, d3, linesD, floorD, netD, at3, Cv, render3, lathe, glow, vig, fillP, strokeP, V3, Face} from './bm';

const cam = camera([-12.5, -7.2, 4.6], [1.2, 0.6, 3.7], 72);
const MESH = (() => { const q = rnd(31), f: Face[] = [], N = 26, M = 11, P = arr(N + 1, (i) => arr(M + 1, (j) => { const a = (i / N) * TAU, v = j / M, R = lerp(13.5, 3.1, v ** 1.7) * (1 + 0.16 * (rnd((i % N) * 31 + j)() - 0.5) * (j === M ? 0.4 : 1.6)); return [Math.cos(a) * R + 2, Math.sin(a) * R + 1, v * 11 + (j && j < M ? (rnd((i % N) * 17 + j * 5)() - 0.5) * 0.9 : 0)] as V3; }));
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const c = mix(mix('#1f5b66', '#2f8a84', q()), '#e7b45e', ss(0.55, 1, j / M) * 0.75); f.push({p: [P[i][j], P[i + 1][j], P[i + 1][j + 1]], c}, {p: [P[i][j], P[i + 1][j + 1], P[i][j + 1]], c}); }
  for (let k = 0; k < 26; k++) { const a = q() * TAU, r = 5 + q() * 6, l = 1 + q() * 2.6, x = 2 + Math.cos(a) * r, y = 1 + Math.sin(a) * r, z = 10.6 - r * 0.42; f.push(...lathe([[0.01, -l], [0.16, -l * 0.5], [0.45, 0.6]], mix('#2a7a7c', '#c79a5a', q() * 0.5), 6, 0, [x, y, z])); } for (let k = 0; k < 14; k++) { const a = q() * TAU, r = 9 + q() * 2.6, l = 0.7 + q() * 1.7; f.push(...lathe([[0.7, 0], [0.3, l * 0.5], [0.01, l]], mix('#1f6a70', '#3a9a90', q()), 6, 0, [2 + Math.cos(a) * r, 1 + Math.sin(a) * r, 0])); }
  return f.filter((g) => { const c = g.p.reduce((a, b) => add(a, b), [0, 0, 0] as V3).map((v) => v / g.p.length) as V3; return dot(add(c, cam.eye, -1), cam.fwd) > 4; }); })();
const BATS = arr(9, (i) => ({p: i / 9, r: 2.5 + (i % 4) * 0.9, z: 6.2 + (i % 5) * 0.6}));
export const P0420LimestoneCaveCourt: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = '#0b2a33'; c.fillRect(0, 0, W, H); fillP(c, d3(cam, arr(40, (i) => [2 + 13.6 * Math.cos((i / 40) * TAU), 1 + 13.6 * Math.sin((i / 40) * TAU), 0] as V3)), '#2c6e6c');
    render3(c, cam, MESH, {amb: 0.5, sky: '#06202b', light: [0.1, -0.2, 1], fog: '#123f4a', f0: 14, f1: 40});
    fillP(c, floorD(cam, 0.9), '#e2a83f'); fillP(c, floorD(cam, 0.3), '#cf8a2c'); fillP(c, linesD(cam, 1.6), '#fff9e4');
    const n = netD(cam, (u, v) => 0.05 * wave(t, 1, u) * v, 44, 7); strokeP(c, n.mesh, 'rgba(255,250,230,.5)', 1.1); strokeP(c, n.post, '#3a2a1a', n.pw * 1.4); fillP(c, n.tape, '#fff');
    const sx = 1.2 * wave(t, 1), top = cam.p([2, 1, 11]), ft = cam.p([2 + sx, 0.4, 0]), rp = cam.px([2 + sx, 0.4, 0]) * 3.1, tp = cam.px([2, 1, 11]) * 2.6; for (const k of [1, 0.62]) { const g = c.createLinearGradient(0, top[1], 0, ft[1]); g.addColorStop(0, 'rgba(255,240,190,.5)'); g.addColorStop(1, 'rgba(255,226,150,.05)'); c.fillStyle = g; c.beginPath(); c.moveTo(top[0] - tp * k, top[1]); c.lineTo(top[0] + tp * k, top[1]); c.lineTo(ft[0] + rp * k, ft[1]); c.lineTo(ft[0] - rp * k, ft[1]); c.fill(); } glow(c, ft[0], ft[1], rp * 1.5, '#fff0b0', 0.55, 0.3);
    const q = rnd(3); for (let i = 0; i < 70; i++) { const u = mod(q() - t * (1 + (i % 2))), w = (q() - 0.5) * 1.6, x = lerp(ft[0] + w * rp, top[0] + w * tp, u) + 16 * wave(t, 1, q()); c.globalAlpha = Math.sin(Math.PI * u) * 0.8; c.fillStyle = '#fff6d2'; c.beginPath(); c.arc(x, lerp(ft[1], top[1], u), 1.5 + q() * 2.5, 0, TAU); c.fill(); } c.globalAlpha = 1;
    for (let i = 0; i < 6; i++) { const u = mod(t * 2 + i / 6), x = -3 + i * 2.1, a = cam.p([x, 5.2 - (i % 2) * 9.6, 6.5 * (1 - Math.min(1, u * 1.6) ** 2)]), s = cam.px([x, 5, 1]) * 0.03; if (u < 0.62) { c.fillStyle = '#c9fff6'; c.beginPath(); c.ellipse(a[0], a[1], s, s * 2, 0, 0, TAU); c.fill(); } else { const g = cam.p([x, 5.2 - (i % 2) * 9.6, 0]), k = (u - 0.62) / 0.38; c.strokeStyle = `rgba(201,255,246,${1 - k})`; c.lineWidth = 3; c.beginPath(); c.ellipse(g[0], g[1], 50 * k, 16 * k, 0, 0, TAU); c.stroke(); } }
    c.fillStyle = '#04161c'; for (const b of BATS) { const a = TAU * (t + b.p), p = cam.p([2 + Math.cos(a) * b.r, 1 + Math.sin(a) * b.r, b.z + 0.5 * wave(t, 2, b.p)]), s = 420 / p[2], f = wave(t, 18, b.p) * 0.5; c.beginPath(); for (const d of [-1, 1]) { c.moveTo(p[0], p[1] - s * 0.1); c.quadraticCurveTo(p[0] + d * s * 0.5, p[1] - s * (0.35 + f * 0.6), p[0] + d * s, p[1] - s * f * 0.7); c.quadraticCurveTo(p[0] + d * s * 0.72, p[1] + s * 0.02, p[0] + d * s * 0.5, p[1] + s * 0.14); c.quadraticCurveTo(p[0] + d * s * 0.3, p[1], p[0], p[1] + s * 0.24); } c.fill(); }
    const s = at3(cam, [-4.6, -1.4, 1.5 + 0.15 * wave(t, 1)], [0.6, 0.1, -0.6], 3.4); shuttleCv(c, s.x, s.y, s.s, s.rot, s.tilt, TAU * t, {band: '#1f8a84'}); vig(c, 0.5, '#031318');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
