import React from 'react';
import {H, mulberry32, TAU, W} from '../lib';
import {Ctx, P2} from '../ramadan/M201CompassConstruct';
import {at, E, P, Pg, R, Scene} from './K201ParcelFold';

/** Selimut tampal dapur: petak denim, merah dan krim berikon jahitan (periuk, sudu, cili) beralun seperti kain ditiup. */
const S = 240, NX = 10, NY = 7, r0 = mulberry32(31), RN = Array.from({length: 400}, () => r0());
const DN = ['#2d4a73', '#3f6494', '#20375a', '#5f86b3'], RD = ['#b3322c', '#cf4a3a'], CR = ['#f3e7cf', '#e8d5b2', '#fbf3e2'];
const DS = '18 11';
const ST = (g: Ctx, d: string, c: string, w = 5) => { g.setLineDash([16, 10]); P(g, d, null, c, w); g.setLineDash([]); };
const ic: ((g: Ctx, a: string, b: string) => void)[] = [
  (g, a, b) => { P(g, 'M-66 -14H66V34C66 58 48 66 30 66H-30C-48 66 -66 58 -66 34Z', a); R(g, -76, -28, 152, 18, 8, b); R(g, -96, 4, 34, 14, 7, a); R(g, 62, 4, 34, 14, 7, a); P(g, 'M-52 -32C-46 -62 46 -62 52 -32Z', a); E(g, 0, -62, 11, 11, b); ST(g, 'M-54 2H54V32C54 46 44 54 28 54H-28C-44 54 -54 46 -54 32Z', b, 4); },
  (g, a, b) => { for (const s of [-1, 1]) at(g, 0, 0, () => { E(g, 0, -56, 25, 36, s > 0 ? a : b); R(g, -7, -28, 14, 112, 7, s > 0 ? a : b); }, s * 0.62); E(g, 0, 16, 11, 11, b); },
  (g, a, b) => { P(g, 'M-34 -58C-8 -60 10 -34 18 -4C28 34 54 54 80 54C44 82 -8 70 -30 28C-44 0 -50 -36 -34 -58Z', a); P(g, 'M-34 -56C-38 -74 -28 -86 -12 -92', null, b, 11); P(g, 'M-50 -46C-46 -66 -20 -68 -10 -48C-22 -44 -38 -42 -50 -46Z', b); ST(g, 'M-26 -40C-28 0 -4 44 38 56', '#f6e3c4', 4); },
  (g, a, b) => { E(g, -8, 0, 62, 62, a); R(g, 46, -10, 66, 20, 10, a); E(g, -8, 0, 47, 47, b); ST(g, 'M32 0A40 40 0 1 1 31.9 -1', a, 4); },
  (g, a, b) => { for (let i = 0; i < 8; i++) at(g, 0, 0, () => Pg(g, [[0, 0], [22, -38], [0, -86], [-22, -38]], i % 2 ? a : b), (i * TAU) / 8); E(g, 0, 0, 14, 14, b); },
  (g, a, b) => { P(g, 'M-60 -20C-60 -70 -20 -78 0 -58C20 -78 60 -70 60 -20C60 6 40 14 40 14V62H-40V14C-40 14 -60 6 -60 -20Z', a); ST(g, 'M-34 44H34', b, 6); P(g, 'M-16 8V-16M16 8V-16', null, b, 6); }];
const patch = (i: number, j: number) => { const q = i * 13 + j * 29, k = (i + j * 3) % 5, bg = k === 0 || k === 3 ? DN[q % 4] : k === 1 ? RD[q % 2] : CR[q % 3], lt = k !== 0 && k !== 3 && k !== 1; return {q, k, bg, lt}; };
const drawPatch = (g: Ctx, i: number, j: number) => { const {q, k, bg, lt} = patch(i, j), h = S / 2; g.fillStyle = bg; g.fillRect(-h - 1, -h - 1, S + 2, S + 2); // tekstur tenun
  for (let a = -h; a < h; a += 8) { P(g, `M${-h} ${a}H${h}`, null, lt ? 'rgba(150,110,60,0.13)' : 'rgba(255,255,255,0.08)', 2); P(g, `M${a} ${-h}V${h}`, null, 'rgba(0,0,0,0.07)', 2); } const A = lt ? (q % 2 ? RD[0] : DN[0]) : CR[2], B = lt ? DN[1] : k === 1 ? DN[2] : '#e9a13c';
  if ((i + j) % 2 === 0) ic[(q >> 1) % 6](g, A, B); else if (q % 3 === 0) for (const s of [0, 1, 2, 3]) at(g, 0, 0, () => { Pg(g, [[-h, -h], [0, -h], [-h, 0]], A); Pg(g, [[0, 0], [0, -h], [-h * 0.5, -h * 0.5]], B); }, (s * TAU) / 4); else if (q % 3 === 1) for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) { if ((a + b) % 2) R(g, -h + a * 60, -h + b * 60, 60, 60, 0, a % 2 ? A : B); } else for (let a = 0; a < 5; a++) for (let b = 0; b < 5; b++) E(g, -96 + a * 48, -96 + b * 48, 9, 9, (a + b) % 2 ? A : B);
  ST(g, `M${-h + 14} ${-h + 14}H${h - 14}V${h - 14}H${-h + 14}Z`, lt ? '#c0453a' : '#fbf0d8', 5); void DS; void RN; };
