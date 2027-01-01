import {TAU, wave} from '../lib';
import {Cv, fr, lp, P, ss} from './U0801LoadSeesaw';
const K = '#14121c';
const draw = (p: P, t: number) => {
  p.bg('#ffd92e'); for (let i = 0; i < 36; i++) { const a = (i / 36) * TAU + (TAU / 18) * t * 1, R = 1700; if (i % 2) p.poly([[1180, 520], [1180 + Math.cos(a) * R, 520 + Math.sin(a) * R], [1180 + Math.cos(a + TAU / 36) * R, 520 + Math.sin(a + TAU / 36) * R]], '#ffc400'); }
  for (let y = 0; y < 26; y++) for (let x = 0; x < 46; x++) { const X = x * 44 + (y % 2) * 22, Y = y * 44, d = Y / 1080; const R = 17 * Math.max(0, d - 0.35); if (R > 1) p.circ(X, Y, R, '#ff6a3d'); }
  const u = fr(t * 2), up = ss(0.05, 0.25, u) * (1 - ss(0.55, 0.92, u)), pk = lp(620, 190, up) + Math.sin(TAU * u * 6) * 8 * up;
  const pts: any = [[-20, 880], [180, 850], [330, 890], [500, 830], [640, 870], [800, 800], [900, 840], [1180, pk], [1450, 820], [1560, 770], [1700, 850], [1960, 800]];
  p.poly([...pts.map(([x, y]: any) => [x + 14, y + 16]), [1960, 1120], [-20, 1120]], K); p.poly([...pts, [1960, 1120], [-20, 1120]], '#19b8e6', K, 12); p.clip(() => { p.c.beginPath(); pts.forEach((q: any, i: number) => (i ? p.c.lineTo(q[0], q[1]) : p.c.moveTo(q[0], q[1]))); p.c.lineTo(1960, 1120); p.c.lineTo(-20, 1120); p.c.closePath(); }, () => { for (let y = 0; y < 30; y++) for (let x = 0; x < 70; x++) p.circ(x * 28 + (y % 2) * 14, 260 + y * 28, 2 + y * 0.33, '#0a7fb5'); });
  p.line(pts, K, 26); p.line(pts, '#ffffff', 12); pts.slice(1, -1).forEach(([x, y]: any, i: number) => { if (i !== 6) p.circ(x, y, 17, '#ff3b4e', K, 7); });
  // letusan
  const b: any = []; for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU, R = (i % 2 ? 150 : 250) * (0.45 + 0.62 * up) * (1 + 0.04 * Math.sin(TAU * 8 * t + i)); b.push([1180 + Math.cos(a) * R * 1.25, pk - 90 + Math.sin(a) * R]); } p.at(10, 12, 0, 1, () => p.poly(b, K)); p.poly(b, '#ffffff', K, 11);
  // troli
  const jy = pk - 46 - Math.max(0, Math.sin(Math.PI * ss(0.2, 0.62, u))) * 70, rot = wave(t, 4) * 0.1 * up - 0.05; p.at(1180, jy, rot, 1.15, () => { p.line([[-118, -128], [-84, -128], [-50, -26], [66, -26]], K, 24); p.line([[-118, -128], [-84, -128], [-50, -26], [66, -26]], '#ff3b4e', 10); [[-28, -190, 46, 78, '#ff3b4e'], [22, -176, 50, 66, '#19b8e6'], [68, -158, 36, 50, '#7bd13c']].forEach(([x, y, w, h, c]: any, i) => { const q = -Math.abs(Math.sin(TAU * (t * 4 + i * 0.2))) * 18 * up; p.rect(x - w / 2, y + q + 20, w, h, 6, c, K, 7); p.line([[x - w / 2, y + q + 20 + h / 2], [x + w / 2, y + q + 20 + h / 2]], '#fff', 8); }); p.poly([[-74, -112], [104, -112], [76, -48], [-54, -48]], '#ffffff', K, 9); for (let i = 1; i < 5; i++) p.line([[-74 + i * 35, -112], [-54 + i * 26, -48]], K, 5); p.line([[-64, -80], [90, -80]], K, 5); [-34, 54].forEach((x) => { p.circ(x, 2, 17, K); p.circ(x, 2, 6, '#fff'); }); });
  for (let i = 0; i < 9; i++) { const a = -2.6 + i * 0.26, q = ss(0.12, 0.5, u), R = 240 + q * 260; p.at(1180 + Math.cos(a) * R * 1.3, pk - 60 + Math.sin(a) * R, a + Math.PI / 2, ss(0.08, 0.16, u) * (1 - ss(0.35, 0.6, u)), () => p.poly([[-9, 40], [9, 40], [3, -40], [-3, -40]], K)); }
};
export const U0846FlashSaleSpike = () => <Cv draw={draw} />;
