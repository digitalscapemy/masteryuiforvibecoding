import {wave} from '../lib';
import {al, Cv, P, rng} from './U0801LoadSeesaw';
// Fail panjang: peta mini penuh tinggi di kanan, tetingkap meluncur ulang-alik
const IN = '#2b2f8f', r = rng(888), N = 120, LN = Array.from({length: N}, (_, i) => { const g = i % 15; const ind = g === 0 || g === 14 ? 0 : 1 + Math.floor((Math.sin(i * 0.9) + 1) * 1.3); return {ind, w: g === 14 ? [] : Array.from({length: 1 + Math.floor(r() * 3)}, () => [50 + r() * 150, Math.floor(r() * 4)]), h: g === 0}; }), CO = [IN, '#8c91dd', '#e98b5f', '#55b3a3'];
const draw = (p: P, t: number) => {
  p.bg('#f7f5ee', '#ecebf4'); const sc = 0.5 - 0.5 * Math.cos(2 * Math.PI * t) + 0, rows = 15, rh = 58, top = sc * (N - rows), X0 = 560;
  for (let k = 4; k > 0; k--) p.rect(X0 - k * 4, 64 + k * 6, 1260 + k * 8, 950, 34, al(IN, 0.02)); p.rect(X0, 60, 1260, 950, 30, '#ffffff', al(IN, 0.14), 2.5);
  p.clip(() => { p.c.beginPath(); p.c.roundRect(X0 + 2, 62, 900, 946, [30, 0, 0, 30]); }, () => { const act = Math.round(top + 7); for (let i = Math.floor(top) - 1; i < top + rows + 3; i++) { const l = LN[i]; if (!l) continue; const y = 100 + (i - top) * rh; if (l.h) p.rect(X0, y - 18, 900, 58, 0, al(IN, 0.05)); if (i === act) p.rect(X0, y - 18, 8, 58, 0, '#e98b5f'); p.rect(X0 + 40, y + 5, 26, 11, 5, al(IN, 0.16)); let x = X0 + 110 + l.ind * 52; l.w.forEach(([w, c]) => { p.rect(x, y, w, 22, 11, l.h ? IN : CO[c]); x += w + 16; }); } });
  p.rect(X0 + 920, 62, 338, 946, [0, 30, 30, 0], '#f3f3fb'); const mh = 936 / N; LN.forEach((l, i) => { const y = 70 + i * mh; let x = X0 + 950 + l.ind * 18; l.w.forEach(([w, c]) => { p.rect(x, y, w * 0.38, 4.6, 2, al(l.h ? IN : CO[c], 0.75)); x += w * 0.38 + 6; }); }); const wy = 66 + top * mh; p.rect(X0 + 926, wy, 326, rows * mh + 8, 10, al(IN, 0.13), IN, 5);
  // garis unjuran dari tetingkap ke editor
  p.poly([[X0 + 926, wy], [X0 + 902, 64], [X0 + 902, 1006], [X0 + 926, wy + rows * mh + 8]], al(IN, 0.07)); p.rect(X0 + 1244, wy + 20, 8, rows * mh - 32, 4, al(IN, 0.5));
  // kiri: bulatan kedudukan
  p.circ(280, 540, 120, null, al(IN, 0.1), 26); p.arc(280, 540, 120, -Math.PI / 2, -Math.PI / 2 + 0.02 + sc * Math.PI * 1.98, '#e98b5f', 26); p.poly([[250, 522], [280, 490], [310, 522]], null, al(IN, 0.35 + 0.65 * Math.max(0, -wave(t, 1))), 11, true); p.poly([[250, 560], [280, 592], [310, 560]], null, al(IN, 0.35 + 0.65 * Math.max(0, wave(t, 1))), 11, true);
};
export const U0888MinimapScroll = () => <Cv draw={draw} />;
