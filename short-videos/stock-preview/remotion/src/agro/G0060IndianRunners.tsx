import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Flat ceria: itik Indian Runner tegak berlari berbaris di lorong ladang anggur. */
const L = '#3a2a24', CO = [['#fff6e2', '#e9d5ae'], ['#a5703f', '#7f5330'], ['#fff6e2', '#e9d5ae'], ['#4a4a55', '#33333c'], ['#d9a566', '#b58245'], ['#fff6e2', '#e9d5ae']];
export const G0060IndianRunners: React.FC = () => {
  const t = useT(), k = 15, S = 92, tr = (S / 0.58) * k, P = tr / 8;
  const duck = (i: number) => { const p = t * k + i * 0.37, [ax, ay] = gait(p, S, 46, 0.58), [bx, by] = gait(p + 0.5, S, 46, 0.58), b = Math.abs(Math.sin(p * TAU)) * 14, til = Math.sin(p * TAU) * 5, x = 250 + i * 290, [c, d] = CO[i], look = gate(t * 2 + i * 0.17, 0.4, 0.46, 0.56, 0.62), hx = 1 - look * 2;
    return <g key={i} transform={`translate(${x} ${930 - (i % 2) * 24})`} stroke={L} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round"><ellipse cx={0} cy={4} rx={90} ry={13} fill="#7f5f3a" opacity={0.3} stroke="none" />
      {[[bx, by, -14], [ax, ay, 14]].map(([fx, fy, o], j) => { const [kx, ky] = ik(o * 0.5, -96 - b, fx, fy - 12, 50, 50, 1); return <g key={j}><path d={`M${o * 0.5} ${-96 - b}L${kx} ${ky}L${fx} ${fy - 10}`} stroke={L} strokeWidth={19} fill="none" /><path d={`M${o * 0.5} ${-96 - b}L${kx} ${ky}L${fx} ${fy - 10}`} stroke={j ? '#f58f2b' : '#d9741c'} strokeWidth={11} fill="none" /><path transform={`translate(${fx} ${fy - 6}) rotate(${fy * 0.9})`} d="M-10 -8L40 2Q20 10 -12 6Z" fill={j ? '#f58f2b' : '#d9741c'} strokeWidth={5} /></g>; })}
      <g transform={`translate(0 ${-b}) rotate(${8 + til} 0 -110)`}><path d={sm([-62, -104, -86, -140, -74, -162, -56, -230, -30, -330, -20, -420, 10, -440, 32, -410, 34, -330, 58, -240, 62, -160, 36, -100, -20, -84])} fill={c} /><path d={sm([-50, -110, -50, -200, -20, -260, 20, -240, 30, -160, -6, -104])} fill={d} /><path d="M-40 -150q24 14 54 -2M-44 -186q28 14 60 -4" strokeWidth={5} fill="none" /><path d={sm([-70, -140, -106, -150 + wave(t, 15, i * 0.2) * 9, -98, -124, -66, -112])} fill={c} />
        <g transform={`translate(6 -440) scale(${Math.abs(hx) < 0.15 ? 0.15 : hx} 1) rotate(${-8 - til * 1.4})`}><path d={sm([-30, 10, -34, -30, 0, -54, 34, -38, 40, -6, 20, 16, -10, 22])} fill={c} /><path d={sm([34, -24, 70, -18, 100, -8, 96, 6, 64, 8, 32, 6])} fill="#f9b233" /><path d="M40 -4Q70 2 92 -2" strokeWidth={4} fill="none" /><circle cx={14} cy={-22} r={11} fill="#fff" strokeWidth={4} /><circle cx={17} cy={-21} r={5.5} fill={L} stroke="none" /></g></g></g>; };
  const vine = (y: number, s: number, sp: number, c: string, c2: string, key: number) => { const D = tr * sp, Q = D / Math.max(1, Math.round(D / (330 * s))), n = Math.ceil(W / Q) + 2; return <g key={key} transform={`translate(${-((t * D) % Q)} ${y})`}>{Array.from({length: n}, (_, m) => <g key={m} transform={`translate(${m * Q} 0) scale(${s})`}><path d="M-8 0V-190H8V0Z" fill="#8a5f3a" stroke={L} strokeWidth={5} />{R(5, 15, (r, i) => <ellipse key={i} cx={-120 + r() * 250} cy={-190 + r() * 70} rx={44} ry={34} transform={`rotate(${r() * 60 - 30} ${-120 + i * 17} -160)`} fill={i % 2 ? c : c2} />)}{[-90, 60].map((gx, j) => <g key={j}>{[[0, 0], [18, 0], [-18, 0], [9, 16], [-9, 16], [0, 32]].map(([a, b], q) => <circle key={q} cx={gx + a} cy={-110 + b} r={11} fill={q % 2 ? '#6b3f8f' : '#8558ab'} stroke={L} strokeWidth={2.5} />)}</g>)}</g>)}<path d={`M${-Q} ${-176 * s}H${W + Q}`} stroke={L} strokeWidth={4} /></g>; };
  return (
    <AbsoluteFill style={{background: '#aee0ef'}}><Svg>
      <defs>{lg('s', [[0, '#7fcdea'], [1, '#e6f5e2']])}</defs><rect width={W} height={H} fill="url(#s)" /><circle cx={1560} cy={210} r={92} fill="#ffe17a" />
      {[0, 1, 2].map((i) => <path key={i} transform={`translate(${W + 260 - ((t + i / 3) % 1) * (W + 560)} ${140 + i * 84}) scale(${1 - i * 0.18})`} d="M-160 30A50 50 0 0 1 -110 -40A80 80 0 0 1 36 -60A60 60 0 0 1 136 -12A26 26 0 0 1 160 30Z" fill="#fff" />)}
      <path d="M0 560C300 440 520 520 760 500S1300 420 1920 540V800H0Z" fill="#a5cf7a" /><path d={Array.from({length: 26}, (_, i) => `M${i * 80 - 60} 800Q${i * 76} 640 ${420 + i * 44} 500`).join('')} stroke="#7fb55a" strokeWidth={9} fill="none" />
      <path d="M0 650H1920V800H0Z" fill="#8fc262" />{vine(742, 0.72, 0.28, '#4f9a45', '#6bb356', 1)}<path d="M0 742H1920V1080H0Z" fill="#dcb880" /><path d="M0 742H1920V764H0Z" fill="#6fa84c" />
      <g transform={`translate(${-((t * tr) % P)} 0)`}>{Array.from({length: Math.ceil(W / P) + 2}, (_, m) => <g key={m} transform={`translate(${m * P} 0)`}><path d="M40 820q30 -10 60 0M200 900q24 -10 50 0M90 990q34 -12 70 0" stroke="#b58f5a" strokeWidth={8} fill="none" strokeLinecap="round" /><circle cx={160} cy={856} r={8} fill="#b58f5a" /></g>)}</g>
      {[0, 1, 2, 3, 4, 5].map(duck)}
      {[0, 1, 2, 3, 4, 5].map((i) => { const u = (t * k + i * 0.37) % 1; return <circle key={i} cx={210 + i * 290 - u * 90} cy={930 - u * 30} r={24 * (1 - u)} fill="#f2dfb8" opacity={0.85 * (1 - u)} />; })}
      {(() => { const D = tr * 1.5, Q = D / Math.round(D / 260); return <g transform={`translate(${-((t * D) % Q)} 0)`}>{Array.from({length: Math.ceil(W / Q) + 2}, (_, m) => <g key={m} transform={`translate(${m * Q} 1090)`}>{[-60, -30, 0, 30, 60].map((a) => <path key={a} transform={`translate(${a * 1.6} 0) rotate(${a * 0.5})`} d="M-12 0Q-16 -50 0 -92Q16 -50 12 0Z" fill={a % 60 ? '#3f8f45' : '#5fae55'} />)}</g>)}</g>; })()}
    </Svg></AbsoluteFill>
  );
};
