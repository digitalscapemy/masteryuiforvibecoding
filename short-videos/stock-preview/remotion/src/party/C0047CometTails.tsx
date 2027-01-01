import React from 'react';
import {H, mulberry32, TAU, W} from '../lib';
import {at, Cv, el, fillAll, grain, mix, mod, put, sh, sm, star} from './C0001TissueSquares';

/** Cebisan dengan ekor pita panjang melengkung dari sudut kanan atas, gouache. */
const C = ['#fff3dc', '#ff5a4f', '#ffbf3f', '#f7a1a8', '#8fe0d0'], r = mulberry32(471);
const A = Array.from({length: 20}, (_, i) => ({o: -760 + i * 88 + r() * 30, p: ((i * 0.618) % 1), b: 0.5 + r() * 0.7, w: 15 + r() * 19, c: C[i % 5], k: i % 3, wv: 16 + r() * 22, L: 0.24 + r() * 0.16}));
const pos = (o: (typeof A)[0], u: number, t: number) => { const x = W + 300 - u * (W + 900) - o.o * 0.28, y = -260 + o.o + u * 620 + o.b * 720 * u * u; const n = o.wv * Math.sin(u * 26 - TAU * t) * 1; return [x + n * 0.4, y + n]; };
export const C0047CometTails: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, '#0d5c63'); const q = mulberry32(5); for (let i = 0; i < 420; i++) { const x = q() * W, y = q() * H, a = -0.55 + q() * 0.2, l = 120 + q() * 300; k.strokeStyle = mix('#0d5c63', q() < 0.5 ? '#137a7f' : '#0a4a52', 1, 0.16); k.lineWidth = 14 + q() * 30; k.beginPath(); k.moveTo(x, y); k.lineTo(x - l * Math.cos(a), y - l * Math.sin(a)); k.stroke(); } for (let i = 0; i < 90; i++) { const s = 1.5 + q() * 3.5; el(k, q() * W, q() * H, s, s, 'rgba(255,243,220,.6)'); } grain(k, 0.1); });
  for (const o of A) { const u = mod(o.p + t) * 1.25, N = 46, P = Array.from({length: N + 1}, (_, i) => pos(o, u - o.L * (i / N) , t)), rib = (dx: number, dy: number, f: string, g: number) => { c.beginPath(); const E: number[][] = []; for (let i = 0; i < N; i++) { const [a, b] = [P[i], P[i + 1]], m = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = o.w * g * (1 - i / N) ** 0.75; const nx = -(b[1] - a[1]) / m, ny = (b[0] - a[0]) / m; c.lineTo(a[0] + nx * w + dx, a[1] + ny * w + dy); E.push([a[0] - nx * w + dx, a[1] - ny * w + dy]); } E.reverse().forEach((e) => c.lineTo(e[0], e[1])); c.closePath(); c.fillStyle = f; c.fill(); };
    rib(12, 16, 'rgba(3,40,45,.38)', 1); rib(0, 0, sh(o.c, -0.14), 1); rib(-2, -3, o.c, 0.62); rib(-3, -5, sh(o.c, 0.45), 0.16);
    const s = o.w * 2.5; at(c, P[0][0], P[0][1], o.p * 6 - TAU * t * 2, 1, () => { const d = (f: string, e: number) => { c.fillStyle = f; if (o.k === 0) { star(c, 5, s * e, s * 0.5 * e); c.fillStyle = f; c.fill(); } else if (o.k === 1) el(c, 0, 0, s * 0.72 * e, s * 0.72 * e, f); else c.fillRect(-s * 0.62 * e, -s * 0.62 * e, s * 1.24 * e, s * 1.24 * e); }; d(sh(o.c, -0.2), 1); d(sh(o.c, 0.12), 0.8); d(sh(o.c, 0.4), 0.34); }); }
  void sm;
}} />;
