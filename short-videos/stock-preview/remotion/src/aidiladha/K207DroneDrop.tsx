import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, mix, mixc, css, rgb, P3, seg, smooth} from '../ramadan/M201CompassConstruct';
import {E, isoAt, lin, Pg, Scene, shadow, ibox, glow} from './K201ParcelFold';

/** Dron membawa tiga kotak ke tiga rumah bumbung rata, kampung gurun low-poly. */
const I = isoAt(930, 330, 84), r0 = mulberry32(12);
const N = 26, GZ = Array.from({length: (N + 1) * (N + 1)}, () => r0());
const flat = (x: number, y: number) => Math.min(1, Math.max(0, Math.hypot(x - 2.6, y - 2.6) - 6) / 3);
const z = (i: number, j: number) => { const x = i - 9, y = j - 9; return flat(x, y) * (GZ[j * (N + 1) + i] * 0.9 + 0.9 * Math.sin(i * 0.7) * Math.cos(j * 0.5)); };
const tri = (g: Ctx, a: P3, b: P3, c: P3, base: P3) => { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1, d = (n[0] * -0.55 + n[1] * 0.25 + n[2] * 0.8) / l; const col = d > 0.8 ? mixc(base, [255, 236, 190], (d - 0.8) * 2.4) : mixc(base, [116, 60, 70], (0.8 - d) * 0.9); Pg(g, [I(...a), I(...b), I(...c)], css(col), css(col), 1); };
const HS = [[-0.4, 2.7, 2, 1.7, 1.5], [4.6, 0.1, 1.8, 1.8, 1.9], [4.4, 4.4, 2.1, 1.8, 1.25]] as const;
const TOP = (i: number) => HS[i][4];
const house = (g: Ctx, i: number) => {
  const [x, y, w, d, h] = HS[i], c = [['#f6e3c3', '#e0a878', '#c17c58'], ['#fbefdc', '#dcb393', '#b98467'], ['#f3d3a8', '#d99064', '#b36a4a']][i] as [string, string, string];
  Pg(g, [I(x + w, y, 0), I(x + w + 1.1, y + 0.6, 0), I(x + w + 1.1, y + d + 0.6, 0), I(x + w, y + d, 0)], 'rgba(90,40,50,0.32)');
  ibox(g, I, x, y, 0, w, d, h, c); ibox(g, I, x + 0.12, y + 0.12, h - 0.02, w - 0.24, d - 0.24, 0.02, [c[1], c[1], c[1]]); Pg(g, [I(x + 0.12, y + 0.12, h), I(x + w - 0.12, y + 0.12, h), I(x + w - 0.12, y + d - 0.12, h), I(x + 0.12, y + d - 0.12, h)], '#ead0a8');
  const wy = y + d, col = ['#1f8a93', '#1f8a93', '#c8463b'][i]; Pg(g, [I(x + 0.3, wy, 0), I(x + 0.75, wy, 0), I(x + 0.75, wy, 0.85), I(x + 0.52, wy, 1.05), I(x + 0.3, wy, 0.85)], col); Pg(g, [I(x + 0.52, wy, 0), I(x + 0.75, wy, 0), I(x + 0.75, wy, 0.85), I(x + 0.52, wy, 1.05)], 'rgba(0,0,0,0.22)');
  for (const q of [1.05, 1.5]) if (q + 0.25 < w) Pg(g, [I(x + q, wy, 0.6), I(x + q + 0.25, wy, 0.6), I(x + q + 0.25, wy, 0.95), I(x + q, wy, 0.95)], '#5a3040'); for (const q of [0.35, 1.05]) Pg(g, [I(x + w, y + q, 0.6), I(x + w, y + q + 0.28, 0.6), I(x + w, y + q + 0.28, 0.98), I(x + w, y + q, 0.98)], '#472636');
};
const palm = (g: Ctx, x: number, y: number, s: number, t: number, ph: number) => { const [a, b] = I(x, y, 0); shadow(g, a + 40, b + 14, 70 * s, 20 * s, 0.35, '80,30,40'); const sw = 5 * wave(t, 1, ph); Pg(g, [[a - 9 * s, b], [a + 8 * s, b], [a + 14 * s + sw, b - 190 * s], [a + 4 * s + sw, b - 190 * s]], '#a5653f'); Pg(g, [[a, b], [a + 8 * s, b], [a + 14 * s + sw, b - 190 * s], [a + 9 * s + sw, b - 190 * s]], '#7e4635'); for (let i = 0; i < 9; i++) { const an = -Math.PI + i * 0.392 + 0.05 * wave(t, 2, ph + i / 9), X = a + 9 * s + sw, Y = b - 190 * s, L = 105 * s, mx = X + Math.cos(an) * L * 0.55, my = Y + Math.sin(an) * L * 0.45 - 14 * s, ex = X + Math.cos(an) * L, ey = Y + Math.sin(an) * L * 0.4 + 26 * s; Pg(g, [[X, Y], [mx, my - 10 * s], [ex, ey]], '#3f9a78'); Pg(g, [[X, Y], [mx, my + 12 * s], [ex, ey]], '#256b5d'); } };
const crate = (g: Ctx, x: number, y: number, zz: number, s = 0.46) => { ibox(g, I, x - s / 2, y - s / 2, zz, s, s, s * 0.72, ['#ffd98f', '#e09b45', '#b87431']); const a = s * 0.1; Pg(g, [I(x - a, y - s / 2, zz + s * 0.72), I(x + a, y - s / 2, zz + s * 0.72), I(x + a, y + s / 2, zz + s * 0.72), I(x - a, y + s / 2, zz + s * 0.72)], '#c8463b'); Pg(g, [I(x - a, y + s / 2, zz), I(x + a, y + s / 2, zz), I(x + a, y + s / 2, zz + s * 0.72), I(x - a, y + s / 2, zz + s * 0.72)], '#9f3028'); };
const st = (g: Ctx) => { g.fillStyle = '#e8b27a'; g.fillRect(0, 0, W, H); for (let k = 0; k < 2 * N; k++) for (let i = 0; i < N; i++) { const j = k - i; if (j < 0 || j >= N) continue; const p = (a: number, b: number): P3 => [a - 9, b - 9, z(a, b)], bs: P3 = flat(i - 9, j - 9) > 0.1 ? rgb('#e6a468') : (GZ[j * (N + 1) + i] > 0.5 ? rgb('#efc58c') : rgb('#ebbd82')); tri(g, p(i, j), p(i + 1, j), p(i + 1, j + 1), bs); tri(g, p(i, j), p(i + 1, j + 1), p(i, j + 1), bs); } g.fillStyle = lin(g, 0, 0, 0, H, 'rgba(255,226,180,0.75)', [0.3, 'rgba(255,226,180,0.15)'], 'rgba(150,60,70,0.22)'); g.fillRect(0, 0, W, H); };
const DEP: [number, number, number] = [1.9, 1.1, 0.75];
const stop = (k: number): P3 => (k === 0 ? DEP : [HS[k - 1][0] + HS[k - 1][2] / 2, HS[k - 1][1] + HS[k - 1][3] / 2, TOP(k - 1)]);
const dr = (g: Ctx, t: number) => {
  const s = t * 4, i = Math.floor(s) % 4, f = s - Math.floor(s), go = smooth((f - 0.45) / 0.55), A = stop(i), B = stop((i + 1) % 4), x = mix(A[0], B[0], go), y = mix(A[1], B[1], go), low = f < 0.45 ? 1 - Math.sin((f / 0.45) * Math.PI) ** 2 : 1, gz = mix(A[2], B[2], go), hov = 1.5 + 0.35 * Math.sin(go * Math.PI) + 0.05 * wave(t, 6), zz = gz + 0.62 + (hov - 0.62) * low;
  const got = (k: number) => { const a = (k + 0.225) / 4; return t >= a ? 1 - seg(t, 0.93, 0.985) : 0; };
  const load = i === 0 && f < 0.225 ? 0 : 4 - (i + (f >= 0.225 ? 1 : 0));
  // garaj/depo rendah
  const [dx, dy] = I(DEP[0], DEP[1], 0); ibox(g, I, 1.2, 0.4, 0, 1.4, 1.4, 0.72, ['#2aa5a5', '#1b7f86', '#126069']); E(g, ...I(DEP[0], DEP[1], 0.73), 44, 25, null, '#fff4d8', 6);
  palm(g, -2.2, 1.2, 1, t, 0.1); palm(g, 3.2, -1.4, 0.85, t, 0.5); const sx = x + 0.5, sy = y + 0.3;
  const ord = [0, 1, 2].sort((a, b) => HS[a][0] + HS[a][1] - HS[b][0] - HS[b][1]); for (const k of ord) { house(g, k); const q = got(k + 1); if (q > 0) crate(g, HS[k][0] + HS[k][2] / 2, HS[k][1] + HS[k][3] / 2, TOP(k), 0.46 * q); }
  palm(g, 2.1, 5.6, 1.15, t, 0.3); palm(g, 7.4, 3.2, 1, t, 0.8); palm(g, 1.2, 6.6, 0.8, t, 0.6);
  shadow(g, ...I(sx - 0.5, sy - 0.3, gz), 80 - 22 * (zz - gz - 0.6), 34, 0.34, '70,20,40');
  for (let k = 0; k < load; k++) crate(g, x, y, zz - 0.42 + k * 0.0 - 0.0 + (load - 1 - k) * -0.34 + (load - 1) * 0.34 * 1, 0.46);
  const top = zz + load * 0.34 - (load ? 0.05 : -0.1), [cx, cy] = I(x, y, top + 0.1), blur = TAU * t * 40;
  for (const [a, b] of [[-0.75, -0.75], [0.75, -0.75], [-0.75, 0.75], [0.75, 0.75]]) { const [px, py] = I(x + a, y + b, top + 0.22); Pg(g, [[cx, cy], [px, py + 10]], null, '#25404e', 13, false); Pg(g, [[px, py + 14], [px, py - 8]], null, '#e9f4f2', 12, false); E(g, px, py - 10, 58, 26, 'rgba(37,64,78,0.16)', 'rgba(255,255,255,0.5)', 2); const q = blur + a * 3; Pg(g, [[px - Math.cos(q) * 56, py - 10 - Math.sin(q) * 25], [px + Math.cos(q) * 56, py - 10 + Math.sin(q) * 25]], null, 'rgba(37,64,78,0.6)', 6, false); }
  ibox(g, I, x - 0.32, y - 0.32, top, 0.64, 0.64, 0.22, ['#f7fffd', '#bcd9da', '#8bb3b8']); glow(g, cx, cy + 20, 40, '90,255,230', 0.7 + 0.3 * wave(t, 5)); 
};
export const K207DroneDrop: React.FC = () => <Scene st={st} dr={dr} />;
