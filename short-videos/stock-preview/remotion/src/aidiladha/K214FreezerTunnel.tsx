import React from 'react';
import {H, mulberry32, W, wave} from '../lib';
import {Ctx, P2, mod1, mix} from '../ramadan/M201CompassConstruct';
import {E, glow, lin, Pg, rad, Scene, steam} from './K201ParcelFold';

/** Lorong bilik beku: rak bungkusan berbalut putih, kamera menyusur, lampu menyala bergilir. */
const VX = 960, VY = 500, F = 620, DZ = 1.5, N = 13;
const p = (x: number, y: number, z: number): P2 => [VX + (x * F) / z, VY + (y * F) / z];
const r0 = mulberry32(44), K = Array.from({length: 400}, () => r0());
const quad = (g: Ctx, a: number[], b: number[], c: number[], d: number[], f: string | CanvasGradient) => Pg(g, [p(a[0], a[1], a[2]), p(b[0], b[1], b[2]), p(c[0], c[1], c[2]), p(d[0], d[1], d[2])], f);
const fog = (z: number) => Math.min(1, Math.max(0, (z - 1) / 15));
const col = (c: number[], z: number, l = 1) => { const f = fog(z), q = [206, 238, 250]; return `rgb(${c.map((v, i) => mix(v * l, q[i], f * 0.94).toFixed(0)).join(',')})`; };
const dr = (g: Ctx, t: number) => {
  g.fillStyle = rad(g, VX, VY, 1100, '#f2fdff', '#b9e4f2', '#5b9fbf'); g.fillRect(0, 0, W, H); const off = mod1(t * 2) * DZ;
  for (let k = N; k >= 0; k--) {
    const z0 = 0.55 + k * DZ - off, z1 = z0 + DZ, za = Math.max(0.32, z0); if (z1 < 0.4) continue; const id = 0, lamp = 0.62 + 0.38 * Math.max(0, wave(t, 2, k * 0.0)) * 0 + 0.3;
    quad(g, [-1.6, 0.98, za], [1.6, 0.98, za], [1.6, 0.98, z1], [-1.6, 0.98, z1], col([126, 176, 200], (za + z1) / 2)); for (const x of [-0.42, 0.42]) quad(g, [x - 0.02, 0.978, za], [x + 0.02, 0.978, za], [x + 0.02, 0.978, z1], [x - 0.02, 0.978, z1], col([246, 206, 90], za + 0.6)); quad(g, [-0.3, 0.979, za + DZ * 0.2], [0.3, 0.979, za + DZ * 0.2], [0.24, 0.979, za + DZ * 0.62], [-0.24, 0.979, za + DZ * 0.62], 'rgba(255,255,255,0.32)');
    quad(g, [-1.6, -1, za], [1.6, -1, za], [1.6, -1, z1], [-1.6, -1, z1], col([88, 140, 170], (za + z1) / 2));
    for (const s of [-1, 1]) {
      quad(g, [s * 1.62, -1, za], [s * 1.62, 0.98, za], [s * 1.62, 0.98, z1], [s * 1.62, -1, z1], col([70, 124, 156], (za + z1) / 2));
      for (let v = 0; v < 4; v++) { const y = 0.86 - v * 0.46; quad(g, [s * 0.86, y, za], [s * 1.62, y, za], [s * 1.62, y, z1], [s * 0.86, y, z1], col([176, 208, 222], (za + z1) / 2, 0.9));
        for (let b = 2; b >= 0; b--) { const bz = z0 + (b + 0.12) * (DZ / 3), bz1 = bz + DZ / 3.5; if (bz < 0.42) continue; const q = K[(v * 3 + b + (s > 0 ? 40 : 0)) % 400], h = 0.2 + q * 0.13, x0 = s * 0.9, x1 = s * 1.5, tone = q > 0.7 ? [226, 178, 120] : q > 0.35 ? [246, 248, 250] : [214, 226, 236], band = q > 0.5 ? [224, 84, 70] : [40, 140, 130];
          quad(g, [x0, y - h, bz], [x1, y - h, bz], [x1, y - h, bz1], [x0, y - h, bz1], col(tone, bz, 1.04)); quad(g, [x0, y, bz], [x1, y, bz], [x1, y - h, bz], [x0, y - h, bz], col(tone, bz, 0.94)); quad(g, [x0, y, bz], [x0, y, bz1], [x0, y - h, bz1], [x0, y - h, bz], col(tone, bz, 0.8));
          const m = (bz + bz1) / 2, w = (bz1 - bz) * 0.1; quad(g, [x0, y, m - w], [x0, y, m + w], [x0, y - h, m + w], [x0, y - h, m - w], col(band, bz)); quad(g, [s * 1.17, y, bz - 0.001], [s * 1.24, y, bz - 0.001], [s * 1.24, y - h, bz - 0.001], [s * 1.17, y - h, bz - 0.001], col(band, bz)); quad(g, [x0, y - h, bz], [x1, y - h, bz], [x1, y - h + 0.03, bz], [x0, y - h + 0.02, bz], 'rgba(255,255,255,0.75)'); }
        quad(g, [s * 0.86, y, za], [s * 0.86, y + 0.045, za], [s * 0.86, y + 0.045, z1], [s * 0.86, y, z1], col([240, 250, 255], za + 0.4)); for (let c = 0; c < 5; c++) { const cz = z0 + (c + K[c + v * 5]) * (DZ / 5), cl = 0.05 + K[c * 3 + v] * 0.09; if (cz > 0.42) Pg(g, [p(s * 0.86, y + 0.04, cz), p(s * 0.86, y + 0.04, cz + 0.05), p(s * 0.86, y + 0.04 + cl, cz + 0.025)], `rgba(255,255,255,${0.85 * (1 - fog(cz))})`); } }
      if (z0 > 0.42) quad(g, [s * 0.84, -1, z0], [s * 0.9, -1, z0], [s * 0.9, 0.98, z0], [s * 0.84, 0.98, z0], col([44, 98, 132], z0));
    }
    const lz0 = Math.max(0.35, z0 + 0.3), lz1 = z0 + 1.1; if (lz1 > lz0) { quad(g, [-0.16, -0.97, lz0], [0.16, -0.97, lz0], [0.16, -0.97, lz1], [-0.16, -0.97, lz1], '#ffffff'); const [lx, ly] = p(0, -0.97, (lz0 + lz1) / 2), R = 900 / ((lz0 + lz1) / 2); glow(g, lx, ly, Math.min(1000, R), '225,250,255', 0.3 * lamp); }
  }
  glow(g, VX, VY, 480, '255,255,255', 0.85); steam(g, 960, 1100, 1900, 330, t, 24, '255,255,255', 0.2, 8); steam(g, 300, 1080, 700, 300, t, 10, '235,250,255', 0.2, 18);
  for (let i = 0; i < 70; i++) { const u = mod1(t * (1 + (i % 2)) + K[i]), z = 4.4 - u * 4, x = (K[i + 70] - 0.5) * 2.2, y = (K[i + 140] - 0.5) * 1.8, [a, b] = p(x, y, z), s = 4.5 / z; E(g, a, b, s, s, `rgba(255,255,255,${0.9 * Math.sin(u * Math.PI)})`); }
  g.fillStyle = rad(g, VX, VY, 1200, 'rgba(20,70,110,0)', [0.6, 'rgba(20,70,110,0)'], 'rgba(10,50,90,0.5)'); g.fillRect(0, 0, W, H);
};
export const K214FreezerTunnel: React.FC = () => <Scene bg="#b9e4f2" dr={dr} grain={0.04} />;
