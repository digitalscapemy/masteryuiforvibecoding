import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Cv, clamp, mod, put, sm, sprite, word} from './kit0104';
/** Bertih jagung melompat dari bawah dan menyusun 2028. */
const G = word({y: 300, h: 470, font: 'round', gap: 46}), Rn = mulberry32(77);
const K = G.flatMap((g) => g.pts(24).flatMap((p) => [-1, 0, 1].map((k) => ({x: p.x - Math.sin(p.a) * k * 36 + (Rn() - 0.5) * 12, y: p.y + Math.cos(p.a) * k * 36 + (Rn() - 0.5) * 12, v: Math.floor(Rn() * 5), d: Rn() * 0.16 + g.i * 0.035, rt: Rn() * 6, sx: (Rn() - 0.5) * 900, hi: 260 + Rn() * 420, s: 0.85 + Rn() * 0.35})))).sort((a, b) => a.y - b.y);
const pop = (v: number) => sprite('pop' + v, 76, 76, (c) => { const r = mulberry32(v * 9 + 1); c.translate(38, 38); const L = Array.from({length: 6}, (_, i) => ({a: (i / 6) * TAU + r() * 0.6, d: 10 + r() * 6, r: 11 + r() * 5}));
  for (const l of L) { c.fillStyle = '#d9a445'; c.beginPath(); c.arc(Math.cos(l.a) * l.d + 1, Math.sin(l.a) * l.d + 3, l.r + 1, 0, TAU); c.fill(); }
  for (const l of L) { const x = Math.cos(l.a) * l.d, y = Math.sin(l.a) * l.d, g = c.createRadialGradient(x - 4, y - 5, 1, x, y, l.r); g.addColorStop(0, '#fffef6'); g.addColorStop(0.65, '#fff1c9'); g.addColorStop(1, '#efc673'); c.fillStyle = g; c.beginPath(); c.arc(x, y, l.r, 0, TAU); c.fill(); }
  c.fillStyle = '#c67d24'; c.beginPath(); c.ellipse(2, 3, 5, 3.4, r() * 3, 0, TAU); c.fill(); });
const draw = (c: CanvasRenderingContext2D, t: number) => {
  for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#d4232b' : '#fff3df'; c.beginPath(); c.moveTo(i * 120, 0); c.lineTo(i * 120 + 120, 0); c.lineTo(i * 120 + 120, H); c.lineTo(i * 120, H); c.fill(); }
  const g = c.createRadialGradient(960, 520, 200, 960, 540, 1150); g.addColorStop(0, 'rgba(178,14,24,.94)'); g.addColorStop(0.62, 'rgba(160,10,20,.86)'); g.addColorStop(1, 'rgba(90,0,10,.45)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (const k of K) { const a = mod(t + 0.62), up = clamp((a - 0.1 - k.d) / 0.17), dn = clamp((a - 0.72 - k.d * 0.6) / 0.16); let x = k.x, y = k.y, s = k.s, r = k.rt + wave(t, 2, k.d * 6) * 0.1;
    if (up < 1) { const e = 1 - (1 - up) ** 2; x = 960 + k.sx * 0.5 + (k.x - 960 - k.sx * 0.5) * up; y = H + 60 + (k.y - H - 60) * e - Math.sin(up * Math.PI) * k.hi * 0.5; r += (1 - up) * 9; s *= up <= 0 ? 0 : 0.35 + 0.65 * sm(0, 0.35, up); }
    else if (dn > 0) { x += k.sx * 0.35 * dn; y += -Math.sin(Math.min(1, dn * 2) * Math.PI) * 60 + dn * dn * (H + 120 - k.y); r += dn * 7; } else { const b = clamp((a - 0.27 - k.d) / 0.06); s *= 1 + 0.22 * Math.sin(b * Math.PI); }
    if (y > H + 50) continue; put(c, pop(k.v), x + 5, y + 2, r, s); }
  const r = mulberry32(4); for (let i = 0; i < 90; i++) { const X = (i / 90) * W * 1.05 - 20, Y = H - 12 - r() * 44 - 26 * Math.sin((i / 90) * Math.PI), j = Math.max(0, wave(t, 3, r())) * 16; put(c, pop(i % 5), X, Y - j, r() * 6, 1.15); }
};
export const N0007PopcornBurst: React.FC = () => <Cv draw={draw} />;
