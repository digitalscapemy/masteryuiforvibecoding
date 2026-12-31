import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cetakan blok kayu: paus besar (sasaran bernilai) dan mata kail merah kecil di laut bergelora. */
const N = '#16305c', M = '#2f5f97', L = '#8fb4cf', C = '#f4e8cd', R = '#c8432e';
const r0 = mulberry32(145);
const FLK = Array.from({length: 70}, () => ({x: r0() * W, y: 330 + r0() * 520, s: 3 + r0() * 8, p: r0()}));
const wv = (y: number, amp: number, len: number, sp: number, t: number, ph: number) => { const n = Math.ceil(W / len) + 3; const sh = ((t * sp) % 1) * len; return Array.from({length: n}, (_, i) => { const x = (i - 1.5) * len + sh; return {x, y: y + Math.sin(TAU * (i * 0 + ph)) * 0, i, amp}; }); };

const Wave: React.FC<{y: number; len: number; a: number; sp: number; t: number; c: string; dir?: number; ph?: number}> = ({y, len, a, sp, t, c, dir = 1, ph = 0}) => {
  const it = wv(y, a, len, sp, t, ph), bob = wave(t, 2, ph) * 9;
  return (
    <g transform={dir < 0 ? `translate(${W} ${bob}) scale(-1 1)` : `translate(0 ${bob})`}>
      {it.map((w) => <g key={w.i} transform={`translate(${w.x} ${w.y}) scale(${len / 400} ${a / 150})`}>
        <path d="M-210 40C-120 40 -80 -30 -20 -90C40 -150 130 -150 170 -90C150 -110 110 -104 100 -80C120 -84 140 -70 140 -50C120 -64 96 -54 96 -34C116 10 170 40 210 40V420H-210Z" fill={c} /><path d="M-210 40C-120 40 -80 -30 -20 -90M140 -50C120 -64 96 -54 96 -34C116 10 170 40 210 40" fill="none" stroke={N} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-20 -90C40 -150 130 -150 170 -90C176 -76 160 -80 154 -90C150 -70 136 -76 132 -90C124 -66 108 -72 106 -88C96 -60 78 -70 78 -86C66 -58 50 -66 50 -82C36 -60 20 -66 20 -76C6 -64 -10 -70 -20 -90Z" fill={C} stroke={N} strokeWidth={4} strokeLinejoin="round" />
        {[0, 1, 2, 3].map((k) => <path key={k} d={`M${-150 + k * 26} ${60 + k * 6}C${-70 + k * 24} ${40 + k * 4} ${-30 + k * 22} ${-20 + k * 14} ${20 + k * 18} ${-54 + k * 18}`} fill="none" stroke={k % 2 ? L : C} strokeWidth={6} opacity={0.75} strokeLinecap="round" />)}
        {[[186, -84, 8], [196, -56, 5], [168, -40, 6], [206, -100, 5]].map(([x, yy, r], k) => <circle key={k} cx={x} cy={yy} r={r} fill={C} stroke={N} strokeWidth={3} />)}
      </g>)}
    </g>
  );
};

