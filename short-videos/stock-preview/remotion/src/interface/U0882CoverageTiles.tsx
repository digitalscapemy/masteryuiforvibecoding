import {TAU} from '../lib';
import {al, Cv, fr, mix, P, rng, ss} from './U0801LoadSeesaw';
// Mozek: jubin tanah liat berbalik jadi seramik biru dari pusat merebak
const S = 60, r = rng(882), TL = Array.from({length: 19 * 33}, (_, i) => { const x = (i % 33) * S - 10, y = Math.floor(i / 33) * S - 10; return {x, y, j: [(r() - 0.5) * 5, (r() - 0.5) * 5, (r() - 0.5) * 0.09], k: r(), d: Math.hypot(x - 960 + 30, y - 540 + 30) / 1120}; }), BL = ['#1d4f9c', '#2c6fc4', '#5b9be0', '#123a78', '#e9f2fb'], TC = ['#c4673b', '#b5532c', '#d5835a', '#a84a26'];
const mot = (x: number, y: number) => { const a = Math.atan2(y - 510, x - 930), d = Math.hypot(x - 930, y - 510); return (Math.sin(a * 8) * 60 + d) % 300; };
const draw = (p: P, t: number) => {
  p.bg('#5b4032'); TL.forEach((q, i) => { const u = fr(t - q.d * 0.3), a = ss(0.03 + q.k * 0.05, 0.11 + q.k * 0.05, u) * (1 - ss(0.56 + q.k * 0.05, 0.64 + q.k * 0.05, u)), c = Math.cos(Math.PI * a), blue = c < 0, m = mot(q.x, q.y), bc = m < 70 ? BL[4] : m < 150 ? BL[2] : m < 220 ? BL[1] : i % 3 ? BL[0] : BL[3], col = blue ? mix(bc, BL[(i * 7) % 4], q.k * 0.22) : TC[Math.floor(q.k * 4)], ab = Math.max(0.04, Math.abs(c)), lift = Math.sin(Math.PI * a); p.at(q.x + 30 + q.j[0], q.y + 30 + q.j[1], q.j[2], [ab, 1 + lift * 0.14], () => { if (lift > 0.02) p.rect(-26 + 6, -26 + 12 * lift, 52, 52, 5, al('#1c0f08', 0.45)); p.rect(-27, -27, 54, 54, 6, col); p.poly([[-25, -25], [25, -25], [19, -19], [-19, -19], [-19, 19], [-25, 25]], al('#ffffff', blue ? 0.38 : 0.14)); p.poly([[25, 25], [-25, 25], [-19, 19], [19, 19], [19, -19], [25, -25]], al('#000000', 0.16)); if (blue) p.ell(-9, -11, 10, 4, -0.5, al('#ffffff', 0.5)); }); });
  p.c.fillStyle = p.lin(0, 0, 1920, 1080, al('#ffffff', 0.13), al('#ffffff', 0), al('#1c0f08', 0.25)); p.c.fillRect(0, 0, 1920, 1080); void TAU;
};
export const U0882CoverageTiles = () => <Cv draw={draw} />;
