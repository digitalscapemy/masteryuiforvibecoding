import React from 'react';
import {H, mulberry32, pulse, TAU, W, wave} from '../lib';
import {Ctx, pol} from '../ramadan/M201CompassConstruct';
import {at, E, P, Pg, Scene, clip} from './K201ParcelFold';

/** Satu bahagian dibahagi tiga sama rata: keluarga, jiran, yang memerlukan. */
const CX = 1270, CY = 540, RO = 372, RI = 142, C = ['#e8833a', '#2f7d5b', '#e9c46a'], D = ['#b65a1d', '#1b5a3f', '#bd9436'];
const st = (g: Ctx) => {
  g.fillStyle = '#f5ecd9'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 3; i++) E(g, CX, CY, 520 + i * 150, 520 + i * 150, null, 'rgba(47,125,91,0.13)', 3);
  const r = mulberry32(8); for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(70,60,30,${r() * 0.09})`; g.fillRect(r() * W, r() * H, 3, 3); }
  P(g, 'M0 1080V880C240 830 420 960 640 930C800 910 860 990 980 1080Z', '#2f7d5b'); P(g, 'M0 1080V960C180 920 330 1010 520 1000C640 995 700 1040 740 1080Z', '#1b5a3f');
};
const house = (g: Ctx, c: string, w: string) => { P(g, 'M-46 -4L0 -48L46 -4V44H-46Z', c); P(g, 'M-58 0L0 -56L58 0', null, c, 11); P(g, 'M-13 44V12H13V44Z', w); };
const icon = [
  (g: Ctx, k: number) => { house(g, '#fff6e4', C[0]); at(g, 0, -12, () => P(g, 'M0 14C-26 -4 -16 -22 0 -10C16 -22 26 -4 0 14Z', C[0]), 0, 0.8 + 0.25 * k); },
  (g: Ctx, k: number) => { at(g, -36, 6, () => house(g, '#fff6e4', C[1]), 0, 0.74); at(g, 40, 12, () => house(g, '#cfe6d3', C[1]), 0, 0.62); P(g, `M-14 -46Q4 ${-74 - 14 * k} 26 -36`, null, '#fff6e4', 6, false); },
  (g: Ctx, k: number) => { P(g, 'M-54 0H54C50 40 24 54 0 54C-24 54 -50 40 -54 0Z', '#5a3d12'); P(g, 'M-40 0C-30 -28 30 -28 40 0Z', '#fff6e4'); at(g, 0, -40 - 10 * k, () => P(g, 'M0 20C-34 -4 -22 -30 0 -14C22 -30 34 -4 0 20Z', '#a8392b'), 0, 0.8 + 0.2 * k); },
];
const dr = (g: Ctx, t: number) => {
  const rot = t * TAU - Math.PI / 2;
  const seg3 = [0, 1, 2].map((i) => ({k: pulse(t, i / 3 + 0.17, 0.09), a: rot + (i * TAU) / 3, i}));
  for (const sh of [1, 0]) for (const {k, a, i} of seg3) {
    const m = a + TAU / 6, off = 14 + 74 * k, [dx, dy] = pol(off, m), p = [] as [number, number][];
    for (let q = 0; q <= 40; q++) p.push(pol(RO, a + 0.02 + (q / 40) * (TAU / 3 - 0.04))); for (let q = 40; q >= 0; q--) p.push(pol(RI, a + 0.05 + (q / 40) * (TAU / 3 - 0.1)));
    if (sh) { at(g, CX + dx, CY + dy, () => { for (let q = 60; q > 0; q -= 4) at(g, q * (0.5 + 0.5 * k), q * (0.5 + 0.5 * k), () => Pg(g, p, q > 56 ? 'rgba(60,45,15,0.16)' : 'rgba(60,45,15,0.02)')); }); continue; }
    at(g, CX + dx, CY + dy, () => {
      at(g, 0, 13, () => Pg(g, p, D[i])); Pg(g, p, C[i]);
      clip(g, () => { p.forEach(([x, y], q) => (q ? g.lineTo(x, y) : g.moveTo(x, y))); }, () => { for (let q = -20; q < 20; q++) Pg(g, [[q * 34, -400], [q * 34 + 260, 400]], null, 'rgba(255,255,255,0.075)', 9, false); E(g, 0, 0, RO - 14, RO - 14, null, 'rgba(255,255,255,0.4)', 4); });
      const [ix, iy] = pol(262, m); at(g, ix, iy, () => icon[i](g, k), 0.05 * wave(t, 2, i / 3), 1.15 + 0.2 * k);
    });
  }
  // domba di tengah: satu korban, tiga bahagian
  E(g, CX + 5, CY + 10, 116, 116, 'rgba(60,45,15,0.2)'); E(g, CX, CY, 114, 114, '#fffaf0'); E(g, CX, CY, 102, 102, null, '#2f7d5b', 4);
  at(g, CX, CY + 4 + 3 * wave(t, 3), () => {
    for (const x of [-34, -14, 18, 36]) P(g, `M${x} 24V56`, null, '#3b2f2a', 9);
    for (let i = 0; i < 11; i++) { const [x, y] = pol(1, (i * TAU) / 11); E(g, x * 40, y * 25, 21, 21, '#f0e3cc'); } E(g, 0, 0, 46, 30, '#f0e3cc'); for (let i = 0; i < 7; i++) E(g, -34 + i * 11, -6 + (i % 2) * 16, 8, 7, null, '#d3bf9b', 3, 0, 0.3, 3.2);
    at(g, -56, -18, () => { E(g, 0, 0, 19, 26, '#3b2f2a', null, 0, 0.35); E(g, 20, -12, 16, 6, '#3b2f2a', null, 0, 0.5); E(g, -6, -5, 3.4, 3.4, '#fff'); P(g, 'M8 -22C28 -40 44 -14 26 -6C16 -4 16 -16 24 -16', null, '#c9973f', 7); }, 0.08 * wave(t, 2));
  }, 0, 0.95);
  for (let i = 0; i < 14; i++) { const [x, y] = pol(470 + (i % 3) * 60, (i * TAU) / 14 - t * TAU * (i % 2 ? 1 : -1)); if (x + CX < W) at(g, CX + x, CY + y, () => P(g, 'M0 -13L4 -4L13 0L4 4L0 13L-4 4L-13 0L-4 -4Z', C[i % 3]), 0, 0.8 + 0.4 * wave(t, 2, i / 7)); }
};
export const K202ThreeShares: React.FC = () => <Scene st={st} dr={dr} grain={0.06} />;
