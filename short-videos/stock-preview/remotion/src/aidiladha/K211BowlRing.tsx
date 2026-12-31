import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, mod1, seg, smooth} from '../ramadan/M201CompassConstruct';
import {at, E, lin, P, Pg, rad, Scene, shadow, steam} from './K201ParcelFold';

/** Meja kayu biru dari atas: mangkuk berpusing setapak di bawah senduk, sup penuh bila tiba giliran. */
const CX = 740, CY = 540, N = 10, RR = 372;
const st = (g: Ctx) => {
  const r = mulberry32(21);
  for (let i = 0; i < 9; i++) { const y = i * 124 - 10; g.fillStyle = ['#2f6f93', '#2a6587', '#36799c'][i % 3]; g.fillRect(0, y, W, 121); g.fillStyle = '#173f58'; g.fillRect(0, y + 120, W, 5); for (let k = 0; k < 26; k++) { const x = r() * W, v = y + r() * 116, l = 120 + r() * 420; P(g, `M${x} ${v}C${x + l * 0.3} ${v + r() * 12 - 6} ${x + l * 0.7} ${v + r() * 12 - 6} ${x + l} ${v}`, null, r() > 0.5 ? 'rgba(190,230,240,0.12)' : 'rgba(10,40,60,0.2)', 1.5 + r() * 4); } }
  g.fillStyle = rad(g, 620, 380, 1350, 'rgba(255,245,215,0.3)', 'rgba(10,30,50,0.45)'); g.fillRect(0, 0, W, H);
  // kain lap berjalur di kanan bawah
  at(g, 1650, 900, () => { shadow(g, 16, 20, 330, 250, 0.4); P(g, 'M-280 -170C-120 -190 120 -160 290 -180C280 -60 300 90 284 200C100 180 -120 214 -290 190C-270 60 -296 -60 -280 -170Z', '#f6ecd6'); for (const x of [-220, -196, 196, 220]) P(g, `M${x} -174C${x + 8} -60 ${x - 8} 80 ${x} 194`, null, '#d9573f', 10); for (let i = 0; i < 40; i++) P(g, `M${-280 + i * 14.6} 186V212`, null, '#f6ecd6', 4); }, -0.2);
  // sudu kayu
  at(g, 1560, 870, () => { P(g, 'M-14 -210C-20 -60 -16 60 -12 170H12C16 60 20 -60 14 -210Z', lin(g, -16, 0, 16, 0, '#e2ab6c', '#a26a37')); E(g, 0, -250, 48, 72, lin(g, -48, 0, 48, 0, '#e9b678', '#b0753e')); E(g, 0, -252, 32, 54, 'rgba(90,50,20,0.4)'); }, -0.75);
  shadow(g, CX + 18, CY + 24, 560, 560, 0.35);
};
const bowl = (g: Ctx, k: number, i: number, t: number) => {
  shadow(g, 12, 18, 120, 116, 0.42); E(g, 0, 0, 104, 104, i % 2 ? '#fff4dd' : '#f2c14e'); E(g, 0, 0, 104, 104, null, i % 2 ? '#e0503a' : '#fff4dd', 7); for (let q = 0; q < 18; q++) { const a = (q * TAU) / 18; E(g, Math.cos(a) * 94, Math.sin(a) * 94, 3.4, 3.4, i % 2 ? '#2f6f93' : '#c2552d'); }
  E(g, 0, 0, 82, 82, rad(g, 20, 26, 110, '#fffaf0', '#d6c6a8')); if (k <= 0.01) return; const R0 = 78 * Math.sqrt(k); E(g, 0, 0, R0, R0, rad(g, -20, -24, 110, '#ffbf55', '#ee8b32', '#c65c22'));
  for (let q = 0; q < 7; q++) { const a = q * 2.4 + 0.1 * wave(t, 2, q / 7), d = R0 * (0.25 + 0.09 * q); at(g, Math.cos(a) * d, Math.sin(a) * d, () => { if (q % 3 === 0) { E(g, 2, 3, 15, 13, 'rgba(90,30,5,0.3)'); P(g, 'M-15 -8C-6 -16 12 -14 15 -3C16 8 4 14 -8 11C-17 8 -20 -2 -15 -8Z', '#8d4526'); P(g, 'M-9 -5C-3 -9 6 -8 9 -3', null, '#c67a50', 3.5); } else if (q % 3 === 1) { E(g, 0, 0, 12, 12, '#ff7e2e'); E(g, 0, 0, 7, 7, null, '#ffb067', 2.5); } else P(g, 'M0 -12C9 -10 11 2 0 12C-11 2 -9 -10 0 -12Z', '#6ea43c', '#a9d46e', 1.6); }, a, k); }
};
const dr = (g: Ctx, t: number) => {
  const s = t * 4, i0 = Math.floor(s), f = s - i0, mv = smooth((f - 0.55) / 0.45), pour = seg(f, 0.08, 0.2) - seg(f, 0.42, 0.54);
  E(g, CX, CY, 500, 500, '#c98b4d'); E(g, CX, CY, 500, 500, null, '#8a5528', 10); for (let i = 0; i < 9; i++) E(g, CX, CY, 485 - i * 27, 485 - i * 27, null, i % 2 ? 'rgba(90,48,14,0.22)' : 'rgba(255,225,170,0.2)', 5);
  for (let i = 0; i < 40; i++) { const a = (i * TAU) / 40 + (i0 + mv) * (TAU / N); E(g, CX + Math.cos(a) * 482, CY + Math.sin(a) * 482, 5, 5, '#fff0cc'); }
  // stesen di sudut 0 (kanan); mangkuk bergerak menentang jam
  for (let j = 0; j < N; j++) { const p = j + mv, a = -p * (TAU / N), id = j - i0, k = j === 0 ? seg(f, 0.14, 0.5) : j < 7 ? 1 : 1 - Math.min(1, (p - 6) / 2.4); at(g, CX + Math.cos(a) * RR, CY + Math.sin(a) * RR, () => bowl(g, Math.max(0, k), ((id % 2) + 2) % 2, t)); }
  shadow(g, CX + 14, CY + 20, 240, 240, 0.5); E(g, CX, CY, 214, 214, rad(g, CX - 80, CY - 90, 360, '#6d7780', '#39434c', '#1c242b')); E(g, CX, CY, 188, 188, rad(g, CX - 50, CY - 60, 260, '#ffb74a', '#ea8230', '#b9511d'));
  for (const q of [-1, 1]) P(g, `M${CX - 60} ${CY + q * 205}C${CX - 60} ${CY + q * 262} ${CX + 60} ${CY + q * 262} ${CX + 60} ${CY + q * 205}`, null, '#39434c', 20);
  for (let i = 0; i < 20; i++) { const a = i * 2.4 + t * TAU, d = 30 + ((i * 47) % 140), x = CX + Math.cos(a) * d, y = CY + Math.sin(a) * d; i % 3 ? E(g, x, y, 11, 11, i % 3 === 1 ? '#ff7e2e' : '#6ea43c') : (E(g, x, y, 17, 14, '#8d4526'), E(g, x - 3, y - 4, 8, 5, '#b86a42')); }
  const rx = CX + 120 + 206 * (seg(f, 0, 0.1) - seg(f, 0.52, 0.72)); 
  if (pour > 0) { E(g, CX + RR, CY, 18 * pour, 18 * pour, '#ffc765'); for (let i = 0; i < 3; i++) { const u = mod1(f * 6 + i / 3); E(g, CX + RR, CY, 60 * u, 60 * u, null, `rgba(255,235,170,${0.7 * (1 - u) * pour})`, 4); } }
  shadow(g, rx + 24, CY + 40, 90, 60, 0.35); at(g, rx, CY, () => { P(g, 'M-20 -14L-330 -190L-342 -168L-34 12Z', lin(g, -200, -140, -180, -100, '#eef3f4', '#8d9ba3')); E(g, -346, -184, 18, 18, null, '#b9c6cc', 9); E(g, 0, 0, 58, 58, rad(g, -20, -20, 90, '#f7fbfb', '#9daab1')); E(g, 0, 0, 46, 46, '#e78733'); E(g, 40, 0, 20, 14, '#cdd8dc'); E(g, 44, 0, 14, 8, '#ffb74a'); }, 0.12 * pour);
  steam(g, CX, CY + 60, 300, 220, t, 10, '255,250,235', 0.14, 9);
};
export const K211BowlRing: React.FC = () => <Scene st={st} dr={dr} grain={0.12} />;
