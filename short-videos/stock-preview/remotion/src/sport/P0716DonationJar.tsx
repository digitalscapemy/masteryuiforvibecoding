import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {clamp, ease, fr, lerp, seq, Sv} from './P0601StartCorral';

const r = mulberry32(701), C = ['#ffd34f', '#ff8fa3', '#7fd6c2', '#9fb8ff', '#ffb36b'], NT = 62;
const HX = (y: number) => (y < 380 ? 190 : y < 470 ? lerp(190, 262, ease((y - 380) / 90)) : 262);
const TK = (() => { const o: {x: number; y: number; c: number; a: number; k: number}[] = []; let y = 880, row = 0; while (o.length < NT) { const n = row % 2 ? 6 : 7; for (let i = 0; i < n && o.length < NT; i++) o.push({x: 1180 + (i - (n - 1) / 2) * 72 + (r() - 0.5) * 12, y: y + (r() - 0.5) * 12, c: Math.floor(r() * 5), a: r() * 360, k: Math.floor(r() * 3)}); y -= 48; row++; } return o; })();
const CH = seq(420, () => [r() * W, r() * H, r() * 180, 8 + r() * 26, r()]);
/** Balang derma token larian; lukisan pastel kapur. */
export const P0716DonationJar: React.FC = () => {
  const t = fr(useT() + 0.55), fillN = t < 0.84 ? clamp(t / 0.78) * NT : NT, emp = ease((t - 0.86) / 0.12), sc = (k: number) => 2.2 * Math.sin(Math.floor(t * 72) * 2.3 + k * 1.7);
  const Tok = ({x, y, c, a, k, s = 1}: {x: number; y: number; c: number; a: number; k: number; s?: number}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><circle r={36} fill={C[c]} /><circle r={36} fill="none" stroke="#2b3a67" strokeWidth={4} strokeDasharray="17 3" opacity={0.75} /><path d="M-26 -14Q-8 -30 14 -26" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75} />{k === 0 ? <path d="M0 16C-24 0 -16 -18 -5 -15C-2 -14 0 -11 0 -9C0 -11 2 -14 5 -15C16 -18 24 0 0 16Z" fill="#fff" /> : k === 1 ? <path d="M-16 8C-8 -4 4 -6 16 6V12H-16Z" fill="#fff" stroke="#fff" strokeWidth={4} strokeLinejoin="round" /> : <path d="M0 -17L5 -5L17 -5L8 3L11 15L0 8L-11 15L-8 3L-17 -5L-5 -5Z" fill="#fff" />}</g>;
  const jar = (d: number) => `M${990 + d} 330V372C${990 + d} 430 ${918 + d} 420 ${918 + d} 500V860Q${918 + d} 930 ${990 + d} 930H${1370 + d}Q${1442 + d} 930 ${1442 + d} 860V500C${1442 + d} 420 ${1370 + d} 430 ${1370 + d} 372V330`;
  return (
    <Sv bg="#2f5f9e">
      {CH.map(([x, y, a, l, o], i) => <path key={i} d={`M${x} ${y}l${Math.cos((a * Math.PI) / 180) * l} ${Math.sin((a * Math.PI) / 180) * l}`} stroke={o > 0.5 ? '#4f83c6' : '#244d86'} strokeWidth={6} strokeLinecap="round" opacity={0.4} />)}
      <circle cx={1180} cy={560} r={440} fill="#5b93d6" opacity={0.35} />{seq(40, (i) => { const a = (i / 40) * TAU; return <path key={i} d={`M${1180 + Math.cos(a) * 455} ${560 + Math.sin(a) * 455}L${1180 + Math.cos(a) * (490 + 16 * wave(t, 2, i * 0.15))} ${560 + Math.sin(a) * (490 + 16 * wave(t, 2, i * 0.15))}`} stroke="#ffe79a" strokeWidth={8} strokeLinecap="round" opacity={0.6} />; })}
      <path d="M0 940C500 926 1400 930 1920 942V1080H0Z" fill="#f4c98a" />{seq(46, (i) => <path key={i} d={`M${i * 42 - 20} ${960 + (i % 4) * 30}l60 ${4 - (i % 3) * 4}`} stroke={i % 2 ? '#fff0cf' : '#d99f58'} strokeWidth={8} strokeLinecap="round" opacity={0.6} />)}
      <path d={jar(0) + 'Z'} fill="#dff1ff" opacity={0.22} />
      <clipPath id="j"><path d={jar(0) + 'Z'} /></clipPath>
      <g clipPath="url(#j)"><g transform={`translate(0 ${emp * 760})`}>{TK.map((q, i) => { const k = clamp(fillN - i); if (k <= 0) return null; const dr = clamp(k * 0.16 + (fillN - i - 1 > 0 ? (fillN - i - 1) * 0.16 : 0)), y = lerp(-60, q.y, dr * dr), bo = dr >= 1 ? 0 : 0; return dr > 0 && y > 260 ? <Tok key={i} {...q} y={y + bo} a={q.a + (1 - dr) * 300} /> : null; })}</g></g>
      {/* token jatuh di atas mulut balang */}
      {TK.map((q, i) => { const dr = clamp((fillN - i) * 0.16), y = lerp(-60, q.y, dr * dr); return dr > 0 && dr < 1 && y <= 262 ? <Tok key={i} {...q} x={lerp(q.x, 1180 + (q.x - 1180) * 0.5, clamp((262 - y) / 262))} y={y} a={q.a + (1 - dr) * 300} /> : null; })}
      {/* garis balang kapur */}
      {[0, 1].map((k) => <path key={k} d={jar(sc(k))} stroke="#fff" strokeWidth={k ? 5 : 11} fill="none" strokeLinecap="round" opacity={k ? 0.6 : 0.95} strokeDasharray={k ? '60 9' : '140 5'} />)}<path d={`M974 ${330 + sc(3) * 0.5}H1386`} stroke="#fff" strokeWidth={26} strokeLinecap="round" /><path d="M980 322H1380" stroke="#9fc4ef" strokeWidth={6} strokeLinecap="round" /><path d="M960 520V820" stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.55} /><path d="M960 850V870" stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.55} />
      {/* reben dan label hati */}
      <path d="M990 392Q1180 430 1370 392" stroke="#ff6f91" strokeWidth={28} fill="none" strokeLinecap="round" /><g transform={`translate(1180 620) rotate(${2 * wave(t, 2)})`}><path d="M-122 -84Q0 -98 124 -82Q132 0 120 86Q0 98 -122 84Q-132 0 -122 -84Z" fill="#fffaf0" /><path d="M0 60C-90 -2 -60 -66 -20 -56C-8 -53 0 -44 0 -34C0 -44 8 -53 20 -56C60 -66 90 -2 0 60Z" fill="#ff6f91" transform={`scale(${1 + 0.05 * wave(t, 8)})`} /><path d="M-44 -34Q-30 -48 -16 -42" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
      {/* kad lap di kiri: bulatan kemajuan */}
      {seq(5, (i) => <g key={i} transform={`translate(${200 + i * 110} 880)`}><circle r={34} fill={fillN / NT > (i + 0.9) / 5 && emp < 0.5 ? C[i] : '#3f74b8'} stroke="#fff" strokeWidth={7} strokeDasharray="30 4" />{fillN / NT > (i + 0.9) / 5 && emp < 0.5 && <path d="M-14 0L-3 12L16 -12" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />}</g>)}
      <path d={`M${HX(400)} ${H}`} opacity={0} />
    </Sv>
  );
};