let SC: HTMLCanvasElement | null = null;
let TL: HTMLCanvasElement[] | null = null;
const tiles = () => { if (TL) return TL; TL = []; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const c = document.createElement('canvas'); c.width = c.height = S * 2; const g = c.getContext('2d') as Ctx; g.scale(2, 2); g.translate(S / 2, S / 2); drawPatch(g, i, j); TL.push(c); } return TL; };
const wv = (x: number, y: number, t: number) => Math.sin(x * 0.0052 + y * 0.0034 - t * TAU * 2) + 0.55 * Math.sin(x * 0.0091 - y * 0.0058 - t * TAU * 3 + 1.2) + 0.4 * Math.sin(y * 0.0078 + x * 0.002 + t * TAU);
const ds = (x: number, y: number, t: number): P2 => { const z = wv(x, y, t); return [x + 15 * Math.cos(x * 0.0052 + y * 0.0034 - t * TAU * 2), y - z * 24]; };
const st = (g: Ctx) => { g.fillStyle = '#20375a'; g.fillRect(0, 0, W, H); };
const dr = (g: Ctx, t: number) => {
  const T = tiles(), M = 5, q = S / M; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) for (let b = 0; b < M; b++) for (let a = 0; a < M; a++) { const x = -160 + i * S + a * q, y = -240 + j * S + b * q, p = ds(x, y, t), u = ds(x + q, y, t), v = ds(x, y + q, t); if (p[0] > W + 40 || p[1] > H + 40 || u[0] < -40 || v[1] < -40) continue; g.save(); g.transform((u[0] - p[0]) / q, (u[1] - p[1]) / q, (v[0] - p[0]) / q, (v[1] - p[1]) / q, p[0], p[1]); g.drawImage(T[j * NX + i], a * q * 2, b * q * 2, q * 2 + 6, q * 2 + 6, 0, 0, q + 3, q + 3); g.restore(); }
  // bayang alun + empuk petak
  SC = SC || document.createElement('canvas'); SC.width = 192; SC.height = 108; const sg = SC.getContext('2d') as Ctx, im = sg.createImageData(192, 108); for (let y = 0; y < 108; y++) for (let x = 0; x < 192; x++) { const X = x * 10 + 5, Y = y * 10 + 5, s = (wv(X + 30, Y + 20, t) - wv(X - 30, Y - 20, t)) * 0.62, k = (y * 192 + x) * 4; if (s > 0) { im.data[k] = 12; im.data[k + 1] = 18; im.data[k + 2] = 40; im.data[k + 3] = Math.min(0.42, s) * 255; } else { im.data[k] = 255; im.data[k + 1] = 248; im.data[k + 2] = 226; im.data[k + 3] = Math.min(0.3, -s * 0.7) * 255; } } sg.putImageData(im, 0, 0); g.imageSmoothingEnabled = true; g.drawImage(SC, 0, 0, W, H);
  for (let i = 0; i <= NX; i++) { const p: P2[] = []; for (let y = -240; y <= H + 240; y += 40) p.push(ds(-160 + i * S, y, t)); const d = 'M' + p.map((e) => e.join(' ')).join('L'); P(g, d, null, 'rgba(14,20,40,0.4)', 9, false); P(g, d, null, 'rgba(255,255,255,0.14)', 3, false); } for (let j = 0; j <= NY; j++) { const p: P2[] = []; for (let x = -160; x <= W + 280; x += 40) p.push(ds(x, -240 + j * S, t)); const d = 'M' + p.map((e) => e.join(' ')).join('L'); P(g, d, null, 'rgba(14,20,40,0.4)', 9, false); P(g, d, null, 'rgba(255,255,255,0.14)', 3, false); }
};
export const K292KitchenQuilt: React.FC = () => <Scene st={st} dr={dr} grain={0.1} />;
