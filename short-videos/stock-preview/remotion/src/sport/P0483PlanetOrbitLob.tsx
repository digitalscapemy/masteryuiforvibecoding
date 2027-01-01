import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {rnd, arr, Shuttle, Grain, Svg, RG} from './bm';

export const P0483PlanetOrbitLob: React.FC = () => {
  const t = useT(), a = TAU * t - 0.6, ox = Math.cos(a) * 690, oy = Math.sin(a) * 250, tl = -0.3, sx = 960 + ox * Math.cos(tl) - oy * Math.sin(tl), sy = 560 + ox * Math.sin(tl) + oy * Math.cos(tl), dx = -Math.sin(a) * 690, dy = Math.cos(a) * 250, rot = (Math.atan2(dx * Math.sin(tl) + dy * Math.cos(tl), dx * Math.cos(tl) - dy * Math.sin(tl)) * 360) / TAU, front = Math.sin(a) > 0, sc = 1.5 + 0.75 * Math.sin(a);
  const sh = <Shuttle x={sx} y={sy} s={sc} rot={rot} tilt={0.3} spin={TAU * t * 2} pal={{v2: '#b9a8e6', ln: '#8a76c4', band: '#ffc94d'}} />;
  const orb = (f: boolean) => <path d={`M${960 + 690 * Math.cos(tl)} ${560 + 690 * Math.sin(tl)}A690 250 ${(tl * 360) / TAU} 0 ${f ? 1 : 0} ${960 - 690 * Math.cos(tl)} ${560 - 690 * Math.sin(tl)}`} fill="none" stroke="#ffe7a8" strokeWidth={6} strokeDasharray="4 22" strokeLinecap="round" opacity={f ? 0.95 : 0.45} />;
  return (
    <AbsoluteFill><Svg bg="#2a1a5e">
      <defs><RG id="bg" r={0.8} s={[[0, '#5b3aa8'], [0.6, '#33206f'], [1, '#170d3a']]} /><RG id="p" cx={0.36} cy={0.3} r={0.8} s={[[0, '#8ff0c0'], [0.5, '#3fbf8f'], [1, '#156a62']]} /><RG id="m" cx={0.36} cy={0.3} r={0.8} s={[[0, '#fff6d8'], [0.6, '#ffd98a'], [1, '#c98a3c']]} /><RG id="h" s={[[0.6, '#8ff0c0', 0.5], [1, '#8ff0c0', 0]]} /><clipPath id="c"><circle cx={960} cy={560} r={270} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#bg)" />{arr(90, (i) => { const q = rnd(i + 2), s = 1 + q() * 3; return i % 9 ? <circle key={i} cx={q() * W} cy={q() * H} r={s} fill="#fff" opacity={0.55 + 0.4 * wave(t, 1 + (i % 3), q())} /> : <path key={i} d="M0 -16L4 -4L16 0L4 4L0 16L-4 4L-16 0L-4 -4Z" fill="#ffe7a8" transform={`translate(${q() * W} ${q() * H}) scale(${1 + 0.4 * wave(t, 2, q())})`} />; })}
      <path d="M-40 930C300 800 620 1000 960 960C1300 920 1640 800 1960 940V1100H-40Z" fill="#241556" opacity={0.7} />
      {orb(false)}{!front && sh}<circle cx={960} cy={560} r={390} fill="url(#h)" />
      <circle cx={960} cy={560} r={270} fill="url(#p)" /><g clipPath="url(#c)">{[0, 1].map((k) => <g key={k} transform={`translate(${(t - k) * 900 + 250} 0)`}><path d="M560 430L860 400L900 720L540 740ZM590 458L836 432M572 712L872 692M715 445L722 708M566 540L882 520M556 640L890 620" fill="#ff8f6b" stroke="#fff" strokeWidth={9} strokeLinejoin="round" /><path d="M700 380V470M730 760V660" stroke="none" /><path d="M1060 380q60 -40 130 0q40 60 -20 90q-90 20 -110 -90ZM1080 640q70 -50 150 0q10 90 -70 90q-80 0 -80 -90ZM400 300q60 -30 120 10q0 50 -60 50q-60 0 -60 -60Z" fill="#2fa37c" /><path d="M1130 560l16 -50l16 50ZM1170 568l13 -40l13 40ZM440 800l16 -50l16 50Z" fill="#e6fff2" /></g>)}<path d="M960 290A270 270 0 0 1 960 830A340 300 0 0 0 1060 560A340 300 0 0 0 960 290Z" fill="#0c3a44" opacity={0.28} /></g>
      <g transform={`rotate(${-t * 360} 960 560)`}><g transform="translate(960 190)"><circle r={46} fill="url(#m)" /><circle cx={-12} cy={-8} r={9} fill="#e0a95a" opacity={0.6} /><circle cx={14} cy={12} r={12} fill="#e0a95a" opacity={0.6} /></g></g>
      {orb(true)}{front && sh}
    </Svg><Grain a={0.06} /></AbsoluteFill>
  );
};
