import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, seg} from '../ramadan/M201CompassConstruct';
import {at, clip, E, P, Pg, Scene} from './K201ParcelFold';

/** Linocut dua warna: enam daun jati menutup seperti kelopak mengelilingi bekal nasi. */
const D = '#12382c', L = '#f4ead0', A = '#d8552f', CX = 1190, CY = 540;
const LEAF = 'M0 0C-96 -40 -168 -150 -150 -262C-138 -346 -70 -410 0 -450C70 -410 138 -346 150 -262C168 -150 96 -40 0 0Z';
const st = (g: Ctx) => {
  g.fillStyle = D; g.fillRect(0, 0, W, H); const r = mulberry32(31);
  // kesan cungkil memancar dari bungkusan
  for (let i = 0; i < 1500; i++) { const a = r() * TAU, d = 500 + r() * 1300, x = CX + Math.cos(a) * d, y = CY + Math.sin(a) * d, l = 14 + r() * 46, w = 1.5 + r() * 3.5; if (x < -20 || y < -20 || y > H + 20 || x > W + 20 || (x < 700 && r() > 0.16)) continue; P(g, `M${x} ${y}L${x + Math.cos(a) * l} ${y + Math.sin(a) * l}`, null, L, w, false); }
  E(g, CX, CY, 484, 484, D);
};
const leaf = (g: Ctx, i: number, k: number, t: number) => {
  const c = Math.cos(k * Math.PI), over = c < 0; at(g, 0, -205, () => {
    g.save(); g.scale(1 - 0.12 * Math.sin(k * Math.PI), over ? c * 0.62 : c); P(g, LEAF, over ? L : D, over ? D : L, 9);
    g.clip(new Path2D(LEAF)); const col = over ? D : L; P(g, 'M0 0V-440', null, col, over ? 9 : 11);
    for (let q = 0; q < 11; q++) { const y = -30 - q * 36, w = 170; for (const s of [-1, 1]) { P(g, `M0 ${y}C${s * w * 0.4} ${y - 26} ${s * w * 0.7} ${y - 60} ${s * w} ${y - 96}`, null, col, 6.5); for (let v = 1; v < 7; v++) { const x = s * v * 22, yy = y - v * v * 1.9 - v * 6 - 9; P(g, `M${x} ${yy}L${x - s * 3} ${yy - 15}`, null, col, 2.8); } } }
    g.restore();
  }, 0.012 * wave(t, 2, i / 6));
};
const bundle = (g: Ctx) => {
  E(g, 0, 0, 196, 196, L); E(g, 0, 0, 176, 176, null, D, 5); const r = mulberry32(7); for (let i = 0; i < 230; i++) { const a = r() * TAU, d = Math.sqrt(r()) * 164; at(g, Math.cos(a) * d, Math.sin(a) * d, () => E(g, 0, 0, 8.5, 3.2, null, D, 2), r() * 3.1); }
  E(g, 0, -8, 78, 66, A); for (let i = 0; i < 6; i++) P(g, `M${-56 + i * 20} ${-30 + (i % 2) * 8}Q${-46 + i * 20} ${-8} ${-54 + i * 20} ${18}`, null, L, 5); at(g, 84, 62, () => { P(g, 'M0 0C-14 -26 -8 -56 0 -70C8 -56 14 -26 0 0Z', A); P(g, 'M0 -70V-84', null, D, 6); }, 0.7); for (const q of [-86, -118]) E(g, q, 58 - (q + 118) * 0.6, 25, 25, L, D, 5);
};
const dr = (g: Ctx, t: number) => {
  const ks = Array.from({length: 6}, (_, i) => 0.94 * (seg(t, 0.05 + i * 0.05, 0.2 + i * 0.05) - seg(t, 0.62 + (5 - i) * 0.04, 0.76 + (5 - i) * 0.04))), pin = seg(t, 0.46, 0.54) - seg(t, 0.56, 0.62);
  at(g, CX, CY, () => {
    for (let i = 0; i < 6; i++) if (ks[i] < 0.5) at(g, 0, 0, () => leaf(g, i, ks[i], t), (i * TAU) / 6);
    bundle(g); for (let i = 0; i < 6; i++) if (ks[i] >= 0.5) at(g, 0, 0, () => leaf(g, i, ks[i], t), (i * TAU) / 6);
    if (pin > 0) at(g, 0, 0, () => { E(g, 0, 0, 52, 52, A, D, 8); for (let i = 0; i < 12; i++) at(g, 0, 0, () => P(g, 'M0 -20V-42', null, L, 5), (i * TAU) / 12); E(g, 0, 0, 12, 12, L); }, 0, pin);
  }, 0.03 * wave(t, 1), 1 + 0.5 * ks.reduce((a, b) => a + b, 0) / 6);
  // jalur sisi: hiasan domba dan daun yang bergerak
  for (let i = -1; i < 7; i++) { const y = i * 180 + ((t * 180) % 180); at(g, 96, y + 90, () => { P(g, 'M0 -56L44 0L0 56L-44 0Z', null, L, 6); P(g, 'M0 -30C18 -14 18 14 0 30C-18 14 -18 -14 0 -30Z', i % 2 ? A : A); }); } Pg(g, [[24, 0], [24, H]], null, L, 7, false); Pg(g, [[168, 0], [168, H]], null, L, 7, false);
};
export const K213LeafWrapLino: React.FC = () => <Scene st={st} dr={dr} grain={0.16} />;
