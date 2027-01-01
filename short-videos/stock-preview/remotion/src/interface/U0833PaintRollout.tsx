import {TAU, wave} from '../lib';
import {al, Cv, fr, P} from './U0801LoadSeesaw';
// Papercut: aliran cat berbelah dua dengan nisbah berubah
const cut = (p: P, fn: (c: string) => void, c: string, d = 9) => { p.at(d * 0.7, d, 0, 1, () => fn(al('#173a52', 0.22))); fn(c); };
const draw = (p: P, t: number) => {
  p.bg('#d6ecf6'); [['#c6e3f1', 180], ['#b3d8eb', 330], ['#9fcbe3', 480]].forEach(([c, o]: any, i) => cut(p, (q) => { const s: any = [[-60, 1140]]; for (let k = 0; k <= 10; k++) s.push([-60 + k * 210, o + 420 + Math.sin(k * 0.9 + i * 2) * 60]); s.push([2040, 1140]); p.curve(s, q); }, c, -7));
  const sp = 0.5 - 0.4 * wave(t, 1, 0.25), A = 24 + 96 * sp, B = 24 + 96 * (1 - sp), SX = 700;
  // corong atas
  const body = (x0: any, x1: any, x2: any, x3: any, w0: number, w1: number, c: string) => cut(p, (q) => { const c2 = p.c; c2.beginPath(); c2.moveTo(x0[0] - w0, x0[1]); c2.bezierCurveTo(x1[0] - w0, x1[1], x2[0] - w1, x2[1], x3[0] - w1, x3[1]); c2.lineTo(x3[0] + w1, x3[1]); c2.bezierCurveTo(x2[0] + w1, x2[1], x1[0] + w0, x1[1], x0[0] + w0, x0[1]); c2.closePath(); p.pen(q); }, c);
  const LX = 400, RX = 1000;
  const fill = (x: number, k: number) => 905 - 130 * k;
  const jar = (x: number, lev: number, c: string) => { cut(p, (q) => p.rect(x - 150, 690, 300, 290, [20, 20, 60, 60], q), '#ffffff'); p.clip(() => { p.c.beginPath(); p.c.roundRect(x - 128, 712, 256, 246, [8, 8, 44, 44]); }, () => { p.rect(x - 130, 700, 260, 270, 0, '#e3f2f9'); const q: any = [[x - 140, 1000]]; for (let k = 0; k <= 14; k++) q.push([x - 140 + k * 20, lev + Math.sin(k * 0.9 + TAU * t * 3) * 6]); q.push([x + 140, 1000]); p.poly(q.map(([a, b]: any) => [a, b - 9]), al('#173a52', 0.15)); p.poly(q, c); }); };
  jar(LX, fill(LX, sp), '#ffcf33'); jar(RX, fill(RX, 1 - sp), '#ffb21f');
  body([SX - 90 + A * 0.2, 470], [SX - 130, 640], [LX, 480], [LX, fill(LX, sp) + 4], A * 0.55, A * 0.42, '#ffcf33'); body([SX + 90 - B * 0.2, 470], [SX + 130, 640], [RX, 480], [RX, fill(RX, 1 - sp) + 4], B * 0.55, B * 0.42, '#ffb21f');
  cut(p, (q) => p.rect(SX - 76, 210, 152, 290, 10, q), '#ffc42a'); for (let k = 0; k < 7; k++) { const u = fr(t * 4 + k / 7); p.rect(SX - 56 + (k * 37) % 104, 200 + u * 270, 9, 50, 5, al('#fff4c4', 0.85 * Math.sin(Math.PI * u))); }
  for (const [x, s] of [[LX, sp], [RX, 1 - sp]] as any) for (let k = 0; k < 4; k++) { const u = fr(t * 4 + k / 4); p.rect(x - 16 + (k * 23) % 30, 600 + u * 100, 7, 34, 4, al('#fff4c4', 0.8 * Math.sin(Math.PI * u) * s)); }
  // pembahagi berpusing
  p.at(SX, 512, (sp - 0.5) * 0.7, 1, () => { cut(p, (q) => p.poly([[0, -86], [66, 66], [-66, 66]], q), '#1f5f86'); p.circ(0, 26, 15, '#d6ecf6'); });
  cut(p, (q) => p.poly([[SX - 240, 40], [SX + 240, 40], [SX + 90, 240], [SX - 90, 240]], q), '#1f5f86'); cut(p, (q) => p.rect(SX - 264, 16, 528, 46, 14, q), '#2f7ba8', 6); p.rect(SX - 100, 224, 200, 26, 8, '#17496a');
  // awan titik nisbah
  for (let i = 0; i < 10; i++) { const on = i + 0.5 < (1 - sp) * 10; cut(p, (q) => p.circ(1340 + (i % 5) * 96, 800 + Math.floor(i / 5) * 96, 34, q), on ? '#ffb21f' : '#ffe48a', 5); }
};
export const U0833PaintRollout = () => <Cv draw={draw} />;
