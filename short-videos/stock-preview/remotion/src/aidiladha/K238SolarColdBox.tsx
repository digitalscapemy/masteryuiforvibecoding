import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {Ctx, P2, mod1} from '../ramadan/M201CompassConstruct';
import {at, E, glow, P, Pg, R, Scene} from './K201ParcelFold';

/** Blueprint: peti sejuk kampung bertenaga suria, tenaga mengalir dari panel ke bateri ke pemampat. */
const L = '#e6f3ff', M = 'rgba(200,228,255,0.6)', F = 'rgba(200,228,255,0.28)';
const st = (g: Ctx) => {
  g.fillStyle = '#123f86'; g.fillRect(0, 0, W, H); for (let x = 0; x <= W; x += 30) Pg(g, [[x, 0], [x, H]], null, x % 150 ? 'rgba(170,210,255,0.07)' : 'rgba(170,210,255,0.17)', x % 150 ? 1 : 1.6, false); for (let y = 0; y <= H; y += 30) Pg(g, [[0, y], [W, y]], null, y % 150 ? 'rgba(170,210,255,0.07)' : 'rgba(170,210,255,0.17)', y % 150 ? 1 : 1.6, false);
  R(g, 26, 26, W - 52, H - 52, 4, null, M, 3); Pg(g, [[90, 930], [1360, 930]], null, L, 5, false); for (let i = 0; i < 42; i++) Pg(g, [[100 + i * 30, 934], [84 + i * 30, 956]], null, M, 2, false);
  // panel suria
  at(g, 330, 420, () => { const p = (u: number, v: number): P2 => [-180 + u * 330 + v * 40, 60 - u * 150 + v * 78]; Pg(g, [p(0, 0), p(1, 0), p(1, 1), p(0, 1)], 'rgba(120,190,255,0.14)', L, 5); for (let i = 1; i < 6; i++) Pg(g, [p(i / 6, 0), p(i / 6, 1)], null, M, 2.6, false); for (let i = 1; i < 3; i++) Pg(g, [p(0, i / 3), p(1, i / 3)], null, M, 2.6, false); P(g, 'M10 62V510M-6 62V510', null, L, 4); P(g, 'M2 200L-90 100M2 200L110 40', null, M, 3); R(g, -40, 494, 84, 16, 2, null, L, 4); });
  // kotak bateri
  R(g, 520, 720, 210, 210, 10, 'rgba(120,190,255,0.08)', L, 5); for (const x of [560, 660]) R(g, x, 704, 30, 16, 3, null, L, 4); P(g, 'M640 760L598 836H630L612 892L660 812H628Z', null, L, 5);
  // peti: keratan
  R(g, 880, 250, 420, 680, 20, 'rgba(120,190,255,0.07)', L, 6); R(g, 916, 286, 348, 480, 10, 'rgba(180,225,255,0.09)', L, 4); for (let i = 0; i < 28; i++) { Pg(g, [[884, 268 + i * 18], [914, 252 + i * 18 + 2]], null, F, 2, false); Pg(g, [[1266, 268 + i * 18], [1296, 252 + i * 18 + 2]], null, F, 2, false); } for (const y of [440, 600]) Pg(g, [[916, y], [1264, y]], null, L, 4, false);
  R(g, 916, 790, 348, 120, 8, null, M, 3); for (const [x, y, w, h] of [[940, 340, 96, 96], [1050, 356, 84, 80], [1150, 330, 92, 106], [936, 508, 110, 88], [1066, 492, 90, 104], [1170, 516, 76, 80], [944, 668, 130, 94], [1096, 650, 120, 112]]) { R(g, x, y, w, h, 7, 'rgba(230,243,255,0.1)', L, 3.6); P(g, `M${x + w / 2} ${y}V${y + h}M${x} ${y + h * 0.45}H${x + w}`, null, M, 3); }
  // garis ukuran tanpa angka + bulatan sudut
  for (const [a, b, c, d] of [[880, 206, 1300, 206], [1344, 250, 1344, 930]]) { Pg(g, [[a, b], [c, d]], null, M, 2.4, false); for (const [x, y] of [[a, b], [c, d]]) E(g, x, y, 6, 6, L); } Pg(g, [[880, 190], [880, 240]], null, F, 2, false); Pg(g, [[1300, 190], [1300, 240]], null, F, 2, false);
};
const flow = (g: Ctx, p: P2[], t: number, n: number, k: number, c: string) => { const l = p.slice(1).map((b, i) => Math.hypot(b[0] - p[i][0], b[1] - p[i][1])), S = l.reduce((a, b) => a + b, 0); Pg(g, p, null, L, 4, false); for (let i = 0; i < n; i++) { let d = mod1(t * k + i / n) * S, j = 0; while (j < l.length - 1 && d > l[j]) d -= l[j++]; const u = d / l[j], x = p[j][0] + (p[j + 1][0] - p[j][0]) * u, y = p[j][1] + (p[j + 1][1] - p[j][1]) * u; glow(g, x, y, 34, c, 0.7); E(g, x, y, 6.5, 6.5, `rgb(${c})`); } };
const dr = (g: Ctx, t: number) => {
  // matahari bergerak atas busur, tetap kelihatan (ayunan berkala)
  const a = -Math.PI / 2 - 0.42 * Math.cos(t * TAU), X = 400 + Math.cos(a) * 330, Y = 520 + Math.sin(a) * 380; g.setLineDash([10, 14]); E(g, 400, 520, 330, 380, null, M, 2.6, 0, -2.7, -0.45); g.setLineDash([]); glow(g, X, Y, 170, '255,214,120', 0.5); E(g, X, Y, 44, 44, '#123f86', '#ffd98a', 5); for (let i = 0; i < 12; i++) at(g, X, Y, () => Pg(g, [[0, -58], [0, i % 2 ? -76 : -88]], null, '#ffd98a', 5, false), (i * TAU) / 12 + (t * TAU) / 6);
  for (let i = 0; i < 4; i++) { const u = mod1(t * 4 + i / 4), tx = 230 + i * 58, ty = 474 - i * 26; const sx = X + (tx - X) * 0.24, sy = Y + (ty - Y) * 0.24, ex = X + (tx - X) * 0.94, ey = Y + (ty - Y) * 0.94; Pg(g, [[sx, sy], [ex, ey]], null, 'rgba(255,217,138,0.22)', 3, false); const px = sx + (ex - sx) * u, py = sy + (ey - sy) * u, q = Math.sin(u * Math.PI); Pg(g, [[px, py], [px + (ex - sx) * 0.12, py + (ey - sy) * 0.12]], null, `rgba(255,217,138,${q})`, 6, false); }
  flow(g, [[346, 700], [346, 980], [480, 980], [480, 830], [520, 830]], t, 9, 2, '255,214,120'); flow(g, [[730, 830], [810, 830], [810, 850], [940, 850]], t, 5, 2, '255,214,120');
  for (let i = 0; i < 5; i++) { const v = 0.5 + 0.5 * wave(t, 1, 0), on = i / 5 < 0.3 + 0.7 * v; R(g, 748, 906 - i * 34, 22, 24, 4, on ? '#a8e6ff' : null, L, 3); }
  // pemampat + kipas
  at(g, 1010, 850, () => { E(g, 0, 0, 48, 48, 'rgba(120,190,255,0.12)', L, 5); for (let i = 0; i < 5; i++) at(g, 0, 0, () => P(g, 'M-6 -8C-14 -26 8 -34 14 -40C22 -26 14 -14 6 -8Z', 'rgba(230,243,255,0.35)', L, 3), (i * TAU) / 5 + t * TAU * 6); E(g, 0, 0, 9, 9, L); }); R(g, 1100, 812, 140, 76, 30, null, L, 5); for (let i = 0; i < 6; i++) Pg(g, [[1122 + i * 20, 816], [1122 + i * 20, 884]], null, M, 3, false);
  flow(g, [[1240, 850], [1282, 850], [1282, 310], [938, 310]], t, 12, 1, '140,225,255'); for (let i = 0; i < 9; i++) { const u = mod1(t * 2 + i / 9), x = 950 + (i * 38), y = 316 + u * 420; at(g, x + 6 * wave(t, 2, i / 9), y, () => { for (let q = 0; q < 3; q++) at(g, 0, 0, () => Pg(g, [[0, -9], [0, 9]], null, `rgba(168,230,255,${Math.sin(u * Math.PI)})`, 3, false), (q * TAU) / 6); }, u * 3); }
  // lakaran perincian di kanan
  at(g, 1610, 800, () => { E(g, 0, 0, 150, 150, 'rgba(18,63,134,0.9)', M, 3); for (let i = 0; i < 3; i++) { const k = 1 + 0.12 * wave(t, 2); at(g, 0, 0, () => { for (const s of [-1, 1]) P(g, `M0 0V${-104 * k}M0 ${-60 * k}L${s * 26} ${-86 * k}M0 ${-34 * k}L${s * 20} ${-54 * k}M0 0V${104 * k}M0 ${60 * k}L${s * 26} ${86 * k}M0 ${34 * k}L${s * 20} ${54 * k}`, null, '#bfeaff', 5, false); }, (i * TAU) / 6 + (t * TAU) / 6); } }); Pg(g, [[1264, 560], [1420, 640], [1490, 712]], null, M, 2.6, false); E(g, 1264, 560, 7, 7, L);
};
export const K238SolarColdBox: React.FC = () => <Scene st={st} dr={dr} grain={0.07} />;
