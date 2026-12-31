import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU} from '../lib';
import {css, Ctx, Cv, mixc, P2, P3, poly, rgb} from './M201CompassConstruct';

/** Dataran tiang isometrik: tinggi ikut jarak bintang lapan, gelombang merambat keluar. */
const N = 33, S = 27, OX = 1140, OY = 560, HM = 108;
const TOP = ['#e9c99a', '#f5dcb4', '#fff3dc', '#e98a5b'].map(rgb), LF: P3 = rgb('#c98f5c'), RT: P3 = rgb('#8f5b46');
const dS = (x: number, y: number) => { const a = Math.max(Math.abs(x), Math.abs(y)), b = (Math.abs(x) + Math.abs(y)) / Math.SQRT2; return Math.min(a, b); };
const draw = (g: Ctx, t: number) => {
  const c0 = (N - 1) / 2, iso = (x: number, y: number, z: number): P2 => [OX + (x - y) * S * 0.866, OY + (x + y) * S * 0.5 - z];
  // bayang dasar
  const e = c0 + 0.6; g.save(); g.filter = 'blur(12px)'; poly(g, [iso(-e, -e, -130), iso(e, -e, -130), iso(e, e, -130), iso(-e, e, -130)].map(([x, y]) => [x + 26, y + 20] as P2), 'rgba(36,74,110,0.5)'); g.restore();
  for (let s = 0; s <= 2 * (N - 1); s++) for (let i = Math.max(0, s - N + 1); i <= Math.min(s, N - 1); i++) {
    const x = i - c0, y = s - i - c0, d = dS(x, y), k = 0.5 + 0.5 * Math.sin(TAU * (d / 8.2 - t * 2)), am = 0.42 + 0.58 * Math.exp(-((d / 11) ** 2));
    const z = HM * k * k * (3 - 2 * k) * am + (d < 0.6 ? 26 : 0), h = 0.47;
    const A = iso(x - h, y - h, z), B = iso(x + h, y - h, z), C = iso(x + h, y + h, z), D = iso(x - h, y + h, z), f = -120;
    const C0 = iso(x + h, y + h, f), D0 = iso(x - h, y + h, f), B0 = iso(x + h, y - h, f);
    const kk = z / HM, col = kk < 0.5 ? mixc(TOP[0], TOP[1], kk * 2) : mixc(TOP[1], TOP[2], kk * 2 - 1), ac = d < 0.6 || (Math.round(d * 2) / 2 === 11 && (Math.round(x) + Math.round(y)) % 2 === 0);
    const gl = g.createLinearGradient(0, D[1], 0, D[1] + 150); gl.addColorStop(0, css(mixc(LF, [255, 236, 206], 0.35 * kk + 0.1))); gl.addColorStop(1, css(mixc(LF, [70, 60, 96], 0.55)));
    const gr = g.createLinearGradient(0, C[1], 0, C[1] + 150); gr.addColorStop(0, css(mixc(RT, [220, 150, 120], 0.3 * kk + 0.08))); gr.addColorStop(1, css(mixc(RT, [40, 44, 90], 0.6)));
    poly(g, [D, C, C0, D0], gl); poly(g, [C, B, B0, C0], gr); poly(g, [A, B, C, D], css(ac ? TOP[3] : col), css(mixc(ac ? TOP[3] : col, [255, 255, 255], 0.6)), 1.4);
  }
};
export const M208IsoPillarsStar: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(160deg, #bfe3f2 0%, #8cc4df 52%, #5a9cc4 100%)'}}>
    <Cv draw={draw} />
    <AbsoluteFill style={{background: 'radial-gradient(circle at 16% 12%, rgba(255,250,232,0.65) 0%, rgba(255,250,232,0) 48%)'}} />
  </AbsoluteFill>
);
