import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W} from '../lib';
import {mod, lerp, ss, rgba, arr, camera, d3, quad, Cv, render3, lathe, tube, shuttleMesh, xf, glow, vig, vgrad, fillP, strokeP, V3, Face} from './bm';

const cam = camera([0.3, -7.4, 2.5], [0.3, 0, 1.75], 46);
export const P0482SpringPadLaunch: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = vgrad(c, [[0, '#ff6a55'], [0.68, '#e03a30'], [1, '#b0221f']]); c.fillRect(0, 0, W, H); for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU + (t * TAU) / 16; c.fillStyle = 'rgba(255,255,255,.055)'; c.beginPath(); c.moveTo(930, 520); c.lineTo(930 + Math.cos(a) * 2000, 520 + Math.sin(a) * 2000); c.lineTo(930 + Math.cos(a + 0.19) * 2000, 520 + Math.sin(a + 0.19) * 2000); c.fill(); }
    const o = {amb: 0.6, sky: '#5a0a12', light: [-0.5, -0.7, 1] as V3}; fillP(c, d3(cam, quad([-12, -3.4, 12, 5])), '#c22f28'); fillP(c, d3(cam, quad([-12, -1.5, 12, -1.38], 0.002)), '#fff'); fillP(c, d3(cam, quad([2.6, -3.4, 2.72, 5], 0.002)), '#fff');
    const n = 2, u = mod(t * n + 0.3), comp = u < 0.16 ? ss(0, 0.16, u) : u < 0.2 ? 1 - ss(0.16, 0.2, u) * 1.25 : -0.25 * Math.exp(-(u - 0.2) * 7) * Math.cos((u - 0.2) * 34), h = 1.35 - 0.72 * comp, sh = cam.p([0.3, 0.2, 0]); glow(c, sh[0], sh[1], 330, '#4a060c', 0.6, 0.26);
    const f: Face[] = [...lathe([[0.01, 0.12], [0.82, 0.12], [0.86, 0.06], [0.86, 0]], '#ffffff', 40, 2), ...tube(arr(110, (i) => { const k = i / 109, a = k * TAU * 5.5; return [0.5 * Math.cos(a), 0.5 * Math.sin(a), 0.16 + k * (h - 0.2)] as V3; }), 0.062, '#f4f6f8', 12, 2), ...lathe([[0.66, h - 0.06], [0.66, h + 0.03], [0.6, h + 0.07], [0.01, h + 0.07]], (j) => (j > 1 ? '#ffd24a' : '#ffffff'), 40, 2)];
    const air = u > 0.185 ? (u - 0.185) / 0.815 : 0, z = air > 0 ? h * 0 + lerp(1.5, 1.42, air) + 3.0 * (1 - (2 * air - 1) ** 2) : h + 0.07, fl = ss(0.05, 0.3, air), s0 = 0.0105; const M = xf([0, 0, z + 25 * s0], s0, 0, 1.5708 + TAU * 1 * fl, 0); render3(c, cam, [...f, ...shuttleMesh((v) => M([v[0], v[1], v[2]]), TAU * t, {band: '#ffd24a', v2: '#f0c9c4', ln: '#d98a84', cork: '#fff8f0'})], o);
    if (air > 0 && air < 0.25) { const p = cam.p([0, 0, h + 0.1]); for (let i = 0; i < 12; i++) { const a = Math.PI + (i / 11) * Math.PI, r = 110 + air * 700; strokeP(c, `M${p[0] + Math.cos(a) * r} ${p[1] + Math.sin(a) * r * 0.6}l${Math.cos(a) * 50} ${Math.sin(a) * 36}`, `rgba(255,255,255,${1 - air * 4})`, 9); } } const g0 = cam.p([0, 0, 0]); void g0; vig(c, 0.25, '#5a0a12');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
