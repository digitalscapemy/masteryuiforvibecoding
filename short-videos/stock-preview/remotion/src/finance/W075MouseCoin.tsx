import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Buku cerita: tikus kelabu mengunyah syiling besar seperti keju di hadapan lubangnya; serbuk emas gugur, ekor melambai. */
const r = mulberry32(175), GY = 900;
const CB = Array.from({length: 16}, (_, i) => ({p: i / 16, vx: -70 + r() * 160, vy: 120 + r() * 160, s: 6 + r() * 11}));
const WP = Array.from({length: 6 * 10}, (_, i) => ({x: 90 + (i % 10) * 196 + (Math.floor(i / 10) % 2) * 98, y: 70 + Math.floor(i / 10) * 118}));
export const W075MouseCoin: React.FC = () => {
  const t = useT(), ch = wave(t, 10), jaw = 0.5 + 0.5 * ch, bl = Math.exp(-(((((t * 2) % 1) - 0.5) / 0.03) ** 2)), tail = (k: number) => 26 * wave(t, 2, -k), hb = 4 * wave(t, 10, 0.1);
  // tepi syiling dengan gigitan
  const bite = (cx: number, cy: number, R: number) => { const p: string[] = []; for (let i = 0; i <= 90; i++) { const a = (i / 90) * TAU; let q = R; for (const [ba, bs] of [[3.5, 0.3], [3.02, 0.27], [2.6, 0.24], [3.92, 0.22]]) { const d = Math.atan2(Math.sin(a - ba), Math.cos(a - ba)); if (Math.abs(d) < bs) q = Math.min(q, R - Math.cos((d / bs) * Math.PI / 2) * 74); } p.push(`${(cx + q * Math.cos(a)).toFixed(1)} ${(cy + q * Math.sin(a)).toFixed(1)}`); } return 'M' + p.join('L') + 'Z'; };
  return (
    <AbsoluteFill style={{background: '#e9b98a'}}>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="w75l" cx=".4" cy=".45" r=".75"><stop offset="0" stopColor="#ffe9c4" stopOpacity=".75" /><stop offset="1" stopColor="#7d4a34" stopOpacity=".45" /></radialGradient>
          <linearGradient id="w75m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9a3ad" /><stop offset="1" stopColor="#7d7685" /></linearGradient>
          <linearGradient id="w75c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b0" /><stop offset=".5" stopColor="#f4bd42" /><stop offset="1" stopColor="#c07f1e" /></linearGradient>
          <linearGradient id="w75f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a5663f" /><stop offset="1" stopColor="#6b3b22" /></linearGradient>
        </defs>
        {WP.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y})`} opacity={0.4}><path d="M0 -26C16 -14 16 8 0 22C-16 8 -16 -14 0 -26Z" fill="#c98a5c" /><path d="M0 20v20M0 32q-16 -4 -20 -18M0 32q16 -4 20 -18" stroke="#c98a5c" strokeWidth={5} fill="none" /></g>)}
        <rect width={W} height={H} fill="url(#w75l)" />
        <path d="M0 760H1920V900H0Z" fill="#f3dcb8" /><path d="M0 760H1920M0 782H1920" stroke="#c99a6c" strokeWidth={6} /><path d="M0 892H1920" stroke="#a5724a" strokeWidth={14} />
        <path d="M180 896V700A170 176 0 0 1 520 700V896Z" fill="#c99a6c" /><path d="M206 896V704A144 150 0 0 1 494 704V896Z" fill="#2c1712" /><path d="M300 896V800q0 -40 44 -40t44 40v96Z" fill="#4a2a1e" opacity={0.6} />
        <rect y={GY} width={W} height={180} fill="url(#w75f)" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M0 ${GY + 42 + i * 46}H1920`} stroke="#4f2a18" strokeWidth={5} opacity={0.6} />)}{Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 160 + (i % 2) * 70} ${GY + (i % 4) * 46}v46`} stroke="#4f2a18" strokeWidth={5} opacity={0.6} />)}
        <ellipse cx={760} cy={912} rx={430} ry={24} fill="#3a1c10" opacity={0.45} />
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d={`M560 850C${440 + tail(0)} 880 ${380 + tail(0.1)} 820 ${330 + tail(0.2)} 720S${230 + tail(0.3)} 560 ${190 + tail(0.4)} ${590 + tail(0.45)}`} fill="none" stroke="#5d5664" strokeWidth={25} /><path d={`M560 850C${440 + tail(0)} 880 ${380 + tail(0.1)} 820 ${330 + tail(0.2)} 720S${230 + tail(0.3)} 560 ${190 + tail(0.4)} ${590 + tail(0.45)}`} fill="none" stroke="#e3a9a4" strokeWidth={16} />
          <path d="M520 890C420 800 470 610 620 570C760 540 830 660 820 780C816 850 790 890 760 896H560Z" fill="url(#w75m)" stroke="#4a4450" strokeWidth={7} /><path d="M640 890C590 810 640 690 730 680C800 690 812 800 780 892Z" fill="#dcd6dc" />
          <path d="M560 890C500 890 494 850 530 830C590 806 650 840 650 892Z" fill="#8f8896" stroke="#4a4450" strokeWidth={7} /><path d="M600 902h110q22 -4 14 -20t-40 -14h-60Z" fill="#e3a9a4" stroke="#4a4450" strokeWidth={6} />
        </g>
        <g transform={`rotate(${1.2 * ch} 1010 900)`}><path d={bite(1016, 706, 196)} fill="#8f5a14" transform="translate(16 7)" /><path d={bite(1010, 700, 196)} fill="url(#w75c)" stroke="#8f5a14" strokeWidth={7} strokeLinejoin="round" /><path d="M1010 546A154 154 0 1 1 940 837" fill="none" stroke="#a86c18" strokeWidth={8} strokeLinecap="round" /><path d="M1040 636l40 64l-40 64l-40 -64Z" fill="#e3a42e" stroke="#a86c18" strokeWidth={7} strokeLinejoin="round" />{[[1120, 640, 17], [1100, 790, 22], [980, 800, 13], [1000, 590, 14]].map(([x, y, s], i) => <circle key={i} cx={x} cy={y} r={s} fill="#c98a24" />)}<path d="M1120 556A180 180 0 0 1 1180 640" stroke="#fffbe0" strokeWidth={13} strokeLinecap="round" fill="none" /></g>
        <g transform={`translate(0 ${hb}) rotate(${2.4 * ch} 720 560)`} strokeLinecap="round" strokeLinejoin="round">
          <circle cx={612} cy={400} r={82} fill="#8f8896" stroke="#4a4450" strokeWidth={7} /><circle cx={616} cy={404} r={54} fill="#e8b4ae" />
          <path d="M590 560C580 450 680 390 770 420C830 440 890 500 906 548C910 570 890 584 860 588C780 640 620 660 590 560Z" fill="url(#w75m)" stroke="#4a4450" strokeWidth={7} />
          <path d={`M812 590Q850 ${604 + 26 * jaw} 880 ${584 + 12 * jaw}`} fill="none" stroke="#4a4450" strokeWidth={7} /><path d={`M858 582v${22}h15v-23Z`} fill="#fffaf0" stroke="#4a4450" strokeWidth={4} />
          <circle cx={735} cy={410} r={86} fill="#a9a3ad" stroke="#4a4450" strokeWidth={7} /><circle cx={740} cy={416} r={58} fill="#f2c4bd" />
          <ellipse cx={796} cy={504} rx={17} ry={21 * (1 - 0.92 * bl)} fill="#2a2430" /><circle cx={802} cy={496} r={6 * (1 - bl)} fill="#fff" /><circle cx={912} cy={548} r={18} fill="#e07f86" stroke="#4a4450" strokeWidth={5} /><ellipse cx={756} cy={572} rx={32} ry={20} fill="#e8a49c" opacity={0.55 + 0.3 * jaw} />
          {[-1, 0, 1].map((i) => <path key={i} d={`M870 ${566 + i * 5}q50 ${i * 26 + 6 * ch} 110 ${i * 40 + 12 * ch}`} stroke="#4a4450" strokeWidth={4} fill="none" />)}
        </g>
        <g strokeLinecap="round" strokeLinejoin="round"><path d={`M700 720C760 ${730 + hb} 800 ${740 + hb} 850 ${716 + hb}`} fill="none" stroke="#4a4450" strokeWidth={48} /><path d={`M700 720C760 ${730 + hb} 800 ${740 + hb} 850 ${716 + hb}`} fill="none" stroke="#9a93a2" strokeWidth={35} />{[-14, 0, 14].map((d) => <path key={d} d={`M850 ${716 + hb + d}h26`} stroke="#e3a9a4" strokeWidth={11} />)}</g>
        {CB.map((c, i) => { const u = (t * 5 + c.p) % 1, y = 640 - c.vy * u * 0.6 + 330 * u * u; return <path key={i} transform={`translate(${880 + c.vx * u} ${y}) rotate(${u * 400 + i * 50}) scale(${(c.s / 10) * Math.min(1, u * 8) * (1 - u * 0.4)})`} d="M-10 4L-2 -10L10 -3L5 9Z" fill={i % 2 ? '#f4bd42' : '#ffe49a'} stroke="#a86c18" strokeWidth={2} opacity={u > 0.85 ? (1 - u) / 0.15 : 1} />; })}
        {[[760, 906], [860, 916], [940, 908], [1010, 920], [820, 930], [1130, 912]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y}) rotate(${i * 47})`} d="M-12 5L-3 -10L12 -3L6 10Z" fill={i % 2 ? '#f4bd42' : '#d9982a'} />)}
      </svg>
    </AbsoluteFill>
  );
};
