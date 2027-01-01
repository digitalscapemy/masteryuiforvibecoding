import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, hold, mix, rgba, rnd, arr, pts, shuttleCv, camera, d3, quad, linesD, netD, at3, Cv, Grain, glow, fillP, strokeP, wash} from './bm';

const cam = camera([-3.2, -13.5, 4.6], [0.5, 0, 1.7], 62);
/** Cat air: jeti kayu hutan bakau dengan gelanggang di hujung. */
export const P0404MangroveJettyCourt: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = '#fbf8ee'; c.fillRect(0, 0, W, H);
    const tide = 7 * wave(t, 1);
    wash(c, [[-60, -60], [W + 60, -60], [W + 60, 470], [-60, 500]], '#bfe0e2', 0.6, 2, 26); wash(c, [[-60, 260], [W + 60, 220], [W + 60, 520], [-60, 520]], '#fbd9b4', 0.55, 3, 30);
    glow(c, 1480, 330, 360, '#fff0c9', 0.9); c.fillStyle = 'rgba(255,214,140,.9)'; c.beginPath(); c.arc(1480, 330, 46, 0, TAU); c.fill();
    wash(c, [[-60, 470], [240, 400], [560, 440], [840, 410], [1180, 446], [1500, 420], [W + 60, 450], [W + 60, 560], [-60, 560]], '#8fb7a0', 0.55, 5, 16);
    wash(c, [[-60, 540 + tide], [W + 60, 530 + tide], [W + 60, H + 60], [-60, H + 60]], '#9fcfc6', 0.75, 7, 12); wash(c, [[-60, 760], [W + 60, 800], [W + 60, H + 60], [-60, H + 60]], '#5f9f97', 0.5, 9, 30);
    // pokok bakau
    const tree = (x: number, y: number, s: number, seed: number) => { const q = rnd(seed), w = 5 * wave(t, 1, seed * 0.17); c.save(); c.translate(x, y); c.scale(s, s); for (let i = 0; i < 9; i++) { const a = (i - 4) * 30; strokeP(c, `M0 -120Q${a * 0.5} -96 ${a} ${10 + Math.abs(a) * 0.05}`, 'rgba(104,78,60,.75)', 6); } strokeP(c, `M0 -118Q${w * 0.4} -180 ${w} -250`, 'rgba(96,72,56,.85)', 13); for (let i = 0; i < 9; i++) { const a = q() * TAU, r = 90 * q(), X = w * 1.6 + Math.cos(a) * r * 1.5, Y = -290 + Math.sin(a) * r * 0.8; wash(c, arr(7, (k) => [X + Math.cos((k / 7) * TAU) * (54 + q() * 22), Y + Math.sin((k / 7) * TAU) * 40]), ['#5f9460', '#7fae6a', '#3f7a58'][i % 3], 0.6, seed * 10 + i, 7, 3); } c.restore(); };
    tree(190, 640, 1.1, 3); tree(430, 590, 0.72, 4); tree(1700, 620, 1.05, 5); tree(1510, 575, 0.6, 6); tree(20, 700, 1.3, 7);
    // tiang & dek
    const dz = 0; for (let i = 0; i < 9; i++) for (const y of [-4, 3.6]) { const x = -7.6 + i * 1.9, a = cam.p([x, y, dz]), b = cam.p([x, y, -1.5]); strokeP(c, pts([[a[0], a[1]], [b[0], b[1] + tide]], false), 'rgba(92,68,52,.8)', cam.px([x, y, 0]) * 0.17); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3; c.beginPath(); c.ellipse(b[0], b[1] + tide * 0.3 - 8, 24 + 7 * wave(t, 2, i * 0.2), 7, 0, 0, TAU); c.stroke(); }
    fillP(c, d3(cam, [[-7.9, -4.1, 0], [7.9, -4.1, 0], [7.9, -4.1, -0.3], [-7.9, -4.1, -0.3]]), '#a07a58');
    for (let i = 0; i < 44; i++) { const x = -7.9 + i * 0.36; fillP(c, d3(cam, quad([x, -4.1, x + 0.34, 4])), mix('#d9b98c', '#b98f63', ((i * 37) % 11) / 11)); }
    fillP(c, d3(cam, [[-30, -1, 0], [-7.9, -1, 0], [-7.9, 1, 0], [-30, 1, 0]]), '#c9a577');
    fillP(c, linesD(cam, 1.8), 'rgba(255,255,255,.92)');
    const n = netD(cam, (u, v) => 0.1 * wave(t, 1, u) * v, 40, 7); strokeP(c, n.mesh, 'rgba(70,90,88,.5)', 1.2); strokeP(c, n.post, '#7d5a40', n.pw * 1.6); fillP(c, n.tape, '#fffdf6');
    // ketam
    const k = mod(t), x = -5.8 + 5 * hold(k, 0.05, 0.4, 0.55, 0.95), p = cam.p([x, -3.5, 0.06]), s = cam.px([x, -3.5, 0]) * 0.004; c.save(); c.translate(p[0], p[1]); c.scale(s, s); for (const d of [-1, 1]) for (let i = 0; i < 3; i++) strokeP(c, `M${d * 20} 0L${d * (38 + i * 5)} ${-12 + i * 6 + 5 * wave(t, 20, i / 3)}L${d * (48 + i * 5)} 14`, '#c65a3a', 5); wash(c, arr(8, (i) => [Math.cos((i / 8) * TAU) * 30, Math.sin((i / 8) * TAU) * 19]), '#e0704a', 1, 4, 2, 4); strokeP(c, 'M-26 -10L-44 -34M26 -10L44 -34', '#d9623e', 9); c.fillStyle = '#2b2320'; c.beginPath(); c.arc(-9, -22, 4, 0, TAU); c.arc(9, -22, 4, 0, TAU); c.fill(); c.restore();
    for (let i = 0; i < 26; i++) { const q = rnd(i + 40), X = q() * W, Y = 860 + q() * 210, l = 50 + q() * 90; strokeP(c, `M${X + 18 * wave(t, 1, q())} ${Y}q${l / 2} ${-7} ${l} 0`, 'rgba(255,255,255,.5)', 3); }
    const u = at3(cam, [3.4, -2.2, 0.09], [1, -0.5, -0.4], 3.2); shuttleCv(c, u.x, u.y, u.s, u.rot, u.tilt, 0.2, {v2: '#b9c9c8', band: '#3f8f78'});
  };
  return <AbsoluteFill><Cv draw={draw} /><Grain a={0.1} dark="#5b6b66" k={0.5} fib={500} /></AbsoluteFill>;
};
