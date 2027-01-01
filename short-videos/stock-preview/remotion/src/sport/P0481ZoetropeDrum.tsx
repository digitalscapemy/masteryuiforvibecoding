import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W} from '../lib';
import {lerp, mix, rgba, arr, shuttleCv, camera, d3, quad, Cv, Grain, render3, lathe, glow, vig, vgrad, fillP, strokeP, V3} from './bm';

const cam = camera([0, -6.9, 5.6], [0, 0, 1.45], 44);
export const P0481ZoetropeDrum: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = vgrad(c, [[0, '#2a1a12'], [0.6, '#4a2c1a'], [1, '#1a0f0a']]); c.fillRect(0, 0, W, H); glow(c, 960, 380, 900, '#e0a050', 0.4); fillP(c, d3(cam, quad([-9, -4, 9, 5])), '#3a2114'); glow(c, 960, 800, 800, '#c98a45', 0.35, 0.3);
    const a0 = t * TAU, N = 12, R = 1.75, z0 = 0.95, zm = 1.95, z1 = 2.75, o = {amb: 0.5, sky: '#1a0d06', light: [-0.3, -0.5, 1] as V3}; render3(c, cam, [...lathe([[1.0, 0], [1.0, 0.12], [0.5, 0.2], [0.12, 0.4], [0.12, 0.8], [0.4, 0.9]], '#9a6a3a', 30, 2)], o); fillP(c, d3(cam, arr(50, (i) => [R * Math.cos((i / 50) * TAU), R * Math.sin((i / 50) * TAU), z0] as V3)), '#d9c29a');
    const P = (a: number, z: number, r = R): V3 => [r * Math.cos(a), r * Math.sin(a), z]; const seg = (a: number, b: number, y0: number, y1: number, r = R) => d3(cam, [...arr(5, (i) => P(lerp(a, b, i / 4), y0, r)), ...arr(5, (i) => P(lerp(b, a, i / 4), y1, r))]);
    const strip = (back: boolean) => { for (let i = 0; i < N; i++) { const a = a0 + (i / N) * TAU, b = a + TAU / N, m = (a + b) / 2, isB = Math.sin(m) > 0; if (isB !== back) continue; const l = 0.5 + 0.5 * Math.cos(m - 1.9);
      if (back) { fillP(c, seg(a, b, z0, zm), mix('#f2e2bd', '#b5925e', 1 - l)); strokeP(c, d3(cam, [P(a, z0), P(a, zm)], false), 'rgba(80,45,20,.5)', 2); const k = i / N, ht = 0.5 + 0.28 * Math.sin(k * TAU), q = cam.p(P(m, z0 + 0.06 + ht * 0.95, R * 0.985)), s = cam.px(P(m, 1.4)) * 0.0068 , w = Math.abs(Math.sin(m)); c.save(); c.translate(q[0], q[1]); c.scale(Math.max(0.15, w), 1); shuttleCv(c, 0, 0, s, 90 + k * 360, 0.3, 0.3, {v: '#fff8e6', v2: '#d9bf90', ln: '#5a3418', cork: '#c8402e', cork2: '#8a2418', band: '#5a3418', th: '#5a3418'}); c.restore(); fillP(c, seg(a, a + (TAU / N) * 0.42, zm, z1), mix('#3a2012', '#1a0d06', 1 - l)); }
      else { fillP(c, seg(a, b, z0, zm), mix('#a5301f', '#5a130c', 1 - (0.5 + 0.5 * Math.cos(m + 2.1)))); fillP(c, seg(a + 0.12, b - 0.12, z0 + 0.22, zm - 0.22), mix('#e8b75a', '#8a5a20', 1 - (0.5 + 0.5 * Math.cos(m + 2.1)))); fillP(c, seg(a + 0.15, b - 0.15, z0 + 0.27, zm - 0.27), mix('#a5301f', '#5a130c', 1 - (0.5 + 0.5 * Math.cos(m + 2.1)))); fillP(c, seg(a, a + (TAU / N) * 0.42, zm, z1), mix('#8a2618', '#45100a', 1 - (0.5 + 0.5 * Math.cos(m + 2.1)))); } } for (const z of [z1, back ? z0 : zm]) strokeP(c, d3(cam, arr(30, (i) => P((back ? 0 : Math.PI) + (i / 29) * Math.PI, z)), false), '#e8b75a', 7); };
    strip(true); strokeP(c, d3(cam, [[0, 0, z0], [0, 0, z1 - 0.2]], false), '#e8b75a', 9); strip(false); strokeP(c, d3(cam, arr(30, (i) => P(Math.PI + (i / 29) * Math.PI, z0)), false), '#e8b75a', 9); for (let i = 0; i < N; i++) { const a = a0 + ((i + 0.7) / N) * TAU; if (Math.sin(a) < -0.2) { const p = cam.p(P(a, 2.4)); glow(c, p[0], p[1], 46, '#ffe2a0', 0.5 * -Math.sin(a)); } } vig(c, 0.6, '#0c0603');
  };
  return <AbsoluteFill><Cv draw={draw} /><Grain a={0.1} /></AbsoluteFill>;
};
