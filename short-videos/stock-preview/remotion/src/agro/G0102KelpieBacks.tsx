import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Poster retro: kelpie berlari atas belakang kawanan padat, lompatan berulang, debu senja. */
const RD = '#b8432a', CR = '#f6e6c4', K = '#2a1a1a', BN = '#7a3a22';
export const G0102KelpieBacks: React.FC = () => {
  const t = useT(), k = 6, P = 190, u = (t * k) % 1, hop = Math.sin(u * Math.PI) * 110, pit = Math.sin(u * TAU) * -13, run = u * TAU;
  const row = (y: number, s: number, c: string[], sp: number, off: number, dip: boolean) => { const Q = P * s, n = Math.ceil(W / Q) + 3, sh = (t * k * sp) % 2; return <g key={y}>{Array.from({length: n}, (_, i) => { const x = (i - 1 - sh) * Q + off, m = ((i % 2) + 2) % 2, wv = wave(t, k, i * 0.5 + off) * 6, land = dip ? Math.exp(-(((x - 900) / 110) ** 2)) * (1 - Math.sin(u * Math.PI)) * 24 : 0; return <g key={i} transform={`translate(${x} ${y + wv + land}) scale(${s})`}><path d={sm([-110, 60, -120, -10, -80, -60, 0, -76, 80, -62, 112, -10, 104, 60, 0, 90])} fill={c[m]} stroke={K} strokeWidth={6} />{[[-60, -20], [-10, -40], [44, -24], [-34, 20], [24, 16]].map(([X, Y], j) => <path key={j} d={`M${X - 14} ${Y}q8 -16 24 -6q8 12 -6 18`} stroke="#c9a877" strokeWidth={6} fill="none" strokeLinecap="round" />)}<g transform={`translate(96 -50) rotate(${wave(t, k, i * 0.5) * 7})`}><path d={sm([-26, 10, -10, -26, 24, -30, 60, 6, 64, 30, 40, 38, 6, 30])} fill={c[2]} stroke={K} strokeWidth={6} /><path d="M-14 -14L-48 -20L-24 6Z" fill={c[2]} stroke={K} strokeWidth={5} /><circle cx={24} cy={-6} r={5} fill={K} /></g></g>; })}</g>; };
  const leg = (x: number, a: number, b: number, h: boolean) => { const kx = x + Math.sin(a) * 62, ky = 30 + Math.cos(a) * 62, q = a + (h ? 0.8 : -0.5) * (0.6 + b), fx = kx + Math.sin(q) * 66, fy = ky + Math.cos(q) * 66; return <path key={x + '' + a} d={tube([x, 26, kx, ky, fx, fy], h ? [34, 15, 11] : [24, 14, 11])} fill={BN} stroke={K} strokeWidth={6} />; };
  return (
    <AbsoluteFill style={{background: CR}}><Svg>
      <defs>{lg('s', [[0, '#e9a24a'], [0.6, '#f4cf86'], [1, CR]])}</defs><rect width={W} height={H} fill="url(#s)" /><circle cx={900} cy={420} r={320} fill={RD} opacity={0.9} />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={560} y={470 + i * 44} width={680} height={8 + i * 3} fill="#f4cf86" />)}
      <path d="M0 640C300 560 520 620 760 600S1300 540 1920 610V800H0Z" fill="#8f3a26" />{[120, 300, 1560, 1740].map((x, i) => <g key={x}><path d={`M${x} 640q-6 -60 6 -120q-30 -20 -40 -50m40 50q30 -20 44 -44`} stroke={K} strokeWidth={12} fill="none" strokeLinecap="round" /><path d={`M${x - 90} 480q20 -44 90 -44t100 40q-40 26 -96 14t-94 -10z`} fill={K} /></g>)}
      <path d="M0 690H1920M0 750H1920" stroke={K} strokeWidth={17} />{(() => { const Q = 380; return Array.from({length: 7}, (_, i) => <path key={i} d={`M${i * Q - ((t * 760) % Q)} 650v200`} stroke={K} strokeWidth={26} />); })()}
      {row(790, 0.72, ['#e6cf9f', '#d9bd86', '#4a2f28'], 2 / 3, 40, false)}{row(880, 0.95, [CR, '#efd9ac', '#4a2f28'], 1, 30, true)}
      <ellipse cx={900} cy={822} rx={120 - hop * 0.4} ry={14} fill={K} opacity={0.3} />
      <g transform={`translate(900 ${676 - hop}) rotate(${pit}) scale(1.25)`} strokeLinejoin="round">{leg(-86, Math.sin(run + 0.4) * 0.9, 0.3, true)}{leg(76, Math.sin(run + 3.4) * 0.9, 0.3, false)}<path d={tube([-120, -10, -176, -40 - Math.cos(run) * 16, -216, -20 - Math.cos(run) * 30], [13, 14, 7])} fill={BN} stroke={K} strokeWidth={6} /><path d={sm([-126, -24, -60, -40, 20, -34, 80, -50, 120, -30, 110, 20, 70, 46, -10, 26, -70, 40, -120, 24])} fill={BN} stroke={K} strokeWidth={7} /><path d={sm([70, 40, 110, 16, 120, -16, 96, 0])} fill="#d98a4a" />
        <g transform="rotate(-8 100 -40)"><path d={sm([76, -40, 96, -90, 136, -104, 180, -84, 216, -66, 214, -48, 176, -42, 140, -34, 110, -14])} fill={BN} stroke={K} strokeWidth={7} /><path d={sm([156, -60, 200, -62, 214, -50, 176, -42])} fill="#d98a4a" /><path d="M104 -96L96 -146L128 -106ZM128 -104L134 -150L150 -98Z" fill={BN} stroke={K} strokeWidth={6} /><circle cx={154} cy={-78} r={6} fill={K} /><circle cx={214} cy={-64} r={9} fill={K} /><path d={`M176 -42Q184 ${-16 + wave(t, 12) * 4} 200 ${-14 + wave(t, 12) * 4}Q206 -30 196 -46`} fill="#e5707a" stroke={K} strokeWidth={4} /><path d="M92 -60L124 -20" stroke="#2f6f8f" strokeWidth={13} /></g>
        {leg(-100, Math.sin(run) * 1.0, 0.4, true)}{leg(88, Math.sin(run + 3) * 1.0, 0.4, false)}</g>
      {row(1010, 1.3, [CR, '#f3dfb4', '#3a2420'], 4 / 3, 0, false)}
      {R(8, 26, (r, i) => { const v = (t * 2 + r()) % 1; return <circle key={i} cx={1950 - v * 2000 + r() * 200} cy={700 + r() * 200 - v * 60} r={16 + r() * 50} fill="#f4cf86" opacity={0.3 * Math.sin(v * Math.PI)} />; })}
      <rect x={20} y={20} width={W - 40} height={H - 40} fill="none" stroke={CR} strokeWidth={16} />
    </Svg></AbsoluteFill>
  );
};
