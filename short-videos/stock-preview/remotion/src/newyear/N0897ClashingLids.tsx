import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** tudung periuk Portugal berlaga di tingkap: tudung berlaga, percik bunyi. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };

export const N0897ClashingLids: React.FC = () => {
  const t = useT();
const u = md(t * 4), g = 0.5 - 0.5 * Math.cos(TAU * u), hit = pulse(u, 0, 0.07), dx = 60 + 150 * g;
const Lid = ({s}: {s: number}) => <g transform={`translate(${s * dx} ${-20 * g}) rotate(${s * (4 + 16 * g)}) scale(${s} 1)`}><path d="M0 -190C-26 -120 -26 120 0 190C46 150 66 70 66 0S46 -150 0 -190Z" fill="url(#c)" stroke="#7a3a1a" strokeWidth={6} /><path d="M8 -150C-4 -90 -4 90 8 150" stroke="#ffe0bd" strokeWidth={9} fill="none" opacity={0.7} /><path d="M62 -30C90 -34 104 -20 104 0S90 34 62 30Z" fill="#3a2418" /><path d="M104 -34C130 -34 130 34 104 34Z" fill="#5b3a28" /></g>;
const tile = (i: number, x: number, y: number) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-60} y={-60} width={120} height={120} fill="#fdfefe" stroke="#b9cbdc" strokeWidth={3} />{i % 2 ? <g fill="#1f58a8">{[0, 90, 180, 270].map((r) => <path key={r} d="M0 -8C-20 -20 -24 -44 0 -56C24 -44 20 -20 0 -8Z" transform={`rotate(${r})`} />)}<circle r={9} fill="#f2c23a" />{[45, 135, 225, 315].map((r) => <circle key={r} cx={0} cy={-44} r={7} transform={`rotate(${r})`} />)}</g> : <g fill="none" stroke="#1f58a8" strokeWidth={7}><path d="M-60 -20A40 40 0 0 0 -20 -60M60 -20A40 40 0 0 1 20 -60M-60 20A40 40 0 0 1 -20 60M60 20A40 40 0 0 0 20 60" /><path d="M0 -36L36 0L0 36L-36 0Z" /><circle r={11} fill="#f2c23a" stroke="none" /></g>}</g>;
  return (
    <AbsoluteFill style={{background: '#e9f0f6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="c" s="#7a3a1a #e08a4f:0.4 #ffc796:0.55 #b8622e" a={0} /><LG id="n" s="#101f4a #2b3f7a" /></defs><rect {...R(W, H)} fill="#e9f0f6" />{rep(17 * 10, (i) => tile((i % 17) + Math.floor(i / 17), (i % 17) * 120, Math.floor(i / 17) * 120))}
<path d="M420 860V250A300 210 0 0 1 1020 250V860Z" fill="#f2ead8" stroke="#d9cdb0" strokeWidth={6} /><path d="M464 860V262A256 176 0 0 1 976 262V860Z" fill="url(#n)" />{rnd(5, 24).map((s, i) => <circle key={i} cx={480 + s[0] * 480} cy={120 + s[1] * 500} r={1.5 + s[2] * 2.5} fill="#fff" opacity={0.4 + 0.6 * pulse(t, s[3], 0.1)} />)}<g transform="translate(720 250)">{rep(12, (i) => <path key={i} d={`M0 ${-26 - 60 * md(t * 2)}V${-40 - 92 * md(t * 2)}`} transform={`rotate(${i * 30})`} stroke={i % 2 ? '#ffd24a' : '#ff8a5a'} strokeWidth={6} strokeLinecap="round" opacity={1 - md(t * 2)} />)}</g>
{[-1, 1].map((s) => <g key={s} transform={`translate(${720 + s * 300} 0) scale(${s} 1)`}><path d="M0 290H180V850H0Z" fill="#2f7a5a" stroke="#1c5440" strokeWidth={7} />{rep(17, (i) => <path key={i} d={`M18 ${318 + i * 31}H162`} stroke="#1c5440" strokeWidth={11} />)}</g>)}
<path d="M370 850H1070V900H370Z" fill="#f2ead8" /><path d="M330 900H1110V926H330Z" fill="#d9cdb0" /><g stroke="#22252e" strokeWidth={9} fill="none"><path d="M330 690H1110M330 926V690M1110 926V690" />{rep(10, (i) => <g key={i}><path d={`M${370 + i * 78} 690V900`} /><path d={`M${370 + i * 78} 760c26 -20 42 16 0 30c-42 14 -26 50 0 30`} strokeWidth={6} /></g>)}</g>
{[400, 560, 880, 1040].map((x, i) => <g key={i} transform={`translate(${x} 690)`}><path d="M-44 -10H44L34 62H-44Z" fill="#c9653a" />{rep(5, (q) => <g key={q} transform={`translate(${-34 + q * 17} -12) rotate(${6 * wave(t, 1, q * 0.13 + i * 0.2)})`}><path d="M0 0V-26" stroke="#3f8a4a" strokeWidth={6} /><circle cy={-36 - (q % 2) * 12} r={14} fill={['#e8354a', '#ff7a9a', '#ffb52e'][(q + i) % 3]} /></g>)}</g>)}
<g transform={`translate(${720 + hit * 5 * Math.sin(t * 900)} 520)`}>{hit > 0.03 && <g opacity={hit}>{rep(12, (i) => <path key={i} d="M0 -215L13 -290L0 -330L-13 -290Z" transform={`rotate(${i * 30 + 15}) scale(${0.8 + 0.3 * hit})`} fill={i % 2 ? '#ffd24a' : '#fff'} />)}</g>}<Lid s={-1} /><Lid s={1} /></g>
{[0, 1, 2].map((i) => { const k = md(t * 4 + i / 3 - 0.02), r = 200 + k * 420; return <g key={i} fill="none" stroke="#e8354a" strokeWidth={13 * (1 - k) + 2} strokeLinecap="round" opacity={(1 - k) * 0.9}><path d={`M${720 + r * 0.86} ${520 - r * 0.5}A${r} ${r} 0 0 1 ${720 + r * 0.86} ${520 + r * 0.5}`} /><path d={`M${720 - r * 0.86} ${520 - r * 0.5}A${r} ${r} 0 0 0 ${720 - r * 0.86} ${520 + r * 0.5}`} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
