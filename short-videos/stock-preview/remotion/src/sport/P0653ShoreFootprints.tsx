import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {clamp, ease, fr, G, lerp, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(321), SP = seq(560, () => [r() * W, r() * H, 1 + r() * 2.2, r()]), RIB = seq(16, (i) => ({y: 20 + i * 44, p: r()})), PB = seq(20, () => [r() * W, 40 + r() * 560, 6 + r() * 14, r()]);
const Print = ({f}: {f: number}) => <g transform={`scale(1 ${f})`}>{[['#8a6337', 0, 0.55], ['#fff0cf', 5, 0.5]].map(([c, d, o], k) => <g key={k} transform={`translate(${+d * -0.6} ${+d})`} fill={c as string} opacity={o as number}><path d="M-64 -4C-66 -30 -40 -36 -18 -28C0 -22 14 -34 40 -36C76 -38 92 -14 90 4C88 28 60 36 34 30C10 24 -8 18 -26 22C-50 26 -62 18 -64 -4Z" /></g>)}<path d="M-60 -3C-62 -26 -40 -32 -19 -25C0 -19 14 -31 40 -33C72 -35 87 -13 85 4C83 24 58 32 34 27C10 21 -8 15 -26 19C-48 23 -58 15 -60 -3Z" fill="#c2925b" />{seq(6, (i) => <path key={i} d={`M${16 + i * 12} ${-26 + Math.abs(i - 2) * 2}q9 26 0 ${50 - Math.abs(i - 2) * 4}`} stroke="#8a6337" strokeWidth={4.5} fill="none" strokeLinecap="round" />)}{seq(3, (i) => <path key={i} d={`M${-50 + i * 12} ${-20}q7 18 0 34`} stroke="#8a6337" strokeWidth={4.5} fill="none" strokeLinecap="round" />)}</g>;
/** Tapak kasut muncul satu demi satu di gigi air, ombak memadamnya. */
export const P0653ShoreFootprints: React.FC = () => {
  const t = fr(useT() + 0.5), w = t > 0.66 ? Math.sin(Math.PI * clamp((t - 0.66) / 0.34)) : 0, base = 900, sea = (o: number, a = 1) => sm(seq(15, (i) => { const x = i * 145 - 60; return [x, base + o - 430 * ease(w) * a + 30 * Math.sin(i * 1.1 + 0.7) + 16 * Math.sin(i * 1.9 + TAU * 2 * t)]; }));
  const N = 13;
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#f3d9a8'], [0.55, '#e3bd84'], [1, '#b98852']]} /><G id="w" s={[[0, '#bdf0e6', 0.72], [0.3, '#4cc3cb', 0.9], [1, '#13839f']]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />{SP.map(([x, y, s, a], i) => <circle key={i} cx={x} cy={y} r={s} fill={a > 0.5 ? '#fff2d2' : '#a87a48'} opacity={0.5} />)}
      {RIB.map((q, i) => <path key={i} d={`M-40 ${q.y}${seq(8, () => 'q62 -16 125 0t125 0').join('')}`} stroke={i % 2 ? '#fff0cf' : '#b98a55'} strokeWidth={4} opacity={0.24} fill="none" transform={`translate(${-q.p * 200} 0)`} />)}
      {PB.map(([x, y, s, a], i) => <g key={i}><ellipse cx={x + 4} cy={y + 5} rx={s} ry={s * 0.7} fill="#8a6337" opacity={0.35} /><ellipse cx={x} cy={y} rx={s} ry={s * 0.7} fill={a > 0.6 ? '#fff' : a > 0.3 ? '#9aa2a4' : '#d98b6a'} /></g>)}
      <path d={sea(-34, 1) + 'V1120H-80Z'} fill="#a67a48" opacity={0.3} /><path d={`M-60 ${500}C300 ${470} 700 ${520} 1100 ${486}S1700 ${500} 2000 ${470}V1100H-60Z`} fill="#a0744a" opacity={0.2} />
      {seq(N, (i) => { const a = 0.03 + i * 0.042, k = ease((t - a) / 0.014), gone = clamp((t - 0.715 - Math.abs(i - 6) * 0.003) / 0.06), x = 130 + i * 142, y = 690 + (i % 2 ? 74 : -28) + 18 * Math.sin(i * 0.8); return k > 0 ? <g key={i} transform={`translate(${x} ${y}) rotate(${i % 2 ? 7 : -5}) scale(${lerp(1.18, 1.06, k)})`} opacity={k * (1 - gone)}><Print f={i % 2 ? -1 : 1} />{seq(7, (j) => { const q = clamp((t - a) / 0.05), b = (j / 7) * TAU; return <circle key={j} cx={Math.cos(b) * (70 + 44 * q)} cy={Math.sin(b) * (30 + 30 * q)} r={5 * (1 - q)} fill="#fff0cf" />; })}</g> : null; })}
      <path d={sea(-16) + 'V1120H-80Z'} fill="#fff" opacity={0.5} /><path d={sea(0) + 'V1120H-80Z'} fill="#fdfffa" /><path d={sea(24) + 'V1120H-80Z'} fill="url(#w)" />
      {[70, 130, 200].map((o, i) => <path key={i} d={sea(o + 10 * wave(t, 2, i * 0.3), 0.9 - i * 0.12)} stroke="#f2fffc" strokeWidth={9 - i * 2} fill="none" opacity={0.6 - i * 0.13} strokeDasharray="130 40 50 30" strokeDashoffset={(i % 2 ? 250 : -250) * t} strokeLinecap="round" />)}
      {seq(5, (i) => { const u = fr(t + i * 0.2), x = lerp(-200, 2120, u); return i < 2 ? <g key={i} transform={`translate(${x} ${150 + i * 260})`}><path d={`M-70 ${-18 + 10 * wave(t, 6, i * 0.3)}Q-30 -6 0 0Q30 -6 70 ${-18 + 10 * wave(t, 6, i * 0.3)}Q30 16 0 12Q-30 16 -70 ${-18 + 10 * wave(t, 6, i * 0.3)}Z`} fill="#6d4a26" opacity={0.24} transform="translate(60 90)" /><path d={`M-70 ${-18 + 10 * wave(t, 6, i * 0.3)}Q-30 -6 0 0Q30 -6 70 ${-18 + 10 * wave(t, 6, i * 0.3)}Q30 16 0 12Q-30 16 -70 ${-18 + 10 * wave(t, 6, i * 0.3)}Z`} fill="#fff" /><path d="M-5 -8Q0 -22 5 -8L4 24H-4Z" fill="#e9eef0" /></g> : null; })}
    </Sv>
  );
};
