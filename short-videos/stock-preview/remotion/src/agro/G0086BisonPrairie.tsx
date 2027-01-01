import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Risograph: profil bison besar di prairie, ribut kejauhan, titik halftone dan dakwat bertindih. */
const BR = '#8a4630', BU = '#2f4f8f', YE = '#f4b53c', PAP = '#f6eedb';
const dots = (x0: number, y0: number, x1: number, y1: number, g: number, f: (x: number, y: number) => number) => { let d = ''; for (let j = 0; y0 + j * g < y1; j++) for (let x = x0 + (j % 2) * g * 0.5; x < x1; x += g) { const y = y0 + j * g, r = f(x, y); if (r > 0.8) d += `M${(x - r).toFixed(1)} ${y}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(2 * r).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(-2 * r).toFixed(1)} 0`; } return d; };
const BODY = [-20, 640, 120, 470, 320, 400, 480, 290, 640, 220, 780, 260, 880, 360, 930, 430, 1010, 470, 1060, 560, 1080, 680, 1040, 760, 980, 790, 930, 760, 900, 860, 820, 940, 760, 860, 640, 900, 420, 860, 200, 850, 120, 1100, -60, 1100];
export const G0086BisonPrairie: React.FC = () => {
  const t = useT(), nd = wave(t, 1) * 1.6, fl = Math.max(pulseX(t, 0.3, 0.012), pulseX(t, 0.335, 0.008) * 0.8, pulseX(t, 0.78, 0.012)), bl = Math.max(0, 1 - Math.abs(((t * 2) % 1) - 0.6) / 0.03);
  return (
    <AbsoluteFill style={{background: PAP}}><Svg>
      <defs><clipPath id="b"><path d={sm(BODY)} /></clipPath></defs>
      <rect y={0} width={W} height={720} fill={YE} opacity={0.55} /><path d={dots(0, 0, W, 560, 24, (x, y) => 11 * Math.max(0, 1 - y / 520) * (0.9 + 0.1 * wave(t, 1, x / 900)))} fill={BU} opacity={0.75} />
      <g transform={`translate(${wave(t, 1) * 26} 0)`}><path d={sm([1120, 300, 1160, 200, 1300, 190, 1380, 110, 1540, 120, 1620, 190, 1780, 180, 1840, 290, 1800, 360, 1500, 380, 1200, 370])} fill={BU} /><path d={sm([1190, 280, 1260, 230, 1380, 220, 1480, 170, 1600, 220, 1720, 240, 1740, 300, 1500, 320])} fill={PAP} opacity={0.3 + fl * 0.6} /><path d={R(4, 46, (r) => { const u = (t * 4 + r()) % 1, x = 1210 + r() * 560; return `M${x - u * 40} ${370 + u * 300}l-12 40`; }).join('')} stroke={BU} strokeWidth={5} opacity={0.7} strokeLinecap="round" />{fl > 0.05 && <path d="M1470 370L1410 500H1460L1400 660L1540 470H1484L1530 370Z" fill={YE} stroke={BR} strokeWidth={6} opacity={fl} />}</g>
      <path d="M0 700C400 670 900 690 1400 670S1800 680 1920 690V1100H0Z" fill={YE} /><path d={dots(0, 690, W, 1080, 20, (x, y) => 9 * ((y - 680) / 400))} fill={BR} opacity={0.7} />
      <g transform="translate(8 -6)" opacity={0.85}><path d={sm(BODY)} fill={YE} /></g>
      <g transform={`rotate(${nd} 400 900)`}><path d={sm(BODY)} fill={BR} /><g clipPath="url(#b)"><path d={dots(-60, 200, 1120, 1100, 19, (x, y) => { const h = Math.hypot((x - 760) / 360, (y - 620) / 330); return 12 * Math.max(0, 1.15 - h) + 2.5; })} fill={BU} opacity={0.85} /></g>
        {R(6, 260, (r, i) => { const x = 470 + r() * 540, y = 300 + r() * 520, u = Math.hypot((x - 740) / 300, (y - 560) / 300); return u > 1 ? null : <path key={i} d={`M${x} ${y}q${-16 + wave(t, 2, x / 800) * 10} ${18} ${-10 + wave(t, 2, x / 800) * 16} ${44 + r() * 20}`} stroke={i % 3 ? BU : '#5a2a1e'} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.85} />; })}
        <path d={hairs([700, 240, 800, 280, 880, 360, 930, 430], 50, 54, 5, 0.3, false)} stroke={BR} strokeWidth={9} strokeLinecap="round" fill="none" /><path d={tube([880, 420, 930, 360, 920, 290, 880, 250], [34, 28, 17, 3])} fill={PAP} stroke={BU} strokeWidth={6} /><path d="M902 380q18 10 34 2M908 346q14 8 26 2" stroke={BU} strokeWidth={5} /><path d={sm([820, 460, 770, 440, 740, 470, 770, 500, 820, 496])} fill="#5a2a1e" stroke={BU} strokeWidth={5} />
        <ellipse cx={936} cy={540} rx={20} ry={17} fill={PAP} /><circle cx={940} cy={541} r={12} fill={BU} />{bl > 0.05 && <ellipse cx={936} cy={540} rx={22} ry={19 * bl} fill={BR} />}<path d="M908 516q26 -22 54 -4" stroke="#5a2a1e" strokeWidth={9} fill="none" strokeLinecap="round" /><path d={sm([1030, 690, 1060, 686, 1064, 712, 1038, 718])} fill={BU} /><path d="M980 766q40 0 60 -24" stroke={BU} strokeWidth={7} fill="none" strokeLinecap="round" /><path d={hairs([980, 780, 920, 790, 860, 880, 810, 930, 770, 880], 60, 62, 8, 0, false)} stroke="#5a2a1e" strokeWidth={8} strokeLinecap="round" fill="none" />
        {[0, 1, 2].map((i) => { const u = (t * 3 + i / 3) % 1; return <path key={i} d={dots(1060, 620, 1060 + 320, 800, 18, (x, y) => 9 * Math.max(0, 1 - Math.hypot((x - 1080 - u * 220) / (40 + u * 90), (y - 710 + u * 30) / (26 + u * 60))) * (1 - u) * 1.6)} fill={PAP} />; })}</g>
      {R(9, 90, (r, i) => { const x = i * 22 - 20, h = 60 + r() * 150, s = wave(t, 2, -x / 1500) * 22; return <path key={i} d={`M${x} 1090Q${x + s * 0.3} ${1090 - h * 0.6} ${x + s} ${1090 - h}`} stroke={i % 3 === 0 ? BU : i % 3 === 1 ? BR : YE} strokeWidth={8} fill="none" strokeLinecap="round" />; })}
    </Svg></AbsoluteFill>
  );
};
function pulseX(t: number, c: number, w0: number) { const d = ((((t - c) % 1) + 1.5) % 1) - 0.5; return Math.exp(-((d / w0) ** 2)); }
