import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, P2, mix, pol} from '../ramadan/M201CompassConstruct';
import {at, E, glow, lin, P, Pg, R, Scene} from './K201ParcelFold';

/** Gouache siang: meja panjang bawah kanopi, beg agihan terisi beralun dari depan ke belakang. */
const VX = 1180, VY = 500, p = (x: number, y: number, z: number): P2 => [VX + (x * 760) / z, VY + (y * 760) / z];
const st = (g: Ctx) => {
  g.fillStyle = lin(g, 0, 0, 0, 520, '#5fb0d8', '#a9d9e6', '#f0f3df'); g.fillRect(0, 0, W, 540); const r = mulberry32(12); const blot = (x: number, y: number, w: number, h: number, c: string) => { for (let i = 0; i < 16; i++) E(g, x + (r() - 0.5) * w, y + (r() - 0.5) * h, w * (0.12 + r() * 0.16), h * (0.24 + r() * 0.22), c); };
  blot(420, 170, 420, 90, 'rgba(255,255,255,0.75)'); blot(170, 330, 300, 60, 'rgba(255,255,255,0.6)'); blot(760, 330, 260, 50, 'rgba(255,255,255,0.55)');
  g.fillStyle = '#7fae6c'; for (let i = 0; i < 60; i++) E(g, i * 34, 506 - (i % 5) * 6, 36, 24 + (i % 4) * 8, ['#6d9f63', '#84b372', '#5c8f5b'][i % 3]);
  at(g, 420, 505, () => { P(g, 'M-190 0V-86H190V0Z', '#fbf3e2'); P(g, 'M-96 -86C-110 -170 -40 -206 0 -240C40 -206 110 -170 96 -86Z', '#3f9b8c'); P(g, 'M20 -86C70 -120 66 -170 0 -240C40 -206 110 -170 96 -86Z', '#2f7f74'); P(g, 'M0 -240V-272', null, '#d9a441', 6); E(g, 6, -282, 13, 13, null, '#d9a441', 5, 0, 0.6, 5); for (const x of [-236, 236]) { R(g, x - 15, -230, 30, 230, 2, '#f3e6cc'); R(g, x - 22, -170, 44, 12, 3, '#dcc9a4'); P(g, `M${x - 18} -230L${x} -290L${x + 18} -230Z`, '#3f9b8c'); } for (let i = -4; i < 5; i++) P(g, `M${i * 40 - 11} 0V-34C${i * 40 - 11} -56 ${i * 40 + 11} -56 ${i * 40 + 11} -34V0Z`, '#c5b48e'); });
  g.fillStyle = lin(g, 0, 505, 0, H, '#a8cf7e', '#7bb35f', '#4d8a4a'); g.fillRect(0, 505, W, 600); for (let i = 0; i < 1500; i++) { const y = 512 + r() ** 1.5 * 568, s = (y - 480) / 600; P(g, `M${r() * W} ${y}l${(r() - 0.5) * 8} ${-26 * s - 3}`, null, r() > 0.5 ? 'rgba(240,250,180,0.3)' : 'rgba(30,90,50,0.28)', 1.5 + 4 * s, false); }
  Pg(g, [p(-1.6, 0.86, 1.2), p(2.4, 0.86, 1.2), p(2.4, 0.86, 9), p(-1.6, 0.86, 9)], 'rgba(30,80,60,0.34)');
};
const bag = (g: Ctx, k: number, i: number, sc: number, sw: number) => at(g, 0, 0, () => {
  const c = [['#f8eedb', '#d9c7a4'], ['#e8c48e', '#c0935a'], ['#fff8ea', '#dcd0b6']][i % 3]; E(g, 10, 4, 66, 12, 'rgba(40,60,70,0.3)'); at(g, 0, 0, () => {
    if (k > 0.05) { at(g, 0, -100, () => { P(g, 'M-34 14C-46 -40 -24 -64 -16 -70C-4 -44 -6 -10 -8 14Z', '#4e9b57'); P(g, 'M-10 14C-4 -36 10 -66 22 -72C28 -46 20 -10 12 14Z', '#6cb768'); R(g, 6, -34, 32, 50, 8, '#e2563f'); E(g, -14, -8, 22, 20, '#f3b63f'); }, 0, 1, k); }
    P(g, 'M-54 0L-48 -112H48L54 0Z', c[0]); P(g, 'M22 0L20 -112H48L54 0Z', c[1]); P(g, 'M-48 -112L-38 -104L-28 -112L-18 -104L-8 -112L2 -104L12 -112L22 -104L32 -112L42 -104L48 -112', null, c[1], 5); at(g, -14, -52, () => { i % 2 ? P(g, 'M0 18C-28 -2 -18 -24 0 -12C18 -24 28 -2 0 18Z', '#d9553f') : P(g, 'M0 20C-16 4 -14 -14 0 -24C14 -14 16 4 0 20Z', '#3f9b8c'); });
  }, sw, 1, 0.8 + 0.2 * k);
}, 0, sc);
const dr = (g: Ctx, t: number) => {
  const Z = [7.4, 6.2, 5.2, 4.35, 3.65, 3.05, 2.55, 2.12, 1.76, 1.46], TX = [-0.72, 0.5], TY = 0.42;
  // tiang belakang ke depan
  const cz = [8, 6.4, 5, 3.9, 3, 2.3, 1.72, 1.22]; for (const z of cz) for (const x of [-1.35, 1.5]) { const [a, b] = p(x, 0.86, z), [c, d] = p(x, -0.72, z), w = 26 / z; Pg(g, [[a - w, b], [a + w, b], [c + w, d], [c - w, d]], '#fff8ea'); Pg(g, [[a, b], [a + w, b], [c + w, d], [c, d]], '#cbd7cf'); }
  Pg(g, [p(TX[0] + 0.05, 0.86, 8), p(TX[1] - 0.05, 0.86, 8), p(TX[1] - 0.05, 0.86, 1.3), p(TX[0] + 0.05, 0.86, 1.3)], 'rgba(30,70,60,0.3)'); Pg(g, [p(TX[0], TY, 8), p(TX[1], TY, 8), p(TX[1], TY, 1.2), p(TX[0], TY, 1.2)], lin(g, 0, p(0, TY, 8)[1], 0, H, '#dfeee8', '#ffffff')); 
  { const n = 9, w = (TX[1] - TX[0]) / n; for (let i = 0; i < n; i++) { const x0 = TX[0] + i * w, s = 0.012 * wave(t, 1, i / 6), a = p(x0, TY, 1.2), b = p(x0 + w, TY, 1.2), c = p(x0 + w + s, TY + 0.3, 1.2), d = p(x0 + s, TY + 0.3, 1.2), m = p(x0 + w / 2 + s, TY + 0.38, 1.2); P(g, `M${a}L${b}L${c}Q${m} ${d}Z`, lin(g, a[0], 0, b[0], 0, '#cfe3dc', '#ffffff', '#c4dbd4'), null, 0, false); P(g, `M${c}Q${m} ${d}`, null, '#3f9b8c', 9, false); } }
  Z.forEach((z, i) => { for (const [j, x] of [[0, 0.22], [1, -0.4]] as const) { const k = 0.5 - 0.5 * Math.cos(TAU * Math.min(1, Math.max(0, ((t - i * 0.045 - j * 0.02 + 1) % 1) / 0.82))), q = Math.min(1, k * 1.7), [a, b] = p(x, TY, z), sc = 760 / z / 330; at(g, a, b, () => bag(g, q, i + j, sc, 0.02 * wave(t, 2, i / 7))); } });
  // kanopi
  for (let i = 0; i < 12; i++) { const z0 = 1.05 * 1.19 ** i, z1 = z0 * 1.19, c = i % 2 ? '#fffaf0' : '#2f8fc0', f = Math.min(1, i / 14), w0 = 0.03 * wave(t, 1, i / 8), w1 = 0.03 * wave(t, 1, (i + 1) / 8); void f; for (const [s, xe] of [[0, -1.5], [1, 1.65]] as const) { Pg(g, [p(0.08, -1.05 + w0, z0), p(0.08, -1.05 + w1, z1), p(xe, -0.7 + w1, z1), p(xe, -0.7 + w0, z0)], c); if (s) Pg(g, [p(0.08, -1.05 + w0, z0), p(0.08, -1.05 + w1, z1), p(xe, -0.7 + w1, z1), p(xe, -0.7 + w0, z0)], 'rgba(20,60,90,0.16)'); const m = Math.sqrt(z0 * z1), [ax, ay] = p(xe, -0.7 + w0, z0), [bx, by] = p(xe, -0.7 + w1, z1), [mx, my] = p(xe, -0.54 + 0.05 * wave(t, 2, i / 5), m); P(g, `M${ax} ${ay}Q${mx} ${my} ${bx} ${by}Z`, c, 'rgba(20,60,90,0.3)', 2, false); } }
  glow(g, VX, VY - 40, 420, '255,252,225', 0.4);
};
export const K224TentTableRow: React.FC = () => <Scene st={st} dr={dr} grain={0.12} />;
