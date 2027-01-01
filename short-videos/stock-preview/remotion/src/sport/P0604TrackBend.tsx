import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {cam, clamp, fr, G, mix, pl, seq, Sv} from './P0601StartCorral';

const C = cam({x: 6, y: 34, z: -30, yaw: 0.92, pitch: 0.5, f: 1120, cx: 960, cy: 470});
const L = 84.4, R0 = 36.5, LW = 2.6;
/** titik pada oval: s 0..1 keliling, d jarak dari tepi dalam */
const oval = (s: number, d: number): number[] => {
  const r = R0 + d, half = Math.PI * R0, per = 2 * L + 2 * half; let q = fr(s) * per;
  if (q < L) return [-L / 2 + q, -r];
  q -= L; if (q < half) { const a = -Math.PI / 2 + q / R0; return [L / 2 + Math.cos(a) * r, Math.sin(a) * r]; }
  q -= half; if (q < L) return [L / 2 - q, r];
  q -= L; const a = Math.PI / 2 + q / R0; return [-L / 2 + Math.cos(a) * r, Math.sin(a) * r];
};
const P = (s: number, d: number, y = 0) => { const [x, z] = oval(s, d); return C(x, y, z); };
const line = (d: number, a = 0, b = 1, n = 160) => seq(n + 1, (i) => P(a + ((b - a) * i) / n, d));
const band = (d0: number, d1: number) => pl(line(d0)) + pl(line(d1));
const LANES = seq(9, (i) => pl(line(i * LW))), BAND = band(0, 8 * LW), OUT = band(8 * LW, 8 * LW + 14), FIELD = pl(line(0));
const r = mulberry32(3), SEATS = seq(900, () => ({s: r(), d: 8 * LW + 16 + Math.floor(r() * 9) * 1.9, c: r()}));
/** Balapan lapan lorong: jalur cahaya mengejar sepanjang selekoh. */
export const P0604TrackBend: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#0f3b41">
      <defs><G id="o" a={[0, 0, 1, 1]} s={[[0, '#d9633f'], [1, '#a63c2b']]} /><G id="g" a={[0, 0, 1, 1]} s={[[0, '#3fa583'], [1, '#1f7566']]} /><G id="v" r a={[0.5, 0.5, 0.8]} s={[[0.45, '#041418', 0], [1, '#041418', 0.75]]} /></defs>
      <path d={OUT} fillRule="evenodd" fill="#175158" />
      {SEATS.map((a, i) => { const p = P(a.s, a.d, (a.d - 36) * 0.55); return <rect key={i} x={p[0]} y={p[1]} width={p[2] * 0.9} height={p[2] * 0.6} fill={a.c > 0.7 ? '#8fd6cc' : a.c > 0.4 ? '#2c7f83' : '#226a70'} />; })}
      <path d={BAND} fillRule="evenodd" fill="url(#o)" /><path d={FIELD} fill="url(#g)" />
      {seq(7, (i) => { const a = -60 + i * 17; return i % 2 ? <path key={i} d={pl([C(a, 0, -32), C(a + 17, 0, -32), C(a + 17, 0, 32), C(a, 0, 32)])} fill="#fff" opacity={Math.abs(a + 8) < 44 ? 0.07 : 0} /> : null; })}
      <path d={pl([C(-50, 0, -30), C(50, 0, -30), C(50, 0, 30), C(-50, 0, 30)])} fill="none" stroke="#dff5e8" strokeWidth={4} opacity={0.6} />
      <path d={pl([C(0, 0, -30), C(0, 0, 30)], false)} stroke="#dff5e8" strokeWidth={4} opacity={0.6} /><path d={pl(seq(40, (i) => C(Math.cos(i / 40 * TAU) * 9, 0, Math.sin(i / 40 * TAU) * 9)))} fill="none" stroke="#dff5e8" strokeWidth={4} opacity={0.6} />
      {LANES.map((d, i) => <path key={i} d={d} fill="none" stroke="#fff3e8" strokeWidth={i % 8 ? 2.6 : 5} />)}
      {seq(24, (m) => { const l = m % 8, st = fr(t + l * 0.055 + Math.floor(m / 8) / 3), n = 34; return seq(n, (i) => { const k = i / n, a = st - k * 0.12, p0 = P(a, l * LW + 0.5), p1 = P(a, (l + 1) * LW - 0.5), q0 = P(a - 0.0037, l * LW + 0.5), q1 = P(a - 0.0037, (l + 1) * LW - 0.5); return <path key={`${m}-${i}`} d={pl([p0, p1, q1, q0])} fill={mix('#fff6c9', l % 2 ? '#ffb03b' : '#5fe0d2', clamp(k * 1.6))} opacity={(1 - k) ** 1.5 * 0.9} />; }); })}
      {seq(8, (l) => { const a = P(0.155, l * LW + 0.1), b = P(0.155, (l + 1) * LW - 0.1), c = P(0.158, (l + 1) * LW - 0.1), d = P(0.158, l * LW + 0.1); return <path key={l} d={pl([a, b, c, d])} fill={l % 2 ? '#14262b' : '#fff'} />; })}
      <rect width={W} height={H} fill="url(#v)" />
      <ellipse cx={C(0, 0, 0)[0] + 60 * wave(t, 1)} cy={C(0, 0, 0)[1]} rx={500} ry={200} fill="#eafff0" opacity={0.05} />
    </Sv>
  );
};
