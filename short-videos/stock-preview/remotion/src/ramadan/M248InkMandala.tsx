import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU} from '../lib';
import {clamp, mixc, P3, Px, smooth} from './M201CompassConstruct';

/** Dakwat dalam air: medan herotan sinus dilipat simetri lapan, mekar dan menguncup. */
const SEC = TAU / 8, CX = 960, CY = 540;
const f = (px: number, py: number, t: number, o: Float32Array) => {
  const dx = (px - CX) / 330, dy = (py - CY) / 330, r = Math.hypot(dx, dy); let th = Math.atan2(dy, dx) + 0.12 * Math.sin(TAU * t) * r; th = Math.abs((((th + SEC / 2) % SEC) + SEC) % SEC - SEC / 2);
  const T = TAU * t; let x = r * Math.cos(th) * 2.1, y = r * Math.sin(th) * 2.1; const x0 = x;
  // y -> genap pada paksi cermin supaya licin
  for (let i = 1; i < 6; i++) { const a = 0.62 / i, X = x + a * Math.cos(i * 1.7 * y) * Math.sin(i * 1.3 * x - T + i * 0.7), Y = y + a * Math.sin(i * 2.1 * y) * Math.cos(i * 1.5 * x + T * (i % 2 ? 1 : -1) + i); x = X; y = Y; }
  const br = 1.38 + 0.16 * Math.sin(T + 0.6), rr = r + 0.2 * Math.sin(2.2 * x + 0.6) * Math.cos(2.4 * y) + 0.05 * Math.sin(7 * x + 5 * Math.cos(3 * y)), body = smooth((br - rr) / 0.5), fil = 0.5 + 0.5 * Math.sin(5.2 * x + 3.1 * Math.cos(2.6 * y) - T), fi2 = 0.5 + 0.5 * Math.sin(9 * x - 4 * Math.cos(4 * y) + T);
  const den = body * (0.18 + 0.62 * fil ** 1.7 + 0.24 * fi2 * fil), pk = clamp(smooth((br + 0.22 - rr) / 0.42) - body * 0.35) * (0.35 + 0.65 * fi2), core = Math.exp(-((r / 0.2) ** 2));
  let c: P3 = mixc([252, 252, 253], [228, 236, 246], clamp(r * 0.36)); c = mixc(c, [247, 128, 176], pk * 0.62); c = mixc(c, [92, 110, 214], clamp(den * 1.25) * 0.85); c = mixc(c, [18, 22, 74], smooth((den - 0.3) / 0.58)); c = mixc(c, [255, 214, 150], core * 0.8);
  void x0; o[0] = c[0]; o[1] = c[1]; o[2] = c[2];
};
export const M248InkMandala: React.FC = () => <AbsoluteFill><Px f={f} res={1.25} /></AbsoluteFill>;
