import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Poster siluet: galah lentur, layang-layang helang mengikut laluan lapan, gagak berterbangan pergi. */
export const G0778HawkKite: React.FC = () => {
  const t = useT();
  const K = '#140d0c', RE = '#e0301f', a = TAU * t, kx = 1170 + 330 * Math.sin(a) , ky = 360 + 120 * Math.sin(2 * a) + 46 * Math.cos(a), vx = 330 * Math.cos(a), vy = 240 * Math.cos(2 * a) - 46 * Math.sin(a), bk = Math.max(-34, Math.min(34, vx * 0.1)) , fl = 1 - 0.16 * (0.5 + 0.5 * Math.sin(3 * a)) , tx = 1290 + (kx - 1170) * 0.42, ty = 560 + (ky - 360) * 0.42 - 190;
  const Crow = (x: number, y: number, s: number, p: number, d: number) => { const w = 34 * Math.sin(TAU * (8 * t + p)); return <path transform={`translate(${x} ${y}) scale(${s * d} ${s})`} d={`M-70 ${-w}C-46 ${-w * 0.9 - 12} -24 -12 -8 -8C-2 -18 12 -20 22 -12L40 -6L22 -1C18 8 8 12 0 10L-26 18L-14 4C-30 4 -50 ${-w * 0.5 + 4} -70 ${-w}Z M4 -8C20 -18 44 ${-w * 0.9 - 14} 66 ${-w}C50 ${-w * 0.4 + 4} 30 6 10 6Z`} fill={K} />; };
  return (
    <Sv bg="#f2e3c6">
      <rect width={W} height={H} fill="#f2e3c6" /><circle cx={1220} cy={520} r={430} fill={RE} /><g transform="translate(1220 520)">{R(40, (i) => <path key={i} d="M0 -460L-9 -1700H9Z" fill={RE} opacity={0.24 + 0.14 * wave(t, 2, i / 20)} transform={`rotate(${i * 9 + 4.5})`} />)}</g>{[660, 716, 766, 810].map((y, i) => <path key={y} d={`M${800 - i * 10} ${y}H${1640 + i * 10}`} stroke="#f2e3c6" strokeWidth={10 + i * 6} />)}
      {R(7, (i) => { const u = fr(t * 1 + i / 7), x = mix(1000, -140, u), y = 620 - 480 * u ** 0.8 + ((i * 97) % 190) - 60; return <g key={i} opacity={Math.min(1, u * 8)}>{Crow(x, y, 0.5 + 0.5 * u, i * 0.37, -1)}</g>; })}
      <path d={wl(-10, W + 10, 50, (x) => 850 - 26 * Math.sin(x / 330)) + 'V1090H-10Z'} fill="#8a1a12" />
      {/* galah + tali */}
      <path d={`M1330 1080C1326 800 1318 ${640} ${tx} ${ty}`} stroke={K} strokeWidth={15} fill="none" strokeLinecap="round" /><path d={`M${tx} ${ty}Q${(tx + kx) / 2} ${(ty + ky) / 2 + 30} ${kx} ${ky + 30}`} stroke={K} strokeWidth={4} fill="none" />
      {/* layang-layang */}
      <g transform={`translate(${kx} ${ky}) rotate(${bk})`}><g transform={`scale(${fl * 1.1} 1.1)`} stroke="#f2e3c6" strokeWidth={5} strokeLinejoin="round">{[-1, 1].map((s) => <path key={s} d={`M0 -46C${s * 90} -110 ${s * 210} -130 ${s * 330} -70L${s * 404} 14L${s * 342} -14L${s * 364} 46L${s * 296} 2L${s * 306} 66L${s * 240} 20L${s * 238} 80L${s * 176} 36C${s * 110} 50 ${s * 50} 50 0 70Z`} fill={K} />)}<path d="M-24 50L-70 170L-34 152L0 180L34 152L70 170L24 50Z" fill={K} /><path d="M0 -112C34 -100 40 -50 34 0C30 50 14 84 0 96C-14 84 -30 50 -34 0C-40 -50 -34 -100 0 -112Z" fill={K} />{[-1, 1].map((s) => [0, 1, 2].map((i) => <path key={`${s}${i}`} d={`M${s * (70 + i * 66)} ${-62 - i * 9}L${s * (96 + i * 66)} ${6 + i * 3}`} stroke={RE} strokeWidth={10} strokeLinecap="round" />))}{[0, 1, 2].map((i) => <path key={i} d={`M-15 ${-10 + i * 26}L0 ${4 + i * 26}L15 ${-10 + i * 26}`} stroke={RE} strokeWidth={8} fill="none" />)}<path d="M-9 -104L0 -132L9 -104Z" fill="#f5b52c" stroke="none" /><circle cx={-14} cy={-84} r={7} fill="#f5b52c" stroke="none" /><circle cx={14} cy={-84} r={7} fill="#f5b52c" stroke="none" /></g></g>
      {/* jagung siluet */}
      {[0, 1].map((l) => R(17 - l * 3, (i) => { const x = i * (124 + l * 26) - 20 + l * 50, s = 0.72 + l * 0.34, y = 1090 + l * 30, g = 4 * Math.sin(TAU * (2 * t - x / 1000 + l * 0.2)); return <g key={`${l}${i}`} transform={`translate(${x} ${y}) scale(${s}) rotate(${g * 0.5})`} fill={l ? K : '#4a100c'}><path d="M-9 0L-5 -330H5L9 0Z" />{[[-80, 1], [-140, -1], [-200, 1], [-250, -1]].map(([h, d], k) => <path key={k} d={`M0 ${h}C${d * 46} ${h - 96} ${d * 110} ${h - 90} ${d * (150 + g * 2)} ${h - 6 + g}C${d * 106} ${h - 50} ${d * 50} ${h - 40} 0 ${h + 26}Z`} />)}<path d={`M0 -320L${-26 + g} -396L-6 -336L${g} -412L6 -336L${26 + g} -396Z`} /><path d="M6 -170C40 -200 46 -250 30 -276C6 -262 -2 -210 6 -170Z" fill={l ? '#f5b52c' : '#b8541c'} /></g>; }))}
      <rect x={20} y={20} width={W - 40} height={H - 40} fill="none" stroke={K} strokeWidth={17} />
    </Sv>
  );
};
