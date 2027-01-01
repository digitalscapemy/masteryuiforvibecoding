import {TAU} from '../lib';
import {al, Cv, fr, P, rng, ss} from './U0801LoadSeesaw';
// Tulang ikan: gelombang menyusun melintas, kemudian melonggar
const A = 44, L = 4, r = rng(861), TN = ['#c98b4b', '#e0b277', '#f2dbb0', '#8a5a33', '#d79d5c', '#b87940'], PC: {x: number; y: number; h: number; c: string; d: [number, number, number]; g: number}[] = [];
for (let j = -14; j < 40; j++) for (let i = -8; i < 22; i++) { const ox = i * L * A * 2, k = j * A; PC.push({x: ox + k, y: k, h: 1, c: '', d: [0, 0, 0], g: 0}); PC.push({x: ox + k + 0, y: k + A, h: 0, c: '', d: [0, 0, 0], g: 0}); }
const V = PC.map((q) => { const cx = q.h ? q.x + (L * A) / 2 : q.x + A / 2, cy = q.h ? q.y + A / 2 : q.y + (L * A) / 2; return {cx, cy, h: q.h, c: TN[Math.floor(r() * 6)], d: [(r() - 0.5) * 120, (r() - 0.5) * 120, (r() - 0.5) * 2.4], g: r()}; }).filter((q) => q.cx > -150 && q.cx < 2070 && q.cy > -150 && q.cy < 1230);
const draw = (p: P, t: number) => {
  p.bg('#5b3a20'); V.forEach((q) => { const u = fr(t - (q.cx * 0.72 + q.cy * 0.5) / 3900 - q.g * 0.02), o = ss(0.0, 0.2, u) * (1 - ss(0.72, 0.9, u)), e = 1 - o; p.at(q.cx + q.d[0] * e, q.cy + q.d[1] * e, q.d[2] * e + (q.h ? 0 : Math.PI / 2), 1 + 0.08 * Math.sin(Math.PI * Math.min(1, e)), () => { const w = L * A, h = A; if (e > 0.02) p.rect(-w / 2 + 7 * e, -h / 2 + 11 * e, w, h, 3, al('#1c0e05', 0.35)); p.rect(-w / 2 + 1.5, -h / 2 + 1.5, w - 3, h - 3, 3, q.c); p.line([[-w / 2 + 10, -h * 0.2], [w / 2 - 14, -h * 0.16]], al('#3b2110', 0.16), 2); p.line([[-w / 2 + 24, h * 0.16], [w / 2 - 8, h * 0.22]], al('#3b2110', 0.16), 2); p.rect(-w / 2 + 3, -h / 2 + 3, w - 6, 3, 1, al('#ffffff', 0.25)); }); });
  p.c.fillStyle = p.lin(0, 0, 1920, 1080, al('#fff4d8', 0.24), al('#fff4d8', 0), al('#1c0e05', 0.28)); p.c.fillRect(0, 0, 1920, 1080); void TAU;
};
export const U0861ParquetOrder = () => <Cv draw={draw} />;
