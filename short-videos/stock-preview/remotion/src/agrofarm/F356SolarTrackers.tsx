import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster retro agrivoltaik: tiga panel suria menoleh ikut matahari yang melintas, jalur cahaya jatuh atas barisan salad. */
const PAN = [{x: 420, y: 560, s: 1.2}, {x: 1010, y: 560, s: 1.2}, {x: 1600, y: 560, s: 1.2}];
const r0 = mulberry32(12), GRAIN = Array.from({length: 700}, () => ({x: r0() * W, y: r0() * H, r: 0.8 + r0() * 1.9, d: r0() > 0.5}));

const Cabbage: React.FC<{x: number; y: number; s: number; t: number; i: number; lit: number}> = ({x, y, s, t, i, lit}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 2, i * 0.13) * 1.6})`}>
    <path d="M-84 4C-104 -40 -70 -72 -44 -62C-34 -96 34 -96 44 -62C70 -72 104 -40 84 4Z" fill="#0f5a56" />
    <path d="M-66 4C-76 -34 -46 -54 -28 -44C-18 -76 22 -78 30 -44C50 -54 78 -32 66 4Z" fill="#1f8a6a" />
    <path d="M-40 4C-46 -28 -20 -52 0 -52C22 -52 46 -28 40 4Z" fill="#7cc26a" /><path d="M0 4V-44M0 -8L-22 -28M0 -8L22 -28" stroke="#e8f0b0" strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M-84 4C-104 -40 -70 -72 -44 -62C-34 -96 34 -96 44 -62C70 -72 104 -40 84 4Z" fill="#ffd27a" opacity={0.42 * lit} />
  </g>
);

export const F356SolarTrackers: React.FC = () => {
  const t = useT();
  // matahari bergerak kiri-kanan (ulang alik) supaya panel ikut menoleh dan loop kekal licin
  const a = wave(t, 1) * 0.72, sx = 960 + Math.sin(a) * 860, sy = 640 - Math.cos(a) * 470;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7c766" /><stop offset="0.5" stopColor="#f9a65a" /><stop offset="1" stopColor="#f07f4f" /></linearGradient>
        <linearGradient id="ly" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0b8" stopOpacity="0" /><stop offset="0.38" stopColor="#fff0b8" stopOpacity="0.5" /><stop offset="1" stopColor="#fff0b8" stopOpacity="0" /></linearGradient>
        <clipPath id="lp"><rect x={-190} y={-13} width={380} height={26} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#g)" />
      <g transform={`translate(${sx} ${sy})`}>
        <g transform={`rotate(${t * 30})`}>{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15})`} d={i % 2 ? 'M0 0L-150 -2200H150Z' : ''} fill="#ffdf94" opacity={0.36} />)}</g>
        <circle r={186} fill="#ffe7a8" opacity={0.55} /><circle r={142} fill="#fff3cf" /><circle r={112} fill="#f4603c" />
      </g>
      {/* bukit berlapis */}
      <path d="M0 640C180 540 330 560 520 620C700 520 900 500 1120 600C1330 520 1560 540 1920 610V1080H0Z" fill="#e0633f" />
      <path d="M0 700C260 610 520 640 760 690C1040 610 1320 630 1560 680C1720 640 1840 650 1920 660V1080H0Z" fill="#b8433b" />
      <path d="M0 744C340 690 700 716 1000 744C1320 700 1640 712 1920 740V1080H0Z" fill="#7a2f43" />
      <g fill="#5b2338">{Array.from({length: 17}, (_, i) => { const x = 40 + i * 118 + ((i * 41) % 50), s = 0.6 + ((i * 7) % 5) * 0.12; return <path key={i} transform={`translate(${x} ${742 - ((i * 13) % 9)}) scale(${s})`} d="M-5 6V-20C-34 -30 -26 -96 0 -118C26 -96 34 -30 5 -20V6Z" />; })}</g>
      <rect y={770} width={W} height={310} fill="#17404f" />
      {[770, 846, 936].map((y, i) => <path key={y} d={`M0 ${y}C480 ${y - 16} 1440 ${y + 14} 1920 ${y - 6}V1080H0Z`} fill={['#1c5a60', '#17464f', '#0f3440'][i]} />)}
      {/* jalur cahaya di antara panel */}
      {[-230, 715, 1305, 1900].map((x, i) => { const k = (sx - 960) * -0.16; return <path key={i} d={`M${x - (i ? 80 : 0)} 560L${x + (i === 3 ? 200 : 80)} 560L${x + 170 + k * 1.6} 1080L${x - 170 + k * 1.6} 1080Z`} fill="url(#ly)" />; })}
      {/* barisan belakang */}
      {Array.from({length: 14}, (_, i) => { const x = i * 146 + 10; return <Cabbage key={i} x={x} y={842} s={0.62} t={t} i={i} lit={0.5 + 0.5 * Math.cos((x - sx) / 300)} />; })}
      {PAN.map((p, i) => {
        const deg = (Math.atan2(sx - p.x, p.y - 120 - sy) * 180) / Math.PI * 0.62;
        return (
          <g key={i} transform={`translate(${p.x} ${p.y})`}>
            <path d="M-13 0L-19 372H19L13 0Z" fill="#0c2a3a" /><path d="M-13 0L-19 372H-6L-4 0Z" fill="#f39a5a" opacity={0.75} />
            <path d="M-54 372H54L66 392H-66Z" fill="#0c2a3a" />
            <g transform={`rotate(${deg}) scale(${p.s})`}>
              <path d="M-60 4L0 46L60 4Z" fill="#0c2a3a" /><circle r={20} cy={20} fill="#f7c766" /><circle r={9} cy={20} fill="#0c2a3a" />
              <rect x={-222} y={-20} width={444} height={34} rx={6} fill="#0c2a3a" /><rect x={-216} y={-20} width={432} height={16} rx={4} fill="#1f6f8f" />
              {Array.from({length: 11}, (_, k) => <rect key={k} x={-216 + k * 39.4} y={-20} width={4} height={16} fill="#f7e3b0" />)}
              <rect x={-216} y={-25} width={432} height={6} fill="#fff0c4" />
              <g transform="translate(0 -12)" clipPath="url(#lp)">{[0, 1].map((k) => <path key={k} d={`M${-260 + ((t * 2 + k * 0.5) % 1) * 520} 14l34 -28h40l-34 28Z`} fill="#c9f3ee" opacity={0.85} />)}</g>
            </g>
          </g>
        );
      })}
      {Array.from({length: 11}, (_, i) => { const x = i * 196 - 20; return <Cabbage key={i} x={x} y={952} s={1} t={t} i={i + 5} lit={0.5 + 0.5 * Math.cos((x - sx) / 300)} />; })}
      {Array.from({length: 9}, (_, i) => { const x = i * 262 - 60; return <Cabbage key={i} x={x} y={1104} s={1.5} t={t} i={i + 9} lit={0.2 + 0.4 * Math.cos((x - sx) / 300)} />; })}
      {GRAIN.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.r} fill={g.d ? '#5b2338' : '#fff3cf'} opacity={0.16} />)}
    </svg>
  );
};
