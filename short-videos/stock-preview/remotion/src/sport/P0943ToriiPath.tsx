import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {al, bike3, cam, Ctx, Cv, draw3, lg, mix, mod, P2, poly, rnd} from './kit1720';

/** Woodblock: laluan berbaris gerbang kayu merah menaiki bukit pain, kamera mengekori basikal. */
const D = 330, N = 15, Z = D * N, FL = 820, INK = '#1d2a3a';
const pr = (x: number, y: number, z: number): [number, number, number] => { const k = FL / Math.max(z, 30), rise = (z / Z) ** 2 * 330; return [960 + x * k + Math.sin(z / Z * 2.4) * 70 * (z / Z), 430 - (y + rise - 40) * k, k]; };
const box = (c: Ctx, x0: number, x1: number, y0: number, y1: number, z: number, dz: number, f: string, sd: string, dn: string) => {
  const a = pr(x0, y0, z), b = pr(x1, y1, z), e = pr(x0, y0, z + dz), g = pr(x1, y1, z + dz);
  if (x0 > 0) poly(c, [[a[0], a[1]], [e[0], e[1]], [e[0], g[1]], [a[0], b[1]]], sd, INK, 1.6); if (x1 < 0) poly(c, [[b[0], a[1]], [g[0], e[1]], [g[0], g[1]], [b[0], b[1]]], sd, INK, 1.6); if (a[1] < 430) poly(c, [[a[0], a[1]], [b[0], a[1]], [g[0], e[1]], [e[0], e[1]]], dn, INK, 1.6);
  poly(c, [[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]], f, INK, Math.max(1.2, 2.6 * Math.min(1.4, a[2]))); };
