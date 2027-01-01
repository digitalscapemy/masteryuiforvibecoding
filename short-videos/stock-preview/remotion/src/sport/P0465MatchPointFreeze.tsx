import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {rgba, rnd, arr, add, dot, camera, Cv, render3, shuttleMesh, xf, glow, vig, V3} from './bm';

const cam0 = (a: number) => camera([Math.sin(a) * 3.1 - 0.55, -Math.cos(a) * 3.1, 0.16], [-0.55, 0, 0.02], 40);
export const P0465MatchPointFreeze: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    const a = 0.85 * wave(t, 1), cam = cam0(a); c.fillStyle = '#0b0604'; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 60; i++) { const q = rnd(i + 3), th = q() * TAU, v: V3 = [Math.cos(th) * 16, Math.sin(th) * 16, -0.6 + q() * 5]; if (dot(add(v, cam.eye, -1), cam.fwd) < 3) continue; const p = cam.p(v), r = 30 + q() * 75; c.fillStyle = rgba(['#ffb24a', '#ff7a2a', '#ffe2a8'][i % 3], 0.13 + 0.05 * wave(t, 1, q())); c.beginPath(); c.arc(p[0], p[1], r, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,220,160,.12)'; c.lineWidth = 2; c.stroke(); }
    glow(c, 960 + 260, 120, 1000, '#ff9a3c', 0.3); const g = c.createLinearGradient(1500, 0, 500, 1000); g.addColorStop(0, 'rgba(255,214,140,.34)'); g.addColorStop(1, 'rgba(255,214,140,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(1380, -20); c.lineTo(1660, -20); c.lineTo(900, 1100); c.lineTo(-200, 1100); c.fill();
    const D = arr(170, (i) => { const q = rnd(i + 100); return {v: [(q() - 0.5) * 4.4 - 0.3, (q() - 0.5) * 4, (q() - 0.5) * 2.2 + 0.04 * wave(t, 1, q())] as V3, r: 1.5 + q() * 3.5, p: q()}; }).map((d) => ({...d, z: cam.to(d.v)[2]})); const dust = (f: boolean) => { for (const d of D) { if (d.z < 0.5 || (d.z < 3.1) !== f) continue; const p = cam.p(d.v), b = Math.abs(d.z - 3.1), r = d.r * (1 + b * 2.4); c.fillStyle = `rgba(255,226,170,${(0.85 / (1 + b * 3.4)) * (0.7 + 0.3 * wave(t, 2, d.p))})`; c.beginPath(); c.arc(p[0], p[1], r, 0, TAU); c.fill(); } }; dust(false);
    const M = xf([-0.55 + 0.01, 0, 0.04 * wave(t, 1, 0.2)], 0.0125, 0.0, 0.42, 0.3); render3(c, cam, shuttleMesh(M, 0.2, {v: '#fff3de', v2: '#d9b98c', ln: '#a87f4f', band: '#d9481f', cork: '#fff6e6', th: '#ffe9c4'}), {amb: 0.3, sky: '#2a0f04', light: [0.75, 0.25, 0.75]}); dust(true); vig(c, 0.65);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
