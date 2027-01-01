import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Pointilisme: sea buckthorn di pantai; titik warna, beri menyala berturutan sepanjang dahan. Kanvas. */
const rnd = R(3, 60000, (r) => r()); let ix = 0; const rq = () => rnd[ix++ % 60000];
const BG = Array.from({length: 7600}, () => { const x = rq() * W, y = rq() * H, v = y / H, h = rq(); const sea = 560 + Math.sin(x / 300) * 8, sand = 760 + Math.sin(x / 260) * 30 - x * 0.03; const c = y < sea ? (h < 0.4 ? '#cfe0ea' : h < 0.7 ? '#a9c6dc' : h < 0.88 ? '#f4e3cf' : '#e8c9c9') : y < sand ? (h < 0.4 ? '#6f9fc0' : h < 0.7 ? '#4f7fa8' : h < 0.9 ? '#b9d5e2' : '#e9f2f4') : (h < 0.4 ? '#ecd9b0' : h < 0.7 ? '#d9bf90' : h < 0.9 ? '#c9b5c0' : '#fbf0d5'); return {x, y, c, r: 9 + rq() * 8 + v * 3, k: y < sea ? 0 : y < sand ? 1 : 2, p: rq()}; });
const BRN = [[2000, 980, 1640, 420, 930, 470, 0], [1980, 1120, 1420, 1080, 880, 840, 0.2], [2000, 600, 1760, 170, 1200, 190, 0.4], [1660, 640, 1400, 560, 1290, 330, 0.6], [1640, 1060, 1400, 700, 1050, 690, 0.8]];
const BDOT = BRN.flatMap(([x0, y0, cx, cy, x1, y1, p]) => Array.from({length: 150}, (_, i) => { const u = i / 150, a = (1 - u) ** 2, b = 2 * u * (1 - u), c = u * u, dx = 2 * (1 - u) * (cx - x0) + 2 * u * (x1 - cx), dy = 2 * (1 - u) * (cy - y0) + 2 * u * (y1 - cy), m = Math.hypot(dx, dy), off = (rq() - 0.5) * 2; return {x: a * x0 + b * cx + c * x1, y: a * y0 + b * cy + c * y1, nx: -dy / m, ny: dx / m, tx: dx / m, ty: dy / m, u, off, p, h: rq(), g: rq()}; }));
export const G0176SeaBuckthorn: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#dfe3df'}}>
      <Cv w={3840} h={2160} draw={(c) => { c.scale(2, 2); c.fillStyle = '#dfe3df'; c.fillRect(0, 0, W, H); const dot = (x: number, y: number, r: number, f: string) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
        for (const d of BG) { const w1 = Math.sin((t * (d.k === 1 ? 3 : 1) + d.p) * TAU); dot(d.x + (d.k === 1 ? Math.sin((t * 2 + d.y / 160) * TAU) * 12 : w1 * 3), d.y + (d.k === 0 ? w1 * 2 : 0), d.r * (1 + 0.14 * w1), d.c); }
        for (let i = 0; i < 260; i++) { const a = (i / 260) * TAU, q = 90 * Math.sqrt(rnd[i]); dot(560 + Math.cos(a) * q, 250 + Math.sin(a) * q, 9 + rnd[i + 400] * 5, ['#fff6cf', '#ffe59a', '#ffd27a'][i % 3]); }
        for (const b of BDOT) { const s = Math.sin((t + b.p) * TAU) * 16 * b.u, X = b.x + s * 0.6, Y = b.y + s, th = 15 * (1 - b.u * 0.7); for (let k = 0; k < 3; k++) dot(X + b.nx * (k - 1) * th * 0.8, Y + b.ny * (k - 1) * th * 0.8, th * 0.6, ['#8f7a8a', '#6b5548', '#4a4058'][k]); }
        for (const b of BDOT) { if (b.h > 0.72) continue; const s = Math.sin((t + b.p) * TAU) * 16 * b.u, sg = b.off > 0 ? 1 : -1, a = Math.atan2(b.ny * sg + b.ty * 0.9, b.nx * sg + b.tx * 0.9) + Math.sin((t * 2 + b.g) * TAU) * 0.07, L = 110 + b.g * 90; for (let k = 0; k < 9; k++) { const v = k / 8, w1 = 9 * Math.sin(Math.PI * (0.12 + v * 0.8)); dot(b.x + s * 0.6 + Math.cos(a) * L * v, b.y + s + Math.sin(a) * L * v, w1, k % 3 === 0 ? '#e6efe9' : k % 3 === 1 ? '#8fb0a5' : '#6f93a0'); } }
        for (const b of BDOT) { if (b.u < 0.04 || Math.sin(b.u * 40 + b.p * 9) < -0.15) continue; for (let m = 0; m < 2; m++) { const o = m ? -b.off : b.off, s = Math.sin((t + b.p) * TAU) * 16 * b.u, X = b.x + s * 0.6 + b.nx * o * 52 * (1 - b.u * 0.5) + b.tx * (b.g - 0.5) * 20, Y = b.y + s + b.ny * o * 52 * (1 - b.u * 0.5) + b.ty * (b.g - 0.5) * 20, r = (13 + b.h * 7) * (1 - b.u * 0.25), gl = Math.pow(0.5 + 0.5 * Math.cos((t * 2 - b.u + b.p) * TAU), 6); if (gl > 0.05) { c.globalAlpha = gl * 0.35; dot(X, Y, r * 2.1, '#ffd24a'); c.globalAlpha = 1; } dot(X, Y, r, mix('#e0661a', '#ff9a1f', b.g)); dot(X + r * 0.3, Y + r * 0.3, r * 0.56, mix('#b5422a', '#ff8a10', gl)); dot(X - r * 0.28, Y - r * 0.28, r * 0.46, mix('#ffb54a', '#fff6b0', gl)); } }
      }} />
    </AbsoluteFill>
  );
};
