import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, P2, mix, seg} from '../ramadan/M201CompassConstruct';
import {at, E, glow, lin, P, Pg, R, rad, Scene} from './K201ParcelFold';

/** Dua rumah di atas bukit dihubungkan jambatan lampu; bungkusan menyeberang berulang-alik di lembah malam. */
const r0 = mulberry32(41), BK = Array.from({length: 70}, () => ({x: r0() * W, y: 640 + r0() * 400, r: 12 + r0() * 44, p: r0(), k: 1 + Math.floor(r0() * 3), c: r0()}));
const AX = 420, AY = 508, BX = 1520, BY = 468, sag = (u: number, t: number): P2 => [mix(AX, BX, u), mix(AY, BY, u) + 4 * u * (1 - u) * (190 + 12 * wave(t, 1)) + 5 * wave(t, 2, u * 1.5) * Math.sin(u * Math.PI)];
const st = (g: Ctx) => {
  g.fillStyle = lin(g, 0, 0, 0, H, '#070d2b', '#13255a', '#2a3f7c', '#1a2450'); g.fillRect(0, 0, W, H); const r = mulberry32(3); for (let i = 0; i < 420; i++) { const y = r() ** 1.4 * 620; E(g, r() * W, y, 0.6 + r() * 1.8, 0.6 + r() * 1.8, `rgba(255,250,230,${0.25 + r() * 0.7})`); }
  glow(g, 980, 120, 460, '190,210,255', 0.3); E(g, 980, 130, 52, 52, '#f6f1dc'); E(g, 1002, 118, 46, 46, '#101f50');
  const hill = (y: number, a: number, f: number, s: number, c: Parameters<typeof P>[2]) => { let d = `M0 ${H}`; for (let x = 0; x <= W; x += 16) d += `L${x} ${y - a * Math.sin(x / f + s) - a * 0.4 * Math.sin(x / (f * 0.41) + s * 2)}`; P(g, d + `L${W} ${H}Z`, c); };
  hill(640, 60, 330, 1, '#20386f'); hill(700, 46, 250, 2.6, '#1a2f61'); g.fillStyle = lin(g, 0, 560, 0, 900, 'rgba(150,170,230,0)', 'rgba(150,170,230,0.2)', 'rgba(20,30,80,0)'); g.fillRect(0, 560, W, 340);
};
const cliff = (g: Ctx, s: number) => { const x = (v: number) => (s < 0 ? v : W - v); const top = s < 0 ? 520 : 480; const f = lin(g, 0, top, 0, H, '#1d4a4a', '#12303f', '#0a1730'); P(g, `M${x(-20)} ${top + 4}C${x(120)} ${top - 26} ${x(300)} ${top - 14} ${x(430)} ${top + 4}C${x(520)} ${top + 40} ${x(500)} ${top + 170} ${x(560)} ${top + 260}C${x(610)} ${top + 390} ${x(560)} ${top + 480} ${x(690)} ${H + 20}H${x(-20)}Z`, f); P(g, `M${x(-20)} ${top + 4}C${x(120)} ${top - 26} ${x(300)} ${top - 14} ${x(430)} ${top + 4}`, null, '#6fb48b', 9); };
const house = (g: Ctx, x: number, y: number, s: number, c: string, c2: string, lit: number) => at(g, x, y, () => {
  glow(g, 0, -80, 330, '255,190,90', 0.3 + 0.25 * lit); P(g, 'M-104 0V-126H104V0Z', c); P(g, 'M34 0V-126H104V0Z', c2); P(g, 'M-128 -118L-70 -206H70L128 -118Z', '#7b3140'); P(g, 'M34 -206H70L128 -118H56Z', '#5b2234'); R(g, 48, -240, 28, 60, 2, '#5b2234'); P(g, 'M-24 0V-66C-24 -92 24 -92 24 -66V0Z', `rgba(255,${200 + 30 * lit},120,${0.75 + 0.25 * lit})`, null, 0, false); for (const q of [-78, 52]) { R(g, q, -92, 34, 40, 3, `rgba(255,${200 + 30 * lit},120,${0.7 + 0.3 * lit})`); P(g, `M${q + 17} -92V-52M${q} -72H${q + 34}`, null, c2, 4); }
}, 0, s, Math.abs(s));
const tree = (g: Ctx, x: number, y: number, s: number, t: number, p: number) => at(g, x, y, () => { P(g, 'M-6 0V-40H6V0Z', '#2b2436'); for (let i = 0; i < 4; i++) P(g, `M${-46 + i * 9} ${-26 - i * 34}L0 ${-104 - i * 34}L${46 - i * 9} ${-26 - i * 34}Z`, i % 2 ? '#1d5a54' : '#174a4a'); }, 0.018 * wave(t, 1, p), s);
const parcel = (g: Ctx, x: number, y: number, a: number, c: string, rb: string) => at(g, x, y, () => { P(g, 'M-14 -36L-3 0M14 -36L3 0', null, '#e8d5a8', 3.4); E(g, 0, -2, 7, 7, '#e8d5a8'); glow(g, 0, 12, 150, '255,210,120', 0.4); R(g, -36, -36 + 64, 72, 0, 0, null); at(g, 0, 10, () => { P(g, 'M-34 0L0 -12L34 0', null, '#e8d5a8', 3.4); R(g, -38, 0, 76, 58, 5, c); R(g, 10, 0, 28, 58, 5, 'rgba(0,0,0,0.16)'); g.fillStyle = rb; g.fillRect(-7, 0, 14, 58); g.fillRect(-38, 22, 76, 12); }); }, a);
const dr = (g: Ctx, t: number) => {
  for (const b of BK) { const k = 0.5 + 0.5 * wave(t, b.k, b.p), c = b.c < 0.5 ? '255,196,110' : b.c < 0.8 ? '255,140,110' : '130,190,255'; E(g, b.x + 14 * wave(t, 1, b.p), b.y, b.r, b.r, `rgba(${c},${0.06 + 0.14 * k})`, `rgba(${c},${0.1 + 0.16 * k})`, 2); }
  cliff(g, -1); cliff(g, 1); tree(g, 110, 508, 1.25, t, 0.1); tree(g, 30, 520, 1, t, 0.4); tree(g, 1800, 470, 1.35, t, 0.7); tree(g, 1880, 486, 1, t, 0.2); const go = seg(t, 0.06, 0.44), bk = seg(t, 0.56, 0.94), la = seg(t, 0.4, 0.5) - seg(t, 0.62, 0.8), lb = seg(t, 0.9, 1) + 1 - seg(t, 0.06, 0.24);
  house(g, 262, 508, 1, '#e9c79a', '#c49a72', lb); house(g, 1660, 468, -1.02, '#c5d8d2', '#93b2ae', la); for (const [x, y, h] of [[AX, AY, 120], [BX, BY, 120]]) { R(g, x - 9, y - h, 18, h + 12, 5, '#8a5a3c'); R(g, x - 15, y - h - 8, 30, 16, 5, '#c98d5a'); }
  // tali atas dengan mentol + dek
  const N = 60, up: P2[] = [], dk: P2[] = []; for (let i = 0; i <= N; i++) { const [x, y] = sag(i / N, t); up.push([x, y - 112]); dk.push([x, y]); } for (let i = 1; i < N; i++) Pg(g, [up[i], dk[i]], null, 'rgba(232,213,168,0.3)', 2.4, false); Pg(g, dk.map(([x, y]) => [x, y + 7] as P2), null, '#4b2f2c', 15, false); for (let i = 0; i < N; i++) Pg(g, [[dk[i][0] + 3, dk[i][1]], [dk[i][0] + 15, dk[i][1] + (dk[i + 1][1] - dk[i][1]) * 0.8]], null, i % 2 ? '#c98d5a' : '#b27848', 9, false); Pg(g, up, null, '#e8d5a8', 4.5, false);
  for (let i = 2; i < N; i += 2) { const k = 0.45 + 0.55 * Math.max(0, wave(t, 3, -i / 30)) ** 2, [x, y] = up[i]; glow(g, x, y + 13, 56 + 40 * k, '255,205,110', 0.4 + 0.5 * k); E(g, x, y + 13, 7.5, 9, '#fff3c6'); }
  if (go > 0 && go < 1) { const u = 0.02 + go * 0.96, [x, y] = sag(u, t); parcel(g, x, y - 112, 0.09 * Math.sin(go * Math.PI * 6), '#e2b274', '#c8443a'); } if (bk > 0 && bk < 1) { const u = 0.98 - bk * 0.96, [x, y] = sag(u, t); parcel(g, x, y - 112, 0.09 * Math.sin(bk * Math.PI * 6), '#f2e3c4', '#2f8f80'); }
  for (let i = 0; i < 12; i++) { const u = (t + i / 12) % 1, x = 700 + ((i * 173) % 620), y = 1000 - u * 420; glow(g, x + 30 * wave(t, 2, i / 12), y, 26, '255,220,140', 0.7 * Math.sin(u * Math.PI)); }
};
export const K226LightBridge: React.FC = () => <Scene st={st} dr={dr} ph={0.25} />;
