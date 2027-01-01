import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {al, arr, Ctx, Cv, lg, mod, poly, rnd, sh} from './kit1720';

/** Imbasan celah penamat: basikal diregang mengikut masa, garis merah menyapu. */
const LN: [number, number, string, number][] = [[300, 0.1, '#23c4d8', 1.06], [470, 0.3, '#f2f4f7', 0.86], [640, 0.22, '#e63946', 1.22], [810, 0.55, '#ffb703', 0.94]], TK = rnd(3, 120, (r) => r());
const bike = (c: Ctx, x: number, y: number, k: number, col: string, a: number) => { const s = 0.92; c.save(); c.translate(x, y); c.scale(s * k, s); const X = (v: number, yy: number) => v + 13 * Math.sin(yy * 0.05 + a) * 0.35; const ln = (p: [number, number][], w: number, q: string) => { c.strokeStyle = q; c.lineWidth = w; c.beginPath(); p.forEach(([u, v], i) => (i ? c.lineTo(X(u, v), v) : c.moveTo(X(u, v), v))); c.stroke(); }; c.lineCap = 'round'; c.lineJoin = 'round';
  for (const hx of [-119, 168]) { for (let i = 0; i < 18; i++) { const q = (i / 18) * TAU + a; const P = arr(9, (j) => { const r = (j / 8) * 88, e = q + (r / 88) * 0.75; return [hx + r * Math.cos(e), r * Math.sin(e)] as [number, number]; }); ln(P, 1.6, '#d8dee8aa'); } ln(arr(49, (i) => [hx + 94 * Math.cos((i / 48) * TAU), 94 * Math.sin((i / 48) * TAU)]), 9, '#10141b'); ln(arr(49, (i) => [hx + 84 * Math.cos((i / 48) * TAU), 84 * Math.sin((i / 48) * TAU)]), 7, sh(col, -0.3)); }
  const sg = (q: [number, number][]) => { return q.flatMap((v, i) => (i ? arr(5, (j) => [q[i - 1][0] + (v[0] - q[i - 1][0]) * ((j + 1) / 5), q[i - 1][1] + (v[1] - q[i - 1][1]) * ((j + 1) / 5)] as [number, number]) : [v])); };
  ln(sg([[-119, 0], [0, 20], [-41, -122], [-119, 0]]), 7, col); ln(sg([[0, 20], [126, -103], [118, -134], [-41, -122]]), 10, col); ln(sg([[126, -103], [158, -30], [168, 0]]), 8, col); ln(sg([[-41, -122], [-60, -180]]), 7, '#222834'); ln([[-92, -186], [-24, -186]], 11, '#10141b'); ln(sg([[116, -140], [146, -160], [168, -160], [180, -140], [166, -120], [142, -118]]), 8, '#222834'); ln(arr(25, (i) => [26 * Math.cos((i / 24) * TAU), 20 + 26 * Math.sin((i / 24) * TAU)]), 5, '#aab4c2'); ln(sg([[0, 20], [44 * Math.cos(a * 2), 20 + 44 * Math.sin(a * 2)]]), 7, '#aab4c2'); c.restore(); };
const draw = (c: Ctx, t: number) => {
  c.fillStyle = '#c9d2db'; c.fillRect(0, 0, W, H); c.fillStyle = lg(c, 0, 130, 0, 900, [[0, '#dbe2e9'], [0.5, '#c3ccd6'], [1, '#aeb8c4']]); c.fillRect(0, 130, W, 780);
  const P = 2600, sc = t * P; for (let i = 0; i < 130; i++) { const x = mod(i * 20 - sc, P) - 60; c.fillStyle = i % 2 ? '#ffffff22' : '#8c99a822'; c.fillRect(x, 130, 10 + TK[i % 120] * 12, 780); }
  for (const y of [216, 386, 556, 726, 896]) { c.fillStyle = '#ffffffaa'; c.fillRect(0, y, W, 5); }
  LN.forEach(([y, o, col, k], i) => { const x = mod(o * P - sc, P) - 340; for (const d of [-P / 2, 0, P / 2, P]) { const q = x + d - (x > 2200 ? P : 0); if (q > -500 && q < 2500) { c.fillStyle = '#3c475540'; c.fillRect(q - 230 * k, y + 92, 480 * k, 9); bike(c, q, y, k, col, t * TAU * 5 + i); } } });
  // jalur masa
  c.fillStyle = '#121922'; c.fillRect(0, 0, W, 130); c.fillRect(0, 912, W, 170); c.fillStyle = '#23c4d8'; c.fillRect(0, 126, W, 4); c.fillRect(0, 912, W, 4);
  for (let i = 0; i < 260; i++) { const x = mod(i * 10 - sc, P) - 60, b = i % 10 === 0; c.fillStyle = b ? '#f2f4f7' : '#5c6b7c'; c.fillRect(x, 916, b ? 3 : 2, b ? 46 : i % 5 ? 16 : 28); if (b) { c.fillRect(x, 92, 3, 34); } }
  LN.forEach(([, o, col], i) => { const x = mod(o * P - sc + 210, P) - 340 + 0; c.fillStyle = col; c.beginPath(); c.arc(x + 130, 1000, 15, 0, TAU); c.fill(); c.fillStyle = al(col, 0.35); c.fillRect(x + 150, 994, 170 - i * 22, 12); });
  for (let i = 0; i < 9; i++) { const x = mod(i * 290 - sc, P) - 80; c.fillStyle = '#2b3847'; c.fillRect(x, 30, 200, 44); c.fillStyle = '#23c4d8'; c.fillRect(x, 30, 200 * (0.5 + 0.4 * Math.sin(i * 2.1)), 44); }
  const lx = 1290 + 90 * wave(t, 1); c.fillStyle = lg(c, lx - 90, 0, lx + 90, 0, [[0, '#e6394600'], [0.5, '#e6394655'], [1, '#e6394600']]); c.fillRect(lx - 90, 130, 180, 782); c.fillStyle = '#e63946'; c.fillRect(lx - 2, 100, 4, 842); poly(c, [[lx - 18, 96], [lx + 18, 96], [lx, 126]], '#e63946');
  c.fillStyle = '#ffffff10'; for (let y = 130; y < 912; y += 6) c.fillRect(0, y, W, 2);
};
export const P0817PhotoFinishStrip: React.FC = () => <Cv draw={draw} />;
