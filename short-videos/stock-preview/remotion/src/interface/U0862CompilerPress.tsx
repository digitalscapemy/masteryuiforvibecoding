import {TAU, wave} from '../lib';
import {al, Cv, fr, lp, P, ss} from './U0801LoadSeesaw';
const TL = '#1e6b6b', RU = '#d9622b', CR = '#f4e3bd', DK = '#17393c', MU = '#e7a845';
const draw = (p: P, t: number) => {
  p.bg('#f1ddb0', CR); for (let i = 0; i < 18; i++) { const a = -Math.PI + (i / 18) * Math.PI; if (i % 2) p.poly([[1000, 860], [1000 + Math.cos(a) * 1900, 860 + Math.sin(a) * 1900], [1000 + Math.cos(a + 0.175) * 1900, 860 + Math.sin(a + 0.175) * 1900]], al(MU, 0.35)); }
  // bangunan & cerobong
  p.poly([[60, 860], [60, 560], [200, 470], [200, 560], [340, 470], [340, 560], [480, 470], [480, 860]], al(TL, 0.35)); p.rect(1560, 320, 70, 540, 0, al(TL, 0.35)); p.rect(1680, 420, 60, 440, 0, al(TL, 0.35)); for (let c = 0; c < 2; c++) for (let k = 0; k < 4; k++) { const u = fr(t * 2 + k / 4 + c * 0.13); p.circ(1595 + c * 115 + u * 130, (c ? 410 : 310) - u * 190, 16 + u * 46, al('#ffffff', 0.55 * Math.sin(Math.PI * u))); }
  p.rect(0, 930, 1920, 150, 0, DK); p.rect(0, 930, 1920, 14, 0, RU);
  const N = 4, u = fr(t * N), pr = ss(0.3, 0.44, u) * (1 - ss(0.56, 0.78, u)), mv = ss(0.78, 1, u) + 0 * u, X = 960, GP = 320, bY = 800;
  // tali sawat
  p.rect(-40, bY, 2000, 46, 23, DK); for (let k = 0; k < 34; k++) p.rect(-64 + k * 64 + ((mv * GP) % 64), bY + 6, 26, 8, 3, al(CR, 0.35)); for (let k = 0; k < 14; k++) p.at(40 + k * 146, bY + 78, mv * TAU * 2, 1, () => { p.circ(0, 0, 34, TL, DK, 7); for (let q = 0; q < 3; q++) p.at(0, 0, (q * TAU) / 3, 1, () => p.rect(-3, -26, 6, 26, 2, CR)); });
  // bahan: jalur kod -> kiub
  for (let k = -5; k <= 3; k++) { const x = X + (k + mv) * GP; if (k < 0 || (k === 0 && u < 0.44)) { const sq = k === 0 ? pr : 0; for (let j = 0; j < 4; j++) { const w = [180, 130, 200, 110][(j + 0) % 4] * lp(1, 0.55, sq), h = lp(30, 14, sq); p.rect(x - w / 2, bY - 10 - (j + 1) * (h + lp(10, 2, sq)) + 10, w, h, h / 2, [RU, TL, MU, '#b8432f'][j], DK, 4); } } else if (x < 2100) { const s = Math.abs(x - X) < 4 ? 1 : 1; p.at(x, bY, 0, s, () => { p.rect(-58, -116, 116, 116, 10, RU, DK, 7); p.poly([[-58, -116], [-34, -146], [82, -146], [58, -116]], MU, DK, 7); p.poly([[58, -116], [82, -146], [82, -30], [58, 0]], '#a84417', DK, 7); p.line([[-28, -58], [-8, -36], [30, -82]], CR, 13); }); } }
  // mesin penekan
  [[-270], [214]].forEach(([d]) => { p.rect(X + d, 210, 56, 590, 6, TL, DK, 8); p.rect(X + d + 10, 230, 12, 550, 4, al(CR, 0.35)); }); p.rect(X - 340, 110, 680, 130, 20, TL, DK, 9); p.rect(X - 310, 134, 200, 22, 11, al(CR, 0.5)); for (let k = 0; k < 4; k++) p.circ(X + 60 + k * 62, 176, 21, wave(t, 5, k / 4) > 0 ? MU : '#0f4c4e', DK, 6);
  const py = lp(330, bY - 84 - 110, pr); p.rect(X - 44, 236, 88, py - 220, 0, '#c9d3c8', DK, 7); p.rect(X - 30, 240, 14, py - 234, 0, '#ffffff'); p.rect(X - 190, py - 8, 380, 92, 14, RU, DK, 9); for (let k = 0; k < 8; k++) p.poly([[X - 180 + k * 48, py + 62], [X - 156 + k * 48, py + 62], [X - 138 + k * 48, py + 80], [X - 162 + k * 48, py + 80]], MU); p.rect(X - 160, py + 10, 200, 14, 7, al(CR, 0.55));
  const im = ss(0.4, 0.44, u) * (1 - ss(0.44, 0.62, u)); for (let k = 0; k < 8; k++) { const s = k < 4 ? -1 : 1, q = k % 4; p.line([[X + s * (210 + im * 60), bY - 20 - q * 34], [X + s * (210 + im * 60 + 50 * im), bY - 26 - q * 44]], al(DK, im), 9); }
  // roda gear atas
  p.at(X + 400, 210, TAU * t * 2, 1, () => { for (let k = 0; k < 10; k++) p.at(0, 0, (k * TAU) / 10, 1, () => p.rect(-14, -96, 28, 34, 5, MU, DK, 6)); p.circ(0, 0, 74, MU, DK, 7); p.circ(0, 0, 30, CR, DK, 7); }); p.grain(0.1, 300, 62);
};
export const U0862CompilerPress = () => <Cv draw={draw} />;
