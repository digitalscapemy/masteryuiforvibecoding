import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {Ctx, mod1} from '../ramadan/M201CompassConstruct';
import {at, E, lin, P, R, Scene, shadow} from './K201ParcelFold';

/** Iklan dapur 1950-an: periuk tekanan mint, injap menari dan pancutan wap berirama empat kali. */
const CX = 640, MT = '#8fd3c2', RD = '#d8412f', CR = '#fbf0d8', DK = '#33302f';
const st = (g: Ctx) => {
  g.fillStyle = CR; g.fillRect(0, 0, W, H); for (let j = 0; j < 7; j++) for (let i = 0; i < 16; i++) { const x = i * 124 + (j % 2) * 62, y = j * 112 + 30; P(g, `M${x} ${y - 40}Q${x + 7} ${y - 7} ${x + 40} ${y}Q${x + 7} ${y + 7} ${x} ${y + 40}Q${x - 7} ${y + 7} ${x - 40} ${y}Q${x - 7} ${y - 7} ${x} ${y - 40}Z`, (i + j) % 3 ? 'rgba(143,211,194,0.4)' : 'rgba(216,65,47,0.22)'); } P(g, 'M1080 -20C1000 300 1240 520 1180 830H1940V-20Z', MT); P(g, 'M1130 -20C1050 300 1290 520 1230 830', null, RD, 13); g.fillStyle = RD; g.fillRect(0, 812, W, 24); for (let j = 0; j < 3; j++) for (let i = 0; i < 24; i++) { g.fillStyle = (i + j) % 2 ? CR : DK; g.fillRect(i * 82, 836 + j * 82, 82, 82); } g.fillStyle = 'rgba(251,240,216,0.12)'; g.fillRect(0, 836, W, 250);
  shadow(g, CX, 822, 420, 26, 0.5); R(g, CX - 330, 770, 660, 46, 12, DK); for (let i = 0; i < 5; i++) R(g, CX - 250 + i * 110, 748, 60, 26, 5, '#55504e'); };
const dr = (g: Ctx, t: number) => {
  const b = mod1(t * 4), jet = Math.max(0, Math.sin(b * Math.PI)) ** 0.6 * (b < 0.62 ? 1 : Math.max(0, 1 - (b - 0.62) / 0.12)), sh = 3.4 * jet * Math.sin(t * TAU * 60); at(g, CX + sh, 0, () => {
    for (let i = 0; i < 9; i++) { const x = -200 + i * 50, h = 38 * (1 + 0.25 * wave(t, 6, i / 4)); P(g, `M${x - 15} 750C${x - 20} 730 ${x} 724 ${x} ${750 - h}C${x} 724 ${x + 20} 730 ${x + 15} 750Z`, i % 2 ? '#5fb7e8' : '#2f86c8', null, 0, false); }
    P(g, 'M-290 440H290V650C290 708 250 734 196 734H-196C-250 734 -290 708 -290 650Z', MT); P(g, 'M120 440H290V650C290 708 250 734 196 734H60C100 660 126 560 120 440Z', '#64b3a1'); P(g, 'M-250 480V640', null, CR, 24); E(g, -250, 684, 12, 12, CR); P(g, 'M-290 560H290', null, RD, 24); for (let i = 0; i < 9; i++) at(g, -232 + i * 58, 560, () => P(g, 'M0 -13L4 -4L13 0L4 4L0 13L-4 4L-13 0L-4 -4Z', CR)); P(g, 'M290 480H560C590 480 590 530 560 530H290Z', DK); P(g, 'M320 492H540', null, '#7a7371', 9); P(g, 'M-290 480H-356C-384 480 -384 530 -356 530H-290Z', DK);
    P(g, 'M-306 440C-306 420 -300 410 -280 404H280C300 410 306 420 306 440Z', '#c9d4d2'); P(g, 'M-262 404C-250 300 -130 262 0 262C130 262 250 300 262 404Z', '#eef4f2'); P(g, 'M100 404C120 340 110 290 70 268C170 284 252 326 262 404Z', '#bfccca'); P(g, 'M-206 376C-190 320 -130 294 -70 286', null, '#ffffff', 16); R(g, -54, 236, 108, 34, 10, DK); R(g, -14, 196, 28, 46, 5, '#8d9997'); P(g, 'M-190 304V262', null, '#8d9997', 13); E(g, -190, 254 - 9 * jet, 17, 13, RD);
    at(g, 0, 196 - 16 * jet, () => { R(g, -48, -44, 96, 48, 15, RD); R(g, -48, -44, 96, 16, 8, '#ef7560'); R(g, -26, -68, 52, 28, 9, DK); }, 0.24 * jet * Math.sin(t * TAU * 28)); // wap
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const u = mod1(b * 0.9 + i / 6), k = jet * Math.sin(u * Math.PI), x = s * (60 + u * 260), y = 186 - u * 70 - i * 3; E(g, x, y, (24 + 62 * u) * k, (18 + 44 * u) * k, i % 2 ? '#ffffff' : '#e9f5f1', DK, 6 * Math.min(1, k * 2)); } for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const a = -0.62 + i * 0.32, q = 400 + 26 * jet; P(g, `M${s * Math.cos(a) * q} ${190 + Math.sin(a) * q * 0.5}l${s * Math.cos(a) * 60} ${Math.sin(a) * 40}`, null, RD, 13 * jet, false); }
  });
  // jam pasir dapur tanpa angka + botol rempah di rak kanan
  R(g, 1330, 420, 520, 24, 8, RD); R(g, 1330, 440, 520, 9, 4, '#9c2a1e'); [[1400, 'S'], [1530, 'P'], [1660, 'C']].forEach(([x], i) => at(g, x as number, 420, () => { P(g, 'M-38 0V-96C-38 -116 38 -116 38 -96V0Z', [CR, '#f3b63f', RD][i]); R(g, -32, -138, 64, 28, 8, DK); E(g, 0, -56, 22, 22, [RD, CR, '#f3b63f'][i]); }, 0.035 * jet * Math.sin(t * TAU * 24 + i))); at(g, 1790, 420, () => { E(g, 0, -76, 72, 72, CR, RD, 13); for (let i = 0; i < 12; i++) at(g, 0, -76, () => P(g, 'M0 -56V-46', null, DK, 6), (i * TAU) / 12); at(g, 0, -76, () => P(g, 'M0 8V-42', null, DK, 8), t * TAU); E(g, 0, -76, 9, 9, RD); });
};
export const K268PressureWhistle: React.FC = () => <Scene st={st} dr={dr} ph={0.08} grain={0.14} />;
