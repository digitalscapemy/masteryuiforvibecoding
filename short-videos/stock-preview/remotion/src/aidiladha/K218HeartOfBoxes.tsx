import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, P3, mixc, css, rgb, seg, mix, rotY, rotX} from '../ramadan/M201CompassConstruct';
import {lin, Pg, rad, Scene, shadow} from './K201ParcelFold';

/** Tiga ratus kotak 3D berkumpul membentuk hati yang berputar, kemudian bertaburan lagi. */
const CX = 1210, CY = 500, r = mulberry32(14), PTS: {h: P3; s: P3; c: number; sp: P3; d: number}[] = [];
for (let z = -1; z <= 1; z++) for (let j = 0; j < 13; j++) for (let i = 0; i < 15; i++) { const x = (i - 7) / 6, y = (6.6 - j) / 5.6, q = (x * x + y * y - 1) ** 3 - x * x * y ** 3; if (q > 0 || (z !== 0 && (x * x + y * y - 0.8) ** 3 - x * x * y ** 3 > -0.02)) continue; const a = r() * TAU, e = Math.acos(2 * r() - 1), R = 700 + r() * 620; PTS.push({h: [x * 330, -y * 310 + 30, z * 62], s: [Math.cos(a) * Math.sin(e) * R - 160, Math.cos(e) * R * 0.62, Math.sin(a) * Math.sin(e) * R * 0.55], c: r() < 0.3 ? 1 : r() < 0.35 ? 2 : 0, sp: [Math.round(r() * 2 - 1), Math.round(r() * 2 - 1) || 1, 0], d: r()}); }
const COL = [['#e3b27a', '#7e2f26'], ['#d9412f', '#fbe7cc'], ['#fff3df', '#d9412f']].map((c) => c.map(rgb));
const FC: [number[], P3][] = [[[0, 1, 2, 3], [0, 0, -1]], [[5, 4, 7, 6], [0, 0, 1]], [[4, 0, 3, 7], [-1, 0, 0]], [[1, 5, 6, 2], [1, 0, 0]], [[4, 5, 1, 0], [0, -1, 0]], [[3, 2, 6, 7], [0, 1, 0]]];
const V: P3[] = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
const st = (g: Ctx) => { g.fillStyle = rad(g, 1100, 420, 1300, '#fff8ea', '#f3e3c6', '#d9b98f'); g.fillRect(0, 0, W, H); shadow(g, CX, 975, 430, 44, 0.3, '110,60,20'); };
const dr = (g: Ctx, t: number) => {
  const beat = 1 + 0.035 * Math.max(0, wave(t, 6)) * (seg(t, 0.3, 0.38) - seg(t, 0.66, 0.74)), a = t * TAU;
  const bx = PTS.map((p) => {
    const k = seg(t, 0.04 + p.d * 0.12, 0.24 + p.d * 0.1) - seg(t, 0.72 + p.d * 0.1, 0.88 + p.d * 0.1), h = rotY([p.h[0] * beat, p.h[1] * beat, p.h[2] * beat], a), f: P3 = [p.s[0] + 40 * wave(t, 1, p.d), p.s[1] + 50 * wave(t, 1, p.d * 3), p.s[2]], sw = 160 * Math.sin(k * Math.PI);
    const P: P3 = [mix(f[0], h[0], k) + sw * Math.cos(p.d * TAU), mix(f[1], h[1], k) - sw * Math.sin(p.d * 9), mix(f[2], h[2], k)]; return {p, P, k, ry: a * (k > 0.999 ? 1 : 1) + (1 - k) * (p.d * TAU), rx: (1 - k) * (TAU * t * p.sp[1] + p.d * 5)};
  }).sort((q, w) => w.P[2] - q.P[2]);
  for (const b of bx) {
    const S = 24, vs = V.map((v) => { const q = rotY(rotX([v[0] * S, v[1] * S, v[2] * S], b.rx), b.ry), z = b.P[2] + q[2], f = 1500 / (1500 + z); return [CX + (b.P[0] + q[0]) * f, CY + (b.P[1] + q[1]) * f] as [number, number]; });
    for (const [ix, n] of FC) { const N = rotY(rotX(n, b.rx), b.ry); const q = ix.map((i) => vs[i]); if ((q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[1][1] - q[0][1]) * (q[2][0] - q[0][0]) <= 0) continue; const l = Math.max(0, N[0] * -0.45 + N[1] * -0.72 + N[2] * -0.52), c = COL[b.p.c], sh = (x: P3): string => { const m = mixc([Math.max(0, x[0] * 0.44), x[1] * 0.36, x[2] * 0.42], x, 0.25 + 0.85 * l); return css([Math.min(255, m[0]), Math.min(255, m[1]), Math.min(255, m[2])]); }; const L = (A: number[], B: number[], k: number) => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k] as [number, number];
      Pg(g, q, sh(c[0]), sh(c[0]), 0.8); Pg(g, [L(q[0], q[1], 0.42), L(q[0], q[1], 0.58), L(q[3], q[2], 0.58), L(q[3], q[2], 0.42)], sh(c[1])); if (Math.abs(n[1]) > 0.5) Pg(g, [L(q[0], q[3], 0.42), L(q[0], q[3], 0.58), L(q[1], q[2], 0.58), L(q[1], q[2], 0.42)], sh(c[1])); }
  }
};
export const K218HeartOfBoxes: React.FC = () => <Scene st={st} dr={dr} />;
