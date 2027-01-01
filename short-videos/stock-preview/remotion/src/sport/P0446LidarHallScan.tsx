import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, wave} from '../lib';
import {mod, lerp, clamp, mix, rgba, rnd, arr, camera, d3, LINES, netPt, Cv, glow, vig, vgrad, fillP, strokeP, V3} from './bm';

const PT = (() => { const q = rnd(71), o: {v: V3; k: number}[] = [], A = (x: number, y: number, z: number, k: number) => o.push({v: [x + (q() - 0.5) * 0.06, y + (q() - 0.5) * 0.06, z + (q() - 0.5) * 0.06], k}); for (let i = 0; i < 1500; i++) A(-11 + q() * 22, -7 + q() * 14, 0, 0); for (const l of LINES) { const n = Math.round(Math.max(l[2] - l[0], l[3] - l[1]) * 15); for (let i = 0; i < n; i++) A(lerp(l[0], l[2], q()), lerp(l[1], l[3], q()), 0.01, 1); } for (let i = 0; i < 700; i++) { const p = netPt(q(), Math.round(q() * 8) / 8 * 0.95); A(p[0], p[1], p[2], 1); } for (let i = 0; i < 200; i++) A(0, (i % 2 ? 1 : -1) * 3.05, q() * 1.55, 1);
  for (let i = 0; i < 1700; i++) { A(-11 + q() * 22, 7, Math.round(q() * 9) / 9 * 6 + (q() > 0.5 ? q() * 0.5 : 0), 2); if (i < 900) A(11, -7 + q() * 14, q() * 6, 2); } for (let b = 0; b < 8; b++) for (let i = 0; i < 190; i++) { const u = q(); A(-10 + b * 2.9, -7 + u * 14, 6 + 2.4 * Math.sin(Math.PI * u), 3); } for (let r = 0; r < 4; r++) for (let i = 0; i < 260; i++) A(-10 + q() * 20, 5 + r * 0.55, 0.4 + r * 0.55 + (q() > 0.6 ? 0.3 * q() : 0), 2); return o; })();
export const P0446LidarHallScan: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = vgrad(c, [[0, '#020812'], [1, '#04141f']]); c.fillRect(0, 0, W, H); const a = -1.05 + 0.32 * wave(t, 1), cam = camera([Math.cos(a) * 17.5 - 2, Math.sin(a) * 17.5, 6.6], [0.2, 0.3, 1.9], 48), sx = -12 + 24 * mod(t * 3 + 0.6);
    const C = ['#1b6f8a', '#d8fbff', '#23b6d6', '#3f8fff'];
    for (const p of PT) { const s = cam.p(p.v); if (s[2] < 1) continue; const d = sx - p.v[0], e = d >= 0 ? Math.exp(-d / 3.2) : Math.exp(-(24 + d) / 3.2), h = Math.abs(d) < 0.16 ? 1 : 0, v = clamp(0.5 + 0.55 * e + h), r = (36 / s[2]) * (1 + 0.5 * h + 0.25 * e); c.fillStyle = mix('#03101a', h ? '#ffffff' : mix(C[p.k], '#9dfff0', e * 0.6), v); c.fillRect(s[0] - r, s[1] - r, r * 2, r * 2); }
    const e = Math.min(1, mod(t * 3 + 0.6) * 9, (1 - mod(t * 3 + 0.6)) * 9), pl: V3[] = [[sx, -7, 0], [sx, 7, 0], ...arr(13, (i) => [sx, 7 - (i / 12) * 14, 6 + 2.4 * Math.sin((Math.PI * i) / 12)] as V3)]; fillP(c, d3(cam, pl), `rgba(70,240,255,${0.09 * e})`); strokeP(c, d3(cam, pl), `rgba(150,255,255,${0.9 * e})`, 3); const s0 = cam.p([-8.6, -5.9, 0]), sp = cam.px([-8.6, -5.9, 0]); strokeP(c, `M${s0[0]} ${s0[1] - sp * 1.3}l${-sp * 0.35} ${sp * 1.3}m${sp * 0.35} ${-sp * 1.3}l${sp * 0.35} ${sp * 1.3}m${-sp * 0.35} ${-sp * 1.3}v${sp * 1.4}`, '#7fefff', 4); c.fillStyle = '#d8fbff'; c.fillRect(s0[0] - sp * 0.2, s0[1] - sp * 1.6, sp * 0.4, sp * 0.32); glow(c, s0[0], s0[1] - sp * 1.45, 120, '#4df0ff', 0.5 + 0.4 * wave(t, 8)); vig(c, 0.45);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
