import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, seg, smooth} from '../ramadan/M201CompassConstruct';
import {at, clip, E, glow, lin, P, Pg, R, Scene, steam} from './K201ParcelFold';

/** Tingkap hidang dewan komuniti: talam bergerak setapak, senduk mengisi setiap satu. */
const X0 = 760, Y0 = 210, WW = 960, HH = 520, N = 5, GAP = 268;
const st = (g: Ctx) => {
  g.fillStyle = '#8fae94'; g.fillRect(0, 0, W, H); for (let i = 0; i < 30; i++) for (let j = 0; j < 14; j++) { const x = i * 68 + (j % 2) * 34, y = j * 62; P(g, 'M0 -22L11 0L0 22L-11 0Z', null); at(g, x, y, () => P(g, 'M0 -20L10 0L0 20L-10 0Z', (i + j) % 3 ? 'rgba(255,255,255,0.09)' : 'rgba(40,80,60,0.12)')); }
  g.fillStyle = '#e8d9b5'; g.fillRect(0, 836, W, 244); g.fillStyle = '#c0533a'; g.fillRect(0, 826, W, 16); for (let i = 0; i < 26; i++) R(g, i * 76 + 8, 860, 60, 240, 30, '#dcc795');
  g.fillStyle = lin(g, 0, 0, 700, 0, 'rgba(255,245,210,0.32)', 'rgba(255,245,210,0)'); g.fillRect(0, 0, W, H);
  R(g, X0 - 44, Y0 - 44, WW + 88, HH + 74, 22, 'rgba(30,50,40,0.25)'); R(g, X0 - 52, Y0 - 56, WW + 104, HH + 80, 20, '#f3e7c8'); R(g, X0 - 26, Y0 - 28, WW + 52, HH + 40, 10, '#c0533a');
};
const kitchen = (g: Ctx, t: number) => {
  g.fillStyle = lin(g, 0, Y0, 0, Y0 + HH, '#ffcf6e', '#f2a945', '#d98432'); g.fillRect(X0, Y0, WW, HH);
  for (let i = 0; i < 13; i++) for (let j = 0; j < 7; j++) R(g, X0 + i * 76 + 3, Y0 + j * 76 + 3, 70, 70, 5, `rgba(255,255,255,${0.05 + 0.05 * ((i * 5 + j * 3) % 4)})`);
  g.fillStyle = '#7a3b25'; g.fillRect(X0, Y0 + 196, WW, 14); [70, 180, 300, 420].forEach((x, i) => at(g, X0 + x, Y0 + 196, () => { const c = ['#2f6f68', '#f3e7c8', '#c0533a', '#e6b13c'][i]; R(g, -40, -70, 80, 70, 10, c); R(g, -46, -82, 92, 14, 6, '#5a2a1c'); E(g, 0, -88, 8, 7, '#5a2a1c'); P(g, 'M-24 -56V-14', null, 'rgba(255,255,255,0.4)', 8); }));
  for (let i = 0; i < 5; i++) at(g, X0 + 560 + i * 70, Y0 + 30, () => { P(g, 'M0 0V78', null, '#5a2a1c', 7); i % 2 ? E(g, 0, 96, 24, 22, '#5a2a1c') : R(g, -16, 74, 32, 50, 9, '#5a2a1c'); }, 0.09 * wave(t, 2, i / 6)); g.fillStyle = '#5a2a1c'; g.fillRect(X0 + 520, Y0 + 24, 370, 9);
  // periuk besar di belakang
  at(g, X0 + 760, Y0 + 392, () => { P(g, 'M-150 -130H150V70C150 100 -150 100 -150 70Z', lin(g, -150, 0, 150, 0, '#3f8d84', '#2b6b64', '#1d4c48')); E(g, 0, -130, 150, 24, '#1d4c48'); E(g, 0, -128, 136, 18, '#d9662f'); for (let i = 0; i < 7; i++) E(g, -90 + i * 30, -128 + 6 * Math.sin(i * 2), 9 + 5 * wave(t, 5, i / 7), 5, '#f7b653'); P(g, 'M-150 -70H-184V-20H-150M150 -70H184V-20H150', null, '#1d4c48', 14); });
  steam(g, X0 + 760, Y0 + 250, 220, 260, t, 12, '255,245,220', 0.2, 7);
};
const tray = (g: Ctx, k: number, i: number, t: number) => {
  E(g, 0, 26, 132, 20, 'rgba(70,25,10,0.35)'); R(g, -124, 0, 248, 24, 12, '#e9f0ea'); R(g, -124, 14, 248, 10, 6, '#a9bdb4');
  P(g, 'M-104 -44H20C16 -12 -12 2 -42 2C-72 2 -100 -12 -104 -44Z', '#f8f3e4'); P(g, 'M-104 -44H20C19 -36 17 -30 14 -24H-98C-101 -30 -103 -36 -104 -44Z', '#c0533a'); E(g, -42, -44, 62, 11, '#e2dac3');
  if (k > 0) { E(g, -42, -43, 55 * k, 9 * k, '#d9662f'); at(g, -42, -44, () => { P(g, 'M-40 2C-34 -34 -6 -40 4 -26C18 -40 40 -22 42 2Z', '#fff7e2'); for (const [x, y, c] of [[-16, -16, '#8a3f22'], [8, -12, '#a64c29'], [24, -5, '#8a3f22'], [-2, -24, '#4f8f4a']] as const) R(g, x, y - 6, 17, 13, 5, c); }, 0, k); }
  P(g, 'M52 0V-46H98V0Z', '#f1c04b'); P(g, 'M52 -46H98V-36H52Z', '#fff0c0'); P(g, 'M98 -36C120 -36 120 -8 98 -8', null, '#f1c04b', 8);
};
const dr = (g: Ctx, t: number) => {
  const s = t * N, i0 = Math.floor(s), f = s - i0, mv = smooth((f - 0.62) / 0.38), dip = Math.sin(Math.PI * smooth(Math.min(1, f / 0.6)));
  clip(g, () => g.rect(X0, Y0, WW, HH + 40), () => {
    kitchen(g, t); g.fillStyle = '#7a3b25'; g.fillRect(X0, Y0 + 470, WW, 60); g.fillStyle = '#a7552f'; g.fillRect(X0, Y0 + 470, WW, 14);
    for (let q = -1; q < 6; q++) { const x = X0 + 760 - (q - 1) * GAP - GAP + mv * -GAP + GAP; const k = q > 1 ? 1 : q === 1 ? seg(f, 0.22, 0.46) : 0; at(g, x, Y0 + 446, () => tray(g, k, q, t)); }
    at(g, X0 + 760 - 42, Y0 + 210 + 158 * dip, () => { P(g, 'M22 -330L6 0', null, '#e9f0ea', 11, true); P(g, 'M-44 0H44C42 40 20 50 0 50C-20 50 -42 40 -44 0Z', lin(g, -44, 0, 44, 0, '#f6fbf7', '#9fb3aa')); E(g, 0, 0, 44, 8, '#d9662f'); }, -0.5 * seg(f, 0.22, 0.34) + 0.5 * seg(f, 0.44, 0.58));
    const sh = 58 + 16 * wave(t, 1); for (let i = 0; i < 6; i++) { R(g, X0 - 4, Y0 - 26 + i * 20 - (74 - sh), WW + 8, 18, 6, i % 2 ? '#5b8f86' : '#6fa59b'); }
  });
  R(g, X0 - 90, Y0 + HH - 4, WW + 180, 34, 10, '#f8efd8'); R(g, X0 - 90, Y0 + HH + 20, WW + 180, 14, 7, '#c9b27c'); 
  glow(g, X0 + 480, Y0 + 300, 820, '255,205,110', 0.2 + 0.04 * wave(t, 2));
  at(g, 390, 0, () => { P(g, 'M0 0V250', null, '#37483f', 6); P(g, 'M-92 322C-88 262 -40 246 0 246C40 246 88 262 92 322Z', '#e6b13c'); P(g, 'M-92 322H92', null, '#fff3cf', 8); glow(g, 0, 330, 300, '255,240,180', 0.4); }, 0.02 * wave(t, 1));
  at(g, 210, 836, () => { P(g, 'M-60 -190H60L44 0H-44Z', '#c0533a'); for (let i = 0; i < 9; i++) at(g, 0, -186, () => P(g, 'M0 0C-40 -70 -30 -180 0 -230C30 -180 40 -70 0 0Z', i % 2 ? '#3e7a62' : '#2f6350', '#8fbf9f', 3), (i - 4) * 0.27 + 0.03 * wave(t, 1, i / 9)); P(g, 'M-66 -196H66V-172H-66Z', '#d86a4c'); });
};
export const K206ServingHatch: React.FC = () => <Scene st={st} dr={dr} />;
