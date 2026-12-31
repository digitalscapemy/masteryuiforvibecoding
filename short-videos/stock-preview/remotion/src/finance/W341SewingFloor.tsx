import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Bordir benang: tiga mesin jahit kilang berdenyut laju, berhenti satu demi satu, garis jahitan putus, kemudian bersambung semula. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const CO = ['#b8372e', '#24477f', '#d1982f'];
const BODY = 'M-250 0V-44H-206V-250C-206 -300 -180 -326 -130 -326H190C222 -326 238 -306 238 -276V-190H168V-250H-96C-116 -250 -124 -240 -124 -220V-44H250V0Z';
const Fill: React.FC<{d: string; k: number}> = ({d, k}) => <g><path d={d} fill="#3b2a1c" opacity={0.28} transform="translate(5 8)" /><path d={d} fill={CO[k]} /><path d={d} fill="url(#a341)" /><path d={d} fill="none" stroke={CO[k]} strokeWidth={13} strokeLinejoin="round" /><path d={d} fill="none" stroke="#fff" strokeOpacity={0.33} strokeWidth={13} strokeDasharray="3 6" strokeLinejoin="round" /><path d={d} fill="none" stroke="#1d1410" strokeOpacity={0.35} strokeWidth={13} strokeDasharray="2 7" strokeDashoffset={4} /></g>;
export const W341SewingFloor: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#e9dcc0'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><pattern id="l341" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#eadfc5" /><rect width="6" height="6" fill="#f4ebd6" /><rect x="6" y="6" width="6" height="6" fill="#f1e7cf" /><path d="M0 6H12M6 0V12" stroke="#cdbd98" strokeWidth="1.1" /></pattern><pattern id="a341" width="9" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><path d="M2 0V32" stroke="#fff" strokeOpacity=".3" strokeWidth="2.4" strokeLinecap="round" /><path d="M6.5 0V34" stroke="#160d08" strokeOpacity=".3" strokeWidth="2" /></pattern><radialGradient id="v341" cx=".5" cy=".5" r=".75"><stop offset=".55" stopColor="#5a4326" stopOpacity="0" /><stop offset="1" stopColor="#5a4326" stopOpacity=".4" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#l341)" />{Array.from({length: 5}, (_, i) => <path key={i} d={`M-10 ${200 + i * 210}C400 ${170 + i * 210 + 10 * wave(t, 1, i * 0.2)} 1300 ${240 + i * 210} 1930 ${190 + i * 210}`} stroke="#b7a179" strokeWidth={16} opacity={0.13} fill="none" />)}
      {/* garis jahitan panjang */}
      {[0, 1].map((k) => <path key={k} d={`M-20 ${930 + k * 52}H1940`} stroke="#5e472e" strokeWidth={9} strokeDasharray="26 16" strokeLinecap="round" opacity={0.75} strokeDashoffset={k ? 0 : -t * 42 * 6} />)}
      {[330, 960, 1590].map((x, i) => {
        const run = 1 - ss((t - 0.2 - i * 0.13) / 0.08) * (1 - ss((t - 0.8 - i * 0.03) / 0.08)), n = run * (0.5 + 0.5 * Math.sin(TAU * t * 28 + i)), c = CO[i], brk = 1 - run;
        return <g key={i} transform={`translate(${x} ${820 + run * 1.8 * wave(t, 40, i * 0.3)})`}>
          <Fill d={BODY} k={i} />
          {/* roda tangan */}<g transform={`translate(-232 -262) rotate(${360 * (t * 0 + run * 0) + (run > 0.02 ? t * 360 * 6 : 0)})`}><circle r={46} fill="#5e472e" /><circle r={46} fill="none" stroke="#e9dcc0" strokeWidth={6} strokeDasharray="4 8" /><path d="M-32 0H32M0 -32V32" stroke="#e9dcc0" strokeWidth={9} strokeDasharray="7 3" /></g>
          {/* gelendong */}<path d="M-20 -326V-404" stroke="#5e472e" strokeWidth={9} /><path d="M-54 -340H14L4 -416H-44Z" fill="#f7efdc" stroke="#5e472e" strokeWidth={5} />{Array.from({length: 8}, (_, k) => <path key={k} d={`M-48 ${-348 - k * 8.4}L8 ${-352 - k * 8.4}`} stroke={CO[(i + 1) % 3]} strokeWidth={6} />)}
          {/* hiasan bunga jahitan pada badan */}<g transform="translate(40 -286)">{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-15} rx={7} ry={13} fill="#f7efdc" transform={`rotate(${a})`} />)}<circle r={7} fill={CO[(i + 2) % 3]} /></g>{[-60, 120].map((q) => <path key={q} d={`M${q - 24} -286h48`} stroke="#f7efdc" strokeWidth={8} strokeDasharray="12 7" strokeLinecap="round" />)}
          {/* jarum */}<path d={`M203 -190V${-120 + n * 46}`} stroke="#8d8778" strokeWidth={17} strokeLinecap="round" /><path d={`M203 ${-122 + n * 46}V${-66 + n * 46}`} stroke="#c9c4b4" strokeWidth={7} strokeLinecap="round" /><path d="M176 -52H232" stroke="#8d8778" strokeWidth={11} strokeLinecap="round" />
          {/* benang ke jarum: tegang atau putus */}<path d={brk < 0.5 ? `M-16 -404C40 -470 180 -430 203 -330V${-86 + n * 46}` : `M-16 -404C40 -470 ${150 + brk * 40} -430 ${216 + brk * 26} ${-330 + brk * 46}q${20 + 8 * wave(t, 3)} 22 6 ${44 + 6 * wave(t, 2)}`} fill="none" stroke={CO[(i + 1) % 3]} strokeWidth={6} strokeLinecap="round" />
          {/* kain di atas tapak */}<path d={`M130 -46C170 -60 240 -58 300 -40C330 -20 326 30 320 74C290 60 270 92 240 76C200 90 170 60 130 70Z`} fill="#f7efdc" stroke="#b7a179" strokeWidth={5} strokeDasharray="10 6" /><path d="M150 30H304" stroke={c} strokeWidth={8} strokeDasharray="17 11" strokeLinecap="round" strokeDashoffset={-(run > 0.02 ? t * 28 * 24 : 0)} opacity={0.9} />
        </g>; })}
      <path d="M-20 844H1940" stroke="#8a6a42" strokeWidth={26} /><path d="M-20 844H1940" stroke="#c9a873" strokeWidth={26} strokeDasharray="4 7" opacity={0.6} />
      <rect width={W} height={H} fill="url(#v341)" /><path d="M40 40H1880V1040H40Z" fill="none" stroke="#b8372e" strokeWidth={9} strokeDasharray="22 14" strokeLinecap="round" opacity={0.75} />
    </svg></AbsoluteFill>
  );
};
