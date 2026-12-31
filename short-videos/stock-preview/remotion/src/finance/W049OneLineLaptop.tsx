import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Line art satu garis: garisan masuk dari kiri, membentuk cawan, laptop dan graf jatuh, keluar ke kanan; dilukis kemudian dipadam. */
const D = 'M-60 905C160 905 240 905 330 905C420 905 330 780 344 700C350 672 500 672 506 700C510 750 506 800 496 850C486 905 370 905 352 850C330 790 500 800 540 742C566 700 520 690 506 716C520 800 520 905 620 905C700 905 720 905 760 905L800 850L760 350C756 318 772 300 802 300H1500C1530 300 1546 318 1542 350L1500 850L800 850L860 600C900 520 930 440 980 430C1010 424 1010 500 1040 520C1070 536 1080 470 1110 474C1150 480 1150 640 1190 650C1230 656 1230 580 1262 590C1310 606 1300 760 1360 770C1400 776 1420 730 1440 740L1500 850L1590 905C1600 930 700 930 700 905C1000 905 1500 905 1980 905';
const LEN = 6340, r = mulberry32(149), PAP = Array.from({length: 130}, () => ({x: r() * W, y: r() * H, l: 6 + r() * 22, a: r() * 180}));
const RED = 'M860 600C900 520 930 440 980 430C1010 424 1010 500 1040 520C1070 536 1080 470 1110 474C1150 480 1150 640 1190 650C1230 656 1230 580 1262 590C1310 606 1300 760 1360 770';
export const W049OneLineLaptop: React.FC = () => {
  const t = (useT() + 0.46) % 1, ez = (u: number) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };
  const a = ez((t - 0.6) / 0.38), b = ez(t / 0.42), red = ez((t - 0.3) / 0.16) - ez((t - 0.72) / 0.14);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(150deg, #fdfcf8, #f3f0e7)'}}>
      <svg width={W} height={H}>
        {PAP.map((p, i) => <path key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a})`} d={`M0 0q${p.l / 2} 3 ${p.l} 0`} stroke="#cfc8b6" strokeWidth={1.8} fill="none" opacity={0.6} />)}
        <ellipse cx={1140} cy={600} rx={560} ry={400} fill="#fbd9cf" opacity={0.55 * (0.35 + 0.65 * red)} /><circle cx={430} cy={770} r={170} fill="#d9e6ea" opacity={0.6} />
        <path d={`${RED}V840H812Z`} fill="#f0644f" opacity={0.2 * red} />
        <path d={D} pathLength={LEN} fill="none" stroke="#d9d3c4" strokeWidth={3} strokeDasharray="4 14" opacity={0.9} />
        <path d={D} pathLength={LEN} fill="none" stroke="#1f2430" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${Math.max(0.01, (b - a) * LEN)} ${LEN * 2}`} strokeDashoffset={-a * LEN} opacity={b - a > 0.002 ? 1 : 0} />
        <path d={RED} pathLength={100} fill="none" stroke="#e5432f" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${100 * red} 200`} opacity={red > 0.01 ? 1 : 0} />
        <g transform={`translate(1360 770) scale(${ez((red - 0.8) / 0.2)}) rotate(${6 * wave(t, 4)})`}><circle r={30} fill="#e5432f" opacity={0.2} /><path d="M-30 -8L4 40L34 -12" stroke="#e5432f" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(6 14)" /></g>
        {[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1; return <path key={i} d={`M${385 + i * 40} ${660 - u * 120}q${18 * wave(t, 2, i * 0.3)} -26 0 -52t0 -52`} stroke="#1f2430" strokeWidth={6} strokeLinecap="round" fill="none" opacity={Math.sin(u * Math.PI) * 0.45} />; })}
        {[[250, 240, 26], [330, 190, 13], [1720, 250, 18], [1790, 620, 26], [1700, 700, 11]].map(([x, y, s], i) => <circle key={i} cx={x} cy={y + 12 * wave(t, 1, i * 0.21)} r={s} fill={i % 2 ? '#e5432f' : 'none'} stroke={i % 2 ? 'none' : '#1f2430'} strokeWidth={5} opacity={0.75} />)}
      </svg>
    </AbsoluteFill>
  );
};
