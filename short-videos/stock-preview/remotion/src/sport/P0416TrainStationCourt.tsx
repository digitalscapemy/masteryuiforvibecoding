import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, mix, rgba, arr, shuttleCv, ortho, d3, quad, linesD, floorD, netD, rally, Cv, Grain, render3, box, lathe, vgrad, fillP, strokeP, V3, Face} from './bm';

const cam = ortho(46, -46, 30, 1060, 640);
export const P0416TrainStationCourt: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = vgrad(c, [[0, '#5d4a8f'], [1, '#e79a6b']]); c.fillRect(0, 0, W, H);
    const o = {amb: 0.58, sky: '#3b2358', light: [0.8, -0.5, 0.8] as V3};
    fillP(c, d3(cam, quad([-10.5, -6.3, 12, 11.5])), '#f2cfa6'); for (let i = 0; i < 23; i++) for (let j = 0; j < 18; j++) if ((i + j) % 2) fillP(c, d3(cam, quad([-10.5 + i, -6.3 + j, Math.min(12, -9.5 + i), Math.min(11.5, -5.3 + j)])), 'rgba(170,100,90,.16)');
    // landasan
    fillP(c, d3(cam, quad([-10.5, 7.2, 12, 11.5])), '#6b4a66'); for (let i = 0; i < 30; i++) fillP(c, d3(cam, quad([-10.4 + i * 0.75, 7.9, -10.1 + i * 0.75, 10.9])), '#4a3048'); for (const y of [8.5, 10.2]) fillP(c, d3(cam, quad([-10.5, y, 12, y + 0.12])), '#e9d5d8'); fillP(c, d3(cam, quad([-10.5, 6.6, 12, 6.85])), '#ffd257');
    // dinding belakang
    const wall: Face[] = [...box(0.75, 11.9, 0, 22.5, 0.6, 8.4, '#f0b27a', '#ffd9a8')]; render3(c, cam, wall, o);
    const arch = (x: number, r: number, h: number) => d3(cam, [[x - r, 11.55, 0.6], ...arr(13, (i) => [x - r * Math.cos((i / 12) * Math.PI), 11.55, h + r * Math.sin((i / 12) * Math.PI)] as V3), [x + r, 11.55, 0.6]]);
    for (let i = 0; i < 5; i++) { const x = -8 + i * 4.4; fillP(c, arch(x, 1.6, 4.2), '#7a4a78'); fillP(c, arch(x, 1.38, 4.2), mix('#ffcf8a', '#ff9f7a', i / 5)); strokeP(c, d3(cam, [[x, 11.54, 0.6], [x, 11.54, 5.6]], false) + d3(cam, [[x - 1.38, 11.54, 3], [x + 1.38, 11.54, 3]], false), '#7a4a78', 4); }
    const ck: V3 = [0.8, 11.5, 7.3]; const ring = (r: number) => d3(cam, arr(36, (i) => [ck[0] + r * Math.cos((i / 36) * TAU), 11.5, ck[2] + r * Math.sin((i / 36) * TAU)] as V3)); fillP(c, ring(1.25), '#7a3f5f'); fillP(c, ring(1.05), '#fff6e6'); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; strokeP(c, d3(cam, [[ck[0] + 0.85 * Math.cos(a), 11.49, ck[2] + 0.85 * Math.sin(a)], [ck[0] + 0.97 * Math.cos(a), 11.49, ck[2] + 0.97 * Math.sin(a)]], false), '#7a3f5f', 3); } for (const [k, l, w] of [[1, 0.55, 6], [12, 0.82, 4]]) { const a = -TAU * t * k + 1.2; strokeP(c, d3(cam, [ck, [ck[0] + l * Math.cos(a), 11.48, ck[2] + l * Math.sin(a)]], false), '#3b2358', w); }
    // kereta api
    const tx = -24 + mod(t) * 48, tr: Face[] = []; for (let i = 0; i < 3; i++) { const x = tx - i * 5.1; tr.push(...box(x, 9.4, 0.5, 4.8, 2.1, 2.5, i ? '#3f6fa8' : '#d6533f', i ? '#5f92cc' : '#f07a5f'), ...box(x, 9.4, 3.0, 4.5, 1.7, 0.25, '#f3ead8')); }
    c.save(); c.beginPath(); c.clip(new Path2D(d3(cam, [[-10.5, 6.9, 0], [12, 6.9, 0], [12, 6.9, 9], [12, 11.6, 9], [-10.5, 11.6, 9], [-10.5, 11.6, 0]]))); render3(c, cam, tr, o); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { const x = tx - i * 5.1 - 1.8 + j * 1.2; fillP(c, d3(cam, [[x - 0.4, 8.33, 1.7], [x + 0.4, 8.33, 1.7], [x + 0.4, 8.33, 2.6], [x - 0.4, 8.33, 2.6]]), '#ffe9a8'); } c.restore();
    // gelanggang
    fillP(c, floorD(cam, 0.9), '#2c8f78'); fillP(c, linesD(cam, 1.8), '#fff8ea'); const n = netD(cam, (u, v) => 0.05 * wave(t, 1, u) * v, 44, 7); strokeP(c, n.mesh, 'rgba(60,40,70,.5)', 1.1); strokeP(c, n.post, '#5d3a5f', 6); fillP(c, n.tape, '#fff');
    const r = rally(t, 6, -4.6, 4.6, 1, 3.2), s = cam.p([r.x, 0.9 * wave(t, 1), 2 - r.y]), g = cam.p([r.x, 0.9 * wave(t, 1), 0]); c.fillStyle = 'rgba(40,20,50,.3)'; c.beginPath(); c.ellipse(g[0], g[1], 14, 7, 0, 0, TAU); c.fill(); shuttleCv(c, s[0], s[1], 0.62, r.rot + 10, 0.25, TAU * t * 2, {band: '#d6533f'});
    const it: Face[] = []; for (const [x, y] of [[-9, -5.2], [10.6, -5.2], [-9, 5.6], [10.6, 5.6]]) it.push(...lathe([[0.3, 0], [0.3, 0.25], [0.1, 0.35], [0.09, 3.6], [0.28, 3.7], [0.32, 4.1], [0.01, 4.3]], (j) => (j > 3 ? '#fff2c0' : '#5d3a5f'), 10, 0, [x, y, 0])); for (const x of [-6, 7]) it.push(...box(x, -5.5, 0.35, 2.4, 0.7, 0.12, '#a5623f', '#c98250'), ...box(x - 1, -5.5, 0, 0.14, 0.6, 0.35, '#5d3a5f'), ...box(x + 1, -5.5, 0, 0.14, 0.6, 0.35, '#5d3a5f')); render3(c, cam, it, o);
    for (let i = 0; i < 4; i++) { const x = -7 + i * 4.4, a = cam.p([x, 11, 5]), b = cam.p([x + 1.5, 1, 0]); const q = c.createLinearGradient(a[0], a[1], b[0], b[1]); q.addColorStop(0, `rgba(255,225,160,${0.3 + 0.08 * wave(t, 1, i / 4)})`); q.addColorStop(1, 'rgba(255,225,160,0)'); fillP(c, d3(cam, [[x - 1.3, 11, 5.4], [x + 1.3, 11, 5.4], [x + 3.2, 0, 0], [x - 0.6, 0, 0]]), q); }
  };
  return <AbsoluteFill><Cv draw={draw} /><Grain a={0.05} /></AbsoluteFill>;
};
