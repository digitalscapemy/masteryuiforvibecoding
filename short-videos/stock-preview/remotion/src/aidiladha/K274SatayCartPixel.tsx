import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, wave} from '../lib';
import {Ctx, mod1} from '../ramadan/M201CompassConstruct';
import {Pix} from './K209PixelFlats';

/** Pixel art: gerobak sate beratap merah di jalan hujan Jawa, bara berkelip, pantulan lampu atas lopak. */
const b = (g: Ctx, c: string, x: number, y: number, w: number, h: number) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
const r0 = mulberry32(41), RN = Array.from({length: 400}, () => r0());
const scene = (g: Ctx, t: number) => {
  ['#0e1a2e', '#12233c', '#182d4a', '#1f3857', '#284563', '#33536f'].forEach((c, i) => b(g, c, 0, i * 26, 384, 26)); for (let i = 1; i < 6; i++) for (let x = 0; x < 384; x += 2) b(g, ['#0e1a2e', '#12233c', '#182d4a', '#1f3857', '#284563', '#33536f'][i], x + (i % 2), i * 26 - 1, 1, 1);
  // rumah joglo jauh
  for (const [x, y, s, l] of [[4, 100, 1, 1], [86, 106, 0.8, 0], [330, 98, 1, 1]] as const) { const w = 70 * s; for (let k = 0; k < 14 * s; k++) b(g, k % 3 ? '#4a2f3c' : '#5a3a46', x - 4 + k * 1.6, y - k * 1.4, w + 8 - k * 3.2, 1.4); for (let k = 0; k < 12 * s; k++) b(g, '#5a3a46', x + w * 0.32 + k * 0.7, y - 19 * s - k, w * 0.36 - k * 1.4, 1); b(g, '#2a2036', x + 2, y + 1, w - 4, 44); b(g, l ? '#e8a24a' : '#3a4a66', x + 9, y + 12, 9, 13); b(g, l ? '#e8a24a' : '#3a4a66', x + w - 20, y + 12, 9, 13); b(g, '#1c1628', x + w / 2 - 6, y + 14, 12, 31); if (l) { b(g, '#ffd98a', x + 9, y + 12, 9, 3); b(g, '#ffd98a', x + w - 20, y + 12, 9, 3); } }
  // pokok kelapa
  for (const [x, h, p] of [[70, 74, 0], [312, 86, 0.4]] as const) { for (let k = 0; k < h; k++) b(g, k % 5 ? '#23303a' : '#1a242e', x + Math.sin(k / 26) * 5, 146 - k, 3, 1); const cx = x + Math.sin(h / 26) * 5 + 1, cy = 146 - h; for (let q = 0; q < 7; q++) { const a = -Math.PI * 1.08 + q * 0.6 + 0.05 * wave(t, 2, p + q / 7); for (let k = 0; k < 19; k++) { const yy = cy + Math.sin(a) * k + k * k * 0.034; b(g, k % 3 ? '#1f4a44' : '#2a6054', cx + Math.cos(a) * k, yy, 2, 3); } } }
  b(g, '#27303f', 0, 146, 384, 70); b(g, '#323d4e', 0, 146, 384, 3); for (let x = 0; x < 384; x += 16) for (let y = 152; y < 216; y += 8) b(g, '#212a38', x + ((y / 8) % 2) * 8, y, 15, 1);
  // tiang lampu
  b(g, '#151b27', 124, 64, 3, 88); b(g, '#151b27', 124, 64, 18, 3); b(g, '#151b27', 134, 67, 12, 3); b(g, '#fff0b8', 135, 70, 10, 3); g.globalAlpha = 0.1; for (let k = 0; k < 74; k += 2) b(g, '#ffe49a', 135 - k * 0.42, 74 + k, 10 + k * 0.84, 2); g.globalAlpha = 1;
  const X = 196, Y = 84; // gerobak
  for (let k = 0; k < 9; k++) b(g, k % 9 < 1 ? '#ffb0a0' : '#d84a3f', X - 8 - k * 0.6 + 5, Y - 24 + k * 1.7, 122 + k * 1.2 - 10, 2); for (let i = 0; i < 12; i++) { const s = Math.round(wave(t, 2, i / 6)); b(g, i % 2 ? '#fff0dc' : '#d84a3f', X - 9 + i * 10.5, Y - 9, 11, 7 + (s > 0 ? 1 : 0)); b(g, i % 2 ? '#e2cdb0' : '#a8322c', X - 9 + i * 10.5, Y - 3 + (s > 0 ? 1 : 0), 11, 2); } b(g, '#7a4a2e', X, Y - 4, 4, 62); b(g, '#7a4a2e', X + 106, Y - 4, 4, 62); b(g, '#2a1a1e', X + 4, Y - 2, 102, 30); b(g, '#40262a', X + 4, Y - 2, 102, 2);
  b(g, '#c98a4a', X - 4, Y + 28, 118, 5); b(g, '#e8b070', X - 4, Y + 28, 118, 1); b(g, '#2f8f86', X, Y + 33, 110, 26); b(g, '#257068', X, Y + 53, 110, 6); for (let i = 0; i < 6; i++) { b(g, '#f0c04a', X + 8 + i * 17, Y + 38, 9, 9); b(g, '#d84a3f', X + 10 + i * 17, Y + 40, 5, 5); b(g, '#fff0dc', X + 12 + i * 17, Y + 42, 1, 1); }
  for (const x of [X + 16, X + 84]) { const cx = x + 6, cy = Y + 62; for (let a = 0; a < 40; a++) { b(g, '#141018', cx + Math.cos((a / 40) * 6.283) * 9, cy + Math.sin((a / 40) * 6.283) * 9, 2, 2); } for (let k = 0; k < 4; k++) for (let q = 0; q < 8; q++) b(g, '#a8743e', cx + Math.cos((k * 1.5708)) * q, cy + Math.sin((k * 1.5708)) * q, 2, 2); }
  // panggang bara + sate
  b(g, '#3c3a44', X + 34, Y + 20, 60, 8); b(g, '#54525e', X + 34, Y + 20, 60, 1); for (let i = 0; i < 28; i++) { const h = wave(t, 3 + (i % 3), RN[i]); b(g, h > 0.3 ? '#ffd35a' : h > -0.4 ? '#ff7a2e' : '#b8321e', X + 36 + i * 2, Y + 21 + (i % 2), 2, 3); } for (let i = 0; i < 8; i++) { const x = X + 38 + i * 7, o = Math.round(wave(t, 2, i / 8) * 0.7); b(g, '#e8c890', x + 1, Y + 8 + o, 1, 14); for (let k = 0; k < 3; k++) { b(g, '#7a3a1e', x, Y + 10 + k * 3 + o, 3, 2); b(g, '#b8683a', x, Y + 10 + k * 3 + o, 2, 1); } } for (let i = 0; i < 3; i++) { b(g, '#fff0dc', X + 9 + i * 7, Y + 21, 6, 7); b(g, ['#8a4a22', '#d84a3f', '#5a9a4a'][i], X + 9 + i * 7, Y + 19, 6, 2); }
  for (const [x, p] of [[X + 14, 0], [X + 96, 0.5]] as const) { const o = Math.round(wave(t, 1, p)); b(g, '#4a3038', x + 2, Y - 2, 1, 3); b(g, '#ffd98a', x + o - 1, Y + 1, 7, 7); b(g, '#fff6d0', x + o + 1, Y + 2, 3, 5); b(g, '#d84a3f', x + o - 1, Y, 7, 1); b(g, '#d84a3f', x + o - 1, Y + 8, 7, 1); }
  for (let i = 0; i < 26; i++) { const u = mod1(t * 2 + i / 26), x = X + 44 + (i * 13) % 42 + 9 * Math.sin(u * 6 + i) + u * 18, y = Y + 12 - u * 88, s = 2 + Math.floor(u * 7); g.globalAlpha = 0.42 * Math.sin(u * 3.14); b(g, i % 2 ? '#c9d2dc' : '#a9b6c6', x, y, s, s); g.globalAlpha = 1; } for (let i = 0; i < 12; i++) { const u = mod1(t * 3 + RN[i + 60]); b(g, u < 0.5 ? '#ffd35a' : '#ff7a2e', X + 40 + RN[i + 80] * 50, Y + 18 - u * 40, 1, 1); }
  // bangku plastik
  for (const [x, c, d] of [[158, '#3f7fd0', '#2c5c9c'], [326, '#d84a3f', '#a2332c']] as const) { b(g, c, x, 134, 18, 3); b(g, d, x + 1, 137, 3, 13); b(g, d, x + 14, 137, 3, 13); b(g, d, x + 3, 142, 12, 2); }
};
const draw = (g: Ctx, t: number) => {
  scene(g, t); // pantulan basah: salin baris terbalik dengan herotan
  const im = g.getImageData(0, 70, 384, 84), d = im.data, out = g.getImageData(0, 154, 384, 62), o = out.data; for (let y = 0; y < 62; y++) { const pud = 0.16 + 0.34 * Math.max(0, Math.sin(y * 0.35 + 1)); const sx = Math.round(1.6 * wave(t, 2, y / 14)); for (let x = 0; x < 384; x++) { const q = Math.min(383, Math.max(0, x + sx)), s = ((83 - Math.round(y * 1.25)) * 384 + q) * 4; if (s < 0) continue; const k = (y * 384 + x) * 4, inP = Math.sin(x * 0.041 + y * 0.09) + Math.sin(x * 0.017 - y * 0.12 + 2) > 0.1 ? pud + 0.2 : 0.1; for (let c = 0; c < 3; c++) o[k + c] = o[k + c] * (1 - inP) + d[s + c] * inP; } } g.putImageData(out, 0, 154);
  for (let i = 0; i < 80; i++) { const k = 3 + (i % 3), u = mod1(t * k * 2 + RN[i]), x = mod1(RN[i + 100] - u * 0.06) * 400 - 8, y = u * 230 - 10; g.globalAlpha = 0.5; b(g, i % 2 ? '#8fb0d0' : '#b9d2e8', x, y, 1, 4 + (i % 3)); g.globalAlpha = 1; } for (let i = 0; i < 22; i++) { const u = mod1(t * 6 + RN[i + 200]), x = RN[i + 230] * 384, y = 158 + RN[i + 260] * 54, w = 1 + Math.floor(u * 6); g.globalAlpha = 1 - u; b(g, '#a9c6e0', x - w, y, 1, 1); b(g, '#a9c6e0', x + w, y, 1, 1); if (u < 0.3) b(g, '#d8ecff', x, y - 2, 1, 2); g.globalAlpha = 1; }
};
export const K274SatayCartPixel: React.FC = () => <AbsoluteFill style={{background: '#0e1a2e'}}><Pix draw={draw} /></AbsoluteFill>;
