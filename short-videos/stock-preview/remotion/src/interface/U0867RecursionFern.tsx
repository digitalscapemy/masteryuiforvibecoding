import {TAU, wave} from '../lib';
import {al, Cv, gate, mix, P} from './U0801LoadSeesaw';
// Pelepah rekursif: gulungan terbuka dari pangkal
const draw = (p: P, t: number) => {
  p.bg('#06130d', '#0a2117'); p.glow(1250, 480, 850, '#1f7a4b', 0.4); p.glow(1500, 200, 420, '#8fe388', 0.12); const c = p.c; let budget = 0;
  const frond = (x: number, y: number, a: number, L: number, k: number, depth: number, open: number, dir: number) => {
    const n = depth === 0 ? 34 : depth === 1 ? 15 : 7, st = L / n; let X = x, Y = y, A = a; const curl = (1 - open) * (depth === 0 ? 9 : 7) + 0.25; const pts: any = [[X, Y]];
    for (let i = 0; i < n; i++) { const u = i / n; A += dir * ((curl * u * u * 3) / n + 0.02 * wave(t, 1, u * 0.3 + depth * 0.2)); X += Math.cos(A) * st * (1 - u * 0.45); Y += Math.sin(A) * st * (1 - u * 0.45); pts.push([X, Y]);
      if (depth < 2 && i > (depth ? 0 : 3)) { const w = Math.sin(Math.PI * Math.min(1, u * 0.86 + 0.14)) ** 0.8 * (1 - u * 0.35), loc = Math.max(0, Math.min(1, open * 1.7 - u * 0.7)), LL = L * (depth ? 0.34 : 0.4) * w * (0.16 + 0.84 * loc); if (LL > 5) [-1, 1].forEach((s) => frond(X, Y, A + s * (0.35 + 0.72 * loc), LL, k, depth + 1, loc, -s)); } budget++; }
    const col = depth === 0 ? '#d6ffb8' : mix('#3fd07a', '#b6f58a', depth === 1 ? 0.6 : 0.15); p.curve(pts, null, al(col, depth === 0 ? 1 : depth === 1 ? 0.9 : 0.62), depth === 0 ? 7 : depth === 1 ? 3.4 : 2); void c;
  };
  const o = (d: number) => gate(t, 0.04 + d, 0.46 + d, 0.62 + d * 0.5, 0.97 + d * 0.1); frond(1240, 1090, -1.5, 1250, 0, 0, 0.12 + 0.88 * o(0), 1); frond(900, 1100, -1.95, 640, 1, 0, 0.1 + 0.9 * o(0.02), -1); frond(1620, 1100, -1.2, 560, 2, 0, 0.1 + 0.9 * o(0.03) , 1);
  for (let i = 0; i < 46; i++) { const u = (i * 0.618 + t) % 1, x = (i * 377) % 1920, y = 1080 - u * 1100; p.circ(x + Math.sin(TAU * (u * 2 + i * 0.1)) * 24, y, 2 + (i % 4), al('#d6ffb8', 0.5 * Math.sin(Math.PI * u))); } p.vig(0.45, '#020805');
};
export const U0867RecursionFern = () => <Cv draw={draw} />;
