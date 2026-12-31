import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, P2, seg, smooth} from '../ramadan/M201CompassConstruct';
import {at, clip, E, lin, P, Pg, R, Scene} from './K201ParcelFold';

/** Poster retro: tin berlabel biri-biri bergerak setapak, kepala penekan memasang penutup, sinaran di belakang. */
const RD = '#c8372d', CR = '#f6e7c6', TL = '#1f6f73', YL = '#eeb24a', DK = '#3a1d1c', GAP = 384, SX = 960, FY = 790, CH = 330, CW = 118;
const st = (g: Ctx) => {
  g.fillStyle = CR; g.fillRect(0, 0, W, H); for (let i = 0; i < 36; i++) if (i % 2) { const a = (i * TAU) / 36; Pg(g, [[960, 760], [960 + Math.cos(a) * 1700, 760 + Math.sin(a) * 1700], [960 + Math.cos(a + TAU / 36) * 1700, 760 + Math.sin(a + TAU / 36) * 1700]], '#efcf94'); }
  E(g, 960, 760, 470, 470, YL); E(g, 960, 760, 400, 400, '#f3c469');
  // kilang di ufuk
  at(g, 260, FY, () => { P(g, 'M-260 0V-150L-170 -210V-150L-80 -210V-150L10 -210V-150L100 -210V0Z', TL); for (let i = 0; i < 6; i++) R(g, -236 + i * 54, -112, 32, 42, 2, CR); R(g, 130, -330, 44, 330, 3, RD); R(g, 122, -346, 60, 22, 3, DK); for (const y of [-280, -230]) R(g, 130, y, 44, 16, 0, CR); });
  g.fillStyle = DK; g.fillRect(0, FY + 48, W, 300); g.fillStyle = TL; g.fillRect(0, FY + 62, W, 118); g.fillStyle = RD; g.fillRect(0, FY + 200, W, 100);
};
const phase = (t: number) => { const s = t * 4, i = Math.floor(s), f = s - i; return {i, f, mv: smooth((f - 0.56) / 0.4), dn: seg(f, 0.04, 0.2) - seg(f, 0.34, 0.5)}; };
const sheep = (g: Ctx) => { for (const x of [-26, -10, 14, 28]) R(g, x - 4, 22, 9, 34, 3, DK); for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12; E(g, Math.cos(a) * 40, Math.sin(a) * 24, 17, 17, CR); } E(g, 0, 0, 44, 28, CR); E(g, -48, -14, 17, 24, DK, null, 0, 0.3); E(g, -30, -28, 14, 6, DK, null, 0, 0.6); E(g, -52, -18, 3.4, 3.4, CR); P(g, 'M-44 -34C-26 -52 -8 -34 -24 -22', null, YL, 7); };
const can = (g: Ctx, lid: boolean) => {
  const S = lin(g, -CW, 0, CW, 0, '#8e9c9a', [0.18, '#f4f7f2'], [0.5, '#c4cfca'], '#6b7a79'); P(g, `M${-CW} ${-CH}V-14C${-CW} 26 ${CW} 26 ${CW} -14V${-CH}Z`, S); P(g, `M${-CW} ${-CH + 50}C${-CW + 10} ${-CH + 84} ${CW - 10} ${-CH + 84} ${CW} ${-CH + 50}V-52C${CW - 10} -18 ${-CW + 10} -18 ${-CW} -52Z`, RD);
  P(g, `M${-CW} ${-CH + 78}C${-CW + 10} ${-CH + 112} ${CW - 10} ${-CH + 112} ${CW} ${-CH + 78}M${-CW} -80C${-CW + 10} -46 ${CW - 10} -46 ${CW} -80`, null, YL, 9); E(g, 0, -154, 86, 82, TL); E(g, 0, -154, 86, 82, null, YL, 7); at(g, 4, -150, () => sheep(g), 0, 1.1); for (const x of [-CW + 10, CW - 24]) { g.fillStyle = x < 0 ? 'rgba(255,255,255,0.22)' : 'rgba(40,10,10,0.25)'; g.fillRect(x, -CH + 60, 14, CH - 100); }
  E(g, 0, -CH, CW, 30, '#eef3ee', '#7c8b89', 5); if (lid) { E(g, 0, -CH, CW - 14, 22, '#cfd9d4', '#8e9c9a', 4); E(g, 0, -CH, CW - 44, 13, null, '#8e9c9a', 4); P(g, `M-20 ${-CH}C-20 ${-CH - 14} 26 ${-CH - 14} 34 ${-CH - 2}`, null, '#7c8b89', 6); } else { E(g, 0, -CH + 4, CW - 12, 23, DK); E(g, 0, -CH + 10, CW - 20, 17, '#a14a2b'); for (let i = 0; i < 6; i++) E(g, -60 + i * 24, -CH + 9 + (i % 2) * 6, 14, 7, i % 3 ? '#d97b45' : YL); }
};
const dr = (g: Ctx, t: number) => {
  const {f, mv, dn} = phase(t); for (let i = 0; i < 5; i++) { const u = (t + i / 5) % 1, s = 26 + 70 * u; E(g, 412 + 130 * u + 16 * wave(t, 2, i / 5), 430 - u * 330, s, s * 0.8, `rgba(58,29,28,${0.2 * Math.sin(u * Math.PI)})`); }
  for (let q = -3; q < 4; q++) at(g, SX + q * GAP - mv * GAP, FY + 40, () => { E(g, 0, 6, CW + 12, 16, 'rgba(58,29,28,0.35)'); can(g, q < 0 || (q === 0 && f > 0.2)); });
  // rel + roda tali sawat
  R(g, -20, FY + 54, W + 40, 26, 10, DK); for (let i = -1; i < 17; i++) at(g, i * 128 + 64 - (mv * GAP) % 128, FY + 122, () => { E(g, 0, 0, 42, 42, CR); E(g, 0, 0, 42, 42, null, DK, 7); for (let k = 0; k < 4; k++) at(g, 0, 0, () => R(g, -4, -30, 8, 22, 3, DK), (k * TAU) / 4); E(g, 0, 0, 10, 10, RD); }, -(mv * GAP) / 42 * 0 - mv * TAU / 4);
  // penekan
  const py = FY + 40 - CH - 190 + 176 * dn; R(g, SX - 210, -10, 420, 96, 14, DK); R(g, SX - 196, 0, 392, 70, 8, TL); for (const x of [-150, 150]) E(g, SX + x, 36, 14, 14, YL); R(g, SX - 26, 60, 52, py - 60, 4, lin(g, SX - 26, 0, SX + 26, 0, '#7c8b89', '#f4f7f2', '#8e9c9a')); R(g, SX - 96, py - 46, 192, 46, 10, RD, DK, 6); P(g, `M${SX - 122} ${py}H${SX + 122}L${SX + 108} ${py + 26}H${SX - 108}Z`, YL, DK, 6, false); { const k = f < 0.2 ? 1 : f > 0.55 ? seg(f, 0.62, 0.86) : 0; if (k > 0) E(g, SX, py + 28, (CW - 14) * k, 16 * k, '#eef3ee', '#7c8b89', 5); }
  const hit = Math.max(0, 1 - Math.abs(f - 0.24) / 0.09); if (hit > 0) for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const a = -0.7 + i * 0.42, r0 = 150 + 40 * (1 - hit); Pg(g, [[SX + s * Math.cos(a) * r0, FY - CH + 40 + Math.sin(a) * r0], [SX + s * Math.cos(a) * (r0 + 60), FY - CH + 40 + Math.sin(a) * (r0 + 60)]], null, RD, 12 * hit, false); }
};
export const K231CanLine: React.FC = () => <Scene st={st} dr={dr} grain={0.18} />;
