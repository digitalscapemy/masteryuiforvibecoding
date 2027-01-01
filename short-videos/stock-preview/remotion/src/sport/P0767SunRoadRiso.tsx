import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, lerp, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(1041), GR = seq(1000, () => [r() * W, r() * H, r()]), O = '#ff6b2c', B = '#2747b8', P = '#fbf3e1';
// jalan berliku: u 0 (jauh) -> 1 (dekat)
const RD = (u: number, e: number): [number, number] => { const k = Math.pow(u, 1.9), w = 9 + k * 430; return [960 + 300 * Math.sin(u * 9.2) * (0.12 + 0.8 * k) + e * w, 560 + k * 560]; };
/** Jalan berliku menuju matahari bertitik; risograf dua warna. */
export const P0767SunRoadRiso: React.FC = () => {
  const t = useT(), E = (e: number, n = 60) => seq(n + 1, (i) => RD(i / n, e)), pu = 1 + 0.045 * wave(t, 2);
  const dots = seq(17, (j) => seq(31, (i) => { const a = (i / 31) * TAU + (j % 2) * 0.1, d = j * 19 + 4; return [Math.cos(a) * d, Math.sin(a) * d, d]; })).flat();
  const hill = (y: number, a: number, p: number) => sm(seq(12, (i) => [i * 184 - 50, y - a * Math.sin(i * 0.9 + p)])) + 'V1120H-50Z';
  return (
    <Sv bg={P}>
      <defs><pattern id="a" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx={7} cy={7} r={4.1} fill={B} /></pattern><pattern id="b" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><circle cx={7} cy={7} r={3} fill={O} /></pattern><pattern id="l" width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={6} height={12} fill={B} /></pattern></defs>
      {/* sinar titik */}<g transform={`translate(960 430)`}>{seq(20, (i) => seq(9, (k) => { const u = fr((k + t * 3) / 9), a = (i / 20) * TAU, d = 350 + u * 760; return <circle key={`${i}${k}`} cx={Math.cos(a) * d} cy={Math.sin(a) * d} r={4 + 11 * u} fill={O} opacity={0.55 * Math.min(1, (1 - u) * 3, u * 6)} />; }))}
        <circle r={322 * pu} fill={O} /><g transform={`rotate(${(360 / 31) * 2 * t}) scale(${pu})`}>{dots.map(([x, y, d], i) => <circle key={i} cx={x} cy={y} r={1.5 + (d / 330) * 7.5 * (0.8 + 0.3 * Math.sin(TAU * (d / 190 - 2 * t)))} fill={P} opacity={0.92} />)}</g><circle cx={-7} cy={6} r={322 * pu} fill="none" stroke={B} strokeWidth={5} opacity={0.75} /></g>
      <path d={hill(620, 74, 0.4)} fill="url(#a)" /><path d={hill(620, 74, 0.4)} fill="none" stroke={B} strokeWidth={7} /><path d={hill(730, 64, 2.3)} fill={P} /><path d={hill(730, 64, 2.3)} fill="url(#l)" /><path d={hill(730, 64, 2.3)} fill="none" stroke={B} strokeWidth={7} /><path d={hill(850, 54, 4)} fill={B} />
      {/* jalan */}
      <path d={sm(E(-1)) + 'L' + sm(E(1).reverse()).slice(1) + 'Z'} fill={P} /><path d={sm(E(-1)) + 'L' + sm(E(1).reverse()).slice(1) + 'Z'} fill="url(#b)" opacity={0.75} /><path d={sm(E(-1))} fill="none" stroke={B} strokeWidth={10} /><path d={sm(E(1))} fill="none" stroke={B} strokeWidth={10} />
      {seq(15, (i) => { const u = fr((i + t * 5) / 15), e = Math.min(1, u + 0.03), q = (v: number, s: number) => { const [x, y] = RD(v, 0); return [x + s * (1 + Math.pow(v, 1.9) * 24), y]; }; return <path key={i} d={`M${q(u, -1)}L${q(u, 1)}L${q(e, 1)}L${q(e, -1)}Z`} fill={O} />; })}
      {/* pokok + bendera di tepi jalan */}
      {[[0.5, -1.75, 1], [0.58, 1.6, 0], [0.68, -1.5, 0], [0.76, 1.6, 1], [0.86, -1.32, 1], [0.42, 2.4, 1]].map(([u, e, k], i) => { const [x, y] = RD(u, e), s = 0.25 + Math.pow(u, 1.9) * 1.35; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{k ? <g transform={`rotate(${2 * wave(t, 2, i * 0.2)})`}><path d="M-8 0V-70H8V0Z" fill={P} /><path d="M-70 -44L0 -230L70 -44Z" fill={O} stroke={P} strokeWidth={7} /><path d="M0 -230L70 -44H0Z" fill="url(#a)" /></g> : <><path d="M0 4V-210" stroke={P} strokeWidth={11} /><path d={`M4 -208L128 ${-172 + 12 * wave(t, 4, i * 0.2)}L4 -132Z`} fill={O} stroke={P} strokeWidth={7} /></>}</g>; })}
      {seq(3, (i) => { const u = fr(t + i / 3); return <g key={i} transform={`translate(${-300 + u * 2520} ${[190, 120, 300][i]})`}><path d="M-120 20h250q26 -4 20 -26t-44 -18q-20 -46 -84 -34q-44 -30 -80 8q-50 -6 -50 36q-36 8 -12 34Z" fill={P} stroke={B} strokeWidth={6} /><path d="M-110 14h240q20 -6 10 -22q-110 14 -250 0Z" fill="url(#b)" /></g>; })}
      {GR.map(([x, y, a], i) => <circle key={i} cx={x} cy={y} r={1.5} fill={a > 0.5 ? P : B} opacity={0.35} />)}{lerp(0, 0, 0) ? <path d={`M${H}`} /> : null}
    </Sv>
  );
};
