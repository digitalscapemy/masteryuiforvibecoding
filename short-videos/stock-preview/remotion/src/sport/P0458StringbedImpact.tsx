import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, lerp, clamp, ss, mix, rgba, rnd, arr, shuttleCv, stringSegs, camera, d3, at3, Cv, render3, tube, glow, vig, strokeP, V3} from './bm';

const cam = camera([0.5, -2.35, 1.15], [0.28, 0, 0.0], 44);
const SEG = stringSegs(17);
export const P0458StringbedImpact: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = '#08090b'; c.fillRect(0, 0, W, H); glow(c, 1200, 420, 950, '#3a4a12', 0.5); for (let i = 0; i < 20; i++) { const q = rnd(i + 4); glow(c, q() * W, q() * 420, 60 + q() * 110, '#b9e03a', 0.08 + 0.05 * wave(t, 1, q())); }
    const n = 2, u = mod(t * n + 0.04), K = 0.0078, hit = u < 0.06 ? ss(0, 0.06, u) : Math.exp(-(u - 0.06) * 7) * Math.cos((u - 0.06) * 46), HX = 8, HY = -14; const dz = (x: number, y: number) => { const r = Math.hypot(x - HX, y - HY), e = clamp(1 - (x / 90) ** 2 - ((y + 5) / 116) ** 2) ** 0.6; return -hit * 34 * Math.exp(-((r / 44) ** 2)) * e + 5.5 * Math.sin(r / 7 - u * 60) * Math.exp(-u * 6) * e * clamp(r / 30); };
    const P = (x: number, y: number, z = 0): V3 => [x * K, -y * K, z * K];
    const ring = arr(64, (i) => { const a = (i / 64) * TAU, z = Math.cos(a); return P(92 * Math.sin(a) * (1 + 0.05 * z), -120 * z); });
    for (const s of SEG) { const M = 22, p = arr(M, (i) => { const x = lerp(s[0], s[2], i / (M - 1)), y = lerp(s[1], s[3], i / (M - 1)); return P(x, y, dz(x, y)); }); const mid = cam.px(p[11]); for (let i = 0; i < M - 1; i++) { const z = Math.abs(p[i][2]) / K; strokeP(c, d3(cam, [p[i], p[i + 1]], false), mix('#c9d6c0', '#d4ff3a', clamp(z / 12)), mid * 0.0062); } }
    render3(c, cam, [...tube(ring, 0.034, (i) => (i % 32 < 7 ? '#d4ff3a' : '#23272c'), 9, 2, true), ...tube([P(0, 120), P(0, 200), P(0, 420)], 0.026, '#3a4048', 8, 2)], {amb: 0.45, sky: '#000000', light: [-0.4, -0.5, 1]});
    const h = u < 0.06 ? -hit * 34 : lerp(0, 330, 1 - (1 - (u - 0.06) / 0.94) ** 1.6), hh = u > 0.62 ? null : h; const inn = u > 0.66 ? lerp(330, 0, ((u - 0.66) / 0.34) ** 1.15) : null; const Z = hh ?? inn; if (Z !== null) { const v = P(HX + (inn !== null ? -(1 - (u - 0.66) / 0.34) * 130 : Math.max(0, u - 0.06) * 260), HY, Z + 26), dir: V3 = inn !== null || u < 0.1 ? [0.35, 0, -1] : [0.5, 0, 0.9]; const s = at3(cam, v, dir); shuttleCv(c, s.x, s.y, cam.px(v) * K * 1.0, s.rot, s.tilt, TAU * t * 2, {band: '#d4ff3a', v2: '#9fae94', ln: '#6f7d66'}, inn !== null ? ss(0.66, 0.74, u) : 1 - ss(0.5, 0.62, u)); }
    const q = cam.p(P(HX, HY, 0)); if (u < 0.3) { const k = u / 0.3; c.strokeStyle = `rgba(212,255,58,${0.8 * (1 - k)})`; c.lineWidth = 5; c.beginPath(); c.ellipse(q[0], q[1], 60 + k * 420, (60 + k * 420) * 0.46, 0, 0, TAU); c.stroke(); } vig(c, 0.5);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
