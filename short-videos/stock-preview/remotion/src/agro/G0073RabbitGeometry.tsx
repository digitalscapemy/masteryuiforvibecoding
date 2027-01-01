import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Binaan geometri: bulatan nisbah emas berpusing masuk dan membentuk arnab Flemish Giant. */
const OR = '#f28c38', BL = '#12264f', PAP = '#f4ecdc';
const C: [number, number, number][] = [[760, 640, 290], [560, 760, 180], [1010, 480, 179], [1120, 540, 111], [960, 250, 111], [1040, 220, 111], [420, 720, 69], [1180, 580, 43], [1040, 860, 69], [760, 900, 111], [1052, 452, 26]];
export const G0073RabbitGeometry: React.FC = () => {
  const t = (useT() + 0.58) % 1, f = gate(t, 0.34, 0.46, 0.78, 0.9), tw = wave(t, 3) * 5 * f;
  return (
    <AbsoluteFill style={{background: PAP}}><Svg>
      <defs><clipPath id="r"><path d={sm([360, 800, 400, 640, 560, 460, 760, 360, 880, 380, 930, 330, 1010, 302, 1110, 340, 1190, 440, 1226, 560, 1200, 620, 1120, 640, 1060, 700, 1070, 900, 1040, 926, 480, 930, 380, 890])} /></clipPath></defs>
      <path d={Array.from({length: 49}, (_, i) => `M${i * 40} 0V1080`).join('') + Array.from({length: 28}, (_, i) => `M0 ${i * 40}H1920`).join('')} stroke={BL} strokeWidth={1.2} opacity={0.1} /><path d="M0 930H1920M760 0V1080M1010 0V1080" stroke={BL} strokeWidth={2.4} opacity={0.3} strokeDasharray="14 10" strokeDashoffset={-t * 24 * 6} />
      <g opacity={f}>{[[-14, 940, 290], [10, 1020, 290]].map(([a, x, y], i) => <g key={i} transform={`rotate(${a + tw * (i ? 1 : -1)} ${x} 340)`}><path d={`M${x - 46} 350C${x - 76} 200 ${x - 40} 60 ${x} 24C${x + 40} 60 ${x + 76} 200 ${x + 46} 350Z`} fill={i ? OR : '#d9732a'} /><path d={`M${x - 20} 330C${x - 40} 210 ${x - 20} 110 ${x} 80C${x + 20} 110 ${x + 40} 210 ${x + 20} 330Z`} fill={PAP} opacity={0.8} /><path d={`M${x} ${y}`} /></g>)}
        <path d={sm([360, 800, 400, 640, 560, 460, 760, 360, 880, 380, 930, 330, 1010, 302, 1110, 340, 1190, 440, 1226, 560, 1200, 620, 1120, 640, 1060, 700, 1070, 900, 1040, 926, 480, 930, 380, 890])} fill={OR} /><g clipPath="url(#r)"><circle cx={600} cy={770} r={190} fill="#d9732a" /><circle cx={600} cy={770} r={111} fill={OR} /><circle cx={1010} cy={700} r={111} fill={PAP} opacity={0.9} /><path d="M360 880H1080V940H360Z" fill={BL} opacity={0.18} /></g>
        <circle cx={400} cy={760} r={66} fill={PAP} /><path d="M560 930C560 870 700 850 800 880L830 930Z" fill="#b85a1c" /><path d="M960 930C960 890 1040 880 1100 900L1110 930Z" fill="#b85a1c" /><circle cx={1092} cy={462} r={27} fill={BL} /><circle cx={1100} cy={452} r={9} fill={PAP} /><path d="M1202 540L1232 556L1208 578Z" fill={BL} /><path d="M1206 580Q1180 612 1150 604" stroke={BL} strokeWidth={7} fill="none" strokeLinecap="round" />{[0, 1, 2].map((i) => <path key={i} d={`M1176 ${570 + i * 12}L${1330 + i * 6} ${540 + i * 36 + tw}`} stroke={BL} strokeWidth={3.4} />)}</g>
      {C.map(([x, y, r], i) => { const a = gate(t, 0.03 + i * 0.022, 0.16 + i * 0.022, 0.86 + i * 0.008, 0.96), an = (i / C.length) * TAU, X = x + Math.cos(an) * (1 - a) * 700, Y = y + Math.sin(an) * (1 - a) * 500, L = TAU * r; return a < 0.01 ? null : <g key={i} opacity={0.35 + 0.65 * (1 - f * 0.75)}><circle cx={X} cy={Y} r={r} fill="none" stroke={BL} strokeWidth={4} strokeDasharray={`${L * a} ${L}`} transform={`rotate(${an * 57 + t * 360} ${X} ${Y})`} /><path d={`M${X - 9} ${Y}h18M${X} ${Y - 9}v18`} stroke={OR} strokeWidth={4} /><path d={`M${X} ${Y}L${X + Math.cos(an + t * TAU) * r * a} ${Y + Math.sin(an + t * TAU) * r * a}`} stroke={OR} strokeWidth={2.6} strokeDasharray="8 7" /><circle cx={X + Math.cos(an + t * TAU) * r} cy={Y + Math.sin(an + t * TAU) * r} r={7} fill={OR} /></g>; })}
      <g transform={`translate(1560 760)`} opacity={0.9}><circle r={111} fill="none" stroke={BL} strokeWidth={4} /><g transform={`rotate(${t * 360})`}><path d="M0 -150L-14 -120H-8L-40 100M0 -150L14 -120H8L40 100" stroke={BL} strokeWidth={9} fill="none" strokeLinecap="round" /><circle cy={-140} r={16} fill={OR} stroke={BL} strokeWidth={5} /></g></g>
      <path d="M40 40H120M40 40V120M1880 40H1800M1880 40V120M40 1040H120M40 1040V960M1880 1040H1800M1880 1040V960" stroke={BL} strokeWidth={7} />
    </Svg></AbsoluteFill>
  );
};
