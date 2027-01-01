import {wave} from '../lib';
import {al, Cv, gate, mix, P, ss} from './U0801LoadSeesaw';
const draw = (p: P, t: number) => {
  p.bg('#ffe3d3', '#ffc7ad'); p.glow(960, 420, 900, '#fff6ef', 0.9); p.iso = [960, 620 + 0, 74];
  // 1 -> 8 -> 64 -> 1
  const a = gate(t, 0.06, 0.24, 0.8, 0.94), b = gate(t, 0.32, 0.54, 0.66, 0.84), S = 3.1, L: [number, () => void][] = [];
  p.shade(960, 850, 380 + 220 * b + 90 * a, 110 + 60 * b, 0.3, '#8c3a1c');
  for (let i = 0; i < 64; i++) { const g = [i & 1, (i >> 1) & 1, (i >> 2) & 1], h = [(i >> 3) & 1, (i >> 4) & 1, (i >> 5) & 1], e = S / 4, pos = [0, 1, 2].map((q) => -S / 2 + g[q] * (S / 2) + h[q] * e + (g[q] - 0.5) * a * 0.95 + (h[q] - 0.5) * b * 0.55), k = (i * 7) % 11 / 11, bob = wave(t, 2, k) * 0.05 * b, c = mix(mix('#14998f', '#1fb7a6', (g[0] + g[1] + g[2]) / 3), ['#ff8f66', '#1fb7a6', '#ffd2a6', '#0f7f7b'][(h[0] + h[1] * 2 + h[2] + g[0]) % 4], b * 0.85);
    const s = e * (1 - 0.04 * b); L.push([pos[0] + pos[1] + pos[2], () => { p.box(pos[0], pos[1], pos[2] + 1.9 + bob, s, s, s, c); if (b > 0.5 && h[2] === 1 && g[2] === 1) p.face('T', pos[0] + 0.14, pos[1] + 0.14, pos[2] + 1.9 + bob + s, () => p.a((b - 0.5) * 2, () => p.rect(0, 0, 0.47 * (0.5 + 0.5 * wave(t, 4, k)), 0.1, 0.05, al('#ffffff', 0.9)))); }]); }
  L.sort((x, y) => x[0] - y[0]).forEach((q) => q[1]());
  for (let k = 0; k < 4; k++) { const on = k === 0 ? 1 : k === 1 ? a : b; if (k < 3) { const x = 860 + k * 100; p.circ(x, 1000, 16, al('#0f7f7b', 0.2)); p.circ(x, 1000, 16 * on, '#0f7f7b'); } } void ss;
};
export const U0831CubeMultiply = () => <Cv draw={draw} />;
