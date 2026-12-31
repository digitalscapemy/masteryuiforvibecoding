import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU} from '../lib';
import {clamp, Ctx, Cv, mixc, P3, poly, Px, rgb, starPts} from './M201CompassConstruct';

/** Tiga tiang bertatah: jalur heliks, jaring wajik dan zigzag, setiap satu berputar seperti skru. */
const COLS = [{x: 1010, r: 104}, {x: 1335, r: 120}, {x: 1680, r: 104}], T0 = 150, B0 = 930;
const IV = rgb('#f6ead2'), TC = rgb('#c4552f'), GR = rgb('#1f6b57'), GD = rgb('#e2a83e'), DK = rgb('#4a2016');
const fl = (x: number) => x - Math.floor(x), md = (a: number, n: number) => ((a % n) + n) % n;
const star = (x: number, y: number) => { const a = Math.abs(x), b = Math.abs(y); return Math.min(Math.max(a, b), (a + b) / Math.SQRT2); };
const pat = (k: number, u: number, y: number, t: number, aa: number): P3 => {
  const v = y / 251; // u 0..1 keliling
  if (k === 0) { const s = 4 * u + v * 1.6, b = fl(s), i = md(Math.floor(s), 4), l = fl(10 * u - v * 3.2) - 0.5; let c: P3 = i % 2 ? IV : TC; const q = star((b - 0.5) * 1.02, l * 0.62), e = Math.min(b, 1 - b); c = mixc(c, i % 2 ? GR : IV, clamp(0.5 - (q - 0.2) / (aa * 4))); c = mixc(c, i % 2 ? GD : TC, clamp(0.5 - (q - 0.09) / (aa * 4))); c = mixc(c, GD, clamp(0.5 - (e - 0.075) / (aa * 4))); return mixc(c, DK, clamp(0.5 - (e - 0.02) / (aa * 4)) * 0.85); }
  if (k === 1) { const a = 5 * u + v * 1.35, b = 5 * u - v * 1.35, fa = fl(a) - 0.5, fb = fl(b) - 0.5, i = md(Math.floor(a) + Math.floor(b), 2), e = 0.5 - Math.max(Math.abs(fa), Math.abs(fb)), q = star(fa, fb); let c: P3 = i ? GR : IV; c = mixc(c, i ? IV : GR, clamp(0.5 - (q - 0.27) / (aa * 5))); c = mixc(c, i ? TC : GD, clamp(0.5 - (q - 0.17) / (aa * 5))); c = mixc(c, i ? GD : IV, clamp(0.5 - (q - 0.075) / (aa * 5))); c = mixc(c, GD, clamp(0.5 - (e - 0.07) / (aa * 5))); return mixc(c, DK, clamp(0.5 - (e - 0.022) / (aa * 5)) * 0.85); }
  const z = Math.abs(fl(6 * u) - 0.5) * 0.62, s = v * 2.6 + z + 3 * u, b = fl(s), i = md(Math.floor(s), 3), e = Math.min(b, 1 - b); let c: P3 = [TC, IV, GD][i]; c = mixc(c, i === 1 ? TC : DK, clamp(0.5 - (Math.abs(b - 0.5) - 0.09) / (aa * 3)) * (i === 1 ? 1 : 0.35)); return mixc(c, DK, clamp(0.5 - (e - 0.03) / (aa * 3)) * 0.8);
};
const f = (px: number, py: number, t: number, o: Float32Array) => {
  let c: P3 = mixc([206, 216, 190], [150, 172, 146], clamp(py / 1080 * 0.8 + (px - 900) / 3400)); const g = Math.exp(-(((px - 1250) / 640) ** 2 + ((py - 420) / 460) ** 2)); c = mixc(c, [240, 240, 214], g * 0.7);
  if (py > 960) { const k = clamp((py - 960) / 3); c = mixc(c, mixc([140, 156, 128], [104, 122, 98], (py - 960) / 120), k); }
  for (const q of COLS) { const sx = (px - q.x - q.r * 1.5) / (q.r * 1.5), sh = Math.exp(-(sx * sx)) * (py > 960 ? 0.32 : 0.16); c = mixc(c, [50, 60, 40], sh); }
  for (let k = 0; k < 3; k++) { const q = COLS[k], d = (px - q.x) / q.r; if (Math.abs(d) > 1.02 || py < T0 || py > B0) continue; const D = Math.max(-0.9999, Math.min(0.9999, d)), ph = Math.asin(D), u = ph / TAU + (k === 1 ? -t : t), cy = py + 10 * Math.cos(ph), aa = 0.9 / (q.r * Math.max(0.25, Math.cos(ph))); let p = pat(k, u, cy, t, aa); const l = 0.36 + 0.78 * clamp(Math.cos(ph + 0.62)), sp = Math.max(0, Math.cos(ph + 0.4)) ** 34 * 0.42; p = [p[0] * l + 255 * sp, p[1] * l + 246 * sp, p[2] * l + 226 * sp]; const ao = Math.min(clamp((py - T0) / 60), clamp((B0 - py) / 46)); p = mixc([p[0] * 0.42, p[1] * 0.4, p[2] * 0.42], p, ao); c = mixc(c, p, clamp((1 - Math.abs(d)) * q.r + 0.5)); }
  o[0] = c[0]; o[1] = c[1]; o[2] = c[2];
};
const caps = (g: Ctx) => { for (const q of COLS) { const blk = (y: number, h: number, w: number, a: string, b: string, c: string) => { const l = g.createLinearGradient(q.x - w, 0, q.x + w, 0); l.addColorStop(0, b); l.addColorStop(0.3, a); l.addColorStop(1, c); g.fillStyle = l; g.beginPath(); g.roundRect(q.x - w, y, 2 * w, h, 8); g.fill(); g.fillStyle = 'rgba(255,250,232,0.55)'; g.fillRect(q.x - w + 6, y + 2, 2 * w - 12, 2.4); };
  blk(T0 - 6, 24, q.r + 12, '#f2c766', '#b57d24', '#7b4d10'); blk(T0 - 52, 48, q.r + 26, '#fbf1da', '#d9c4a0', '#a88c66'); blk(T0 - 92, 42, q.r + 44, '#d8683d', '#a5421f', '#6f2811'); blk(-20, T0 - 70, q.r + 60, '#fbf1da', '#dcc8a6', '#ab9069');
  blk(B0 - 12, 24, q.r + 12, '#f2c766', '#b57d24', '#7b4d10'); blk(B0 + 10, 46, q.r + 28, '#fbf1da', '#d9c4a0', '#a88c66'); blk(B0 + 54, 54, q.r + 50, '#d8683d', '#a5421f', '#6f2811'); for (let i = -2; i < 3; i++) { poly(g, starPts(8, 13, 9, 0, q.x + i * 48, T0 - 28), '#1f6b57'); poly(g, starPts(8, 13, 9, 0, q.x + i * 48, B0 + 33), '#1f6b57'); } } };
export const M245HelixColumns: React.FC = () => <AbsoluteFill><Px f={f} res={1.5} /><Cv draw={caps} /></AbsoluteFill>;
