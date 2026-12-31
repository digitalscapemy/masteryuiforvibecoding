import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Satu garis berterusan melukis sampul, mata kail dan ikan, kemudian mengalir keluar. */
const D = 'M-60 800C120 800 180 900 300 860C360 840 330 700 330 640V470H690V730H330L500 590M330 470L510 625L690 470M690 730L530 595M690 730C760 760 830 730 850 640V330C850 290 800 290 800 330C800 370 850 370 850 330V640C850 860 1100 860 1100 680L1140 730M1100 680L1062 728M1100 680C1120 560 1240 500 1390 500C1560 500 1650 600 1720 690L1800 590C1780 680 1780 740 1810 800L1720 700C1640 800 1540 860 1390 850C1260 840 1150 770 1100 680M1290 520C1340 600 1340 740 1280 826';
const TAIL = 'M1280 826C1230 910 1400 960 1560 930C1740 900 1800 950 1990 930';
const FULL = D + TAIL.replace(/^M1280 826/, '');

export const Y120OneLineLure: React.FC = () => {
  const t = (useT() + 0.46) % 1;
  // jalur garis: kepala masuk 0→1 dalam separuh pertama, ekor menyusul; panjang dinormalkan 1000
  const e = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
  const head = 1000 * e(t / 0.5), tail = 1000 * e((t - 0.56) / 0.42), len = Math.max(0, head - tail);
  const layer = (c: string, w: number, dx: number, dy: number, o = 1) => <path d={FULL} pathLength={1000} transform={`translate(${dx} ${dy})`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${len.toFixed(2)} 3000`} strokeDashoffset={-tail} opacity={len < 0.6 ? 0 : o} />;
  const fill = (a: number, b: number) => e((t - a) / 0.09) * (1 - e((t - b) / 0.09));
  return (
    <AbsoluteFill style={{background: '#eef0f8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx=".5" cy=".4" r=".8"><stop offset="0" stopColor="#fbfbff" /><stop offset="1" stopColor="#d9dcee" /></radialGradient>
          <pattern id="dt" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="20" cy="20" r="2.2" fill="#a9afd2" /></pattern></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#dt)" opacity={0.6} />
        {[0, 1, 2].map((i) => <path key={i} d={'M' + Array.from({length: 49}, (_, k) => `${k * 40} ${(960 + i * 34 + Math.sin(2 * Math.PI * (k / 12 - t * (i + 1) + i * 0.3)) * 11).toFixed(1)}`).join('L')} fill="none" stroke="#8d97cf" strokeWidth={3} opacity={0.35} />)}
        <g transform={`translate(14 12)`}>
          <path d="M330 470H690V730H330Z" fill="#ffd36b" opacity={0.9 * fill(0.16, 0.66)} /><path d="M1100 680C1120 560 1240 500 1390 500C1560 500 1650 600 1720 690C1640 800 1540 860 1390 850C1260 840 1150 770 1100 680Z" fill="#8fd0ff" opacity={0.8 * fill(0.36, 0.84)} /><path d="M1720 690L1800 590C1780 680 1780 740 1810 800Z" fill="#ff8d9c" opacity={0.85 * fill(0.38, 0.84)} />
        </g>
        {layer('#b9bfdf', 13, 9, 13, 0.7)}{layer('#2c2f86', 11, 0, 0)}
        <g opacity={fill(0.42, 0.86)}><circle cx={1210} cy={650} r={15 + wave(t, 4) * 1.5} fill="#2c2f86" /><circle cx={1216} cy={644} r={5} fill="#fff" />{[0, 1, 2].map((i) => { const u = (t * 5 + i / 3) % 1; return <circle key={i} cx={1130 - i * 14 + Math.sin(u * 9) * 8} cy={620 - u * 170} r={7 + u * 13} fill="none" stroke="#2c2f86" strokeWidth={4} opacity={(1 - u) * Math.min(1, u * 5)} />; })}</g>
        <circle cx={510} cy={600} r={24 * fill(0.18, 0.66)} fill="#e8475f" />
      </svg>
    </AbsoluteFill>
  );
};
