import React from 'react';
import {useT, wave} from '../lib';
import {arr, C, G, mod, P2, rnd, S, sh, sm} from './kit1720';

/** Knolling dari atas: dua belas pelana berbeza di atas kain, berputar bergilir. */
const SH: {w: number; l: number; n: number; c: string; k: number}[] = [
  {w: 62, l: 128, n: 13, c: '#8a4f2a', k: 0}, {w: 52, l: 132, n: 11, c: '#23272e', k: 1}, {w: 78, l: 112, n: 20, c: '#c98a4f', k: 2}, {w: 56, l: 126, n: 15, c: '#4b6b86', k: 3},
  {w: 54, l: 118, n: 22, c: '#e9dfcf', k: 1}, {w: 66, l: 124, n: 14, c: '#5a3420', k: 0}, {w: 50, l: 134, n: 10, c: '#a8432f', k: 3}, {w: 74, l: 116, n: 22, c: '#7a8b94', k: 4},
  {w: 58, l: 128, n: 14, c: '#2f3f52', k: 4}, {w: 84, l: 108, n: 24, c: '#b9793f', k: 2}, {w: 52, l: 130, n: 12, c: '#f2ead9', k: 3}, {w: 62, l: 124, n: 14, c: '#33261e', k: 0}];
export const P0880SaddleKnolling: React.FC = () => {
  const t = useT();
  return <S bg="#8fa9b8">
    <defs><G id="b" s={[[0, '#a9c0cc'], [1, '#7590a1']]} v={[0, 0, 1, 1]} /><pattern id="w" width={8} height={8} patternUnits="userSpaceOnUse"><path d="M0 2H8M2 0V8" stroke="#fff" strokeWidth={1} opacity={0.14} /><path d="M0 6H8M6 0V8" stroke="#2b4152" strokeWidth={1} opacity={0.14} /></pattern>{SH.map((s, i) => <G key={i} id={'s' + i} s={[[0, sh(s.c, 0.28)], [0.45, s.c], [1, sh(s.c, -0.35)]]} v={[0, 0, 1, 0.5]} />)}</defs>
    <rect width={1920} height={1080} fill="url(#b)" /><rect width={1920} height={1080} fill="url(#w)" />
    {rnd(5, 5, (r, i) => <path key={i} d={`M${i * 420 - 100} -20C${i * 420 + 40 + r() * 60} 300 ${i * 420 - 160} 700 ${i * 420 + 60} 1100`} stroke="#fff" strokeWidth={26} fill="none" opacity={0.06} />)}
    {SH.map((s, i) => { const x = 330 + (i % 4) * 420, y = 210 + Math.floor(i / 4) * 330, q = mod(t - i / 12), rot = 360 * sm(0, 0.16, q), lf = Math.sin(Math.PI * sm(0, 1, Math.min(1, q / 0.16))) * (q < 0.16 ? 1 : 0), d = C([[0, -s.l], [s.n, -s.l + 12], [s.n + 3, -s.l * 0.35], [s.w * 0.62, s.l * 0.3], [s.w, s.l * 0.66], [s.w * 0.86, s.l * 0.95], [s.w * 0.3, s.l * (s.k === 2 ? 1.02 : 0.9)], [0, s.l * 0.86], [-s.w * 0.3, s.l * (s.k === 2 ? 1.02 : 0.9)], [-s.w * 0.86, s.l * 0.95], [-s.w, s.l * 0.66], [-s.w * 0.62, s.l * 0.3], [-s.n - 3, -s.l * 0.35], [-s.n, -s.l + 12]] as P2[], true); return <g key={i}>
      <g transform={`translate(${x + 14 + 30 * lf} ${y + 20 + 40 * lf}) rotate(${rot}) scale(${1 + 0.05 * lf})`}><path d={d} fill="#22384a" opacity={0.34 - 0.14 * lf} /></g>
      <g transform={`translate(${x} ${y - 16 * lf}) rotate(${rot}) scale(${1 + 0.14 * lf})`}><path d={d} fill={`url(#s${i})`} /><path d={d} fill="none" stroke={sh(s.c, -0.5)} strokeWidth={3} />
        {s.k === 0 && <>{[[-s.w * 0.68, s.l * 0.74], [-s.w * 0.3, s.l * 0.72], [0, s.l * 0.7], [s.w * 0.3, s.l * 0.72], [s.w * 0.68, s.l * 0.74], [0, -s.l + 16]].map(([a, b], k) => <circle key={k} cx={a} cy={b} r={6.5} fill="#e3b45f" stroke="#7a5416" strokeWidth={2} />)}<path d={`M0 ${-s.l * 0.7}V${s.l * 0.5}`} stroke={sh(s.c, -0.3)} strokeWidth={3} /></>}
        {s.k === 1 && <path d={C([[0, -s.l * 0.55], [8, -s.l * 0.2], [15, s.l * 0.35], [0, s.l * 0.6], [-15, s.l * 0.35], [-8, -s.l * 0.2]] as P2[], true)} fill="#6f8796" stroke={sh(s.c, -0.4)} strokeWidth={3} />}
        {s.k === 2 && <><path d={`M${-s.w * 0.7} ${s.l * 0.5}Q0 ${s.l * 0.2} ${s.w * 0.7} ${s.l * 0.5}M${-s.w * 0.84} ${s.l * 0.74}Q0 ${s.l * 0.44} ${s.w * 0.84} ${s.l * 0.74}`} stroke={sh(s.c, -0.4)} strokeWidth={4} strokeDasharray="9 7" fill="none" />{[-1, 1].map((k) => <circle key={k} cx={k * 34} cy={s.l * 0.98} r={17} fill="none" stroke="#d9dee2" strokeWidth={6} />)}</>}
        {s.k === 3 && <><path d={`M${-s.n} ${-s.l * 0.4}L${-s.w * 0.72} ${s.l * 0.62}M${s.n} ${-s.l * 0.4}L${s.w * 0.72} ${s.l * 0.62}`} stroke={sh(s.c, 0.6)} strokeWidth={7} strokeLinecap="round" /><path d={`M0 ${-s.l * 0.8}V${s.l * 0.7}`} stroke={sh(s.c, -0.45)} strokeWidth={9} strokeLinecap="round" /></>}
        {s.k === 4 && arr(5, (k) => <path key={k} d={`M${-s.w * (0.24 + k * 0.1)} ${-s.l * 0.14 + k * 24}Q0 ${-s.l * 0.3 + k * 24} ${s.w * (0.24 + k * 0.1)} ${-s.l * 0.14 + k * 24}`} stroke={sh(s.c, 0.45)} strokeWidth={5} fill="none" opacity={0.8} />)}
        <path d={`M${-s.w * 0.72} ${s.l * 0.7}Q${-s.w * 0.5} ${s.l * 0.3} ${-s.n * 0.6} ${-s.l * 0.3}V${-s.l * 0.84}`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.3} /></g></g>; })}
    <path d={`M${-400 + 2700 * mod(t)} -50L${-800 + 2700 * mod(t)} 1130H${-560 + 2700 * mod(t)}L${-160 + 2700 * mod(t)} -50Z`} fill="#fff" opacity={0.08 + 0.01 * wave(t, 1)} />
  </S>;
};
