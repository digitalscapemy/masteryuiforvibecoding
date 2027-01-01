import {TAU, wave} from '../lib';
import {al, Cv, fr, P, ss} from './U0801LoadSeesaw';
// Ukiran: garis arsir atas kertas sepia
const INK = '#3a2a1c', BL = '#2f5f86', PA = '#ecdcb9';
const hatch = (p: P, x: number, y: number, a: number, b: number, rot: number, n: number, k = 1) => p.at(x, y, rot, 1, () => p.clip(() => { p.c.beginPath(); p.c.ellipse(0, 0, a, b, 0, 0, TAU); }, () => { for (let i = 0; i < n; i++) { const v = i / n; p.line([[-a, -b + v * 2 * b], [a, -b + v * 2 * b + 6]], al(INK, 0.75), (0.6 + 3.4 * v) * k); } }));
const draw = (p: P, t: number) => {
  p.bg('#f2e5c6', PA); for (let i = 0; i < 74; i++) { const y = 20 + i * 15, q: any = []; for (let x = -40; x <= 1960; x += 50) q.push([x, y + Math.sin(x * 0.004 + i * 0.35 + TAU * t) * 9]); p.curve(q, null, al(BL, 0.1 + 0.16 * (1 - i / 74)), 2); }
  [[360, 250, 1], [1560, 190, 1.15], [1250, 900, 1.4], [250, 880, 1]].forEach(([x, y, s], k) => p.at(x + wave(t, 1, k * 0.3) * 30, y, 0, s, () => { const C: any = [[-120, 20, 44], [-60, -14, 62], [20, -26, 72], [96, 8, 52]]; p.rect(-160, 8, 306, 58, 29, PA); C.forEach(([a, b, r]: any) => p.circ(a, b, r, PA)); for (let i = 0; i < 9; i++) p.line([[-150 + i * 8, 62 - i * 9], [140 - i * 12, 62 - i * 9]], al(BL, 0.55 - i * 0.05), 3); C.forEach(([a, b, r]: any) => p.arc(a, b, r, Math.PI * 1.02, Math.PI * 1.8, BL, 4)); }));
  const Y = 480 + wave(t, 1) * 18, tilt = 0.05 * Math.exp(-(((fr(t) - 0.26) / 0.07) ** 2)) - 0.04 * Math.exp(-(((t - 0.72) / 0.07) ** 2));
  const run = 1 - ss(0.2, 0.3, t) + ss(0.64, 0.78, t); // putaran kipas ganti (kamiran disimpan integer melalui blur)
  p.at(960, Y, tilt, 1, () => {
    const arm = [0, 1, 2, 3, 4, 5].map((k) => { const a = (k / 6) * TAU + Math.PI / 6; return [Math.cos(a) * 520, Math.sin(a) * 200, k] as const; }).sort((a, b) => a[1] - b[1]);
    arm.forEach(([x, y, k]) => {
      p.line([[x * 0.2, y * 0.2], [x, y]], INK, 34); p.line([[x * 0.2, y * 0.2], [x, y]], PA, 26); for (let q = 0; q < 14; q++) { const u = 0.24 + q * 0.052; p.line([[x * u, y * u + 2], [x * u + 3, y * u + 12]], INK, 2.5); }
      p.rect(x - 34, y - 48, 68, 66, 12, PA, INK, 5); for (let q = 0; q < 8; q++) p.line([[x - 4 + q * 5, y - 42], [x - 4 + q * 5, y + 12]], al(INK, 0.3 + q * 0.09), 2.5);
      p.line([[x, y - 48], [x, y - 66]], INK, 10); const bad = k === 5, sp = bad ? run : 1, yy = y - 68;
      p.a(sp, () => { p.ell(x, yy, 176, 48, 0, al(BL, 0.12), al(INK, 0.5), 2.5); for (let q = 0; q < 3; q++) { const a = TAU * (t * 20 * (k % 2 ? 1 : -1) + q / 3); p.c.beginPath(); p.c.ellipse(x, yy, 168 - q * 34, 45 - q * 9, 0, a, a + 2.1); p.pen(null, al(INK, 0.7), 3.5); } });
      p.a(1 - sp, () => { const a = bad ? 0.5 + Math.sin(TAU * t * 2) * 0.03 : 0; [0, Math.PI].forEach((o) => { const ca = Math.cos(a + o), sa = Math.sin(a + o) * 0.27; p.poly([[x, yy - 5], [x + ca * 90 - 8, yy + sa * 90 - 18], [x + ca * 176, yy + sa * 176 - 4], [x + ca * 90, yy + sa * 90 + 12]], PA, INK, 4); for (let q = 1; q < 7; q++) p.line([[x + ca * q * 24, yy + sa * q * 24 - 6], [x + ca * q * 24 + 4, yy + sa * q * 24 + 8]], INK, 2); }); });
      p.circ(x, yy, 10, INK); if (bad) p.a(1 - sp, () => { for (let q = 0; q < 3; q++) { const u = fr(t * 4 + q / 3); p.circ(x + 20 + u * 26, yy - 30 - u * 90, 10 + u * 22, null, al('#a8452c', (1 - u) * 0.9), 4); } });
    });
    p.ell(0, 14, 190, 92, 0, PA, INK, 6); hatch(p, 0, 14, 187, 89, 0, 26); p.ell(0, -8, 168, 72, 0, PA, INK, 5); p.ell(-20, -24, 90, 34, 0, null, al(INK, 0.5), 3); p.ell(0, -12, 46, 20, 0, BL, INK, 4); p.ell(-10, -17, 16, 6, 0, PA);
    [-1, 1].forEach((s) => { p.line([[s * 90, 84], [s * 130, 190]], INK, 12); p.line([[s * 60, 192], [s * 210, 192]], INK, 14); }); p.circ(0, 124, 42, PA, INK, 6); hatch(p, 0, 124, 39, 39, 0.5, 12); p.circ(0, 124, 18, INK); p.circ(-6, 118, 6, PA);
    for (let k = 0; k < 6; k++) p.circ(-60 + k * 24, 34, 6, k === 5 && run < 0.5 ? '#a8452c' : BL, INK, 2.5);
  });
  p.grain(0.1, 300, 27);
};
export const U0827SpareRotor = () => <Cv draw={draw} />;
