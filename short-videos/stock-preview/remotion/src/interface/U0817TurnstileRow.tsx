import {TAU} from '../lib';
import {al, Cv, fr, lp, P, sh, ss} from './U0801LoadSeesaw';
// Lorong i dibuka mengikut giliran; kotak tiket melalui
const draw = (p: P, t: number) => {
  p.bg('#e8ecef', '#cfd6dc'); p.iso = [760, 420, 92];
  const tile = (x: number, y: number, c: string) => p.poly([p.i(x, y), p.i(x + 1, y), p.i(x + 1, y + 1), p.i(x, y + 1)], c);
  for (let x = -6; x < 12; x++) for (let y = -5; y < 11; y++) tile(x, y, (x + y) % 2 ? '#d9dfe4' : '#e6ebef');
  for (let x = -6; x < 12; x++) { tile(x, 5, '#f4c531'); for (let k = 0; k < 9; k++) { const q = p.i(x + 0.2 + (k % 3) * 0.3, 5.2 + Math.floor(k / 3) * 0.3); p.ell(q[0], q[1], 9, 5, 0, '#d9a514'); } }
  const n = 6, open = (i: number) => { const d = Math.abs(i - 2.5) / 2.5; return d < 0.3 ? 1 : ss(0.05 + d * 0.22, 0.13 + d * 0.22, t) * (1 - ss(0.9 - d * 0.2, 0.97 - d * 0.2, t)); };
  const items: [number, () => void][] = [];
  for (let i = 0; i <= n; i++) items.push([i * 1.7 - 2.2 + 2, () => { const x = i * 1.7 - 2.2; p.poly([p.i(x + 0.1, 1.6), p.i(x + 0.75, 1.6), p.i(x + 0.75, 4.3), p.i(x + 0.1, 4.3)], al('#3c4854', 0.2)); p.box(x, 1.5, 0, 0.5, 2.6, 1.05, '#8f9ba6'); p.box(x - 0.03, 1.47, 1.05, 0.56, 2.66, 0.1, '#323c46'); p.face('T', x + 0.08, 3.2, 1.16, () => p.rect(0, 0, 0.34, 0.5, 0.08, '#48c7e8')); if (i < n) { const o = open(i); p.face('L', x + 0.06, 4.1, 0.55, () => { p.rect(0, 0, 0.38, 0.3, 0.06, '#1f262d'); p.circ(0.19, 0.15, 0.1, o > 0.5 ? '#37d67a' : '#ef4f4f'); }); } }]);
  for (let i = 0; i < n; i++) {
    const x = i * 1.7 - 2.2, o = open(i), ph = i * 0.137;
    for (let k = 0; k < 2; k++) { const u = fr(t * 3 + ph + k / 2), y = lp(-3.4, 9.5, u); // kotak
      const vis = o * ss(0, 0.06, u) * (1 - ss(0.9, 1, u)); items.push([x + y * 0 + (y < 1.5 ? -4 : y > 4.2 ? 30 : x * 0 + x + 2.9), () => p.a(vis, () => { const hop = Math.abs(Math.sin(u * TAU * 4)) * 0.12; const q = p.i(x + 1.1, y + 0.3); p.shade(q[0], q[1], 50, 26, 0.35); p.box(x + 0.82, y, hop, 0.56, 0.56, 0.62, ['#f4c531', '#ef7b45', '#4aa8d8'][(i + k) % 3]); p.face('T', x + 0.94, y + 0.22, hop + 0.625, () => p.rect(0, 0, 0.32, 0.12, 0.03, al('#fff', 0.8))); })]); }
    items.push([x + 2.85, () => { const a0 = o * fr(t * 6 + ph * 2) * TAU / 3; const h = p.i(x + 0.5, 2.8, 0.82); for (let k = 0; k < 3; k++) { const a = a0 + (k / 3) * TAU, e = p.i(x + 0.5 + 0.34 + Math.cos(a) * 0.34 + 0.25, 2.8 + Math.sin(a) * 0.55, 0.82 + Math.sin(a) * 0.3); p.line([h, e], '#5a6570', 13); p.line([h, e], '#e9eef2', 6); } p.circ(h[0], h[1], 15, '#323c46'); }]);
  }
  items.sort((a, b) => a[0] - b[0]).forEach((q) => q[1]()); p.vig(0.14, '#1d2833'); void sh;
};
export const U0817TurnstileRow = () => <Cv draw={draw} />;
