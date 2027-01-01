import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {al, arr, bike3, cam, Ctx, Cv, mix, P2, P3, poly, rg} from './kit1720';

/** Wireframe 3D: basikal trek di atas penggelek pemanas badan, tiga gelendong berputar. */
const GR = '#39ff88';
const draw = (c: Ctx, t: number) => {
  c.fillStyle = '#050706'; c.fillRect(0, 0, W, H); c.fillStyle = rg(c, 960, 620, 900, [[0, '#0f2a1c'], [1, '#05070600']]); c.fillRect(0, 0, W, H);
  const cm = cam([30, 0, 120], 0.85 + 0.35 * wave(t, 1), 0.24, 1150, 1620, 960, 560), ln = (p: P3[], w: number, col: string, a = 1) => { const q = p.map(cm); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = al(col, a * 0.18); c.lineWidth = w * 3.6; c.beginPath(); q.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); c.stroke(); c.strokeStyle = al(col, a); c.lineWidth = w; c.stroke(); };
  for (let i = -9; i <= 9; i++) { const f = 1 - Math.abs(i) / 10; ln([[i * 90, -810, -62], [i * 90, 810, -62]], 1.1, '#2f7d54', 0.5 * f); ln([[-810, i * 90, -62], [810, i * 90, -62]], 1.1, '#2f7d54', 0.5 * f); }
  // rangka penggelek
  for (const y of [-120, 120]) { ln([[-260, y, -34], [250, y, -34]], 3, '#ffffff', 0.9); ln([[-260, y, -58], [250, y, -58]], 2, '#ffffff', 0.5); ln([[-260, y, -34], [-260, y, -58]], 2, '#ffffff', 0.7); ln([[250, y, -34], [250, y, -58]], 2, '#ffffff', 0.7); } for (const x of [-260, 250]) ln([[x, -120, -46], [x, 120, -46]], 2.4, '#ffffff', 0.7);
  const dr = 36, D = [[-112 - 62, -26], [-112 + 62, -26], [164 + 6, -36]] as const, SPN = 14;
  D.forEach(([x, z]) => { const a0 = -t * TAU * (SPN * 2); for (const y of [-112, 112]) ln(arr(25, (i) => [x + dr * Math.cos((i / 24) * TAU), y, z + dr * Math.sin((i / 24) * TAU)] as P3), 2.2, GR, 0.95); for (let i = 0; i < 8; i++) { const a = a0 + (i / 8) * TAU; ln([[x + dr * Math.cos(a), -112, z + dr * Math.sin(a)], [x + dr * Math.cos(a), 112, z + dr * Math.sin(a)]], i % 4 ? 1.2 : 2.4, GR, i % 4 ? 0.45 : 0.95); } });
  ln([[-50, -118, -26 + 30], [170, -118, -36 + 30]], 1.6, '#ffffff', 0.55); ln([[-50, -118, -26 - 30], [170, -118, -36 - 30]], 1.6, '#ffffff', 0.55);
  const wob = 6 * wave(t, 2), segs = bike3({x: 0, y: wob, z: 0, lean: -0.03 * wave(t, 2, 0.1), kind: 'track', a: t * 360 * SPN, k: t * 360 * 5, n: 16, c: {f: '#ffffff', f2: GR, tire: '#ffffff', rim: GR, sp: GR, seat: GR, bar: '#ffffff', metal: '#ffffff'}});
  segs.forEach((s) => { const z = s.p.map(cm).reduce((a, b) => a + b[3], 0) / s.p.length, f = Math.min(1, Math.max(0.35, 1 - (z - 950) / 700)); ln(s.p, s.w > 5 ? 2.6 : 1.1, mix(s.c, '#0f2a1c', 1 - f), s.w > 5 ? 1 : 0.55); });
  for (const e of segs) for (const p of [e.p[0], e.p[e.p.length - 1]]) { if (e.w < 5) continue; const q = cm(p); c.fillStyle = '#eafff3'; c.beginPath(); c.arc(q[0], q[1], 3.4, 0, TAU); c.fill(); }
  // gelombang tenaga
  for (let k = 0; k < 3; k++) { const q = (t * 2 + k / 3) % 1; ln(arr(61, (i) => [(330 + q * 420) * Math.cos((i / 60) * TAU), (330 + q * 420) * Math.sin((i / 60) * TAU), -62] as P3), 2, GR, 0.6 * (1 - q)); }
  const bars = arr(26, (i) => 0.35 + 0.3 * Math.sin(TAU * (t * 3 + i / 9)) * Math.sin(TAU * (t * 2 + i / 15)) + 0.2); bars.forEach((v, i) => { const x = 110 + i * 15; poly(c, [[x, 980], [x + 8, 980], [x + 8, 980 - v * 120], [x, 980 - v * 120]] as P2[], al(i > 20 ? '#ffffff' : GR, 0.85)); });
};
export const P0888RollerWarmup: React.FC = () => <Cv draw={draw} />;
