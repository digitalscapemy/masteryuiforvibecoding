import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Bilik pelana: pelana kulit atas palang, sanggurdi keluli berayun, kekang dan tali tergantung, jalur cahaya tingkap berhabuk. */
const sp = (p: number[][], close = true) => {
  const n = p.length, g = (i: number) => (close ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0]}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; }
  return d + (close ? 'Z' : '');
};
const r = mulberry32(79);
const DUST = Array.from({length: 90}, () => ({u: r(), v: r(), ph: r(), k: 1 + Math.floor(r() * 2), s: 1.2 + r() * 3}));
const GRN = Array.from({length: 13}, (_, i) => Array.from({length: 7}, () => ({x: i * 152 + r() * 140, y: r() * 700, l: 80 + r() * 240, b: r() * 20 - 10})));
const FLAP = sp([[1090, 430], [1210, 420], [1330, 440], [1400, 520], [1420, 640], [1380, 760], [1290, 830], [1180, 820], [1100, 740], [1066, 600], [1062, 500]]);
const SEAT = sp([[930, 330], [990, 372], [1090, 398], [1210, 396], [1320, 356], [1400, 300], [1452, 270], [1486, 290], [1478, 360], [1420, 440], [1320, 486], [1180, 500], [1040, 486], [950, 440], [908, 380], [904, 336]]);
const Lace: React.FC<{d: string; w: number; c?: [string, string, string]}> = ({d, w, c = ['#2a120a', '#8a4524', '#e09a5e']}) => <g fill="none" strokeLinecap="round"><path d={d} stroke="#0a1a14" strokeOpacity={0.35} strokeWidth={w} transform="translate(12 16)" /><path d={d} stroke={c[0]} strokeWidth={w} /><path d={d} stroke={c[1]} strokeWidth={w * 0.72} transform="translate(-0.6 -0.8)" /><path d={d} stroke={c[2]} strokeWidth={w * 0.16} strokeDasharray="7 7" opacity={0.8} /></g>;