export const Y145WoodblockWhale: React.FC = () => {
  const t = useT();
  const a = wave(t, 1) * 3.2, tl = wave(t, 2, 0.15) * 8, up = wave(t, 1, 0.2) * 18;
  return (
    <AbsoluteFill style={{background: C}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fa6c4" /><stop offset=".22" stopColor="#dfe0cb" /><stop offset=".7" stopColor="#f6e6c4" /></linearGradient><linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#122850" /><stop offset="1" stopColor="#2b5590" /></linearGradient>
          <pattern id="gn" width="300" height="26" patternUnits="userSpaceOnUse"><path d="M0 6C80 0 160 12 300 6M0 19C100 25 200 13 300 19" stroke="#6b4a24" strokeWidth="1.6" fill="none" opacity=".16" /></pattern></defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={1500} cy={230} r={128} fill={R} />
        {[[1130, 170], [1420, 260], [260, 150]].map(([x, y], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 26} ${y})`}><path d="M-170 0H60A16 16 0 0 1 60 32H-60A14 14 0 0 0 -60 60H140" fill="none" stroke={C} strokeWidth={24} strokeLinecap="round" /><path d="M-170 0H60A16 16 0 0 1 60 32H-60A14 14 0 0 0 -60 60H140" fill="none" stroke="#b9c7c4" strokeWidth={10} strokeLinecap="round" /></g>)}
        <Wave y={640} len={320} a={90} sp={1} t={t} c={L} ph={0.1} /><Wave y={720} len={430} a={130} sp={1} t={t} c={M} dir={-1} ph={0.4} />
        {/* paus */}
        <g transform={`translate(820 ${600 + up}) rotate(${-9 + a})`}>
          <g transform={`rotate(${tl} -420 60)`}><path d="M-300 120C-420 110 -500 20 -560 -110C-600 -200 -700 -220 -780 -180C-740 -140 -700 -120 -650 -100C-690 -60 -690 0 -660 60C-640 10 -610 -20 -580 -36C-540 80 -430 230 -290 230Z" fill="url(#bd)" stroke={N} strokeWidth={6} strokeLinejoin="round" /></g>
          <path d="M-430 110C-300 -110 0 -220 260 -170C420 -140 520 -50 520 40C500 150 340 250 100 270C-120 290 -330 240 -430 110Z" fill="url(#bd)" stroke={N} strokeWidth={6} />
          <path d="M514 70C420 90 300 70 210 30C150 110 60 210 -60 276C60 290 300 260 420 180C480 140 510 110 514 70Z" fill={C} stroke={N} strokeWidth={5} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${470 - i * 42} ${100 + i * 5}C${380 - i * 42} ${150 + i * 9} ${280 - i * 36} ${190 + i * 7} ${180 - i * 26} ${220 + i * 6}`} fill="none" stroke={N} strokeWidth={4} opacity={0.7} />)}
          <path d="M514 66C420 84 310 66 214 24" fill="none" stroke={N} strokeWidth={8} strokeLinecap="round" /><circle cx={250} cy={-22} r={17} fill={C} stroke={N} strokeWidth={5} /><circle cx={253} cy={-20} r={8} fill={N} /><path d="M218 -50Q252 -70 284 -44" stroke={L} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d={`M90 130C60 220 ${-10 + wave(t, 2) * 20} ${330 + wave(t, 2) * 16} ${-90 + wave(t, 2) * 26} 370C${-110} 290 -60 180 0 120Z`} fill="#1a3a6e" stroke={N} strokeWidth={5} />
          {Array.from({length: 26}, (_, i) => <path key={i} d={`M${-300 + i * 26} ${-6 - Math.sin(i / 8) * 88 + (i % 3) * 22}q14 -7 30 -2`} stroke={L} strokeWidth={5} fill="none" opacity={0.65} strokeLinecap="round" />)}
          {/* semburan */}
          {[-2, -1, 0, 1, 2].map((i) => <path key={i} d={`M150 -190C${150 + i * 14} -270 ${150 + i * 44} ${-340 - wave(t, 3, i * 0.1) * 18} ${150 + i * 74} ${-300 + Math.abs(i) * 22}`} stroke={C} strokeWidth={17} fill="none" strokeLinecap="round" />)}{[-2, -1, 0, 1, 2].map((i) => <path key={i} d={`M150 -190C${150 + i * 14} -270 ${150 + i * 44} ${-340 - wave(t, 3, i * 0.1) * 18} ${150 + i * 74} ${-300 + Math.abs(i) * 22}`} stroke={M} strokeWidth={5} fill="none" strokeLinecap="round" />)}
        </g>
        {/* kail kecil */}
        <g transform={`rotate(${wave(t, 1, 0.35) * 4} 1510 -200)`}><path d="M1510 -20V420" stroke={N} strokeWidth={5} /><circle cx={1510} cy={436} r={14} fill="none" stroke={R} strokeWidth={9} /><path d="M1510 450V560C1510 626 1414 626 1414 560V544" fill="none" stroke={N} strokeWidth={25} strokeLinecap="round" /><path d="M1510 450V560C1510 626 1414 626 1414 560V544" fill="none" stroke={R} strokeWidth={15} strokeLinecap="round" /><path d="M1394 554L1414 496L1444 560Z" fill={R} stroke={N} strokeWidth={5} strokeLinejoin="round" /></g>
        <Wave y={890} len={520} a={150} sp={1} t={t} c={M} ph={0.7} /><Wave y={1010} len={640} a={140} sp={1} t={t} c={N} dir={-1} ph={0.25} />
        {FLK.map((f, i) => <circle key={i} cx={f.x + wave(t, 1, f.p) * 20} cy={f.y + wave(t, 2, f.p) * 16} r={f.s * (0.7 + 0.3 * wave(t, 2, f.p + 0.3))} fill={C} opacity={0.85} />)}
        <rect width={W} height={H} fill="url(#gn)" /><path fillRule="evenodd" d={`M0 0H${W}V${H}H0ZM30 30V${H - 30}H${W - 30}V30Z`} fill={C} /><rect x={30} y={30} width={W - 60} height={H - 60} fill="none" stroke={N} strokeWidth={6} />
      </svg>
    </AbsoluteFill>
  );
};
