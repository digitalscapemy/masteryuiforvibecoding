import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, Plates, seg, smooth} from '../ramadan/M201CompassConstruct';
import {AbsoluteFill} from 'remotion';
import {at, clip, E, P, Pg, R} from './K201ParcelFold';

/** Risograph dua plat: cap kayu menekan lambang kambing pada bungkusan yang bergerak setapak. */
const PK = '#ff4f7d', BL = '#2b4fb8', YL = '#ffc93d', GAP = 480, SX = 960, TY = 640;
const phase = (t: number) => { const s = t * 4, i = Math.floor(s), f = s - i; return {i, f, mv: smooth((f - 0.58) / 0.39), dn: seg(f, 0.06, 0.24) - seg(f, 0.34, 0.54), hit: Math.max(0, 1 - Math.abs(f - 0.29) / 0.06)}; };
const half = (g: Ctx, x: number, y: number, w: number, h: number, gap: number, f: (u: number, v: number) => number, c: string) => { g.fillStyle = c; for (let j = 0; j < h / gap; j++) for (let i = 0; i < w / gap; i++) { const q = f(i / (w / gap), j / (h / gap)) * gap * 0.62; if (q > 0.6) { g.beginPath(); g.arc(x + (i + (j % 2) * 0.5) * gap, y + j * gap, q, 0, TAU); g.fill(); } } };
const goat = (g: Ctx, c: string) => { P(g, 'M-96 44C-104 -4 -70 -34 -20 -30C20 -34 44 -36 60 -62L58 -84C74 -92 96 -84 118 -62C126 -52 118 -44 104 -46L92 -40C92 -14 88 16 72 30V96H54V44H-52V96H-70V50C-76 60 -86 62 -96 44Z', c); P(g, 'M66 -82C54 -120 22 -130 -4 -116M80 -86C76 -124 48 -146 16 -140', null, c, 11); P(g, 'M108 -46C108 -30 104 -20 98 -12', null, c, 7); P(g, 'M-96 34C-112 26 -116 8 -108 -4', null, c, 9); };
const parcels = (g: Ctx, t: number, f: (i: number) => void) => { const {mv} = phase(t); for (let q = -2; q < 4; q++) at(g, SX + (q - 0) * GAP - mv * GAP + 0, TY, () => f(q)); };
const pink = (g: Ctx, t: number) => {
  const {dn, i} = phase(t); half(g, 0, 0, W + 34, 620, 17, (u, v) => 0.15 + 0.75 * v ** 1.6, 'rgba(255,79,125,0.55)'); g.fillStyle = PK; g.fillRect(0, 960, W, 120);
  parcels(g, t, (q) => { const d = q === 0 ? dn : 0; at(g, 0, 0, () => { R(g, -190, 24 + 14 * d, 380, 252 - 14 * d, 16, 'rgba(255,79,125,0.34)'); half(g, -186, 150, 372, 120, 13, (u, v) => v * 0.9, PK); }); const on = q < 0 || (q === 0 && phase(t).f > 0.25); if (on) at(g, 0, 158, () => { E(g, 0, 0, 108, 98, null, PK, 10); goat(g, PK); }, -0.05, 0.86); });
  // pemegang cap (merah jambu)
  at(g, SX, 24 + 258 * dn, () => { P(g, 'M-44 -330H44V60H-44Z', PK); E(g, 0, 40, 86, 44, PK); half(g, -40, -320, 80, 360, 12, (u) => 0.9 * u, 'rgba(150,0,60,0.5)'); });
};
const blue = (g: Ctx, t: number) => {
  const {dn, hit} = phase(t); g.fillStyle = BL; g.fillRect(0, 922, W, 40); for (let q = -1; q < 26; q++) { const x = q * 80 + ((t * 4 * 0) % 80); E(g, x + 40 - (phase(t).mv * GAP) % 80, 1004, 25, 25, null, BL, 9); }
  parcels(g, t, (q) => { const d = q === 0 ? dn : 0; R(g, -190, 24 + 14 * d, 380, 252 - 14 * d, 16, null, BL, 9); Pg(g, [[-190, 74 + 10 * d], [190, 74 + 10 * d]], null, BL, 7, false); for (const s of [-1, 1]) P(g, 'M0 24C24 -34 104 -44 88 -4C78 20 30 22 0 24Z', null, BL, 9), at(g, 0, 0, () => P(g, 'M0 24C24 -34 104 -44 88 -4C78 20 30 22 0 24Z', null, BL, 9), 0, s, 1); half(g, 130, 90, 60, 180, 12, (u) => u, BL); });
  at(g, SX, 24 + 258 * dn, () => { R(g, -128, 60, 256, 72, 14, BL); R(g, -112, 132, 224, 22, 6, BL); P(g, 'M-44 -330H44V60H-44Z', null, BL, 9); half(g, 60, -20, 60, 90, 10, (u) => u * 0.6, BL); });
  for (let q = 0; q < 10 && hit > 0; q++) { const a = Math.PI + (q / 9) * Math.PI, r0 = 190 + 60 * (1 - hit), s = q < 5 ? -1 : 1; Pg(g, [[SX + Math.cos(a) * r0 * 1.2, 700 + Math.sin(a) * r0 * 0.5], [SX + Math.cos(a) * (r0 + 50) * 1.2, 700 + Math.sin(a) * (r0 + 50) * 0.5]], null, BL, 9 * hit, false); }
  // tompok awan garis
  for (const [x, y, s] of [[260, 190, 1], [1610, 150, 1.2], [1380, 300, 0.7]]) at(g, x + 20 * wave(t, 1, x / 900), y, () => P(g, 'M-120 30H120C130 -4 90 -20 66 -10C50 -60 -20 -60 -36 -16C-70 -34 -130 -10 -120 30Z', null, BL, 8), 0, s);
};
const yellow = (g: Ctx, t: number) => { E(g, 420, 420, 210, 210, YL); parcels(g, t, () => { R(g, -198, 32, 380, 250, 16, YL); P(g, 'M-150 0C-104 -44 -24 -34 0 24C24 -34 104 -44 150 0Z', 'rgba(255,201,61,0.7)'); }); const {dn} = phase(t); at(g, SX - 7, 32 + 258 * dn, () => { P(g, 'M-44 -330H44V60H-44Z', YL); R(g, -128, 60, 256, 72, 14, 'rgba(255,201,61,0.7)'); }); };
export const K217StampPress: React.FC = () => <AbsoluteFill><Plates bg="#f7f0e2" plates={[yellow, pink, blue]} /></AbsoluteFill>;
