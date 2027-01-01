import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, TAU} from '../lib';
import {al, cl, Ctx, Cv, mix, mod} from './kit1720';

/** Mozek lantai dataran: kepingan jubin tersusun membentuk roda besar, kilauan merebak ikut gelang. */
type Tl = {x: number; y: number; a: number; w: number; h: number; c: string; r: number; th: number; s: number};
const TL: Tl[] = (() => { const o: Tl[] = [], R = mulberry32(7), B = ['#123f7a', '#1d5fa8', '#0f3566'], WH = ['#f7f3e8', '#e9e4d6', '#fffdf6'], GO = ['#e9b64a', '#d79a2c', '#f7d27c'], SK = ['#8fc6dc', '#b5dfe9', '#6fb0cf'], pk = (p: string[]) => p[Math.floor(R() * p.length)];
  for (let r = 22; r < 1130; r += 21) { const n = Math.max(6, Math.round((TAU * r) / 23)), off = R() * 6; for (let i = 0; i < n; i++) { const th = (i / n) * TAU + off, x = 960 + r * Math.cos(th), y = 540 + r * Math.sin(th); if (x < -14 || x > 1934 || y < -14 || y > 1094) continue; let p = WH; const q = mod(th, TAU), sp = Math.abs(Math.sin(q * 8)) * r / 8; if (r < 40) p = GO; else if (r < 84) p = B; else if (r < 104) p = GO; else if (r < 372) { const tt = mod(q * 16 / TAU); p = sp < 11 ? B : tt > 0.18 && tt < 0.82 && r > 250 && Math.abs(tt - 0.5) < (r - 240) / 330 ? SK : WH; } else if (r < 392) p = GO; else if (r < 462) p = mod(Math.floor(q * 36 / TAU), 2) && r > 430 ? SK : B; else if (r < 482) p = GO; else { const z = mod(r - 482, 168); p = z < 21 ? SK : Math.abs(z - 94) < 52 - Math.abs(mod(q * 24 / TAU) - 0.5) * 104 ? (Math.abs(z - 94) < 24 - Math.abs(mod(q * 24 / TAU) - 0.5) * 60 ? GO : B) : WH; } o.push({x, y, a: th + (R() - 0.5) * 0.12, w: 18 + R() * 1.6, h: Math.min(21, (TAU * r) / n - 2.6), c: pk(p), r, th: q, s: R()}); } } return o; })();
const draw = (c: Ctx, t: number) => {
  c.fillStyle = '#b9b2a4'; c.fillRect(0, 0, 1920, 1080);
  for (const q of TL) { const w1 = mod(q.r / 420 - t * 3), g = Math.exp(-(((Math.min(w1, 1 - w1)) / 0.1) ** 2)) * (0.5 + 0.5 * q.s), d = mod(q.th / TAU - t), e = Math.exp(-((Math.min(d, 1 - d) / 0.045) ** 2)) * (q.r < 372 ? 0.5 : 0), k = cl(g * 0.62 + e); c.save(); c.translate(q.x, q.y); c.rotate(q.a); c.fillStyle = '#8f8878'; c.fillRect(-q.w / 2 + 1.5, -q.h / 2 + 1.5, q.w, q.h); c.fillStyle = mix(mix(q.c, '#000000', 0.06 * (1 - q.s)), '#fff8dc', k * 0.72); c.fillRect(-q.w / 2, -q.h / 2, q.w, q.h); c.fillStyle = al('#ffffff', 0.16 + 0.6 * k); c.fillRect(-q.w / 2 + 2, -q.h / 2 + 2, q.w * 0.5, 2.6); c.restore(); }
  const v = c.createRadialGradient(960, 540, 500, 960, 540, 1150); v.addColorStop(0, 'rgba(20,30,60,0)'); v.addColorStop(1, 'rgba(20,30,60,0.42)'); c.fillStyle = v; c.fillRect(0, 0, 1920, 1080);
};
export const P0978TileMosaicWheel: React.FC = () => <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
