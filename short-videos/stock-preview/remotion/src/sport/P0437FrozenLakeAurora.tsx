import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, rgba, rnd, pts, shuttleCv, camera, d3, linesD, floorD, netD, at3, Cv, glow, vgrad, fillP, strokeP, V3} from './bm';

const cam = camera([-12.8, -2.2, 2.3], [0, 0, 2.55], 56);
export const P0437FrozenLakeAurora: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    const hz = cam.p([400, 0, 0])[1]; c.fillStyle = vgrad(c, [[0, '#040a22'], [1, '#12325a']], 0, hz); c.fillRect(0, 0, W, hz + 2);
    const au = (flip: boolean, a: number) => { for (let b = 0; b < 3; b++) { const col = ['#3dffa8', '#4de0ff', '#a06bff'][b]; for (let i = 0; i < 160; i++) { const u = i / 159, x = u * W, y = 130 + b * 70 + 80 * Math.sin(TAU * (u * 1.3 + b * 0.3) + 0.9 * wave(t, 1, b / 3)) + 30 * wave(t, 2, u * 2 + b * 0.2), h = (150 + 90 * (0.5 + 0.5 * wave(t, 1, u * 3 + b * 0.37))) * (b === 2 ? 0.8 : 1.2), k = (0.35 + 0.65 * (0.5 + 0.5 * wave(t, 2, u * 5 + b * 0.5))) * a; const Y = flip ? 2 * hz - y - h * 0.0 : y, g = c.createLinearGradient(0, Y - (flip ? -h : h), 0, Y + (flip ? -40 : 40)); g.addColorStop(0, rgba(col, 0)); g.addColorStop(0.75, rgba(col, 0.5 * k)); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g; c.fillRect(x, flip ? Y - 40 : Y - h, 13, h + 40); } } };
    const q = rnd(8); for (let i = 0; i < 130; i++) { c.globalAlpha = 0.45 + 0.4 * wave(t, 1 + (i % 3), q()); c.fillStyle = '#fff'; c.beginPath(); c.arc(q() * W, q() * hz, 0.7 + q() * 1.7, 0, TAU); c.fill(); } c.globalAlpha = 1; au(false, 0.75);
    const mt = (y: number, a: number, s: number, col: string, cap: string) => { const r = rnd(s), p: number[][] = []; for (let i = 0; i <= 16; i++) p.push([i * 120, y - (i % 2 ? a * (0.5 + r() * 0.5) : a * 0.15 * r())]); fillP(c, pts([[0, hz + 4], ...p, [W, hz + 4]]), col); p.forEach((v, i) => { if (i % 2) fillP(c, pts([v, [v[0] + 40, v[1] + 46], [v[0] + 12, v[1] + 36], [v[0] - 8, v[1] + 56], [v[0] - 36, v[1] + 42]]), cap); }); }; mt(hz, 190, 4, '#24507f', '#bdeaf4'); mt(hz + 4, 110, 7, '#173a66', '#7fc0da');
    for (let i = 0; i < 46; i++) { const r = rnd(i + 70), x = r() * W, h = 24 + r() * 46; fillP(c, pts([[x - h * 0.28, hz + 6], [x, hz - h], [x + h * 0.28, hz + 6]]), '#071a30'); }
    c.fillStyle = vgrad(c, [[0, '#1b4a6c'], [0.3, '#123657'], [1, '#08203c']], hz, H); c.fillRect(0, hz, W, H - hz); c.save(); c.beginPath(); c.rect(0, hz, W, H - hz); c.clip(); au(true, 0.42);
    for (let i = 0; i < 26; i++) { const r = rnd(i + 300); let x = -9 + r() * 30, y = -14 + r() * 28, a = r() * TAU; const P: V3[] = [[x, y, 0]]; for (let k = 0; k < 7; k++) { a += (r() - 0.5) * 1.3; x += Math.cos(a) * 1.3; y += Math.sin(a) * 1.3; P.push([x, y, 0]); } strokeP(c, d3(cam, P, false), 'rgba(190,240,255,.28)', 1.8); } c.restore();
    c.fillStyle = 'rgba(170,240,235,.12)'; c.fill(new Path2D(floorD(cam, 0.5))); fillP(c, linesD(cam, 2), 'rgba(235,255,252,.95)');
    const n = netD(cam, (u, v) => 0.06 * wave(t, 1, u) * v, 54, 8); strokeP(c, n.mesh, 'rgba(210,245,255,.5)', 1.1); strokeP(c, n.post, '#dff6ff', n.pw * 1.4); fillP(c, n.tape, '#fff');
    for (const y of [-4.2, 4.2]) for (const x of [-5, 0, 5]) { const p = cam.p([x, y, 0]), r = cam.px([x, y, 0]); glow(c, p[0], p[1] - r * 0.18, r * 1.3, '#ffb45a', 0.55 + 0.1 * wave(t, 3, x / 7 + y)); fillP(c, `M${p[0] - r * 0.13} ${p[1]}V${p[1] - r * 0.32}H${p[0] + r * 0.13}V${p[1]}Z`, '#ffe2a8'); strokeP(c, `M${p[0] - r * 0.13} ${p[1]}V${p[1] - r * 0.32}L${p[0]} ${p[1] - r * 0.45}L${p[0] + r * 0.13} ${p[1] - r * 0.32}V${p[1]}Z`, '#2a1a12', r * 0.03); }
    const s = at3(cam, [-7.4, -0.4, 0.11], [0.5, -0.9, -0.4], 2.2); shuttleCv(c, s.x, s.y, s.s, s.rot, s.tilt, 0.3, {v: '#f2ffff', v2: '#8fb8cf', ln: '#7aa0b8', band: '#3dffa8'});
    const w = rnd(77); for (let i = 0; i < 150; i++) { const k = 1 + Math.floor(w() * 2), u = mod(w() + t * k), z = 0.5 + w(); c.globalAlpha = Math.sin(Math.PI * u) * 0.85; c.fillStyle = '#fff'; c.beginPath(); c.arc(w() * (W + 200) - 100 + 50 * wave(t, 1, w()) + u * 60, u * (H + 40) - 20, 1.3 * z + 0.7, 0, TAU); c.fill(); } c.globalAlpha = 1;
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
