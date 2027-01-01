import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {al, arr, Ctx, Cv, lg, mod, P2, poly, rg, rnd} from './kit1720';

/** Long exposure: rantai lampu basikal mengelilingi tasik gunung waktu malam. */
const ST = rnd(3, 260, (r) => [r() * W, r() * 430, 0.5 + r() * 1.7, r()] as const);
const ell = (q: number, r = 1): P2 => { const a = q * TAU, w = 1 + 0.05 * Math.sin(a * 3) + 0.03 * Math.sin(a * 5 + 1); return [960 + 800 * r * w * Math.cos(a), 720 + 205 * r * w * Math.sin(a)]; };
const MT = [[0, 470], [170, 330], [290, 400], [460, 210], [640, 390], [780, 300], [930, 430], [1100, 250], [1250, 380], [1430, 170], [1600, 360], [1760, 270], [1920, 420]] as P2[];
const draw = (c: Ctx, t: number) => {
  c.fillStyle = lg(c, 0, 0, 0, 620, [[0, '#050a20'], [0.6, '#122250'], [1, '#33468a']]); c.fillRect(0, 0, W, H);
  ST.forEach(([x, y, r, p]) => { c.fillStyle = `rgba(226,234,255,${0.5 + 0.4 * wave(t, 2, p)})`; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); });
  c.save(); c.translate(960, 300); c.rotate(-0.34); for (let i = 0; i < 9; i++) { c.fillStyle = rg(c, 0, 0, 1, [[0, '#8fa6ff12'], [1, '#8fa6ff00']]); c.save(); c.translate((i - 4) * 250, 20 * Math.sin(i * 2)); c.scale(330, 84); c.fillRect(-1, -1, 2, 2); c.restore(); } c.restore();
  poly(c, [...MT, [1920, 700], [0, 700]], '#1a2a5c'); MT.forEach(([x, y], i) => { if (i % 2) poly(c, [[x, y], [x + 46, y + 62], [x + 12, y + 46], [x - 8, y + 74], [x - 40, y + 56]], '#b9c8f0'); }); poly(c, [...MT.map(([x, y], i) => [x, 560 - (y - 300) * 0.24 + (i % 2) * 36] as P2), [1920, 760], [0, 760]], '#0f1b40');
  c.fillStyle = '#0a1330'; c.fillRect(0, 600, W, 480);
  const lake = arr(90, (i) => ell(i / 90, 0.9)); poly(c, lake, lg(c, 0, 530, 0, 910, [[0, '#2b3f80'], [0.5, '#16275a'], [1, '#0b1536']]));
  c.save(); c.beginPath(); lake.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.clip(); for (let i = 0; i < 44; i++) { const y = 540 + i * 8.6, w = 120 + ((i * 97) % 260); c.fillStyle = al('#a9bcf5', 0.1); c.fillRect(((i * 331) % 1500) + 160 + 40 * wave(t, 1, i * 0.1), y, w, 1.6 + i * 0.05); }
  const LT = arr(34, (i) => ({o: i / 34 + 0.008 * Math.sin(i * 7.1), c: i % 6 === 5 ? '#ff5147' : i % 3 ? '#ffc65c' : '#fff1cf', v: 1})); const refl = (p: P2, col: string) => { for (let k = 0; k < 12; k++) { const y = p[1] + 12 + k * 9 * (0.6 + (p[1] - 500) / 400); c.fillStyle = al(col, 0.36 * (1 - k / 12)); c.fillRect(p[0] - 7 + 5 * wave(t, 3, k * 0.17 + p[0] / 300), y, 14 - k * 0.6, 3.4); } }; LT.forEach((l) => { const p = ell(l.o + t, 1); if (p[1] < 740) refl([p[0], p[1] + 22], l.c); }); c.restore();
  const tree = (x: number, y: number, h: number, col: string) => { for (let k = 0; k < 4; k++) { const w = h * (0.13 + k * 0.055), yy = y - h + k * h * 0.22; poly(c, [[x, yy], [x + w, yy + h * 0.36], [x - w, yy + h * 0.36]], col); } };
  rnd(8, 70, (r) => r()).forEach((a, i) => { const p = ell(0.5 + (i / 70) * 0.5, 1.13 + a * 0.06); tree(p[0], p[1] + 6, 26 + a * 32, i % 2 ? '#0d1839' : '#111f48'); });
  const band = (f: (q: number) => boolean) => LT.forEach((l) => { const q = mod(l.o + t); if (!f(q)) return; const n = 26, len = 0.055; for (let k = n; k > 0; k--) { const a = ell(q - (k / n) * len), b = ell(q - ((k - 1) / n) * len); c.strokeStyle = al(l.c, 0.75 * (1 - k / n) ** 1.5); c.lineWidth = (1.5 + 4 * (1 - k / n)) * (0.5 + (b[1] - 500) / 400); c.lineCap = 'round'; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); } const p = ell(q), r = 34 * (0.5 + (p[1] - 500) / 380); c.fillStyle = rg(c, p[0], p[1], r, [[0, '#ffffff'], [0.16, al(l.c, 0.85)], [1, al(l.c, 0)]]); c.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r); });
  band((q) => q > 0.5); band((q) => q <= 0.5);
  rnd(12, 32, (r) => r()).forEach((a, i) => tree(i * 62 + a * 40 - 20, 1100, 120 + a * 150 + (Math.abs(i - 15.5) * 6), i % 2 ? '#050a1e' : '#070e28'));
  const k = 0.75 + 0.25 * wave(t, 5), x = 1290, y = 1010; c.fillStyle = rg(c, x, y, 130, [[0, al('#ffb257', 0.6 * k)], [1, '#ff8a3000']]); c.fillRect(x - 130, y - 130, 260, 260); poly(c, [[x - 70, y + 40], [x, y - 46], [x + 70, y + 40]], '#ffb45e'); poly(c, [[x, y - 46], [x + 70, y + 40], [x + 20, y + 40]], '#d9773a');
};
export const P0842LakeNightEndurance: React.FC = () => <Cv draw={draw} />;
