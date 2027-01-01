import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W} from '../lib';
import {mod, lerp, clamp, ss, rgba, arr, shuttleCv, ortho, d3, quad, at3, Cv, render3, box, sphere, tube, racketMesh, vgrad, fillP, strokeP, V3, Face} from './bm';

const cam = ortho(150, -52, 28, 870, 640);
export const P0473SmashTestRig: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = vgrad(c, [[0, '#eef0f2'], [1, '#cdd2d8']]); c.fillRect(0, 0, W, H); const o = {amb: 0.6, sky: '#3d4652', light: [0.6, -0.7, 1] as V3}; for (let i = -12; i < 13; i++) { strokeP(c, d3(cam, [[i, -12, 0], [i, 12, 0]], false) + d3(cam, [[-12, i, 0], [12, i, 0]], false), 'rgba(120,130,145,.16)', 2); } fillP(c, d3(cam, quad([-3.3, -1.3, 4.9, 1.6])), 'rgba(60,70,85,.18)');
    const a = TAU * t * 2, sw = 1.05 * Math.cos(a), PV: V3 = [-1, 0, 3.55], dirx = Math.sin(sw), dirz = -Math.cos(sw); const f: Face[] = [...box(0.7, 0.15, 0, 8, 2.5, 0.22, '#8d97a3', '#b7c0ca')];
    for (const y of [-0.75, 0.75]) f.push(...tube([[-2.1, y, 0.22], [-1, y, 3.6]], 0.085, '#f07a2c', 8), ...tube([[0.1, y, 0.22], [-1, y, 3.6]], 0.085, '#f07a2c', 8), ...tube([[-1.72, y, 1.35], [-0.27, y, 1.35]], 0.055, '#f07a2c', 7)); f.push(...tube([[-1, -0.95, 3.55], [-1, 0.95, 3.55]], 0.1, '#3a424d', 10, 2));
    // roda engkol
    const wy = 1.1, wc: V3 = [-1, wy, 2.3]; f.push(...tube(arr(28, (i) => [wc[0] + Math.cos((i / 28) * TAU) * 0.62, wy, wc[2] + Math.sin((i / 28) * TAU) * 0.62] as V3), 0.07, '#3a424d', 7, 2, true)); for (let k = 0; k < 4; k++) f.push(...tube([wc, [wc[0] + Math.cos(a + (k * TAU) / 4) * 0.6, wy, wc[2] + Math.sin(a + (k * TAU) / 4) * 0.6]], 0.035, '#8d97a3', 5)); f.push(...tube([[wc[0] + Math.sin(a + 1.57) * 0.55, wy, wc[2] - Math.cos(a + 1.57) * 0.55 * 0], [PV[0] + dirx * 0.7, 0.9, PV[2] + dirz * 0.7]], 0.05, '#f2c14a', 6));
    const arm = (r: number): V3 => [PV[0] + dirx * r, 0, PV[2] + dirz * r]; f.push(...tube([arm(-0.5), arm(1.05)], 0.11, '#58626e', 8, 2), ...sphere(0.24, '#f07a2c', 14, 2, arm(-0.55)));
    const K = 0.0036, M = (v: V3): V3 => { const r = 0.95 + (540 + v[2] * 1) * K * 1, rr = r; void r; const q = PV, ax: V3 = [dirx, 0, dirz], nx: V3 = [-dirz, 0, dirx]; return [q[0] + ax[0] * rr + nx[0] * v[1] * K, v[0] * K, q[2] + ax[2] * rr + nx[2] * v[1] * K]; }; f.push(...racketMesh(M, {fr: '#f07a2c', fr2: '#ffffff', gr: '#2a3038'}, 12));
    // tee + jaring tangkap
    const bx = -0.95, bz = PV[2] - (0.95 + 540 * K) ; f.push(...tube([[bx + 0.15, 0, 0.22], [bx + 0.15, 0, bz - 0.14]], 0.04, '#3a424d', 7)); for (const y of [-1.0, 1.2]) f.push(...tube([[4.2, y, 0.22], [4.2, y, 2.4]], 0.06, '#3a424d', 7)); f.push(...tube([[4.2, -1, 2.4], [4.2, 1.2, 2.4]], 0.06, '#3a424d', 7)); render3(c, cam, f, o);
    const u = mod(t * 2 - 0.25), fly = clamp(u / 0.16), bul = Math.exp(-Math.max(0, u - 0.16) * 9) * (u > 0.15 ? 1 : 0); let d = ''; for (let i = 0; i <= 12; i++) d += d3(cam, arr(9, (j) => { const y = -1 + (i / 12) * 2.2, z = 0.25 + (j / 8) * 2.1; return [4.2 + 0.55 * bul * Math.exp(-((y * y) / 0.3 + (z - 1.1) ** 2 / 0.3)), y, z] as V3; }), false); for (let j = 0; j <= 11; j++) d += d3(cam, arr(13, (i) => { const y = -1 + (i / 12) * 2.2, z = 0.25 + (j / 11) * 2.1; return [4.2 + 0.55 * bul * Math.exp(-((y * y) / 0.3 + (z - 1.1) ** 2 / 0.3)), y, z] as V3; }), false); strokeP(c, d, 'rgba(58,66,77,.6)', 2);
    const hit = u < 0.5, x = hit ? lerp(bx + 0.15, 4.15, fly) : bx + 0.15, z = hit ? lerp(bz, 1.1, fly) + Math.sin(fly * Math.PI) * 0.3 - (u > 0.16 ? Math.min(0.85, (u - 0.16) ** 2 * 20) : 0) : bz, op = hit ? 1 - ss(0.38, 0.48, u) : ss(0.56, 0.66, u); const s = at3(cam, [x, 0, z], hit ? [1, 0, -0.15] : [-0.05, 0, -1]); shuttleCv(c, s.x, s.y, 1.05, s.rot, s.tilt, TAU * t * 2, {band: '#f07a2c'}, op); if (u < 0.12) { const q = cam.p([bx, 0, bz]); for (let i = 0; i < 9; i++) { const b = (i / 9) * TAU; strokeP(c, `M${q[0] + Math.cos(b) * (40 + u * 300)} ${q[1] + Math.sin(b) * (40 + u * 300)}l${Math.cos(b) * 26} ${Math.sin(b) * 26}`, `rgba(240,122,44,${1 - u / 0.12})`, 7); } }
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
