import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** stetoskop memeriksa orb kecerdasan, denyut teratur | denyut, gelombang lalu */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

const S0: React.FC = () => {
  const t = useT();
const IK = '#2c3178', RD = '#e5484d', bt = mod(t * 6), lb = pulse(bt, 0.12, 0.05) + 0.6 * pulse(bt, 0.3, 0.05), X = 1240, Y = 640, ecg = (x: number) => { const u = mod((x - 1920 * t) / 320); return u > 0.3 && u < 0.34 ? -16 : Math.abs(u - 0.42) < 0.02 ? 22 : Math.abs(u - 0.46) < 0.022 ? -130 * (1 - Math.abs(u - 0.46) / 0.022) : Math.abs(u - 0.51) < 0.02 ? 56 * (1 - Math.abs(u - 0.51) / 0.02) : u > 0.6 && u < 0.72 ? -26 * Math.sin((u - 0.6) / 0.12 * Math.PI) : 0; };
return <>
  <rect width={W} height={H} fill="#fbf8ff" /><path d={N(49).map((i) => `M${i * 40} 0V1080`).join('') + N(28).map((i) => `M0 ${i * 40}H1920`).join('')} stroke="#ebe5f8" strokeWidth={2} /><path d={pl(N(385).map((i) => [i * 5, 920 + ecg(i * 5)]), false)} stroke={RD} strokeWidth={7} fill="none" strokeLinejoin="round" /><path d={pl(N(385).map((i) => [i * 5, 920 + ecg(i * 5)]), false)} stroke={RD} strokeWidth={22} fill="none" strokeLinejoin="round" opacity={0.1} />
  {N(3).map((i) => { const u = mod(t * 6 + i / 3); return <circle key={i} cx={X} cy={Y} r={196 + u * 120} fill="none" stroke="#7f87e0" strokeWidth={4} opacity={0.6 * (1 - u)} strokeDasharray="10 14" />; })}
  <g transform={`translate(${X} ${Y}) scale(${1 + 0.03 * lb})`}><circle r={190} fill="#e6e8ff" /><path d="M-70 -176A190 190 0 0 0 -70 176A230 230 0 0 1 -70 -176Z" fill="#fff" opacity={0.8} /><circle r={190} fill="none" stroke={IK} strokeWidth={9} /><ellipse rx={190} ry={58} fill="none" stroke={IK} strokeWidth={4} strokeDasharray="8 12" /><ellipse rx={Math.abs(Math.cos(TAU * t)) * 190} ry={190} fill="none" stroke={IK} strokeWidth={4} strokeDasharray="8 12" />{[-44, 52].map((x) => <path key={x} d={`M${x - 24} -40Q${x} ${-62} ${x + 24} -40`} stroke={IK} strokeWidth={9} fill="none" strokeLinecap="round" />)}<path d="M-30 30Q4 58 38 30" stroke={IK} strokeWidth={9} fill="none" strokeLinecap="round" /><path d={`M4 ${116}C-34 90 -30 60 -12 62C-2 62 4 72 4 78C4 72 10 62 20 62C38 60 42 90 4 116Z`} fill={RD} transform={`translate(0 4) scale(${1 + 0.16 * lb})`} /></g>
  <path d={`M${X - 186} ${Y + 30}C${900} ${Y + 90 + 10 * wave(t, 1)} ${860} 800 700 760C540 720 470 560 ${480} 430`} stroke={IK} strokeWidth={30} fill="none" strokeLinecap="round" /><path d={`M${X - 186} ${Y + 30}C${900} ${Y + 90 + 10 * wave(t, 1)} ${860} 800 700 760C540 720 470 560 ${480} 430`} stroke="#8f97ee" strokeWidth={15} fill="none" strokeLinecap="round" /><path d={`M${X - 186} ${Y + 30}C${900} ${Y + 90 + 10 * wave(t, 1)} ${860} 800 700 760C540 720 470 560 ${480} 430`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray="26 134" strokeDashoffset={t * 160 * 12} />
  <path d="M480 440C400 400 330 300 320 170Q318 130 356 120M480 440C560 400 630 300 640 170Q642 130 604 120" stroke={IK} strokeWidth={30} fill="none" strokeLinecap="round" /><path d="M480 440C400 400 330 300 320 170Q318 130 356 120M480 440C560 400 630 300 640 170Q642 130 604 120" stroke="#dfe2ff" strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M440 400Q480 450 520 400L500 470H460Z" fill={IK} /><ellipse cx={370} cy={117} rx={24} ry={17} fill={RD} stroke={IK} strokeWidth={7} /><ellipse cx={590} cy={117} rx={24} ry={17} fill={RD} stroke={IK} strokeWidth={7} />
  <g transform={`translate(${X - 178} ${Y + 34}) rotate(8) scale(${1 + 0.05 * lb})`}><circle r={66} fill="#fff" stroke={IK} strokeWidth={9} /><circle r={45} fill="#dfe2ff" stroke={IK} strokeWidth={6} /><circle r={19} fill={RD} /></g>
</>;
};

export const Z0765StethoscopeOrb: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
