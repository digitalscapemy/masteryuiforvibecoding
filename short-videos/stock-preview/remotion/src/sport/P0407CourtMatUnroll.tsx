import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W} from '../lib';
import {mod, lerp, hold, mix, rgba, rnd, arr, shuttleCv, ortho, d3, quad, linesD, Cv, Grain, render3, box, lathe, vgrad, fillP, strokeP, V3, Face} from './bm';

const cam = ortho(78, -58, 34, 1090, 590);
export const P0407CourtMatUnroll: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = vgrad(c, [[0, '#f0d9b5'], [1, '#d9b88a']]); c.fillRect(0, 0, W, H);
    for (let i = -20; i < 22; i++) { const q = rnd(i + 90); fillP(c, d3(cam, quad([-16, i * 0.62, 16, i * 0.62 + 0.6])), mix('#e6c99d', '#cfa672', q())); for (let k = 0; k < 4; k++) { const x = -16 + q() * 32; fillP(c, d3(cam, quad([x, i * 0.62, x + 0.05, i * 0.62 + 0.6])), 'rgba(120,80,40,.35)'); } }
    const o = hold(mod(t + 0.5), 0.04, 0.44, 0.56, 0.96), x = lerp(-6.0, 7.2, o), left = 1 - o, r = 0.26 + 0.62 * Math.sqrt(left), B = 3.55;
    // tikar terbentang
    c.save(); const m = new Path2D(d3(cam, quad([-7.3, -B, x, B]))); c.save(); c.translate(-8, 16); fillP(c, d3(cam, quad([-7.3, -B, x + r * 0.8, B])), 'rgba(90,50,20,.25)'); c.restore(); c.fillStyle = '#1f8f5f'; c.fill(m); c.clip(m); for (let i = 0; i < 8; i++) fillP(c, d3(cam, quad([-7.3 + i * 1.85, -B, -7.3 + i * 1.85 + 0.92, B])), 'rgba(255,255,255,.035)'); fillP(c, linesD(cam, 1.5), '#f8fff9'); c.restore();
    fillP(c, d3(cam, [[-7.3, -B, 0], [x, -B, 0], [x, -B, 0.05], [-7.3, -B, 0.05]]), '#0f5a3a');
    // gulungan
    const sh: V3[] = quad([x - 0.1, -B, x + r * 2.1, B]); fillP(c, d3(cam, sh), 'rgba(80,45,15,.3)');
    const th0 = -x / r, seg = 34; const f: Face[] = arr(seg, (i) => { const a = (i / seg) * TAU, b = ((i + 1) / seg) * TAU; const P = (q: number, y: number): V3 => [x + Math.sin(q) * r, y, r - Math.cos(q) * r]; return {p: [P(a, -B), P(b, -B), P(b, B), P(a, B)], c: i % 2 ? '#2ba36d' : '#299c68'}; });
    render3(c, cam, f, {amb: 0.55, sky: '#0b3a28', light: [0.5, -0.5, 1]});
    for (const y of [-B]) { fillP(c, d3(cam, arr(40, (i) => [x + Math.sin((i / 40) * TAU) * r, y, r - Math.cos((i / 40) * TAU) * r] as V3)), '#14613f'); const turns = Math.max(1, (r - 0.16) / 0.1); strokeP(c, d3(cam, arr(150, (i) => { const u = i / 149, q = r * (1 - u) + 0.14 * u, a = u * turns * TAU + th0 * 0; return [x + Math.sin(a) * q, y, r - Math.cos(a) * q] as V3; }), false), '#8fe0b4', 3.4); fillP(c, d3(cam, arr(24, (i) => [x + Math.sin((i / 24) * TAU) * 0.13, y, r - Math.cos((i / 24) * TAU) * 0.13] as V3)), '#d9b88a'); }
    // tiang net menunggu + kotak alat
    render3(c, cam, [...box(-4.6, -6.2, 0, 1.5, 0.9, 0.7, '#e8903a', '#f5ad5c'), ...box(-4.6, -6.2, 0.7, 0.9, 0.12, 0.2, '#8a4a18'), ...lathe([[0.32, 0], [0.32, 0.12], [0.07, 0.16], [0.07, 2.3], [0.01, 2.34]], '#f3f6f8', 16, 2, [-2.2, -6.3, 0]), ...lathe([[0.32, 0], [0.32, 0.12], [0.07, 0.16], [0.07, 2.3], [0.01, 2.34]], '#f3f6f8', 16, 2, [-1.0, -6.3, 0])], {amb: 0.6, sky: '#5a3a1c'});
    const s = cam.p([2.1, -5.6, 0.18]); shuttleCv(c, s[0], s[1], 1.5, -160, 0.3, 0.4, {band: '#e8903a'});
  };
  return <AbsoluteFill><Cv draw={draw} /><Grain a={0.05} /></AbsoluteFill>;
};
