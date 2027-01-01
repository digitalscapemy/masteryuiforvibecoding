import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, TAU, wave} from '../lib';
import {al, bike3, cam, Ctx, Cv, draw3, lerp, lg, mix, mod, poly, P3, rnd} from './kit1720';

/** Menyusuri terowong bunga: dahan melengkung penuh kelopak meluncur ke kamera, basikal di hadapan. */
const D = 400, NR = 9, Zf = D * NR, FL = 760;
const pr = (x: number, y: number, z: number): [number, number, number] => { const k = FL / Math.max(z, 20); return [960 + x * k, 500 - y * k, k]; };
const draw = (c: Ctx, t: number) => {
  c.fillStyle = lg(c, 0, 0, 0, 1080, [[0, '#f9c9d8'], [0.46, '#fff6ef'], [0.47, '#e8f3d6'], [1, '#a9cf8f']]); c.fillRect(0, 0, 1920, 1080);
  const g = c.createRadialGradient(960, 480, 10, 960, 480, 520); g.addColorStop(0, 'rgba(255,255,250,1)'); g.addColorStop(1, 'rgba(255,255,250,0)'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
  poly(c, [[pr(-230, -200, Zf)[0], pr(0, -200, Zf)[1]], [pr(230, -200, Zf)[0], pr(0, -200, Zf)[1]], [pr(230, -200, 200)[0], pr(0, -200, 200)[1]], [pr(-230, -200, 200)[0], pr(0, -200, 200)[1]]], lg(c, 0, 540, 0, 1080, [[0, '#fbe6da'], [1, '#e3bfae']]));
  const sh0 = t * 3;
  rnd(3, 240, (r, i) => { const z = (mod(r() - t) + (i % 3)) * D * 3 + 60, s = r() < 0.5 ? -1 : 1, x = s * (i % 4 ? 240 + r() * 420 : r() * 220), p = pr(x, -200, z), f = Math.min(1, (Zf - z) / 900); c.globalAlpha = f; c.fillStyle = i % 4 ? ['#f7a9c4', '#fff', '#8fbf77', '#6fa864'][i % 4] : '#f9b8cf'; c.beginPath(); c.ellipse(p[0], p[1], 20 * p[2], 8 * p[2], 0, 0, TAU); c.fill(); }); c.globalAlpha = 1;
  for (let q = NR; q >= 0; q--) {
    const z = (q + 1 - mod(sh0)) * D, id = mod(q + Math.floor(sh0), 3); if (z < 90 || z > Zf + D) continue; const f = Math.min(1, (Zf + D - z) / 1000) * Math.min(1, (z - 90) / 260), hz = Math.min(1, z / Zf), R = mulberry32(70 + id); c.globalAlpha = f;
    for (const s of [-1, 1]) { const pts: P3[] = []; for (let j = 0; j <= 16; j++) { const u = j / 16, a = lerp(-0.42, 1.75, u); pts.push([s * (330 * Math.cos(a) + 20 * Math.sin(u * 9 + id)), 40 + 330 * Math.sin(a) * (u < 0.2 ? 1.5 : 1.02), 0]); } c.lineCap = 'round'; for (let j = 0; j < 16; j++) { const a = pr(pts[j][0], pts[j][1], z), b = pr(pts[j + 1][0], pts[j + 1][1], z); c.strokeStyle = mix('#6b4038', '#e8c3c6', hz * 0.85); c.lineWidth = (34 - j * 1.7) * a[2]; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.strokeStyle = mix('#a06a58', '#f3d6d6', hz * 0.85); c.lineWidth = (9 - j * 0.45) * a[2]; c.beginPath(); c.moveTo(a[0] - 5 * a[2], a[1]); c.lineTo(b[0] - 5 * a[2], b[1]); c.stroke(); } }
    for (let i = 0; i < 150; i++) { const u = R(), a = lerp(0.12, Math.PI - 0.12, u), rr = 300 + (R() - 0.3) * 190, x = rr * 1.06 * Math.cos(a), y = 46 + rr * Math.sin(a), zz = z + (R() - 0.5) * 300, w = R(), e = R(); if (zz < 110) continue; const p = pr(x + 5 * wave(t, 3, w), y + 5 * wave(t, 3, w + 0.2), zz), sz = (20 + e * 22) * p[2], col = mix(['#f48fb3', '#ffd3e0', '#fff4f6', '#e86f9a', '#f9b3c9'][i % 5], '#fff1f0', hz * 0.7); c.globalAlpha = f * Math.min(1, (zz - 110) / 180); c.fillStyle = col; if (sz < 5) { c.beginPath(); c.arc(p[0], p[1], sz, 0, TAU); c.fill(); } else { c.beginPath(); for (let k = 0; k < 5; k++) { const b = (k * TAU) / 5 + w * 6; c.moveTo(p[0], p[1]); c.ellipse(p[0] + Math.cos(b) * sz * 0.5, p[1] + Math.sin(b) * sz * 0.5, sz * 0.52, sz * 0.38, b, 0, TAU); } c.fill(); c.fillStyle = al('#d94f7d', 0.8); c.beginPath(); c.arc(p[0], p[1], sz * 0.17, 0, TAU); c.fill(); } }
    c.globalAlpha = 1;
  }
  c.fillStyle = 'rgba(120,70,70,0.28)'; c.beginPath(); c.ellipse(960 + 10 * wave(t, 2), 985, 120, 22, 0, 0, TAU); c.fill();
  const lean = 0.05 * wave(t, 2), cm = cam([0, 0, 120], Math.PI + 0.24, 0.17, 760, 1120, 960, 800); draw3(c, bike3({x: 0, y: 10 * wave(t, 2), z: 4 * Math.abs(wave(t, 9)), s: 1, h: 0.05 * wave(t, 2, 0.25), lean, a: -t * 360 * 6, k: -t * 360 * 3, kind: 'city', n: 14, c: {f: '#fff6ef', f2: '#ffd3e0', tire: '#4a3436', rim: '#f7a9c4', sp: '#fff', seat: '#9a5a44', bar: '#9a5a44', metal: '#d9c7c7'}}), cm, {min: 1.5, ink: '#7a4a50', iw: 2});
  rnd(9, 70, (r, i) => { const z = mod(r() - t * (i % 2 ? 1 : 2)) * 1700 + 120, y = 420 - mod(r() + t) * 640, x = (r() - 0.5) * 760 + 50 * wave(t, 2, r()), p = pr(x, y, z); c.save(); c.translate(p[0], p[1]); c.rotate(TAU * (t * 2 + r())); c.scale(p[2], p[2] * (0.3 + 0.7 * Math.abs(wave(t, 3, r())))); c.globalAlpha = Math.min(1, (z - 120) / 200) * Math.min(1, (1820 - z) / 400) * Math.min(1, (y + 220) / 60 + 0.1); c.fillStyle = ['#f9a8c3', '#fff', '#ffcadb'][i % 3]; c.beginPath(); c.moveTo(0, -13); c.quadraticCurveTo(13, -3, 0, 13); c.quadraticCurveTo(-13, -3, 0, -13); c.fill(); c.restore(); }); c.globalAlpha = 1;
};
export const P0937BlossomTunnel: React.FC = () => <AbsoluteFill><Cv draw={draw} s={1.5} /></AbsoluteFill>;
