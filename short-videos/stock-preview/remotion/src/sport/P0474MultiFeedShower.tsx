import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W} from '../lib';
import {mod, clamp, rgba, rnd, arr, shuttleCv, camera, d3, quad, linesD, floorD, netD, at3, Cv, glow, vig, vgrad, fillP, strokeP, V3} from './bm';

const SP = arr(64, (i) => { const q = rnd(i + 7); return {x: (q() - 0.5) * 7.5, y: (q() - 0.5) * 3.4, p: q(), k: 1 + Math.floor(q() * 2), r: q() * TAU, a: (q() - 0.5) * 0.5}; });
export const P0474MultiFeedShower: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    const cam = camera([-9, 0, 1.6], [0, 0, 1.75], 64); c.fillStyle = vgrad(c, [[0, '#0e3f8c'], [0.5, '#2f7fd6'], [1, '#0f3f86']]); c.fillRect(0, 0, W, H); const Wl = (x: number, c1: string) => fillP(c, d3(cam, [[x, -8, 0], [x, 8, 0], [x, 8, 7], [x, -8, 7]]), c1); Wl(13, '#2a6fc4'); for (const y of [-8, 8]) fillP(c, d3(cam, [[-9, y, 0], [13, y, 0], [13, y, 7], [-9, y, 7]]), '#1f5cae'); fillP(c, d3(cam, [[-9, -8, 7], [13, -8, 7], [13, 8, 7], [-9, 8, 7]]), '#184c95'); for (let i = 0; i < 6; i++) for (const y of [-4, 0, 4]) { const x = 11 - i * 3; fillP(c, d3(cam, quad([x, y - 1.2, x + 0.5, y + 1.2], 6.95)), '#f2fbff'); } fillP(c, d3(cam, quad([-9, -8, 13, 8])), '#1a57a8'); fillP(c, floorD(cam, 0.8), '#2f9a78'); fillP(c, linesD(cam, 1.4), '#f4fffb'); const n = netD(cam, undefined, 50, 8); strokeP(c, n.mesh, 'rgba(235,248,255,.5)', 1.2); strokeP(c, n.post, '#f2c14a', n.pw * 1.4); fillP(c, n.tape, '#fff'); glow(c, 960, 480, 800, '#dff2ff', 0.35);
    const L = SP.map((s) => { const u = mod(s.p + t * s.k); return {s, u, x: 12 - u * 21.6}; }).sort((a, b) => b.x - a.x); for (const {s, u, x} of L) { const z = 1.65 + s.y * (0.35 + 0.65 * u) + 1.5 * Math.sin(Math.PI * u) * 0.5, v: V3 = [x, s.x * (0.25 + 0.75 * u), z], q = cam.to(v); if (q[2] < 0.35) continue; const g = at3(cam, v, [-1, s.a * 0.8, 0.25 - 0.7 * u], 2.1), al = Math.min(1, u * 9) * clamp((q[2] - 0.35) * 2.2); shuttleCv(c, g.x, g.y, g.s, g.rot, g.tilt, s.r + TAU * t * 3, {band: s.r > 3 ? '#f2c14a' : '#1f9d63', v2: '#9fbadb'}, al); } vig(c, 0.35, '#04122e');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
