import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {rgba, rnd, camera, d3, quad, Cv, render3, shuttleMesh, vig, vgrad, fillP, strokeP, V3} from './bm';

const cam = camera([0, -3.3, 1.75], [0, 0.35, 0.05], 46);
export const P0468ConeRollCircle: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = vgrad(c, [[0, '#26413a'], [0.3, '#5f8277']]); c.fillRect(0, 0, W, H); fillP(c, d3(cam, quad([-9, -3, 9, 14])), '#3f8a6c'); const g0 = c.createLinearGradient(0, 120, 0, H); g0.addColorStop(0, 'rgba(18,36,32,.75)'); g0.addColorStop(0.5, 'rgba(18,36,32,0)'); c.fillStyle = g0; c.fillRect(0, 0, W, H); for (let i = 0; i < 26; i++) { const q = rnd(i + 8), r = 20 + q() * 60; c.fillStyle = rgba(i % 2 ? '#fff3cf' : '#a9f0d0', 0.12 + 0.05 * wave(t, 1, q())); c.beginPath(); c.arc(q() * W, 20 + q() * 170, r, 0, TAU); c.fill(); }
    for (let i = 0; i < 900; i++) { const q = rnd(i + 30), v: V3 = [(q() - 0.5) * 9, -1.7 + q() ** 1.6 * 9, 0], p = cam.p(v), r = cam.px(v) * 0.0045; c.fillStyle = q() > 0.5 ? 'rgba(255,255,255,.09)' : 'rgba(5,40,28,.16)'; c.fillRect(p[0], p[1], r * 2.4, r); }
    fillP(c, d3(cam, quad([-9, -1.12, 9, -1.02], 0.001)), 'rgba(255,255,255,.93)'); fillP(c, d3(cam, quad([1.55, -3, 1.65, 14], 0.001)), 'rgba(255,255,255,.9)');
    // kon: puncak maya di asal, gabus pada r1, rim bulu pada r2
    const K = 0.0078, half = Math.atan2(22.5, 66), ap = 11 / Math.tan(half), a = TAU * t + 2.4, rC = (ap * K) / Math.cos(half) * Math.cos(half), L0 = ap * K, R2 = (ap + 66) * K;
    const tr = (r: number, al: number, w: number) => { for (let i = 0; i < 90; i++) { const b = a - (i / 90) * TAU * 0.96, e = a - ((i + 1.15) / 90) * TAU * 0.96; strokeP(c, d3(cam, [[Math.cos(b) * r, Math.sin(b) * r * 1, 0.002], [Math.cos(e) * r, Math.sin(e) * r, 0.002]], false), `rgba(245,255,250,${al * (1 - i / 90) ** 1.2})`, w); } }; tr(R2 / Math.cos(half) * 0.99, 0.75, 9); tr(rC * 0.86, 0.4, 5);
    const M = (v: V3): V3 => { const x = L0 + -v[0] * K, y = v[1] * K, z = v[2] * K; const ca = Math.cos(half), sa = Math.sin(half), X = x * ca - 0 * sa, Zz = x * sa + 0; const px = X - z * sa, pz = Zz + z * ca; return [Math.cos(a) * px - Math.sin(a) * y, Math.sin(a) * px + Math.cos(a) * y, pz]; };
    const sh: V3[] = [[L0 - 25 * K, -12, 0], [L0, -13, 0], [R2, -34, 0], [R2 + 0.05, 0, 0], [R2, 34, 0], [L0, 13, 0], [L0 - 25 * K, 12, 0]].map((v) => { const r = v[0], y = v[1] * K * 0.9; return [Math.cos(a) * r - Math.sin(a) * y + 0.06, Math.sin(a) * r + Math.cos(a) * y + 0.03, 0.001] as V3; }); fillP(c, d3(cam, sh), 'rgba(8,34,26,.42)');
    render3(c, cam, shuttleMesh(M, -a * (1 / Math.sin(half)) % TAU * 0 - TAU * t * 3, {band: '#d9a52f', v2: '#c3d3cc', ln: '#93a89f'}), {amb: 0.55, sky: '#1c3d34', light: [-0.5, -0.4, 1]});
    for (let i = 0; i < 22; i++) { const q = rnd(i + 5), d = q() * 0.14, b = a - d * TAU, u = d / 0.14, r = R2 * 1.04; const p = cam.p([Math.cos(b) * r, Math.sin(b) * r, u * 0.22 * q()]); c.fillStyle = `rgba(255,255,255,${0.5 * (1 - u)})`; c.beginPath(); c.arc(p[0] + (q() - 0.5) * 60 * u, p[1], 2 + u * 16 * q(), 0, TAU); c.fill(); } vig(c, 0.45);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
