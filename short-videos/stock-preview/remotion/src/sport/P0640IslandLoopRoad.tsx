import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, seq, sm, Sv} from './P0601StartCorral';

const CX = 820, CY = 550, rad = (a: number) => 1 + 0.16 * Math.sin(a * 2 + 0.6) + 0.1 * Math.sin(a * 3 + 2) + 0.05 * Math.sin(a * 5);
const ring = (s: number, w = 0, t = 0, k = 7) => seq(40, (i) => { const a = (i / 40) * TAU, q = rad(a) * s + w * Math.sin(k * a + TAU * t); return [CX + Math.cos(a) * q * 1.32, CY + Math.sin(a) * q]; });
const at = (u: number, s: number) => { const a = u * TAU, q = rad(a) * s; return [CX + Math.cos(a) * q * 1.32, CY + Math.sin(a) * q]; };
const r = mulberry32(221), PALM = seq(30, () => { const a = r() * TAU, s = (r() > 0.55 ? 338 : 130 + r() * 110); return {p: at(a / TAU, s), s: 0.55 + r() * 0.5, o: r()}; }), COR = seq(26, () => ({p: at(r(), 430 + r() * 50), s: 10 + r() * 24, c: ['#f59a8b', '#e8748a', '#ffd08a', '#8fd6c0'][Math.floor(r() * 4)]}));
/** Jalan keliling pulau karang berbendera, potongan kertas dari atas. */
export const P0640IslandLoopRoad: React.FC = () => {
  const t = useT(), L = (d: string, c: string, e = 9) => <g><path d={d} fill="#063c4e" opacity={0.22} transform={`translate(${e} ${e * 1.3})`} /><path d={d} fill={c} /></g>;
  return (
    <Sv bg="#0e6f8c">
      {[640, 575, 520].map((s, i) => <g key={i}>{L(sm(ring(s, 10 + i * 2, (i % 2 ? 1 : -1) * t + i * 0.3, 7 + i), true), ['#158aa3', '#2aa7b6', '#55c4c4'][i])}</g>)}
      {COR.map((c, i) => <g key={i}>{L(sm(seq(7, (k) => { const a = (k / 7) * TAU, q = c.s * (k % 2 ? 1.1 : 0.72); return [c.p[0] + Math.cos(a) * q, c.p[1] + Math.sin(a) * q]; }), true), c.c, 4)}</g>)}
      {L(sm(ring(430 + 9 * wave(t, 2), 8, t, 9), true), '#9fe3da')}{L(sm(ring(408 + 9 * wave(t, 2, -0.08), 7, -t, 11), true), '#f4fffb')}{L(sm(ring(388, 0), true), '#f6dfa8')}
      {L(sm(ring(350), true), '#8cc46c')}
      {/* jalan */}
      <path d={sm(ring(298), true)} fill="none" stroke="#3c6e3f" strokeWidth={58} opacity={0.35} transform="translate(5 7)" /><path d={sm(ring(298), true)} fill="none" stroke="#fff8e8" strokeWidth={56} /><path d={sm(ring(298), true)} fill="none" stroke="#56606f" strokeWidth={42} /><path d={sm(ring(298), true)} fill="none" stroke="#ffd35a" strokeWidth={5} pathLength={720} strokeDasharray="7 5" strokeDashoffset={-36 * t} />
      {L(sm(ring(245), true), '#6fb05c')}{L(sm(ring(170, 6, 0, 5), true), '#549a55')}{L(sm(ring(108, 7, 0.3, 6), true), '#3f8450')}{L(sm(ring(52, 4, 0.1, 5), true), '#8a6a4f', 6)}{L(sm(ring(30, 2, 0.2, 5), true), '#3fb8c8', 3)}
      {PALM.map((q, i) => <g key={i} transform={`translate(${q.p[0]} ${q.p[1]}) scale(${q.s}) rotate(${6 * wave(t, 2, q.o) + q.o * 300})`}><g opacity={0.25} transform="translate(8 11)">{seq(7, (k) => <path key={k} d="M0 0Q24 -16 56 0Q24 12 0 0Z" fill="#143f2a" transform={`rotate(${k * 51.4})`} />)}</g>{seq(7, (k) => <path key={k} d="M0 0Q24 -16 56 0Q24 12 0 0Z" fill={k % 2 ? '#2f7d4c' : '#46a061'} transform={`rotate(${k * 51.4})`} />)}<circle r={7} fill="#a8743f" /></g>)}
      {/* bendera tepi jalan */}
      {seq(16, (i) => { const a = at(i / 16, 333), w = 6 * wave(t, 3, i * 0.19); return <g key={i}><path d={`M${a[0]} ${a[1]}v-46`} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><path d={`M${a[0] + 4} ${a[1] - 34}l36 ${10 + w}l-34 14Z`} fill="#063c4e" opacity={0.22} /><path d={`M${a[0]} ${a[1] - 46}l38 ${11 + w}l-38 15Z`} fill={i % 2 ? '#ef5a4c' : '#ffb13a'} /></g>; })}
      {/* garisan mula */}
      {(() => { const a = at(0.03, 276), b = at(0.03, 320), dx = (b[0] - a[0]) / 5, dy = (b[1] - a[1]) / 5, n = Math.hypot(dx, dy); return seq(10, (i) => { const c = i % 5, d = Math.floor(i / 5); return <path key={i} d={`M${a[0] + dx * c - (dy / n) * 10 * d} ${a[1] + dy * c + (dx / n) * 10 * d}l${dx} ${dy}l${(-dy / n) * 10} ${(dx / n) * 10}l${-dx} ${-dy}Z`} fill={(c + d) % 2 ? '#fff' : '#20262e'} />; }); })()}
      {/* bot pengiring */}
      {[0, 0.38, 0.7].map((o, i) => { const u = fr(t + o), a = at(u, 600), b = at(u + 0.004, 600), g = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI; return <g key={i} transform={`translate(${a[0]} ${a[1]}) rotate(${g})`}><path d="M-36 0Q-90 -26 -150 -44M-36 0Q-90 26 -150 44" stroke="#eafffa" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" /><path d="M-40 -16H14Q40 -12 58 0Q40 12 14 16H-40Z" fill="#063c4e" opacity={0.25} transform="translate(6 9)" /><path d="M-40 -16H14Q40 -12 58 0Q40 12 14 16H-40Z" fill="#fff" /><path d="M-26 -9H8V9H-26Z" fill={['#ef5a4c', '#ffb13a', '#7d5fc0'][i]} /></g>; })}
      {seq(3, (i) => { const u = fr(t + i * 0.36), x = u * 2300 - 190; return <g key={i} transform={`translate(${x} ${150 + i * 380}) scale(${1.1 - i * 0.14})`}><path d="M-120 30q-44 -6 -36 -42q8 -32 46 -26q14 -50 68 -42q34 -40 84 -10q56 -8 58 40q40 6 30 44q-6 34 -46 36Z" fill="#063c4e" opacity={0.18} transform="translate(44 60)" /><path d="M-120 30q-44 -6 -36 -42q8 -32 46 -26q14 -50 68 -42q34 -40 84 -10q56 -8 58 40q40 6 30 44q-6 34 -46 36Z" fill="#fff" opacity={0.95} /></g>; })}
      <path d={`M${W} 0H${W}V${H}`} fill="none" />
    </Sv>
  );
};
