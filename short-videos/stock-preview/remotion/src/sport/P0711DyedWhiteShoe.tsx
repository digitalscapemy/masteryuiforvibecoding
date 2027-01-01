import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {clamp, ease, fr, G, hold, seq, Sv} from './P0601StartCorral';

const C = ['#ff6f9c', '#ffb03a', '#4fc6a0', '#4f9be8', '#a86fe0'], r = mulberry32(651);
const BL = seq(34, (i) => ({x: -260 + r() * 540, y: 110 - r() * 330, s: 60 + r() * 110, c: i % 5, d: r() * 0.16, e: seq(9, () => 0.75 + r() * 0.5)})), SPL = seq(60, () => ({a: -Math.PI * r(), v: 180 + r() * 420, s: 3 + r() * 13, c: Math.floor(r() * 5), d: r() * 0.34})), GR = seq(26, () => ({x: r() * W, y: 905 + r() * 150, s: 30 + r() * 90, c: Math.floor(r() * 5)}));
const UP = 'M-280 46C-304 -36 -296 -138 -264 -210C-244 -232 -214 -222 -198 -196C-162 -158 -102 -164 -68 -210C-52 -230 -24 -226 -8 -202C50 -110 138 -56 244 -28C310 -12 334 24 318 64C148 86 -132 84 -280 46Z', MID = 'M-280 40C-320 50 -326 100 -292 118C-166 150 134 152 296 124C354 112 358 70 316 54C150 80 -130 76 -280 40Z';
const blot = (x: number, y: number, s: number, e: number[], k: number) => 'M' + e.map((q, i) => { const a = (i / e.length) * TAU, b = ((i + 0.5) / e.length) * TAU, R = s * k * q, R2 = s * k * 1.08; return `${i ? 'Q' + (x + Math.cos(a - TAU / e.length / 2) * R2).toFixed(1) + ' ' + (y + Math.sin(a - TAU / e.length / 2) * R2).toFixed(1) + ' ' : ''}${(x + Math.cos(a) * R).toFixed(1)} ${(y + Math.sin(a) * R).toFixed(1)}${b ? '' : ''}`; }).join('') + `Q${(x + Math.cos(-TAU / e.length / 2) * s * k * 1.08).toFixed(1)} ${(y + Math.sin(-TAU / e.length / 2) * s * k * 1.08).toFixed(1)} ${(x + s * k * e[0]).toFixed(1)} ${y.toFixed(1)}Z`;
/** Kasut putih diwarnai serbuk, gaya cat air; warna merebak kemudian luntur. */
export const P0711DyedWhiteShoe: React.FC = () => {
  const t = fr(useT() + 0.55), k = (d: number) => ease(clamp((t - 0.08 - d) / 0.3)) * (1 - ease((t - 0.84) / 0.14)), fade = hold(t, 0.06, 0.2, 0.84, 0.98), cx = 980, cy = 770;
  return (
    <Sv bg="#fdfcf9">
      <defs>{C.map((c, i) => <radialGradient key={i} id={`c${i}`}><stop offset={0} stopColor={c} stopOpacity={0.55} /><stop offset={0.7} stopColor={c} stopOpacity={0.42} /><stop offset={0.93} stopColor={c} stopOpacity={0.62} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient>)}<clipPath id="u"><path d={UP} /></clipPath><clipPath id="m"><path d={MID} /></clipPath><G id="sh" a={[0, 0, 1, 1]} s={[[0, '#fff', 0], [1, '#8f9bb8', 0.4]]} /></defs>
      {/* kertas */}{seq(60, (i) => <path key={i} d={`M${fr(i * 0.618) * W} ${fr(i * 0.377) * H}q20 ${(i % 3) * 5 - 5} 44 0`} stroke="#e6e0d2" strokeWidth={2} fill="none" />)}
      {seq(7, (i) => <circle key={i} cx={[300, 620, 1040, 1420, 1720, 480, 1260][i] + 24 * wave(t, 1, i / 7)} cy={[330, 180, 250, 190, 380, 560, 420][i]} r={[190, 150, 210, 170, 200, 130, 150][i] * (0.85 + 0.15 * fade)} fill={`url(#c${i % 5})`} opacity={0.16 + 0.24 * fade} />)}
      <path d="M0 890C500 872 1400 872 1920 890V1080H0Z" fill="#eceef3" opacity={0.7} />{GR.map((g, i) => <ellipse key={i} cx={g.x} cy={g.y} rx={g.s * 1.3} ry={g.s * 0.34} fill={`url(#c${g.c})`} opacity={fade * 0.85} />)}
      <ellipse cx={cx + 10} cy={cy + 146} rx={330} ry={20} fill="#7d88a6" opacity={0.35} />
      <g transform={`translate(${cx} ${cy})`}>
        <path d={MID} fill="#fff" stroke="#55607c" strokeWidth={4} strokeLinejoin="round" /><path d={UP} fill="#fff" stroke="#55607c" strokeWidth={4} strokeLinejoin="round" />
        <g clipPath="url(#u)">{BL.map((b, i) => { const q = k(b.d); return q > 0.01 ? <path key={i} d={blot(b.x, b.y, b.s, b.e, q)} fill={`url(#c${b.c})`} /> : null; })}<path d={UP} fill="url(#sh)" /></g>
        <g clipPath="url(#m)">{BL.slice(0, 15).map((b, i) => { const q = k(b.d + 0.04); return q > 0.01 ? <path key={i} d={blot(-290 + i * 44, 96, b.s * 0.6, b.e, q)} fill={`url(#c${(b.c + 2) % 5})`} opacity={0.8} /> : null; })}</g>
        <g fill="none" stroke="#55607c" strokeWidth={4} strokeLinecap="round"><path d="M-298 92C-160 126 130 128 334 88" /><path d="M172 -48C142 -18 134 28 146 76M-288 -120C-230 -116 -188 -54 -182 72" /><path d="M-264 -210C-244 -232 -214 -222 -198 -196C-162 -158 -102 -164 -68 -210" strokeWidth={9} /><path d="M-60 30L-10 -40M-20 36L30 -24M22 42L66 -6" opacity={0.6} /></g>
        {seq(5, (i) => <g key={i}><path d={`M${-14 + i * 35} ${-172 + i * 30}l-42 44`} stroke="#55607c" strokeWidth={17} strokeLinecap="round" /><path d={`M${-14 + i * 35} ${-172 + i * 30}l-42 44`} stroke="#fff" strokeWidth={10} strokeLinecap="round" /></g>)}
      </g>
      {/* percikan serbuk */}
      {SPL.map((s, i) => { const u = clamp((t - 0.06 - s.d) / 0.24); if (u <= 0 || u >= 1) return null; const x = cx + Math.cos(s.a) * s.v * u * 1.5, y = cy + 40 + Math.sin(s.a) * s.v * u + 260 * u * u; return <circle key={i} cx={x} cy={y} r={s.s * (1 - u * 0.5)} fill={C[s.c]} opacity={(1 - u) * 0.85} />; })}
      {seq(9, (i) => { const u = clamp((t - 0.08 - i * 0.036) / 0.26); return u > 0 && u < 1 ? <circle key={i} cx={cx - 340 + i * 88} cy={cy + 20 - 220 * u} r={90 + 190 * u} fill={`url(#c${i % 5})`} opacity={Math.sin(Math.PI * u) * 0.75} /> : null; })}
    </Sv>
  );
};
