import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Padang kincir kertas gaya risograph dua dakwat, sedikit tersasar. */
const O = '#ff6b3a', B = '#2947c9', P = '#f6efdc';
type Pw = {x: number; y: number; s: number; k: number; ph: number; v: number};
const PWS: Pw[] = (() => {
  const r = mulberry32(21), o: Pw[] = [];
  [[640, 11, 0.24], [716, 9, 0.38], [820, 7, 0.6]].forEach(([y, n, s], j) => { for (let i = 0; i < n; i++) o.push({x: ((i + 0.5 + (r() - 0.5) * 0.5) / n) * W, y: y + (r() - 0.5) * 34 + 24 * Math.sin((i / n) * 5 + j), s, k: 3 + Math.floor(r() * 3), ph: r(), v: Math.floor(r() * 3)}); });
  o.push({x: 1370, y: 560, s: 1.5, k: 2, ph: 0.1, v: 0}, {x: 1720, y: 800, s: 0.98, k: 3, ph: 0.5, v: 2}, {x: 330, y: 850, s: 0.86, k: 3, ph: 0.8, v: 1});
  return o;
})();
const GR = (() => { const r = mulberry32(2); return Array.from({length: 210}, () => ({x: r() * W, y: 700 + r() * 380, h: 24 + r() * 46, p: r()})); })();
const NOISE = (() => { const r = mulberry32(8); return Array.from({length: 1500}, () => `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}h${(1 + r() * 2.4).toFixed(1)}`).join(''); })();
const BL = 'M0 0L0 -150C44 -150 96 -128 106 -106Z', FOLD = 'M0 0C-4 -60 -2 -110 0 -150C30 -118 34 -60 0 0Z';
const N8 = [0, 1, 2, 3];
const layer = (t: number, ink: 0 | 1 | 2) => (
  <g>
    {PWS.map((p, i) => {
      const len = p.s < 0.5 ? 210 : p.s < 1 ? 300 : 420, sw = 3 * wave(t, 1, p.ph), rot = 360 * p.k * t + p.ph * 360;
      return (
        <g key={i} transform={`translate(${p.x} ${p.y}) scale(${p.s}) rotate(${sw} 0 ${len})`}>
          {ink === 1 && <path d={`M-6 0L-8 ${len}H8L6 0Z`} fill={B} />}
          <g transform={`rotate(${rot})`}>
            {N8.map((q) => <g key={q} transform={`rotate(${q * 90})`}>
              {ink === 2 ? <path d={BL} fill={P} stroke={P} strokeWidth={5} /> : ink === 0 ? <>{p.v !== 1 && <path d={BL} fill={p.v === 2 ? 'url(#ho)' : O} />}<path d={FOLD} fill={p.v === 1 ? O : 'none'} opacity={0.5} /></> : <><path d={BL} fill={p.v === 1 ? B : 'url(#hb)'} opacity={p.v === 1 ? 0.92 : 0.8} /><path d={FOLD} fill={B} opacity={p.v === 0 ? 0.95 : 0.7} /></>}
            </g>)}
          </g>
          {ink === 2 ? null : ink === 0 ? <circle r={19} fill={O} /> : <circle r={9} fill={B} />}
        </g>
      );
    })}
  </g>
);

export const M462PinwheelField: React.FC = () => {
  const t = useT(), m = {mixBlendMode: 'multiply' as const};
  const cl = (x: number, y: number, s: number) => `M${x - 190 * s} ${y}C${x - 200 * s} ${y - 50 * s} ${x - 120 * s} ${y - 70 * s} ${x - 90 * s} ${y - 40 * s}C${x - 70 * s} ${y - 110 * s} ${x + 40 * s} ${y - 110 * s} ${x + 60 * s} ${y - 46 * s}C${x + 110 * s} ${y - 80 * s} ${x + 190 * s} ${y - 50 * s} ${x + 180 * s} ${y}Z`;
  return (
    <AbsoluteFill style={{background: P}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="ho" width={11} height={11} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={5.5} cy={5.5} r={3.8} fill={O} /></pattern>
          <pattern id="hb" width={11} height={11} patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><circle cx={5.5} cy={5.5} r={2.6} fill={B} /></pattern>
          <pattern id="hs" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={8} cy={8} r={3.4} fill={B} /></pattern>
          <pattern id="hg" width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(12)"><path d="M0 4.5H9" stroke={B} strokeWidth={3} /></pattern>
          <linearGradient id="fa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#000" /></linearGradient><mask id="mk"><rect width={W} height={620} fill="url(#fa)" /></mask>
        </defs>
        <rect width={W} height={H} fill={P} />
        <g mask="url(#mk)" opacity={0.55}><rect width={W} height={620} fill="url(#hs)" /></g>
        <g style={m}><path d="M420 118A150 150 0 1 0 540 336A124 124 0 1 1 420 118Z" fill={O} /></g>
        <g transform={`translate(${26 * wave(t, 1)} 0)`}><path d={cl(840, 330, 1.05)} fill={P} /><path d={cl(840, 330, 1.05)} fill="url(#ho)" opacity={0.55} style={m} /></g>
        <g transform={`translate(${-34 * wave(t, 1, 0.2)} 0)`}><path d={cl(1690, 230, 0.8)} fill={P} /><path d={cl(1690, 230, 0.8)} fill="url(#hg)" opacity={0.5} style={m} /></g>
        <g style={m}><path d="M0 640Q420 540 900 650T1920 600V1080H0Z" fill={O} opacity={0.55} /><path d="M0 760Q520 660 1080 770T1920 730V1080H0Z" fill={O} opacity={0.75} /><path d="M6 646Q426 546 906 656T1926 606V760Q1500 700 1080 776T0 766Z" fill="url(#hg)" opacity={0.5} /><path d="M0 930Q600 850 1200 940T1920 910V1080H0Z" fill={B} opacity={0.9} /></g>
        {layer(t, 2)}<g style={m}>{layer(t, 0)}</g><g style={m} transform="translate(5 4)">{layer(t, 1)}</g>
        <g style={m} stroke={B} strokeWidth={4} strokeLinecap="round" fill="none">{GR.map((g, i) => { const s = 12 * wave(t, 2, g.p + g.x / 1900); return <path key={i} d={`M${g.x} ${g.y}q${s * 0.3} ${-g.h * 0.6} ${s} ${-g.h}`} opacity={0.65} />; })}</g>
        <path d={NOISE} stroke={P} strokeWidth={2} opacity={0.8} />
      </svg>
    </AbsoluteFill>
  );
};
