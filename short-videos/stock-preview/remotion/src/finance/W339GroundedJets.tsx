import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Risograph: pesawat kargo tersusun tersadai di gurun, dilihat dari udara; bayang matahari berpusing dan habuk melintas. */
const r = mulberry32(339), O = '#ff7a3c', B = '#24549c', P = '#f6ead3';
const PLANE = 'M0 -168C16 -156 20 -128 20 -96L20 -52L158 40C166 46 168 56 168 70L20 30L16 104L62 140V160L6 146L0 156L-6 146L-62 160V140L-16 104L-20 30L-168 70C-168 56 -166 46 -158 40L-20 -52V-96C-20 -128 -16 -156 0 -168Z';
const GR = Array.from({length: 420}, () => ({x: r() * W, y: r() * H, s: 0.8 + r() * 2.2, c: r() > 0.5}));
const DN = Array.from({length: 13}, (_, i) => ({y: i * 92 - 20, a: 16 + r() * 26, p: r(), w: 12 + r() * 20}));
const JET: {x: number; y: number}[] = []; for (let c = 0; c < 4; c++) for (let q = 0; q < 4; q++) JET.push({x: 190 + c * 300 + (q % 2) * 90, y: 130 + q * 278});
export const W339GroundedJets: React.FC = () => {
  const t = useT(), a = 0.9 + 0.75 * wave(t, 1), L = 46 + 26 * wave(t, 1, 0.25), sx = Math.cos(a) * L, sy = Math.sin(a) * L;
  return (
    <AbsoluteFill style={{background: P}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><pattern id="h339" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="6.5" cy="6.5" r="3.7" fill={O} /></pattern><pattern id="b339" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(62)"><circle cx="5.5" cy="5.5" r="3.6" fill={B} /></pattern></defs>
      <rect width={W} height={H} fill={P} /><rect width={W} height={H} fill={O} opacity={0.42} />
      {DN.map((d, i) => { const n = Array.from({length: 25}, (_, k) => `${k * 82 - 20} ${(d.y + d.a * Math.sin(k * 0.62 + i * 1.3 + TAU * t * (i % 2 ? 1 : -1) * 0 + 0.5 * wave(t, 1, d.p))).toFixed(1)}`).join('L'); return <path key={i} d={`M${n}`} fill="none" stroke="url(#h339)" strokeWidth={d.w + 20} opacity={0.9} />; })}
      {/* apron */}
      <path d="M20 -20H1290V1100H20Z" fill={P} opacity={0.72} transform="rotate(-1.5 650 540)" /><g stroke={B} strokeWidth={5} opacity={0.5} strokeDasharray="34 22" fill="none"><path d="M36 270H1280M36 548H1280M36 826H1280" transform="rotate(-1.5 650 540)" /></g>
      {/* landasan kosong berpepenjuru di kanan */}
      <g transform="rotate(9 1600 540)"><rect x={1480} y={-200} width={190} height={1500} fill={B} opacity={0.82} /><rect x={1480} y={-200} width={190} height={1500} fill="url(#h339)" opacity={0.25} />{Array.from({length: 16}, (_, i) => <rect key={i} x={1569} y={-180 + i * 92} width={12} height={52} fill={P} />)}{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={1498 + i * 27} y={960} width={15} height={96} fill={P} />)}<path d="M1492 -200V1300M1658 -200V1300" stroke={P} strokeWidth={5} /></g>
      {JET.map((j, i) => <g key={i} transform={`translate(${j.x} ${j.y}) rotate(-1.5)`}><path d={PLANE} fill="url(#b339)" opacity={0.95} transform={`translate(${sx} ${sy}) scale(.86)`} /><g transform="scale(.86)"><path d={PLANE} fill={P} /><path d={PLANE} fill="none" stroke={B} strokeWidth={6} strokeLinejoin="round" /><path d="M0 -168C16 -156 20 -128 20 -96L20 -52L158 40C166 46 168 56 168 70L20 30L16 104L62 140V160L6 146L0 156Z" fill="url(#h339)" opacity={0.6} transform="translate(3 2)" />
        {[-104, -62, 62, 104].map((x) => <rect key={x} x={x - 11} y={Math.abs(x) * 0.56 - 34} width={22} height={44} rx={10} fill={i % 3 ? O : B} stroke={B} strokeWidth={4} />)}<path d="M-12 -132C-6 -142 6 -142 12 -132L10 -120H-10Z" fill={B} /><path d="M-6 96H6V150H-6Z" fill={i % 3 ? O : B} /></g>
        {/* penutup enjin merah dan ganjal */}<circle cx={0} cy={0} r={9} fill={O} opacity={0.6 + 0.4 * wave(t, 2, i * 0.13)} /></g>)}
      {/* semak kering bergolek + habuk */}
      {Array.from({length: 7}, (_, i) => { const q = (t * (1 + (i % 2)) + i * 0.29) % 1, x = -80 + q * (W + 160), y = 120 + i * 140 + 24 * Math.sin(q * 20); return <g key={i} transform={`translate(${x} ${y}) rotate(${q * 900}) scale(${0.7 + (i % 3) * 0.2})`} fill="none" stroke={B} strokeWidth={4}><circle r={20} strokeDasharray="17 6" /><path d="M-16 -8Q0 10 15 -10M-12 12Q2 -12 12 12M-19 2Q0 -4 18 6" /></g>; })}
      {Array.from({length: 5}, (_, i) => { const q = (t + i / 5) % 1; return <path key={i} d={`M${-500 + q * (W + 700)} ${180 + i * 190}q120 -26 240 0t240 0`} stroke={P} strokeWidth={16} strokeLinecap="round" fill="none" opacity={0.55} />; })}
      {GR.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={g.c ? B : P} opacity={0.35} />)}
    </svg></AbsoluteFill>
  );
};
