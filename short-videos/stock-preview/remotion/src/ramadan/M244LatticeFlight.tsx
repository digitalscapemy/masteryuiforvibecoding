import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {css, Ctx, Cv, dot, mixc, norm, P2, P3, poly, rgb, rotZ} from './M201CompassConstruct';

/** Kamera melayang dua sel melalui kekisi rangka ruang; nod oktahedron berputar, kabus biru menelan kejauhan. */
const F = 860, FAR = 9.2, FOG = rgb('#e9f4fb'), BAR = rgb('#3f74a8'), LT = rgb('#b8dcf2'), DK = rgb('#214a78'), AC = rgb('#ffb66b'), KEY = norm([-0.5, -0.7, -0.5]);
const draw = (g: Ctx, t: number) => {
  const roll = 0.14 + 0.05 * wave(t, 1), ox = 0.5 + 0.1 * wave(t, 1, 0.2), oy = 0.5 + 0.08 * wave(t, 1, 0.45), cz = t * 2;
  const pj = (p: P3): P2 => { const q = rotZ([p[0] - ox, p[1] - oy, 0], roll), k = F / p[2]; return [960 + q[0] * k, 540 + q[1] * k]; };
  const fog = (z: number) => Math.min(1, Math.max(0, (z - 0.9) / (FAR - 0.9))) ** 0.75, vis = (z: number) => Math.min(1, Math.max(0, (z - 0.32) / 0.5));
  const items: {z: number; d: () => void}[] = [], base = Math.floor(cz);
  const bar = (a: P3, b: P3) => { const z0 = 0.34; let A = a, B = b; if (B[2] < z0) return; if (A[2] < z0) { const k = (z0 - A[2]) / (B[2] - A[2]); A = [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k, z0]; } const m = (A[2] + B[2]) / 2; items.push({z: m, d: () => { const p = pj(A), q = pj(B), w1 = (0.034 * F) / A[2], w2 = (0.034 * F) / B[2], an = Math.atan2(q[1] - p[1], q[0] - p[0]) + Math.PI / 2, c = Math.cos(an), s = Math.sin(an); const f1 = fog(A[2]), f2 = fog(B[2]); g.globalAlpha = vis(m); for (const [u, v, col] of [[-1, 1, mixc(BAR, DK, 0.35)], [-1, 0.2, BAR], [-0.7, -0.25, LT]] as const) { const sg = s < 0 ? 1 : -1, l = g.createLinearGradient(...p, q[0] + 0.01, q[1]); l.addColorStop(0, css(mixc(col, FOG, f1))); l.addColorStop(1, css(mixc(col, FOG, f2))); poly(g, [[p[0] + c * w1 * u * sg, p[1] + s * w1 * u * sg], [q[0] + c * w2 * u * sg, q[1] + s * w2 * u * sg], [q[0] + c * w2 * v * sg, q[1] + s * w2 * v * sg], [p[0] + c * w1 * v * sg, p[1] + s * w1 * v * sg]], l); } g.globalAlpha = 1; }}); };
  for (let iz = 0; iz <= 10; iz++) for (let x = -5; x <= 6; x++) for (let y = -4; y <= 5; y++) {
    const z = iz - (cz - base); if (z > FAR + 0.4 || z < -0.9) continue; const lim = 1.2 * z + 1.6; if (Math.abs(x - 0.5) > lim + 1 || Math.abs(y - 0.5) > lim * 0.7 + 1) continue; const id = iz + base;
    bar([x, y, z], [x + 1, y, z + 0.0001]); bar([x, y, z], [x, y + 1, z + 0.0001]); bar([x, y, z], [x, y, z + 1]);
    if (z > 0.4) items.push({z: z - 0.03, d: () => {
      const R = 0.17, a = t * TAU + ((x + y) & 1) * 0.6, V: P3[] = [[0, -R * 1.25, 0], [0, R * 1.25, 0], ...[0, 1, 2, 3].map((k) => [R * Math.cos(a + (k * TAU) / 4), 0, R * Math.sin(a + (k * TAU) / 4)] as P3)], f = fog(z), ac = ((x + 2 * y + 3 * (id % 2)) % 5 + 5) % 5 === 0; g.globalAlpha = vis(z);
      for (const tp of [0, 1]) for (let k = 0; k < 4; k++) { const n = norm([Math.cos(a + ((k + 0.5) * TAU) / 4), tp ? 0.8 : -0.8, Math.sin(a + ((k + 0.5) * TAU) / 4)]); if (n[2] > 0.1) continue; const l = Math.max(0, dot(n, KEY)), c = l < 0.55 ? mixc(ac ? rgb('#b8562c') : DK, ac ? AC : BAR, l / 0.55) : mixc(ac ? AC : BAR, [255, 255, 255], (l - 0.55) * 1.7), P = [V[tp], V[2 + k], V[2 + ((k + 1) % 4)]].map((v) => pj([x + v[0], y + v[1], z + v[2]])); poly(g, P, css(mixc(c, FOG, f)), css(mixc(mixc(c, [255, 255, 255], 0.4), FOG, f)), 1.2); } g.globalAlpha = 1; }});
  }
  items.sort((a, b) => b.z - a.z).forEach((i) => i.d());
};
export const M244LatticeFlight: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #f7fbfe 0%, #e4f1f9 40%, #b9d6ea 100%)'}}><Cv draw={draw} /><AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, rgba(250,253,255,0.85) 0%, rgba(250,253,255,0.35) 20%, rgba(250,253,255,0) 42%)'}} /></AbsoluteFill>;
