import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, mod1} from '../ramadan/M201CompassConstruct';
import {at, E, lin, P, Pg, R, Scene} from './K201ParcelFold';

/** Papercut: satu bungkusan melantun dari anjung ke anjung rumah teres sambil jalan bergerak. */
const HW = 480, GY = 850, PAL = [['#f7a98b', '#e27d60', '#fff3e2'], ['#8cc7bd', '#5da398', '#fff3e2'], ['#f6d186', '#dfa94d', '#7a4a3a'], ['#b8a1d6', '#8e74b8', '#fff3e2']];
const sh = (g: Ctx, fn: () => void, b = 14, o = 0.32, y = 9) => { g.save(); g.shadowColor = `rgba(60,30,60,${o})`; g.shadowBlur = b * 2; g.shadowOffsetX = 5; g.shadowOffsetY = y * 2; fn(); g.restore(); };
const house = (g: Ctx, i: number, bump: number, t: number) => {
  const [a, b, c] = PAL[i], h = 420 + [0, 36, -26, 18][i]; at(g, 0, 0, () => {
    sh(g, () => P(g, `M12 0V${-h}H${HW - 12}V0Z`, a)); if (i % 2) sh(g, () => P(g, `M-6 ${-h}L${HW / 2} ${-h - 150}L${HW + 6} ${-h}Z`, b)); else sh(g, () => { P(g, `M-6 ${-h + 6}V${-h - 44}H60V${-h - 86}H${HW - 60}V${-h - 44}H${HW + 6}V${-h + 6}Z`, b); });
    if (i % 2) sh(g, () => E(g, HW / 2, -h - 56, 32, 32, c), 6, 0.3, 4); else sh(g, () => P(g, `M${HW / 2 - 26} ${-h - 22}C${HW / 2 - 26} ${-h - 66} ${HW / 2 + 26} ${-h - 66} ${HW / 2 + 26} ${-h - 22}Z`, c), 6, 0.3, 4);
    for (const x of [70, 300]) { sh(g, () => P(g, `M${x} ${-h + 176}V${-h + 86}C${x} ${-h + 36} ${x + 110} ${-h + 36} ${x + 110} ${-h + 86}V${-h + 176}Z`, c), 8, 0.35, 4); P(g, `M${x + 12} ${-h + 166}V${-h + 88}C${x + 12} ${-h + 52} ${x + 98} ${-h + 52} ${x + 98} ${-h + 88}V${-h + 166}Z`, i === 2 ? '#ffd98f' : '#5f7fa8'); P(g, `M${x + 55} ${-h + 62}V${-h + 166}M${x + 12} ${-h + 112}H${x + 98}`, null, c, 8); sh(g, () => R(g, x - 10, -h + 172, 130, 18, 3, b), 6, 0.3, 4); for (let k = 0; k < 5; k++) at(g, x + 8 + k * 24, -h + 174, () => P(g, 'M0 0C-16 -14 -12 -34 0 -42C12 -34 16 -14 0 0Z', k % 2 ? '#3f8f6b' : '#e2574c'), 0.12 * wave(t, 2, k / 5 + i / 4)); }
    // pintu terbuka + anjung
    sh(g, () => P(g, 'M176 0V-150C176 -206 304 -206 304 -150V0Z', c), 8, 0.35, 4); P(g, 'M190 0V-148C190 -190 290 -190 290 -148V0Z', '#ffcf73'); const w = 100 * (0.94 - 0.7 * bump); P(g, `M190 0V-148C190 ${-176 - 10 * bump} ${190 + w} ${-176 - 10 * bump} ${190 + w} -148V0Z`, b, null, 0, false); E(g, 190 + w - 14, -76, 6, 6, '#fff3e2'); sh(g, () => { P(g, `M150 0V${-30 + 12 * bump}H330V0Z`, b, null, 0, false); }, 6, 0.3, 4);
    sh(g, () => P(g, 'M356 0L366 -56H424L434 0Z', '#c96a4a'), 6, 0.3, 4); for (let k = 0; k < 5; k++) at(g, 395, -54, () => P(g, 'M0 0C-22 -34 -16 -74 0 -92C16 -74 22 -34 0 0Z', k % 2 ? '#3f8f6b' : '#57a883'), (k - 2) * 0.42 + 0.06 * wave(t, 2, i / 4));
  });
};
const st = (g: Ctx) => { g.fillStyle = lin(g, 0, 0, 0, 900, '#bfe3ea', '#fdebd2'); g.fillRect(0, 0, W, H); sh(g, () => E(g, 1500, 240, 104, 104, '#ffdf8e'), 20); sh(g, () => E(g, 1500, 240, 72, 72, '#fff0bd'), 10, 0.2); };
const dr = (g: Ctx, t: number) => {
  const X = -t * HW * 4; const s2 = 1;
  for (let i = 0; i < 4; i++) { const x = ((i * 640 - t * 2560 * 0.25 * 0 - t * 640 * 1 + 2560) % 2560) - 300; sh(g, () => P(g, `M${x} ${130 + (i % 2) * 90}C${x - 10} ${96 + (i % 2) * 90} ${x + 50} ${84 + (i % 2) * 90} ${x + 70} ${104 + (i % 2) * 90}C${x + 90} ${60 + (i % 2) * 90} ${x + 170} ${66 + (i % 2) * 90} ${x + 180} ${106 + (i % 2) * 90}C${x + 220} ${90 + (i % 2) * 90} ${x + 250} ${110 + (i % 2) * 90} ${x + 240} ${130 + (i % 2) * 90}Z`, '#fffaf2', null, 0, false), 10, 0.18); }
  for (const [n, y, a, c, k] of [[0, 560, 120, '#f3cbb4', 1], [1, 640, 90, '#d9a9b0', 2]] as const) { let d = `M-20 ${H}`; for (let x = -20; x <= W + 20; x += 20) { const u = (x / W + t * k) * TAU; d += `L${x} ${y - a * (0.5 + 0.35 * Math.sin(u + n) + 0.18 * Math.sin(3 * u + 2 * n))}`; } sh(g, () => P(g, d + `L${W + 20} ${H}Z`, c, null, 0, false), 12, 0.2); }
  const L = (q: number) => { const d = Math.abs(((t * 4 - q + 6) % 4) - 2); return Math.max(0, 1 - d * 5); };
  for (let q = -2; q < 10; q++) { const x = X + 960 - 240 + q * HW; if (x < -HW - 60 || x > W + 60) continue; const i = ((q % 4) + 4) % 4; at(g, x, GY, () => house(g, i, L(i), t)); }
  sh(g, () => P(g, `M-20 ${GY - 4}H${W + 20}V${H + 20}H-20Z`, '#8f7aa0'), 12, 0.3, -4); P(g, `M0 ${GY + 30}H${W}`, null, '#b7a4c6', 10); for (let q = 0; q < 13; q++) { const x = (((q * 160 + X) % 1920) + 1920 * 2) % 1920; for (const o of [0, -1920]) R(g, x + o, 990, 86, 14, 7, '#fff3e2'); }
  const f = mod1(t * 4), y = 4 * f * (1 - f), sq = Math.max(0, 1 - Math.min(f, 1 - f) * 12), by = GY - 32 - y * 430 + 12 * sq; E(g, 965, GY - 22, 88 - 34 * y, 13 - 5 * y, `rgba(60,30,60,${0.34 - 0.2 * y})`);
  at(g, 960, by, () => { sh(g, () => R(g, -72, -116, 144, 116, 8, '#d9a066'), 14, 0.4); R(g, -72, -116, 144, 34, 8, '#e9ba85'); R(g, -14, -116, 28, 116, 2, '#d2453c'); R(g, -72, -72, 144, 22, 2, '#d2453c'); sh(g, () => { for (const s of [-1, 1]) at(g, 0, -114, () => P(g, 'M0 0C14 -50 84 -58 74 -16C66 8 24 4 0 0Z', '#e8655a'), 0.12 * wave(t, 8) * s, s, 1); }, 6, 0.3, 3); E(g, 0, -116, 13, 11, '#b2352f'); }, 0.24 * Math.sin(f * TAU), 1 + 0.16 * sq, 1 - 0.18 * sq);
};
export const K219TerraceHop: React.FC = () => <Scene st={st} dr={dr} grain={0.1} />;
