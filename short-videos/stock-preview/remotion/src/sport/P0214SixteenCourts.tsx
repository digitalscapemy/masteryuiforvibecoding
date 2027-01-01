import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };

const PAL = [['#2e6fc4', '#1f559f'], ['#f08a4b', '#d86d2f'], ['#2a9d8f', '#1d7a6f'], ['#f2b53c', '#dd9c20']];
export const P0214SixteenCourts = () => {
  const t = useT();
  return <S bg="#14636b"><g transform="translate(960 540) rotate(-12) scale(1.08) translate(-1120 -720)"><rect x={-300} y={-300} width={2900} height={2100} fill="#17717a" />
    {arr(24, (q: number) => { const i = q % 8, j = Math.floor(q / 8), x = 40 + i * 275, y = 20 + j * 490, [c, k] = PAL[(i + j * 2) % 4], [s, u, d] = rally(t + i * 0.0625 + j * 0.125, 4 + ((i * 3 + j) % 2) * 2), h = flight(u, 2, 3.4), bx = x + 110 + d * s * 52, by = y + 232 + s * 182; return <g key={q}><rect x={x + 9} y={y + 9} width={220} height={464} fill="#0d4a51" opacity={0.5} /><rect x={x} y={y} width={220} height={464} fill={mix('#17717a', '#ffffff', 0.16)} /><rect x={x + 25} y={y + 24} width={170} height={416} fill={c} /><rect x={x + 25} y={y + 166} width={170} height={132} fill={k} /><path d={`M${x + 27} ${y + 26}h166v412h-166ZM${x + 25} ${y + 166}h170M${x + 25} ${y + 298}h170M${x + 110} ${y + 26}v140M${x + 110} ${y + 298}v140`} stroke="#fff" strokeWidth={4.5} fill="none" /><rect x={x + 12} y={y + 238} width={196} height={9} fill="#0b2f3a" opacity={0.3} /><rect x={x + 12} y={y + 229} width={196} height={6} fill="#fff" /><path d={arr(24, (m: number) => `M${x + 16 + m * 8} ${y + 229}v6`).join('')} stroke="#24424a" strokeWidth={1.4} /><circle cx={x + 12} cy={y + 232} r={6} fill="#0b2f3a" /><circle cx={x + 208} cy={y + 232} r={6} fill="#0b2f3a" />
      <circle cx={bx + 5 + h * 6} cy={by + 5 + h * 6} r={8} fill="#07222b" opacity={0.4} /><circle cx={bx} cy={by} r={9 + h * 1.6} fill="#f6ff5e" /><path d={holesD(bx, by, 9 + h * 1.6, t * TAU * 2, 0, 20, 0.15)} fill="#8a9421" />{i % 3 === 1 && <g transform={`translate(${x + 244} ${y + 60})`}><rect x={-12} y={-38} width={24} height={110} rx={6} fill="#f4efe2" /><path d="M-12 -8h24M-12 22h24M-12 50h24" stroke="#b9ae95" strokeWidth={3} /></g>}</g>; })}
    {arr(5, (i: number) => { const q = fr(t + i / 5), x = -300 + q * 2900; return <g key={i} transform={`translate(${x} ${500 * (i % 3) - 2})`}><ellipse cx={6} cy={6} rx={26} ry={9} fill="#0b2f3a" opacity={0.3} /><rect x={-26} y={-9} width={52} height={18} rx={8} fill={i % 2 ? '#fff7e0' : '#ffdf70'} /><rect x={4} y={-7} width={13} height={14} rx={3} fill="#35525a" /></g>; })}</g></S>;
};
