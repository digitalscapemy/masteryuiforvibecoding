import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster flat gurun batu merah: bumerang emas berpusing melengkung jauh ke ufuk dan pulang semula. */
const pos = (t: number) => { const a = TAU * t + 0.9, z = 0.5 - 0.5 * Math.cos(a), k = 1.25 - 0.98 * z ** 0.8; return {x: 960 + 660 * Math.sin(a) * (0.62 + 0.38 * k), y: 760 - 420 * z + 90 * Math.sin(a), k}; };
const TU = (() => { const r = mulberry32(23); return Array.from({length: 54}, () => { const d = r(); return [r() * W, 770 + d * d * 290, 0.35 + d * 1.1, r()]; }).sort((a, b) => a[1] - b[1]); })();
const Bo = () => <g><path d="M-132 84C-116 20 -62 -78 0 -84S116 20 132 84C136 106 104 112 94 92C70 34 34 -22 0 -22S-70 34 -94 92C-104 112 -136 106 -132 84Z" fill="#7a2f12" transform="translate(7 11)" /><path d="M-132 84C-116 20 -62 -78 0 -84S116 20 132 84C136 106 104 112 94 92C70 34 34 -22 0 -22S-70 34 -94 92C-104 112 -136 106 -132 84Z" fill="#f7b733" stroke="#3a1410" strokeWidth={6} strokeLinejoin="round" /><path d="M-112 66C-90 6 -46 -56 0 -62S90 6 112 66" fill="none" stroke="#fff0bd" strokeWidth={8} strokeLinecap="round" />{[-1, 1].map((s) => <g key={s}><path d={`M${s * 88} 20L${s * 62} 34M${s * 98} 42L${s * 74} 56`} stroke="#c2331f" strokeWidth={10} strokeLinecap="round" /><circle cx={s * 44} cy={-32} r={6} fill="#1f7f80" /></g>)}<circle cy={-53} r={11} fill="#c2331f" /></g>;
export const W486BoomerangReturn: React.FC = () => {
  const t = useT(), p = pos(t), rk = (x: number, y: number, s: number, c: string[]) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-260 0L-226 -120L-190 -132L-170 -236L-60 -262L70 -250L96 -168L150 -150L190 -60L250 0Z" fill={c[0]} /><path d="M70 -250L96 -168L150 -150L190 -60L250 0H60L40 -120Z" fill={c[1]} /><path d="M-206 -80L30 -92M-184 -160L50 -176M-230 -34L48 -44" stroke={c[1]} strokeWidth={11} /></g>;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f9c9a" /><stop offset="0.55" stopColor="#9ad3bd" /><stop offset="0.75" stopColor="#fbe3ae" /></linearGradient><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e27b45" /><stop offset="1" stopColor="#b23c20" /></linearGradient><pattern id="n" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx={2} cy={2} r={0.9} fill="#3a1410" opacity={0.14} /><circle cx={5} cy={5.5} r={0.9} fill="#fff" opacity={0.15} /></pattern></defs>
      <rect width={W} height={760} fill="url(#s)" /><circle cx={1440} cy={500} r={170} fill="#fdeec4" opacity={0.6} /><circle cx={1440} cy={500} r={122} fill="#fff6dc" />
      {[[260, 190, 1], [1080, 130, 0.7], [1700, 250, 0.85]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + 40 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`} d="M-170 22H190A20 20 0 0 0 170 -18H90A44 44 0 0 0 4 -34A38 38 0 0 0 -70 -14H-150A18 18 0 0 0 -170 22Z" fill="#fdf3d8" opacity={0.9} />)}
      {rk(1130, 752, 0.62, ['#c9684a', '#a14a3a'])}{rk(300, 760, 1.25, ['#cf5433', '#8f2f22'])}{rk(1690, 760, 0.95, ['#d8623c', '#9c3626'])}
      <rect y={748} width={W} height={332} fill="url(#g)" />{[790, 850, 930, 1020].map((y, i) => <path key={y} d={`M0 ${y}Q480 ${y - 24 - i * 6} 960 ${y}T1920 ${y}`} stroke="#8f2f22" strokeWidth={4 + i * 2} fill="none" opacity={0.4} />)}
      <ellipse cx={p.x} cy={790 + (p.k - 0.27) * 230} rx={120 * p.k} ry={17 * p.k} fill="#5a1710" opacity={0.5} />
      {TU.map(([x, y, s, a], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{[-34, -20, -7, 7, 20, 34].map((q, j) => <path key={j} d={`M0 0Q${q * 0.4} -24 ${q * 1.1 + 7 * wave(t, 2, a)} ${-50 + Math.abs(q) * 0.6}`} stroke={j % 2 ? '#e8c063' : '#8a9a4c'} strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>)}
      {/* jejak */}
      {Array.from({length: 46}, (_, i) => { const a = pos(t - i * 0.0062), b = pos(t - (i + 1) * 0.0062); return <path key={i} d={`M${a.x} ${a.y}L${b.x} ${b.y}`} stroke={i % 2 ? '#fff6dc' : '#fbd27a'} strokeWidth={22 * a.k * (1 - i / 46)} strokeLinecap="round" opacity={0.62 * (1 - i / 46)} />; })}
      <g transform={`translate(${p.x} ${p.y}) scale(${p.k} ${p.k * 0.84}) rotate(${t * 360 * 14})`}><Bo /></g>
      <rect width={W} height={H} fill="url(#n)" />
    </svg></AbsoluteFill>
  );
};
