import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Line art emas: meja sahur di tepi tingkap, langit berubah ke subuh. */
const G = '#f1c879', G2 = '#b98d4e';
const ST = (() => { const r = mulberry32(31); return Array.from({length: 46}, () => ({x: 1000 + r() * 680, y: 130 + r() * 330, s: 1.6 + r() * 3, ph: r(), k: 1 + Math.floor(r() * 3)})); })();
const L: React.FC<{d: string; w?: number; c?: string; f?: string; t: number; ph?: number}> = ({d, w = 5, c = G, f = 'none', t, ph = 0}) => (<g strokeLinecap="round" strokeLinejoin="round"><path d={d} fill={f} stroke={c} strokeWidth={w} /><path d={d} fill="none" stroke="#fff6dc" strokeWidth={w + 1.5} pathLength={1} strokeDasharray="0.07 0.93" strokeDashoffset={-((t + ph) % 1)} opacity={0.95} /></g>);

export const M075SahurWindow: React.FC = () => {
  const t = useT(), dawn = 0.5 - 0.5 * Math.cos(TAU * t), N = '#0e1a3e';
  const steam = (x: number, y: number, h: number, i: number) => { let d = ''; for (let k = 0; k <= 26; k++) { const f = k / 26; d += `${k ? 'L' : 'M'}${(x + Math.sin(f * 8 - TAU * 2 * t + i * 2) * (4 + 20 * f)).toFixed(1)} ${(y - f * h).toFixed(1)}`; } return <path key={i} d={d} fill="none" stroke={G} strokeWidth={4} strokeLinecap="round" opacity={0.75} strokeDasharray={`${h * 0.7} ${h}`} strokeDashoffset={-h * 0.15 + wave(t, 1, i * 0.3) * h * 0.15} />; };
  return (
    <AbsoluteFill style={{background: N}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <linearGradient id="nt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1233" /><stop offset="1" stopColor="#27346e" /></linearGradient>
          <linearGradient id="dw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#23306e" /><stop offset="0.55" stopColor="#7d5a92" /><stop offset="0.82" stopColor="#e8936e" /><stop offset="1" stopColor="#ffd08a" /></linearGradient>
          <radialGradient id="rm" cx="0.7" cy="0.45" r="0.8"><stop offset="0" stopColor="#1b2a5c" /><stop offset="1" stopColor="#0a1230" /></radialGradient>
          <linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffc98a" stopOpacity="0.36" /><stop offset="1" stopColor="#ffc98a" stopOpacity="0" /></linearGradient>
          <clipPath id="win"><path d="M980 700V330Q980 90 1340 90Q1700 90 1700 330V700Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#rm)" />
        {/* tingkap */}
        <g clipPath="url(#win)"><rect x={960} y={80} width={760} height={640} fill="url(#nt)" /><rect x={960} y={80} width={760} height={640} fill="url(#dw)" opacity={dawn} />
          {ST.map((s, i) => <path key={i} transform={`translate(${s.x} ${s.y}) scale(${s.s * (0.7 + 0.3 * wave(t, s.k, s.ph))})`} d="M0 -4L1 -1L4 0L1 1L0 4L-1 1L-4 0L-1 -1Z" fill="#fff2cf" opacity={1 - dawn * 0.92} />)}
          <path d="M1558 196A48 48 0 1 0 1592 268A40 40 0 1 1 1558 196Z" fill="#fff2cf" opacity={1 - dawn * 0.55} />
          {[0, 1].map((i) => <path key={i} d={`M${1010 + i * 330 + wave(t, 1, i * 0.4) * 26} ${430 + i * 60}h150q-10 -30 -44 -26q-22 -34 -58 -8q-38 -6 -48 34`} fill="none" stroke={G} strokeWidth={4} opacity={0.55} strokeLinecap="round" />)}
          <path d="M940 720V640H1010V600H1070V650H1120V560H1140V500L1150 470L1160 500V560H1180V640H1230Q1230 570 1300 556L1300 536L1300 556Q1370 570 1370 640H1440V604H1510V650H1580V616H1650V660H1720V720Z" fill="#101a40" stroke={G} strokeWidth={4} />
          {[[1030, 622], [1086, 672], [1410, 640], [1476, 628], [1546, 672], [1612, 640]].map((q, i) => <rect key={i} x={q[0]} y={q[1]} width={11} height={16} rx={3} fill="#ffd98a" opacity={0.45 + 0.55 * Math.max(0, wave(t, 1, i / 6))} />)}
        </g>
        <L t={t} w={7} d="M980 700V330Q980 90 1340 90Q1700 90 1700 330V700Z" /><L t={t} ph={0.4} w={4} c={G2} d="M954 700V326Q954 62 1340 62Q1726 62 1726 326V700" /><path d="M1340 90V700M980 400H1700" stroke={G} strokeWidth={5} /><path d="M1340 90Q1240 210 1160 400M1340 90Q1440 210 1520 400" stroke={G2} strokeWidth={3} fill="none" /><L t={t} ph={0.2} w={6} d="M930 700H1750V726H930Z" f={N} />
        {/* langsir */}
        {[-1, 1].map((s) => <g key={s} transform={`translate(${1340 + s * 430} 0) scale(${s} 1)`}>{[0, 1, 2, 3].map((k) => <path key={k} d={`M${-46 + k * 34} 40C${-60 + k * 34 + wave(t, 1, k * 0.1) * 12} 260 ${-40 + k * 34 + wave(t, 1, k * 0.1 + 0.3) * 16} 460 ${-62 + k * 40 + wave(t, 1, k * 0.1 + 0.5) * 24} 790`} stroke={k % 2 ? G2 : G} strokeWidth={4} fill="none" strokeLinecap="round" />)}</g>)}
        <path d="M880 40H1810" stroke={G} strokeWidth={9} strokeLinecap="round" /><circle cx={872} cy={40} r={13} fill={N} stroke={G} strokeWidth={5} /><circle cx={1818} cy={40} r={13} fill={N} stroke={G} strokeWidth={5} />
        <path d="M980 726L700 1080H1500L1700 726Z" fill="url(#bm)" opacity={dawn} />
        {/* meja */}
        <L t={t} ph={0.1} w={7} d="M620 900H1880" /><path d="M620 900H1880V1080H620Z" fill="#0c1738" /><path d="M620 900H1880M660 932H1850" stroke={G} strokeWidth={5} strokeLinecap="round" /><path d="M700 934V1080M740 934V1080M1780 934V1080M1820 934V1080" stroke={G2} strokeWidth={4} />
        {/* lampu minyak */}
        <L t={t} ph={0.7} f={N} d="M724 898H806L790 864H740ZM740 864C700 830 712 780 765 780C818 780 830 830 790 864ZM748 780V720Q730 690 765 640Q800 690 782 720V780" />
        <path d={`M765 ${752}C${748 + wave(t, 5) * 3} 736 ${758 + wave(t, 4) * 5} 716 ${765 + wave(t, 3) * 4} ${694 + wave(t, 4, 0.2) * 5}C${774 + wave(t, 4) * 5} 716 782 736 765 752Z`} fill="#ffd98a" /><circle cx={765} cy={724} r={92 + wave(t, 5) * 5} fill="#ffc76a" opacity={0.12} /><circle cx={765} cy={724} r={52 + wave(t, 4) * 4} fill="#ffc76a" opacity={0.16} />
        {/* mangkuk bubur */}
        {[0, 1, 2].map((i) => steam(1010 + i * 50, 778, 150 + (i % 2) * 40, i))}
        <L t={t} ph={0.3} f={N} d="M930 790C934 868 990 894 1060 894C1130 894 1186 868 1190 790Z" /><path d="M930 790A130 24 0 0 1 1190 790A130 24 0 0 1 930 790Z" fill={N} stroke={G} strokeWidth={5} /><path d="M962 790Q1060 772 1158 790M950 826H1170M966 850H1154" stroke={G2} strokeWidth={4} fill="none" /><path d="M1130 784L1226 690Q1244 674 1254 688Q1260 702 1240 714L1146 792" stroke={G} strokeWidth={5} fill={N} strokeLinejoin="round" />
        {/* teko */}
        {[3, 4].map((i) => steam(1424 + (i - 3) * 22, 700, 130, i))}
        <L t={t} ph={0.55} f={N} d="M1300 896C1256 846 1268 766 1340 756H1390C1462 766 1474 846 1430 896ZM1262 812C1220 806 1230 744 1194 738C1188 760 1190 850 1276 862M1466 790C1530 760 1552 850 1456 866M1318 756Q1364 716 1412 756M1365 736V716" /><circle cx={1365} cy={708} r={10} fill={N} stroke={G} strokeWidth={5} /><path d="M1310 826Q1337 796 1365 826T1420 826M1310 846Q1337 876 1365 846T1420 846" stroke={G2} strokeWidth={4} fill="none" />
        {/* pinggan kurma + gelas */}
        <L t={t} ph={0.85} f={N} d="M1532 876H1700Q1690 898 1650 898H1582Q1542 898 1532 876Z" />{[[1572, 862, -10], [1618, 858, 8], [1662, 862, -6], [1594, 832, 14], [1640, 830, -12]].map((q, i) => <g key={i} transform={`translate(${q[0]} ${q[1]}) rotate(${q[2]})`}><ellipse rx={27} ry={14} fill={N} stroke={G} strokeWidth={4} /><path d="M-14 -2Q0 -8 14 -2" stroke={G2} strokeWidth={3} fill="none" /></g>)}
        <L t={t} ph={0.95} f={N} d="M1732 774L1744 896H1800L1812 774Z" /><path d={`M1738 ${818}Q1756 ${812 + wave(t, 2) * 4} 1772 818T1807 818`} stroke={G} strokeWidth={4} fill="none" />
      </svg>
    </AbsoluteFill>
  );
};