export const F079TackRoom: React.FC = () => {
  const t = useT(), s1 = wave(t, 3) * 9, s2 = wave(t, 2, 0.2) * 4, s3 = wave(t, 2, 0.55) * 3.4, beam = 0.6 + 0.12 * wave(t, 1) + 0.05 * wave(t, 2, 0.3);
  return (
    <AbsoluteFill style={{background: '#2f5146'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6d9680" /><stop offset="0.5" stopColor="#3f6656" /><stop offset="1" stopColor="#1c332c" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="1" y2="0.8"><stop offset="0" stopColor="#c9783f" /><stop offset="0.3" stopColor="#8f4824" /><stop offset="0.75" stopColor="#552413" /><stop offset="1" stopColor="#34140b" /></linearGradient>
          <linearGradient id="st" x1="0" y1="0" x2="0.15" y2="1"><stop offset="0" stopColor="#e8a468" /><stop offset="0.3" stopColor="#a85a2e" /><stop offset="0.7" stopColor="#642c17" /><stop offset="1" stopColor="#3a170c" /></linearGradient>
          <linearGradient id="wo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9a566" /><stop offset="0.4" stopColor="#9a6536" /><stop offset="1" stopColor="#4c2c18" /></linearGradient>
          <linearGradient id="mt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" /><stop offset="0.3" stopColor="#c3cbd0" /><stop offset="0.6" stopColor="#6c767c" /><stop offset="1" stopColor="#dfe5e8" /></linearGradient>
          <linearGradient id="bm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0c0" stopOpacity="0.85" /><stop offset="1" stopColor="#fff0c0" stopOpacity="0" /></linearGradient>
          <radialGradient id="vg" cx="0.42" cy="0.4" r="0.8"><stop offset="0.45" stopColor="#0a1612" stopOpacity="0" /><stop offset="1" stopColor="#0a1612" stopOpacity="0.72" /></radialGradient>
          <clipPath id="fc"><path d={FLAP} /></clipPath><clipPath id="sc"><path d={SEAT} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {GRN.map((g, i) => <g key={i}><rect x={i * 152} width={5} height={H} fill="#15271f" opacity={0.8} /><rect x={i * 152 + 5} width={3} height={H} fill="#a5c9b2" opacity={0.3} />{g.map((q, k) => <path key={k} d={`M${q.x} ${q.y}q${q.b} ${q.l / 2} 0 ${q.l}`} stroke="#1c332c" strokeWidth={2.6} opacity={0.35} fill="none" />)}</g>)}
        {/* palet cahaya tingkap di dinding */}
        <g opacity={beam * 0.7} transform="skewX(-18)">{[0, 1].map((x) => [0, 1].map((y) => <rect key={`${x}${y}`} x={420 + x * 210} y={90 + y * 250} width={184} height={222} fill="#fff0bd" opacity={0.4} />))}</g>
        {/* rak paku */}
        <rect x={1500} y={130} width={440} height={42} rx={8} fill="url(#wo)" /><rect x={1500} y={172} width={440} height={9} fill="#0a1612" opacity={0.4} />
        {[1580, 1730, 1870].map((x) => <g key={x}><circle cx={x + 5} cy={166} r={17} fill="#0a1612" opacity={0.4} /><circle cx={x} cy={156} r={16} fill="url(#wo)" /><circle cx={x - 4} cy={151} r={6} fill="#ffe0ae" opacity={0.7} /></g>)}
        {/* kekang */}
        <g transform={`rotate(${s2} 1580 156)`}>
          <Lace d={sp([[1580, 156], [1530, 230], [1510, 340], [1520, 440], [1560, 520]], false)} w={17} /><Lace d={sp([[1580, 156], [1632, 230], [1652, 340], [1640, 440], [1600, 520]], false)} w={17} /><Lace d={sp([[1514, 270], [1580, 292], [1648, 270]], false)} w={15} /><Lace d={sp([[1516, 420], [1580, 446], [1644, 420]], false)} w={15} />
          <Lace d={sp([[1560, 520], [1530, 640], [1560, 780], [1600, 830], [1636, 780], [1650, 640], [1604, 520]], false)} w={11} />
          {[[1558, 522], [1602, 522]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={24} fill="none" stroke="#0a1612" strokeOpacity={0.4} strokeWidth={9} transform="translate(8 10)" /><circle cx={x} cy={y} r={24} fill="none" stroke="url(#mt)" strokeWidth={9} /></g>)}<path d="M1558 522Q1580 536 1602 522" stroke="url(#mt)" strokeWidth={12} fill="none" />
          {[[1514, 276], [1648, 276], [1517, 424], [1643, 424]].map(([x, y], i) => <g key={i}><rect x={x - 12} y={y - 14} width={24} height={28} rx={5} fill="none" stroke="#f0cf7a" strokeWidth={6} /></g>)}</g>
        {/* tali bergulung */}
        <g transform={`rotate(${s3} 1730 156)`}>{Array.from({length: 7}, (_, i) => <g key={i} fill="none"><ellipse cx={1730 + (i - 3) * 6} cy={330 + i * 5} rx={74 + i * 5} ry={166 + i * 6} stroke="#5f4522" strokeWidth={17} /><ellipse cx={1730 + (i - 3) * 6} cy={330 + i * 5} rx={74 + i * 5} ry={166 + i * 6} stroke="#e2bd80" strokeWidth={13} /><ellipse cx={1730 + (i - 3) * 6} cy={330 + i * 5} rx={74 + i * 5} ry={166 + i * 6} stroke="#a57a3c" strokeWidth={13} strokeDasharray="4 9" opacity={0.7} /></g>)}<path d="M1690 180C1700 230 1760 230 1772 180" stroke="#e2bd80" strokeWidth={17} fill="none" /></g>
        {/* ladam pada paku */}
        <g transform={`rotate(${wave(t, 3, 0.4) * 5} 1870 156)`}><path d="M1826 300C1806 220 1830 166 1870 164C1910 166 1934 220 1914 300L1890 296C1904 230 1896 192 1870 190C1844 192 1836 230 1850 296Z" fill="#0a1612" opacity={0.4} transform="translate(9 12)" /><path d="M1826 300C1806 220 1830 166 1870 164C1910 166 1934 220 1914 300L1890 296C1904 230 1896 192 1870 190C1844 192 1836 230 1850 296Z" fill="url(#mt)" stroke="#4a5256" strokeWidth={3} />{[[1832, 220], [1836, 256], [1908, 220], [1904, 256]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={5} fill="#23292b" />)}</g>
        {/* palang pelana */}
        <path d={sp([[1000, 520], [1180, 540], [1400, 520], [1500, 640], [1480, 860], [1300, 930], [1060, 880], [980, 700]])} fill="#081410" opacity={0.42} transform="translate(46 50)" />
        <path d="M880 520H1500V580H880Z" fill="url(#wo)" /><circle cx={880} cy={550} r={30} fill="#d9a566" /><circle cx={880} cy={550} r={18} fill="none" stroke="#7d5028" strokeWidth={3} /><circle cx={880} cy={550} r={8} fill="none" stroke="#7d5028" strokeWidth={3} />
        {/* alas pelana */}
        <path d={sp([[950, 440], [1200, 500], [1450, 400], [1490, 470], [1476, 700], [1440, 800], [1300, 812], [1080, 800], [980, 740], [940, 600]])} fill="#d8cbb0" /><path d={sp([[962, 452], [1200, 512], [1440, 414], [1476, 470], [1464, 690], [1430, 786], [1300, 798], [1086, 786], [994, 730], [954, 600]])} fill="none" stroke="#8a7a58" strokeWidth={5} strokeDasharray="14 9" />
        {/* kepak + tempat duduk */}
        <path d={FLAP} fill="#1a0a05" opacity={0.5} transform="translate(9 12)" /><path d={FLAP} fill="url(#fl)" /><g clipPath="url(#fc)"><path d={sp([[1090, 480], [1160, 560], [1130, 720], [1070, 760], [1040, 560]])} fill="#e39a5c" opacity={0.3} />{Array.from({length: 160}, (_, i) => <circle key={i} cx={1060 + ((i * 97) % 370)} cy={430 + ((i * 61) % 400)} r={2} fill="#240d06" opacity={0.35} />)}<path d={sp([[1084, 446], [1210, 436], [1326, 454], [1386, 526], [1404, 640], [1366, 750], [1286, 814], [1186, 804], [1114, 732], [1082, 600]])} fill="none" stroke="#f0b87c" strokeWidth={3} strokeDasharray="10 7" opacity={0.75} /></g>
        <path d={SEAT} fill="#1a0a05" opacity={0.5} transform="translate(6 12)" /><path d={SEAT} fill="url(#st)" /><g clipPath="url(#sc)"><path d={sp([[912, 330], [1000, 380], [1100, 406], [1220, 402], [1340, 356], [1440, 280]], false)} stroke="#ffd9a6" strokeWidth={17} opacity={0.6} fill="none" /><path d={sp([[930, 420], [1060, 466], [1190, 476], [1320, 460], [1430, 400]], false)} stroke="#f0b87c" strokeWidth={3} strokeDasharray="10 7" fill="none" opacity={0.8} /><path d={sp([[940, 440], [1060, 484], [1190, 500], [1330, 482], [1450, 410]], false)} stroke="#1a0a05" strokeWidth={26} opacity={0.35} fill="none" /></g>
        {[[1004, 446], [1400, 420]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={13} fill="#f0cf7a" /><circle cx={x - 3} cy={y - 4} r={5} fill="#fff6d6" /></g>)}
        {/* sanggurdi */}
        <g transform={`rotate(${s1} 1190 500)`}><Lace d="M1190 500L1184 830" w={30} /><rect x={1166} y={640} width={42} height={34} rx={6} fill="none" stroke="#f0cf7a" strokeWidth={8} />{[700, 730, 760].map((y) => <circle key={y} cx={1187} cy={y} r={4} fill="#1a0a05" />)}
          <g transform="translate(1184 826)"><path d="M0 -12C44 -6 66 40 78 112H-78C-66 40 -44 -6 0 -12Z" fill="none" stroke="#081410" strokeOpacity={0.4} strokeWidth={19} transform="translate(12 14)" /><path d="M0 -12C44 -6 66 40 78 112C40 122 -40 122 -78 112C-66 40 -44 -6 0 -12Z" fill="none" stroke="url(#mt)" strokeWidth={17} strokeLinejoin="round" /><path d="M-74 106H74V124H-74Z" fill="#23292b" /><path d="M-66 110H66" stroke="#8d979c" strokeWidth={4} strokeDasharray="6 6" /><rect x={-19} y={-26} width={38} height={18} rx={6} fill="url(#mt)" /></g></g>
        {/* bangku + baldi berus */}
        <rect x={-20} y={960} width={W + 40} height={140} fill="url(#wo)" /><rect x={-20} y={956} width={W + 40} height={9} fill="#ffdca6" opacity={0.6} />{[180, 620, 1000, 1500].map((x) => <path key={x} d={`M${x} ${1000}q140 -14 300 4`} stroke="#4c2c18" strokeWidth={4} opacity={0.5} fill="none" />)}
        {/* jalur cahaya + habuk */}
        <g style={{mixBlendMode: 'screen'}}><path d="M-60 -60H420L1500 1000H560Z" fill="url(#bm)" opacity={beam * 0.62} /><path d="M520 -60H640L1760 1000H1560Z" fill="url(#bm)" opacity={beam * 0.4} />
          {DUST.map((d, i) => { const p = (t * d.k + d.ph) % 1, y = d.v * 1000 + p * 60 - 30, x = -60 + y * 0.8 + d.u * 640 + wave(t, d.k, d.ph) * 46; return <circle key={i} cx={x} cy={y} r={d.s} fill="#fff3cf" opacity={Math.sin(p * Math.PI) * 0.75} />; })}</g>
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
