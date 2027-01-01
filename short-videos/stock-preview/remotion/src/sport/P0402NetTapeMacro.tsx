import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {lerp, clamp, mix, rgba, rnd, arr, pts, camera, proj, d3, Cv, glow, vig, vgrad, fillP, strokeP, V3} from './bm';

const BK = (() => { const q = rnd(3); return arr(34, () => ({x: q() * W, y: 60 + q() * 760, r: 30 + q() * 90, c: ['#7fe0d2', '#d9fff4', '#3fb5a8', '#ffe9b8'][Math.floor(q() * 4)], p: q()})); })();
const cam = camera([-0.62, -0.5, 1.62], [0, 0.05, 1.46], 50);
/** Makro pita net: kain berjahit, tali bersimpul, lampu dewan kabur di belakang. */
export const P0402NetTapeMacro: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = vgrad(c, [[0, '#0d4a4c'], [0.6, '#14706c'], [1, '#0a3436']]); c.fillRect(0, 0, W, H);
    for (const b of BK) { const a = 0.1 + 0.07 * wave(t, 1, b.p); c.fillStyle = rgba(b.c, a); c.beginPath(); c.arc(b.x, b.y, b.r, 0, TAU); c.fill(); c.strokeStyle = rgba(b.c, a * 1.3); c.lineWidth = 2; c.stroke(); }
    const rip = (y: number, z: number) => (0.012 * wave(t, 2, y * 1.3) + 0.018 * wave(t, 1, y * 0.7 + z)) * (0.35 + (1.55 - z) * 2.2);
    const P = (y: number, z: number): V3 => [rip(y, z), y, z + 0.006 * wave(t, 1, y * 0.5)];
    const G = 0.05, y0 = -0.5, y1 = 1.7;
    for (let pass = 0; pass < 2; pass++) for (let y = y1; y > y0; y -= G) {
      const w = cam.px([0, y, 1.3]) * 0.0042, far = clamp((y - 0.1) / 1.4);
      if (w > 60 || w <= 0) continue;
      const col = pass ? mix('#e8f4ef', '#5fb5ab', far) : '#06282a';
      for (let j = 0; j < 9; j++) { const z = 1.475 - j * G; const a = pts([...proj(cam, [P(y, z), P(y, z - G / 2), P(y, z - G)], false)], false), b = pts([...proj(cam, [P(y, z), P(y + G / 2, z), P(y + G, z)], false)], false); strokeP(c, a + b, pass ? col : rgba('#06282a', 0.6), pass ? w : w * 1.7); if (pass) { const k = cam.p(P(y, z)); c.fillStyle = mix(col, '#ffffff', 0.3); c.beginPath(); c.arc(k[0], k[1], w * 1.05, 0, TAU); c.fill(); } }
    }
    const top = arr(60, (i) => P(lerp(y0, y1, i / 59), 1.55)), bot = arr(60, (i) => P(lerp(y1, y0, i / 59), 1.475));
    const g = c.createLinearGradient(0, 260, 0, 640); g.addColorStop(0, '#ffffff'); g.addColorStop(0.5, '#eef3f0'); g.addColorStop(1, '#a9bcb8');
    fillP(c, d3(cam, [...top, ...bot]), g); strokeP(c, d3(cam, top, false), '#ffffff', 5);
    for (const z of [1.54, 1.486]) for (let i = 0; i < 74; i++) { const a = y0 + i * 0.03; strokeP(c, d3(cam, [P(a, z), P(a + 0.017, z)], false), 'rgba(120,145,140,.75)', cam.px([0, a, z]) * 0.0016); }
    for (let i = 0; i < 9; i++) { const y = y0 + 0.1 + i * 0.25; strokeP(c, d3(cam, [P(y, 1.548), P(y + 0.02 * wave(t, 1, i / 9), 1.512), P(y, 1.477)], false), 'rgba(140,165,160,.3)', cam.px([0, y, 1.5]) * 0.012); }
    glow(c, 1500, 180, 620, '#fff3cf', 0.28); vig(c, 0.5, '#021c1e');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