const draw = (c: Ctx, t: number) => {
  c.fillStyle = lg(c, 0, 0, 0, 620, [[0, '#2c6f8f'], [0.45, '#a9cbbf'], [0.8, '#f4e6c2'], [1, '#f4d9a8']]); c.fillRect(0, 0, 1920, 1080);
  rnd(4, 5, (r, i) => { const x = mod(i / 5 + t) * 2600 - 340, y = 60 + i * 34; c.fillStyle = 'rgba(255,248,226,0.85)'; c.beginPath(); c.roundRect(x, y, 300, 18, 9); c.roundRect(x + 60, y + 15, 320, 18, 9); c.fill(); });
  for (let j = 0; j < 3; j++) { const p: P2[] = [[-10, 1080]]; for (let i = 0; i <= 64; i++) p.push([i * 30.5 - 10, 330 + j * 66 - Math.abs((i - 32) / 32) * (210 - j * 50) - 22 * Math.abs(Math.sin(i * 1.3 + j)) + 8 * Math.sin(i * 0.4)]); p.push([1940, 1080]); poly(c, p, ['#6d9a8c', '#3f7565', '#26503f'][j], INK, 2); }
  c.fillStyle = '#2f5f45'; c.fillRect(0, 560, 1920, 520);
  /* pokok pain tepi laluan */
  const tr: {z: number; x: number; h: number; w: number}[] = []; rnd(6, 13, (r) => { const a = r(), x = 430 + r() * 900, h = 900 + r() * 700, w = r(), s = r() < 0.5 ? -1 : 1; for (let k = 0; k < 5; k++) tr.push({z: (mod(a - t) + k) * (Z / 5) + 90, x: x * s, h, w}); });
  const items: {z: number; d: () => void}[] = tr.map((o) => ({z: o.z, d: () => { const b = pr(o.x, -170, o.z), k = b[2], f = Math.min(1, (o.z - 90) / 260) * Math.min(1, (Z - o.z) / 700), hz = o.z / Z; c.globalAlpha = f; c.fillStyle = mix('#5a3a2c', '#8fa596', hz * 0.8); c.fillRect(b[0] - 24 * k, b[1] - o.h * k, 48 * k, o.h * k); c.strokeStyle = INK; c.lineWidth = Math.max(1, 3 * k); c.strokeRect(b[0] - 24 * k, b[1] - o.h * k, 48 * k, o.h * k); for (let j = 0; j < 5; j++) { const y = b[1] - (330 + j * 190) * k, w = (250 - j * 26) * k, q = 8 * wave(t, 2, o.w + j * 0.1) * k; c.fillStyle = mix(j % 2 ? '#1f5a44' : '#2f7454', '#a9cbb4', hz * 0.85); c.beginPath(); c.moveTo(b[0] - w + q, y); c.quadraticCurveTo(b[0] - w * 0.5, y - 90 * k, b[0] + q, y - 105 * k); c.quadraticCurveTo(b[0] + w * 0.5, y - 90 * k, b[0] + w + q, y); c.quadraticCurveTo(b[0] + w * 0.5, y + 24 * k, b[0], y + 8 * k); c.quadraticCurveTo(b[0] - w * 0.5, y + 24 * k, b[0] - w + q, y); c.fill(); c.stroke(); } c.globalAlpha = 1; }}));
  rnd(31, 80, (r, i) => { const a = r(), x = (i % 2 ? 1 : -1) * (290 + r() * 900), w = r(); for (let k = 0; k < 5; k++) { const z = (mod(a - t) + k) * (Z / 5) + 90, p = pr(x, -170, z), q = p[2] * Math.min(1, (z - 90) / 200); c.strokeStyle = mix(i % 3 ? '#4f8a5a' : '#7fae62', '#a9cbb4', z / Z); c.lineWidth = Math.max(1, 7 * q); c.lineCap = 'round'; c.beginPath(); for (const u of [-1, 0, 1]) { c.moveTo(p[0], p[1]); c.quadraticCurveTo(p[0] + u * 10 * q, p[1] - 40 * q, p[0] + (u * 34 + 6 * wave(t, 3, w)) * q, p[1] - (64 - Math.abs(u) * 16) * q); } c.stroke(); } });
  /* laluan batu */
  const sh0 = t * 3; for (let q = N * 2; q >= 0; q--) { const z = (q + 1 - mod(sh0 * 2)) * (D / 2), z1 = z - D / 2; if (z > Z) continue; const a = pr(-190, -170, z), b = pr(190, -170, z), e = pr(190, -170, Math.max(50, z1)), g = pr(-190, -170, Math.max(50, z1)), odd = mod(q + Math.floor(sh0 * 2), 2); poly(c, [[a[0], a[1]], [b[0], b[1]], [e[0], e[1]], [g[0], g[1]]], mix(odd ? '#d9c6a0' : '#c7b189', '#efe2c0', z / Z), INK, 1.5); }
  for (let q = N; q >= 0; q--) { const z = (q + 1 - mod(sh0)) * D; if (z < 95 || z > Z) continue; items.push({z, d: () => { const hz = z / Z, v = (k: string) => mix(k, '#f0cfa4', hz * 0.6), f = Math.min(1, (z - 95) / 200) * Math.min(1, (Z - z) / 500), R = v('#dd4526'), S = v('#a92c1c'), U = v('#82241c'), B = v('#26242c'); c.globalAlpha = f;
    for (const s of [-1, 1]) { const x = s * 262; box(c, x - 27, x + 27, -170, -112, z, 46, B, B, B); box(c, x - 23, x + 23, -112, 262, z, 40, R, S, U); }
    box(c, -310, 310, 176, 212, z, 30, R, S, U); box(c, -26, 26, 212, 262, z, 20, R, S, U);
    const P = (x: number, y: number): P2 => { const p = pr(x, y, z); return [p[0], p[1]]; }; poly(c, [P(-372, 292), P(-180, 264), P(180, 264), P(372, 292), P(378, 318), P(180, 292), P(-180, 292), P(-378, 318)], R, INK, 2); poly(c, [P(-392, 320), P(-180, 294), P(180, 294), P(392, 320), P(404, 352), P(180, 322), P(-180, 322), P(-404, 352)], B, INK, 2); c.globalAlpha = 1; }}); }
  items.sort((a, b) => b.z - a.z).forEach((o) => o.d());
  c.fillStyle = al(INK, 0.35); c.beginPath(); c.ellipse(960, 1000, 120, 20, 0, 0, TAU); c.fill();
  draw3(c, bike3({z: 3 * Math.abs(wave(t, 9)), y: 12 * wave(t, 2), h: 0.04 * wave(t, 2, 0.25), lean: 0.05 * wave(t, 2), a: -t * 360 * 6, k: -t * 360 * 3, kind: 'city', n: 14, c: {f: '#1f6a80', f2: '#f4e6c2', tire: '#1d1d24', rim: '#f4e6c2', sp: '#f4e6c2', seat: '#8a4a2a', bar: '#8a4a2a', metal: '#d9cba8'}}), cam([0, 0, 120], Math.PI - 0.27, 0.17, 800, 1060, 960, 820), {min: 1.5, ink: INK, iw: 2.4, hi: 0});
  rnd(12, 30, (r, i) => { const q = mod(r() + t * (1 + (i % 2))), x = r() * 1960 - 60 * q, y = q * 1140 - 30; c.save(); c.translate(x + 40 * wave(t, 2, r()), y); c.rotate(TAU * (t * 2 + r())); c.scale(1, 0.4 + 0.6 * Math.abs(wave(t, 3, r()))); c.fillStyle = ['#e2502f', '#f2a33c', '#f4e6c2'][i % 3]; c.beginPath(); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k - 2) * 0.62; c.lineTo(17 * Math.cos(a), 17 * Math.sin(a)); c.lineTo(8 * Math.cos(a + 0.31), 8 * Math.sin(a + 0.31)); } c.lineTo(0, 11); c.closePath(); c.fill(); c.restore(); });
};
export const P0943ToriiPath: React.FC = () => <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
