import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, P2, mod1} from '../ramadan/M201CompassConstruct';
import {at, E, P, Pg, R, Scene, steam} from './K201ParcelFold';

/** Seni rakyat: meja panjang merentas desa, alas dan hidangan mengalir melepasi setiap rumah. */
const RD = '#d5392f', GR = '#2f7a4b', LG = '#8cbf5a', CR = '#fff1d6', BK = '#1c1a22', YL = '#f3b43a', BL = '#2f6db0', PR = 1280;
const flower = (g: Ctx, x: number, y: number, s: number, c: string, a = 0) => at(g, x, y, () => { for (let i = 0; i < 8; i++) at(g, 0, 0, () => P(g, 'M0 0C-14 -16 -12 -38 0 -46C12 -38 14 -16 0 0Z', i % 2 ? c : CR), (i * TAU) / 8); E(g, 0, 0, 14, 14, YL); E(g, 0, 0, 6, 6, RD); }, a, s);
const st = (g: Ctx) => {
  g.fillStyle = BK; g.fillRect(0, 0, W, H); const r = mulberry32(5); for (let i = 0; i < 110; i++) { const x = r() * W, y = r() * 380; i % 6 ? E(g, x, y, 3.2, 3.2, [CR, YL, LG][i % 3]) : at(g, x, y, () => { for (let q = 0; q < 4; q++) at(g, 0, 0, () => P(g, 'M0 -14L3 -3L0 0L-3 -3Z', YL), (q * TAU) / 4); }); }
  at(g, 1630, 170, () => { E(g, 0, 0, 84, 84, YL); E(g, 34, -20, 72, 72, BK); for (let i = 0; i < 9; i++) { const a = 1.9 + i * 0.32; E(g, Math.cos(a) * 66, Math.sin(a) * 66, 5, 5, RD); } });
};
const hill = (g: Ctx, y: number, a: number, k: number, c: string, dots: string, s: number) => { let d = `M0 ${H}`; const f = (x: number) => y - a * Math.sin((x / W) * TAU * k + s); for (let x = 0; x <= W; x += 16) d += `L${x} ${f(x)}`; P(g, d + `L${W} ${H}Z`, c); for (let l = 1; l < 4; l++) for (let x = l % 2 ? 0 : 20; x < W; x += 40) E(g, x, f(x) + l * 26, 5, 5, dots); };
const house = (g: Ctx, x: number, y: number, c: string, rf: string, i: number, on: number) => at(g, x, y, () => {
  P(g, 'M-110 0V-150H110V0Z', c); P(g, 'M-142 -138L0 -262L142 -138Z', rf); for (let q = 0; q < 9; q++) P(g, `M${-128 + q * 32} -140a16 16 0 0 0 -32 0`, null, CR, 5); for (let k = 0; k < 3; k++) for (let q = -k; q <= k; q++) E(g, q * 40, -226 + k * 32, 7, 7, YL); P(g, 'M-34 0V-76C-34 -112 34 -112 34 -76V0Z', BK); P(g, 'M-26 0V-74C-26 -102 26 -102 26 -74V0Z', on > 0.5 ? YL : '#e39a2c'); flower(g, 0, -44, 0.5, RD, 0); for (const q of [-74, 74]) { R(g, q - 22, -112, 44, 50, 6, BK); R(g, q - 16, -106, 32, 38, 4, YL); P(g, `M${q} -106V-68M${q - 16} -87H${q + 16}`, null, BK, 5); } for (const q of [-92, 92]) at(g, q, -18, () => P(g, 'M0 0C-18 -14 -18 -34 0 -46C18 -34 18 -14 0 0Z', GR)); void i; P(g, 'M-110 -8H110', null, CR, 7);
}, 0, 1 + 0.02 * on);
const DISH: ((g: Ctx) => void)[] = [
  (g) => { P(g, 'M-86 -46H86C80 -6 46 6 0 6C-46 6 -80 -6 -86 -46Z', BL); for (let i = 0; i < 6; i++) E(g, -58 + i * 23, -22, 7, 7, CR); P(g, 'M-78 -46C-60 -104 60 -104 78 -46Z', CR); for (let i = 0; i < 9; i++) E(g, -52 + (i % 5) * 26, -58 - (i > 4 ? 18 : 0), 8, 6, i % 2 ? RD : YL); flower(g, 0, -92, 0.42, RD); },
  (g) => { P(g, 'M-50 6C-66 -30 -60 -70 -26 -84H26C60 -70 66 -30 50 6Z', RD); P(g, 'M-26 -84C-24 -100 24 -100 26 -84Z', GR); E(g, 0, -104, 9, 9, YL); P(g, 'M50 -56C88 -74 78 -18 54 -20', null, RD, 11); P(g, 'M-54 -36C-88 -48 -84 -84 -98 -92', null, RD, 14); flower(g, 0, -38, 0.62, YL); },
  (g) => { E(g, 0, 0, 104, 13, CR); E(g, 0, -2, 86, 9, GR); for (const [x, y] of [[-50, -20], [0, -22], [50, -20], [-25, -54], [25, -54], [0, -86]]) { E(g, x, y, 26, 24, YL); P(g, `M${x - 16} ${y - 2}C${x - 6} ${y - 16} ${x + 6} ${y - 16} ${x + 16} ${y - 2}`, null, RD, 5); } },
  (g) => { P(g, 'M-40 6L-24 -34H24L40 6Z', CR); P(g, 'M-31 -6H31', null, RD, 5); P(g, 'M-84 -34H84C76 -76 40 -92 0 -92C-40 -92 -76 -76 -84 -34Z', YL); for (let i = 0; i < 5; i++) P(g, `M${-60 + i * 30} -36V${-70 - 10 * Math.sin((i / 4) * Math.PI)}`, null, RD, 6); R(g, -90, -42, 180, 13, 6, GR); E(g, 0, -100, 10, 10, RD); }];
