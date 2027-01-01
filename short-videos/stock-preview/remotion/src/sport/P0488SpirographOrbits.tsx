import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, lerp, mix, rgba, rnd, arr, pts, shuttleCv, Cv, glow, vig, strokeP} from './bm';

export const P0488SpirographOrbits: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#3a0f4a'); g.addColorStop(0.5, '#6a1a52'); g.addColorStop(1, '#2a0c3a'); c.fillStyle = g; c.fillRect(0, 0, W, H); glow(c, 960, 540, 760, '#ff6a8a', 0.35); c.save(); c.translate(960, 540); const R = 320, r = 128, d = 208, per = 2, P = (k: number, dd = d) => { const a = k * TAU * per; return [(R - r) * Math.cos(a) + dd * Math.cos(((R - r) / r) * a), (R - r) * Math.sin(a) - dd * Math.sin(((R - r) / r) * a)]; };
    const N = 560, tw = t * TAU; c.rotate(tw); const seg = arr(N, (i) => { const k = i / N, a = P(k), b = P(k + 1.25 / N), z = Math.sin(TAU * k * 5 + 0.6), dir = Math.atan2(b[1] - a[1], b[0] - a[0]); return {k, a, b, z, dir}; }).sort((a, b) => a.z - b.z); for (const s of seg) { const w = 11 + 7 * s.z, h = mod(s.k * 2 - t * 2 / 1 * 1), cl = mix(mix('#ff4f9a', '#ffb04a', 0.5 + 0.5 * Math.sin(TAU * s.k * 2)), '#ffffff', 0.5 * Math.exp(-(mod(1 - h) * 9)) + 0.12 * (s.z + 1)); c.lineCap = 'butt'; c.strokeStyle = 'rgba(40,6,40,.5)'; c.lineWidth = w * 2 + 9; c.beginPath(); c.moveTo(s.a[0], s.a[1]); c.lineTo(lerp(s.a[0], s.b[0], 0.8), lerp(s.a[1], s.b[1], 0.8)); c.stroke(); strokeP(c, pts([s.a, s.b], false), mix(cl, '#3a0f4a', 0.28 - 0.14 * s.z), w * 2); const nx = -Math.sin(s.dir) * w * 0.42, ny = Math.cos(s.dir) * w * 0.42; strokeP(c, pts([[s.a[0] + nx, s.a[1] + ny], [s.b[0] + nx, s.b[1] + ny]], false), 'rgba(255,255,255,.4)', w * 0.34); }
    for (let j = 0; j < 2; j++) { const k = mod(t * 1 + j / 2 + 0.06), a = P(k), b = P(k + 0.003), q = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 360) / TAU; for (let i = 1; i < 26; i++) { const e = P(k - i * 0.0035); c.fillStyle = `rgba(255,240,220,${0.5 * (1 - i / 26)})`; c.beginPath(); c.arc(e[0], e[1], 15 * (1 - i / 26) + 2, 0, TAU); c.fill(); } shuttleCv(c, a[0], a[1], 1.7, q, 0.3, TAU * t * 2, {band: '#ff4f9a', v2: '#f0c0d0', ln: '#c98aa5'}); } c.restore(); for (let i = 0; i < 50; i++) { const q = rnd(i + 8); c.fillStyle = `rgba(255,210,190,${0.35 + 0.3 * wave(t, 1 + (i % 2), q())})`; c.beginPath(); c.arc(q() * W, q() * H, 1 + q() * 3, 0, TAU); c.fill(); } vig(c, 0.45, '#12041c');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
