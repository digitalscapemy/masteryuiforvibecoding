import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {clamp, mix, rgba, rnd, arr, shuttleGeo, add, dot, norm, camera, d3, Cv, glow, vig, vgrad, fillP, strokeP, V3} from './bm';

const cam = camera([3.4, -9.5, 0.6], [0.2, 0, 3.55], 56);
const ST = (() => { const q = rnd(5), o: {v: V3; p: number}[] = []; for (let k = 0; k < 11; k++) for (let i = 0; i < 64; i++) { const a = (i / 64) * TAU + k * 0.03; o.push({v: [Math.cos(a) * (13 + k), Math.sin(a) * (13 + k), -1 + k * 0.75], p: q()}); } return o; })();
export const P0412HangingScreenCube: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = vgrad(c, [[0, '#0b0714'], [0.6, '#24103a'], [1, '#0c0618']]); c.fillRect(0, 0, W, H);
    for (const s of ST) { const p = cam.p(s.v); if (p[2] < 2) continue; const r = cam.px(s.v) * 0.19, l = 0.5 + 0.5 * wave(t, 1, s.p); c.fillStyle = mix('#2b1643', '#6a2d86', s.p); c.fillRect(p[0] - r, p[1] - r, r * 2, r * 1.7); if (s.p > 0.72) { c.fillStyle = rgba(s.p > 0.86 ? '#ff6ad5' : '#9be7ff', 0.25 + 0.6 * l); c.beginPath(); c.arc(p[0], p[1] - r * 0.8, r * 0.28, 0, TAU); c.fill(); } }
    for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; fillP(c, d3(cam, [[0, 0, 11], [Math.cos(a) * 24, Math.sin(a) * 24, 8.6], [Math.cos(a + 0.05) * 24, Math.sin(a + 0.05) * 24, 8.6]]), '#1a0c2a'); }
    const yaw = (t * TAU) / 4, R = (v: V3): V3 => [v[0] * Math.cos(yaw) - v[1] * Math.sin(yaw), v[0] * Math.sin(yaw) + v[1] * Math.cos(yaw), v[2]], w = 2.1, z0 = 2.6, z1 = 5.0;
    for (const [x, y] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) strokeP(c, d3(cam, [R([x * 1.2, y * 1.2, z1]), R([x * 0.4, y * 0.4, 10])], false), '#8a7aa5', 4);
    glow(c, W / 2, 560, 780, '#d645ff', 0.35);
    const sides = arr(4, (i) => { const a = (i * TAU) / 4, M = (u: number, v: number): V3 => R([w * Math.cos(a) - u * Math.sin(a), w * Math.sin(a) + u * Math.cos(a), v]); return {M, z: cam.to(M(0, 3.7))[2], i, n: R([Math.cos(a), Math.sin(a), 0])}; }).sort((a, b) => b.z - a.z);
    for (const s of sides) { const {M} = s, fac = dot(s.n, norm(add(cam.eye, M(0, 3.7), -1))); if (fac < 0) continue;
      fillP(c, d3(cam, [M(-w, z0), M(w, z0), M(w, z1), M(-w, z1)]), '#0d0a18');
      const N = 42, K = 22, cu = 2 * w - 0.3, hz = z1 - z0 - 0.24; const g = shuttleGeo(0.35, 0), sx = Math.cos(0.9), sy = Math.sin(0.9);
      const inS = (u: number, v: number) => { const X = u * 46, Y = v * 46, rx = X * sx + Y * sy, ry = -X * sy + Y * sx; if (rx > -2 && rx < 25) return Math.abs(ry) < 13 * Math.sqrt(Math.max(0, 1 - (Math.max(0, rx - 10) / 15) ** 2)) ? 2 : 0; if (rx <= -2 && rx > -66) { const r = 11 + (-rx / 66) * 22.5; if (Math.abs(ry) < r) return Math.sin(Math.acos(clamp(ry / r, -1, 1)) * 8 + t * TAU * 4) > -0.5 || rx > -26 && rx < -20 ? 1 : 0; } return 0; }; void g;
      for (let a = 0; a < N; a++) for (let b = 0; b < K; b++) { const u = (a + 0.5) / N - 0.5, v = (b + 0.5) / K - 0.5, h = inS(u * cu / hz * 1.9 + 0.35, -v * 1.9 - 0.2); const wv = 0.5 + 0.5 * Math.sin(TAU * (u * 1.5 + v + t * 2)); const col = h === 2 ? '#ffe08a' : h === 1 ? '#ffffff' : mix(mix('#4b0f8a', '#ff3fb4', wv), '#120828', 0.35); const p = cam.p(M(u * cu, (z0 + z1) / 2 + v * hz)), r = cam.px(M(u * cu, 3.7)) * 0.041; c.fillStyle = mix(col, '#0d0a18', (1 - fac) * 0.35); c.fillRect(p[0] - r * Math.max(0.35, fac), p[1] - r, r * 2 * Math.max(0.35, fac), r * 2); }
      strokeP(c, d3(cam, [M(-w, z0), M(w, z0), M(w, z1), M(-w, z1)]), '#6b5c86', 7); }
    fillP(c, d3(cam, arr(48, (i) => [Math.cos((i / 48) * TAU) * 2.3, Math.sin((i / 48) * TAU) * 2.3, 2.45] as V3)), '#120a20'); strokeP(c, d3(cam, arr(48, (i) => [Math.cos((i / 48) * TAU) * 2.3, Math.sin((i / 48) * TAU) * 2.3, 2.45] as V3)), '#ff5ac8', 9);
    vig(c, 0.55);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