const dr = (g: Ctx, t: number) => {
  hill(g, 470, 60, 1, '#27543f', '#4e8c5f', 1); hill(g, 560, 44, 2, GR, LG, 0.4);
  for (let i = 0; i < 9; i++) { const x = 90 + i * 218, y = 548 - 44 * Math.sin((x / W) * TAU * 2 + 0.4); if (i % 2 === 0) at(g, x, y + 20, () => { P(g, 'M-7 0V-60H7V0Z', '#8a4b2c'); for (let q = 0; q < 7; q++) at(g, 0, -56, () => { P(g, 'M0 0C-20 -34 -16 -76 0 -92C16 -76 20 -34 0 0Z', q % 2 ? LG : '#5b9e4d'); E(g, 0, -56, 6, 6, RD); }, (q - 3) * 0.52 + 0.04 * wave(t, 1, i / 9)); }); }
  const on = (x: number) => { let m = 0; for (let q = -1; q < 9; q++) { const X = q * 320 + mod1(t) * PR - 640 + 160; m = Math.max(m, Math.exp(-(((x - X) / 90) ** 2))); } return m; }; [[330, 690, CR, RD], [900, 676, '#f7c9a5', BL], [1470, 694, YL, GR]].forEach(([x, y, c, f], i) => house(g, x as number, y as number, c as string, f as string, i, on(x as number)));
  // meja
  const ty = 806, off = mod1(t) * PR; for (let q = -1; q < 7; q++) { const x = q * 380 + 60; R(g, x, 900, 34, 200, 6, '#8a4b2c'); } R(g, -20, ty, W + 40, 26, 0, CR); let d = `M-40 ${ty + 20}H${W + 40}V${ty + 130}`; void d; g.fillStyle = CR; g.fillRect(0, ty + 14, W, 112); for (let q = -2; q < 26; q++) { const x = q * 80 + (off % 80); P(g, `M${x} ${ty + 124}a40 34 0 0 0 80 0Z`, CR, null, 0, false); E(g, x + 40, ty + 138, 7, 7, RD); } g.fillStyle = RD; g.fillRect(0, ty + 24, W, 9); g.fillRect(0, ty + 108, W, 9);
  for (let q = -1; q < 14; q++) { const x = q * 160 + (off % 160) - 0, k = ((q - Math.floor(off / 160)) % 2 + 2) % 2; if (k) flower(g, x, ty + 71, 0.62, RD, 0); else at(g, x, ty + 71, () => { for (const s of [-1, 1]) P(g, 'M0 0C16 -26 52 -26 60 0C52 26 16 26 0 0Z', GR), at(g, 0, 0, () => P(g, 'M0 0C16 -26 52 -26 60 0C52 26 16 26 0 0Z', GR), 0, s, 1); E(g, 0, 0, 12, 12, YL); }); }
  for (let q = -2; q < 8; q++) { const x = q * 320 + off - 320 * 1 - 160, i = ((q % 4) + 4) % 4; if (x < -140 || x > W + 140) continue; at(g, x, ty + 4 - 4 * Math.abs(wave(t, 4, i / 4)), () => DISH[i](g), 0, 1.16); if (i === 0) steam(g, x, ty - 110, 70, 130, t, 6, '255,241,214', 0.22, 4); }
  g.fillStyle = BK; g.fillRect(0, 1010, W, 70); for (let i = -1; i < 25; i++) at(g, i * 80 + 40, 1046, () => { P(g, 'M0 -20L20 0L0 20L-20 0Z', i % 2 ? RD : GR); E(g, 0, 0, 5, 5, CR); });
};
export const K241EndlessTable: React.FC = () => <Scene st={st} dr={dr} grain={0.12} />;
