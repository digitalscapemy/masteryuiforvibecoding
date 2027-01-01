import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Clay: cempedak terbuka dari atas; ulas kuning ditarik keluar bergilir dengan getah melekit, kembali. */
const UL = Array.from({length: 22}, (_, i) => { const r = i < 11 ? 0 : 1, k = i % 11, y = -330 + k * 66; const w1 = Math.sqrt(Math.max(0, 1 - (y / 440) ** 2)); return {x: (r ? 1 : -1) * (62 + w1 * 62), y, s: 0.66 + w1 * 0.36, d: r ? 1 : -1, k: i}; });
export const G0154CempedakPull: React.FC = () => {
  const t = useT(), OR = [4, 16, 7, 13, 2, 18];
  const clay = (d: string, f: string, hi: string, lo: string, k?: number | string) => <g key={k}><path d={d} fill={lo} transform="translate(7 10)" /><path d={d} fill={f} /><path d={d} fill="none" stroke={hi} strokeWidth={9} opacity={0.5} transform="translate(-5 -6) scale(.94)" strokeDasharray="120 400" strokeLinecap="round" /></g>;
  const ul = (x: number, y: number, s: number, d: number, r: number, k: string | number, up = 0) => <g key={k} transform={`translate(${x} ${y}) rotate(${r}) scale(${s * d} ${s})`}><ellipse cx={20 + up * 40} cy={14 + up * 90} rx={88} ry={38} fill="#3a1c08" opacity={0.28 - up * 0.1} />{clay(sm([-60, -4, -30, -36, 40, -42, 92, -22, 104, 6, 80, 32, 20, 40, -36, 26]), '#f9c02a', '#fff0a0', '#c9821a')}<path d="M-20 -14Q30 -30 76 -12" stroke="#fff3b0" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.85} /><path d="M-10 16Q40 24 80 10" stroke="#d9951f" strokeWidth={6} fill="none" strokeLinecap="round" /></g>;
  const act = OR.map((id, j) => { const u = (((t * 1 - j / 6) % 1) + 1) % 1 * 6; return {id, e: u < 1.5 ? gate(u, 0.02, 0.5, 0.95, 1.46) : 0}; });
  return (
    <AbsoluteFill style={{background: '#8fc9b5'}}><Svg>
      <defs>{rg('b', [[0, '#b5e0cc'], [1, '#6fae9c']], 0.35, 0.3, 0.9)}{rg('in', [[0, '#fff0b5'], [0.7, '#f2cf6a'], [1, '#d9a83a']])}</defs><rect width={W} height={H} fill="url(#b)" />{R(3, 26, (r, i) => <path key={i} d={`M${r() * W} ${r() * H}q${60 + r() * 60} ${r() * 30 - 15} ${150 + r() * 90} 0`} stroke="#fff" strokeWidth={17} opacity={0.1} fill="none" strokeLinecap="round" />)}
      <g transform={`translate(650 560) rotate(${-14 + wave(t, 1) * 1.4}) scale(1.06)`}><ellipse cx={30} cy={50} rx={340} ry={480} fill="#2f5a4a" opacity={0.3} />
        {clay(sm(Array.from({length: 20}, (_, i) => [Math.cos(i / 20 * TAU) * 316 * (1 + (i % 2) * 0.03), Math.sin(i / 20 * TAU) * 470 * (1 + (i % 2) * 0.02)]).flat()), '#9a8a3a', '#d9cf7a', '#5f5220')}
        {R(5, 190, (r, i) => { const a = (i / 190) * TAU * 3, q = 0.86 + (i % 3) * 0.055, x = Math.cos(a) * 316 * q, y = Math.sin(a) * 470 * q; return <g key={i}><circle cx={x + 2} cy={y + 4} r={13} fill="#6b5f26" /><path d={`M${x - 12} ${y + 5}L${x + Math.cos(a) * 11} ${y + Math.sin(a) * 11 - 8}L${x + 12} ${y + 5}Z`} fill={i % 3 ? '#b5a84a' : '#a59638'} stroke="#857828" strokeWidth={2} strokeLinejoin="round" /></g>; })}
        <ellipse rx={256} ry={404} fill="#a5762a" /><ellipse cx={-4} cy={-6} rx={246} ry={392} fill="url(#in)" />{R(6, 60, (r, i) => { const s = i % 2 ? 1 : -1, y = -350 + r() * 700, w1 = 246 * Math.sqrt(1 - (y / 400) ** 2); return <path key={i} d={`M${s * 30} ${y * 0.9}Q${s * w1 * 0.6} ${y} ${s * (w1 - 12)} ${y + (r() - 0.5) * 20}`} stroke="#fff6cf" strokeWidth={7} opacity={0.55} fill="none" strokeLinecap="round" />; })}
        {clay(tube([0, -410, -10, -200, 8, 20, -6, 220, 0, 400], [20, 34, 40, 36, 22]), '#f7e6b0', '#fff', '#c9a24a')}
        {UL.map((u) => { const a = act.find((q) => q.id === u.k); return a && a.e > 0.001 ? <ellipse key={u.k} cx={u.x + u.d * 20} cy={u.y} rx={86 * u.s} ry={31 * u.s} fill="#a5701f" opacity={0.6} /> : ul(u.x, u.y, u.s * (1 + wave(t, 2, u.k * 0.13) * 0.012), u.d, 0, u.k); })}
        {act.filter((a) => a.e > 0.001).map((a) => { const u = UL[a.id], X = u.x + (620 - u.x) * 0.62 * a.e * (u.d > 0 ? 1 : 0.85), Y = u.y + (-90 - u.y * 0.3) * a.e, sg = Math.sin(a.e * Math.PI); return <g key={'a' + a.id}>{a.e < 0.72 && [-20, -6, 8, 22].map((o) => <path key={o} d={`M${u.x + u.d * 10} ${u.y + o}Q${(u.x + X) / 2} ${(u.y + Y) / 2 + 60 * sg + o} ${X - 30} ${Y + o * 0.6}`} stroke="#fff8dc" strokeWidth={Math.max(1, 9 * (0.75 - a.e))} fill="none" opacity={0.85} strokeLinecap="round" />)}{ul(X, Y, u.s * (1 + a.e * 0.5), u.d, a.e * (u.d > 0 ? 24 : -30) + wave(t, 6) * 3 * a.e, 'm', a.e)}</g>; })}</g>
      {[[1560, 860, 24, 1.1], [1730, 760, -40, 0.95], [1640, 960, 70, 0.9]].map(([x, y, r, s], i) => ul(x, y, s, 1, r + wave(t, 1, i * 0.3) * 3, 's' + i))}<path d={sm([1380, 900, 1400, 872, 1440, 876, 1456, 906, 1430, 934, 1392, 930])} fill="#7a4a24" /><path d="M1400 890q20 -12 36 2" stroke="#b57a45" strokeWidth={7} fill="none" strokeLinecap="round" />
    </Svg></AbsoluteFill>
  );
};
