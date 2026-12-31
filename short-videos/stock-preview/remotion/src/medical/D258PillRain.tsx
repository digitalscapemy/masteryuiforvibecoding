import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Pop art: kapsul dan tablet jatuh berlapis dengan garis tebal dan titik halftone, tiga lapisan kedalaman. */
const INK = '#1a1033', r = mulberry32(258);
const L = [{n: 26, s: 0.42, k: 1, o: 1}, {n: 17, s: 0.8, k: 2, o: 1}, {n: 8, s: 1.5, k: 3, o: 1}];
const C = [['#ff3d81', '#ffffff'], ['#00b8d9', '#ffe600'], ['#ffe600', '#ff3d81'], ['#ffffff', '#00b8d9'], ['#7c4dff', '#ffffff']];
const P = L.map((l, li) => Array.from({length: l.n}, (_, i) => ({x: ((i + 0.5 + (r() - 0.5) * 0.7) / l.n) * W, p: ((i * 0.618) % 1), a: r() * 360, sp: (r() > 0.5 ? 1 : -1) * (1 + Math.floor(r() * 2)), t: Math.floor(r() * 4), c: C[Math.floor(r() * 5)], li, k: Math.max(1, l.k - Math.floor(r() * 2))})));
const Pill: React.FC<{t: number; c: string[]; sw: number; id: string}> = ({t, c, sw, id}) => {
  const st = {stroke: INK, strokeWidth: sw, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  if (t <= 1) return <g><path d="M0 -46H72A46 46 0 0 1 72 46H0Z" fill={c[1]} {...st} /><path d="M0 -46H-72A46 46 0 0 0 -72 46H0Z" fill={c[0]} {...st} /><path d="M6 14H74A34 34 0 0 0 108 6A40 40 0 0 1 72 40H6Z" fill={`url(#${id})`} /><path d="M-6 14H-108A40 40 0 0 0 -72 40H-6Z" fill={`url(#${id})`} /><path d="M-78 -24H-28" stroke="#fff" strokeWidth={sw * 1.3} strokeLinecap="round" /></g>;
  if (t === 2) return <g><circle r={62} fill={c[0]} {...st} /><circle r={44} fill={c[1]} {...st} strokeWidth={sw * 0.7} /><path d="M-60 14A62 62 0 0 0 60 14A70 70 0 0 1 -60 14Z" fill={`url(#${id})`} /><path d="M-31 -31L31 31" {...st} /></g>;
  return <g><path d="M0 -60L56 -30V30L0 60L-56 30V-30Z" fill={c[0]} {...st} /><path d="M-56 10L0 40L56 10V30L0 60L-56 30Z" fill={`url(#${id})`} /><path d="M0 -26V26M-26 0H26" stroke={c[1]} strokeWidth={sw * 2} strokeLinecap="round" /><path d="M-36 -26L-8 -42" stroke="#fff" strokeWidth={sw * 1.2} strokeLinecap="round" /></g>;
};
export const D258PillRain: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#ffd9e8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="h0" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="2" fill={INK} opacity="0.55" /></pattern><pattern id="h1" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="2.6" fill={INK} opacity="0.5" /></pattern>
          <radialGradient id="dm" cx="0.5" cy="0.5" r="0.62"><stop offset="0" stopColor="#fff" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <pattern id="bg" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="17" cy="17" r="10" fill="#ff8fb8" /></pattern>
        </defs>
        <rect width={W} height={H} fill="#ffe1ec" />
        <g transform={`translate(960 540) rotate(${t * 30})`}>{Array.from({length: 24}, (_, i) => (i % 2 ? <path key={i} d="M0 0L1300 -170V170Z" transform={`rotate(${i * 15})`} fill="#ffc4d9" /> : null))}</g>
        <rect width={W} height={H} fill="url(#bg)" opacity={0.55} /><rect width={W} height={H} fill="url(#dm)" />
        {P.map((l, li) => <g key={li}>{l.map((p, i) => {
          const s = L[li].s, u = (t * p.k + p.p) % 1, m = 170 * s, y = -m + u * (H + 2 * m), cx = Math.abs(p.x - 960) < 330 && li > 0 ? p.x + (p.x < 960 ? -240 : 240) : p.x;
          return <g key={i} transform={`translate(${cx} ${y})`}>{li > 0 && [-1, 0, 1].map((q) => <path key={q} d={`M${q * 44 * s} ${-120 * s - Math.abs(q) * -14}v${-70 * s}`} stroke={INK} strokeWidth={4.5 * s + 1} strokeLinecap="round" />)}<g transform={`rotate(${p.a + 360 * t * p.sp}) scale(${s})`}><g transform={`translate(${8} ${10})`} opacity={0.25}><Pill t={p.t} c={[INK, INK]} sw={7} id="h0" /></g><Pill t={p.t} c={p.c} sw={8} id={li > 1 ? 'h0' : 'h1'} /></g></g>;
        })}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
