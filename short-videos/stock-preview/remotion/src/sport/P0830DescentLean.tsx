import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {arr, bike3, cam, clipP, Ctx, Cv, draw3, lerp, mod, poly, P2, P3, rnd} from './kit1720';

/** Komik dinamik: basikal condong tajam pada selekoh turun, pandangan depan. */
const YE = '#ffd60a', BK = '#101418', BL = '#1b66d1';
const draw = (c: Ctx, t: number) => {
  const bend = wave(t, 2, 0.17), cm = cam([0, 0, 110], 0.1 * bend, 0.12, 620, 760, 960 + 90 * bend, 640); c.fillStyle = YE; c.fillRect(0, 0, W, H);
  // garis laju
  c.save(); c.translate(960 + 260 * bend, 400); rnd(3, 90, (r, i) => { const a = (i / 90) * TAU + r() * 0.05, r0 = 260 + 160 * r() + 90 * wave(t, 10, r()), w = 0.008 + r() * 0.018; c.fillStyle = i % 3 ? '#ffffff' : BK; c.beginPath(); c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); c.lineTo(Math.cos(a - w) * 2000, Math.sin(a - w) * 2000); c.lineTo(Math.cos(a + w) * 2000, Math.sin(a + w) * 2000); c.fill(); }); c.restore();
  // tebing dan jalan melengkung ke belakang
  const X = (d: number): number => 0.00016 * d * d * bend, N = 34, G = 220, sc = mod(t * 24) * G, ed = (d: number, y: number, z = 0): P2 | null => { const q = clipP(cm, [[-d, X(d) + y, z], [-d - 1, X(d) + y, z], [-d - 1, X(d) + y + 1, z]], 30); return q[0] ?? null; };
  const strip = (y0: number, y1: number, z0: number, z1: number, col: string) => { for (let i = N - 1; i >= 0; i--) { const d = -430 + i * G, a = ed(d, y0, z0), b = ed(d, y1, z1), e = ed(d + G, y0, z0), f = ed(d + G, y1, z1); if (a && b && e && f) { poly(c, [a, b, f, e], col, col, 2); poly(c, [a, e], undefined, BK, 7, false); poly(c, [b, f], undefined, BK, 7, false); } } };
  strip(620, 700, 0, 620, '#3c7be0'); strip(-620, -4200, 0, -900, '#0d3f8f'); strip(-620, 620, 0, 0, '#4b535c');
  for (let i = N; i >= 0; i--) { const d = -430 + i * G - sc + G, a = ed(d, 630, 40), b = ed(d + 60, 660, 320); if (a && b) { c.strokeStyle = BK; c.lineWidth = 8 * Math.min(1, 620 / (d + 620)); c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); } { const q = [ed(d, -10), ed(d + 110, -10), ed(d + 110, 10), ed(d, 10)]; if (q.every(Boolean)) poly(c, q as P2[], '#fff'); } const p = ed(d, -560, 0), e = ed(d, -560, 120); if (p && e && d > -420) { const k = 620 / (d + 620); c.lineCap = 'butt'; c.strokeStyle = BK; c.lineWidth = 40 * k; c.beginPath(); c.moveTo(...p); c.lineTo(...e); c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 27 * k; c.stroke(); c.strokeStyle = '#e63946'; c.beginPath(); c.moveTo(lerp(p[0], e[0], 0.55), lerp(p[1], e[1], 0.55)); c.lineTo(lerp(p[0], e[0], 0.8), lerp(p[1], e[1], 0.8)); c.stroke(); } }
  // bayang + basikal
  const lean = -0.62 * bend, y = -40 * bend; poly(c, clipP(cm, [[-170, y - 20, 1], [230, y - 20, 1], [200, y + 210 * bend + 40, 1], [-140, y + 210 * bend + 40, 1]], 30), '#10141888');
  const s = bike3({x: -40, y, lean, h: 0.2 * bend, a: t * 360 * 12, k: 90, s: 1.15, c: {f: '#e63946', f2: '#fff', tire: BK, rim: '#e9edf2', sp: '#e9edf2', seat: BK, bar: BK, metal: '#dfe5ea'}, n: 14}); draw3(c, s, cm, {ink: BK, iw: 5, hi: 0.5});
  rnd(9, 26, (r, i) => { const q = mod(t * (8 + (i % 3)) + r()), a = cm([-40 - q * 500, y + (r() - 0.5) * 90 + bend * 120 * q, 10 + q * (1 - q) * 300 * r()]), w = (6 + r() * 15) * (1 - q); c.fillStyle = BK; c.beginPath(); c.arc(a[0], a[1], w + 3.5, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(a[0], a[1], w, 0, 7); c.fill(); });
};
export const P0830DescentLean: React.FC = () => { const t = useT(); return <AbsoluteFill><Cv draw={draw} /><svg viewBox="0 0 1920 1080" width={W} height={H} style={{position: 'absolute'}}><path d="M0 0H1920V1080H0ZM26 26V1054H1894V26Z" fill="#fff" fillRule="evenodd" /><path d="M26 26H1894V1054H26Z" fill="none" stroke={BK} strokeWidth={10} />{arr(7, (i) => arr(7 - i, (j) => <circle key={i + '-' + j} cx={60 + i * 34} cy={1022 - j * 34} r={12 - (i + j) * 1.3 + 1.2 * wave(t, 2, i * 0.1)} fill={BL} />))}</svg></AbsoluteFill>; };
