import {wave} from '../lib';
import {al, Cv, lp, P, sh, ss} from './U0801LoadSeesaw';
// Dewan dari belakang: kerusi lipat dibuka dari tengah ke tepi
const TL = '#1f6f78', OR = '#ef7d35', CR = '#f8e9cd', DK = '#173e46';
const seat = (p: P, x: number, y: number, s: number, o: number, c: string) => p.at(x, y, 0, s, () => { const w = lp(14, 62, o); p.shade(0, 4, w + 24, 12, 0.45, '#0a2328'); [-1, 1].forEach((k) => { p.line([[k * w * 0.8, -120], [k * lp(4, 50, o), 0]], DK, 9); p.line([[k * w * 0.7, -66], [-k * lp(4, 40, o), 2]], sh(DK, 0.2), 7); }); p.rect(-w, -216, w * 2, 82, [18, 18, 8, 8], c); p.rect(-w + 6, -208, Math.max(0, w * 2 - 12), 16, 8, al('#ffffff', 0.35)); p.poly([[-w * 0.92, -118], [w * 0.92, -118], [w * 0.8, lp(-112, -84, o)], [-w * 0.8, lp(-112, -84, o)]], sh(c, -0.25)); });
const draw = (p: P, t: number) => {
  p.bg('#2b8a91', TL); // tirai & pentas
  for (let i = 0; i < 24; i++) p.rect(i * 80, 0, 80, 470, 0, p.lin(i * 80, 0, i * 80 + 80, 0, '#c9542a', '#ef7d35', '#b84720')); p.rect(0, 0, 1920, 60, 0, '#a63f1c'); for (let i = 0; i < 16; i++) p.ell(60 + i * 120, 60, 60, 34, 0, '#a63f1c');
  p.poly([[560, 90], [1360, 90], [1640, 480], [280, 480]], al(CR, 0.14)); p.rect(430, 130, 1060, 300, 14, CR, DK, 10); for (let k = 0; k < 12; k++) { const h = 40 + 170 * (0.5 + 0.5 * Math.sin(k * 0.55 - 1.2)) ** 1.2 * (0.55 + 0.45 * Math.min(1, ss(0.05, 0.45, t) * (1 - ss(0.55, 0.95, t)) + 0.1)); p.rect(500 + k * 78, 400 - h, 50, h, 6, k % 3 ? TL : OR); }
  p.rect(0, 465, 1920, 30, 0, DK); p.poly([[0, 495], [1920, 495], [1920, 1080], [0, 1080]], p.lin(0, 495, 0, 1080, '#c8a36a', '#e3c48d')); for (let i = -8; i <= 8; i++) p.line([[960 + i * 90, 495], [960 + i * 250, 1080]], al('#9c7740', 0.4), 4);
  [0, 1, 2, 3].forEach((r) => { const y = 620 + r * 136 + r * r * 6, s = 0.62 + r * 0.16, gap = 168 * s, n = 7; for (let i = -n; i <= n; i++) { const d = Math.abs(i) / 7 + r * 0.05, a = 0.06 + d * 0.3, o = ss(a, a + 0.08, t) * (1 - ss(1 - a - 0.05 + 0.02, 1 - a + 0.05, t)), x = 960 + i * gap; if (x < -80 || x > 2000) continue; seat(p, x, y, s * (1 + Math.sin(Math.PI * o) * 0.05), o, (i + r) % 2 ? OR : '#2f9aa0'); } });
  p.grain(0.08, 280, 37); void wave;
};
export const U0837FoldingSeats = () => <Cv draw={draw} />;
