import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {lerp, mix, rgba, rnd, arr, shuttleCv, norm, camera, d3, quad, linesD, floorD, netD, at3, Cv, V3} from './bm';

const cam = camera([-12.4, 1.1, 2.5], [0, 0, 1.55], 52);
const SEATS = (() => { const r = rnd(4), o: {v: V3; c: string}[] = []; for (let k = 0; k < 9; k++) { for (const sd of [-1, 1]) for (let i = 0; i < 40; i++) o.push({v: [-9 + i * 0.62, sd * (6.6 + k * 0.85), 0.9 + k * 0.5], c: mix('#16343a', '#2c6a66', r())}); for (let i = 0; i < 24; i++) o.push({v: [11 + k * 0.85, -7.4 + i * 0.62, 0.9 + k * 0.5], c: mix('#16343a', '#2c6a66', r())}); } return o.sort((a, b) => cam.to(b.v)[2] - cam.to(a.v)[2]); })();
export const P0401ArenaFinalCourt: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#04090d'); g.addColorStop(0.55, '#0b2226'); g.addColorStop(1, '#03100f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (const s of SEATS) { const z = cam.to(s.v)[2]; if (z < 1) continue; const p = cam.p(s.v), w = cam.px(s.v) * 0.25, tw = 0.5 + 0.5 * wave(t, 1, s.v[0] * 0.03 + s.v[2] * 0.05); c.fillStyle = mix(s.c, '#8fe3c8', tw * 0.22); c.beginPath(); c.roundRect(p[0] - w, p[1] - w * 1.5, w * 2, w * 1.5, w * 0.4); c.fill(); c.fillStyle = '#071a1c'; c.fillRect(p[0] - w, p[1], w * 2, w * 0.5); }
    const fl = new Path2D(d3(cam, quad([-30, -6, 10, 6]))); c.fillStyle = '#0d2b2c'; c.fill(fl);
    const mat = new Path2D(floorD(cam, 1.1)); c.fillStyle = '#14744f'; c.fill(mat);
    c.save(); c.clip(mat); // lampu sorot di lantai
    const L = arr(4, (i) => { const a = TAU * (t + i / 4); return [lerp(-4.4, 4.4, i / 3) + Math.sin(a) * 1.6, Math.cos(a * 1 + i) * 1.9, 0] as V3; });
    L.forEach((v) => { const p = cam.p(v), r = cam.px(v) * 2.5; c.save(); c.translate(p[0], p[1]); c.scale(1, 0.24); const q = c.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, 'rgba(190,255,214,.62)'); q.addColorStop(0.6, 'rgba(120,255,190,.25)'); q.addColorStop(1, 'rgba(120,255,190,0)'); c.fillStyle = q; c.fillRect(-r, -r, r * 2, r * 2); c.restore(); });
    c.restore();
    c.fillStyle = '#f3fff8'; c.fill(new Path2D(linesD(cam, 1.2)));
    // sinar
    L.forEach((v, i) => { const a: V3 = [lerp(-3, 7, i / 3), i % 2 ? 4.8 : -4.8, 7.5], p = cam.p(a), q = cam.p(v), r = cam.px(v) * 2.1; const gr = c.createLinearGradient(p[0], p[1], q[0], q[1]); gr.addColorStop(0, 'rgba(255,240,200,.5)'); gr.addColorStop(1, 'rgba(200,255,225,.03)'); c.fillStyle = gr; c.beginPath(); c.moveTo(p[0] - 5, p[1]); c.lineTo(p[0] + 5, p[1]); c.lineTo(q[0] + r, q[1]); c.lineTo(q[0] - r, q[1]); c.fill(); c.fillStyle = '#fff6da'; c.beginPath(); c.arc(p[0], p[1], 9, 0, TAU); c.fill(); const h = c.createRadialGradient(p[0], p[1], 0, p[0], p[1], 90); h.addColorStop(0, 'rgba(255,230,170,.6)'); h.addColorStop(1, 'rgba(255,230,170,0)'); c.fillStyle = h; c.fillRect(p[0] - 90, p[1] - 90, 180, 180); });
    const n = netD(cam, (u, v) => 0.02 * wave(t, 2, u * 2) * v, 60, 8);
    c.strokeStyle = 'rgba(210,235,228,.5)'; c.lineWidth = 1; c.stroke(new Path2D(n.mesh)); c.strokeStyle = '#d9a441'; c.lineWidth = n.pw * 1.3; c.stroke(new Path2D(n.post)); c.fillStyle = '#fff'; c.fill(new Path2D(n.tape));
    const s = at3(cam, [-6.9, -1.35, 0.95 + 0.1 * wave(t, 1)], norm([0.5, 0.25, 0.75]), 3.1);
    shuttleCv(c, s.x, s.y, s.s, s.rot, s.tilt, TAU * t, {band: '#e0a93b'});
    const v = c.createRadialGradient(W / 2, H * 0.55, 500, W / 2, H * 0.55, 1200); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.62)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
