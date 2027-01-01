// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** bunker data dalam kawah bulan | rover lalu, pintu terbuka | bulan | depan | halftone kelabu | kelabu, kuning | atas */
export const U0555CraterVault: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const u = fr(t), rx = -260 + u * 2440, ry = 905 + 12 * Math.sin(u * 22) , ra = 3 * Math.sin(u * 22 + 1.4), dr = hump(t, 0.28, 0.42, 0.68, 0.82);
  return (
    <AbsoluteFill style={{background: '#0d0e12'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="h1" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><circle cx="6" cy="6" r="2.9" fill="#0d0e12" /></pattern><pattern id="h2" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><circle cx="9" cy="9" r="3.4" fill="#0d0e12" opacity=".55" /></pattern><clipPath id="d"><path d="M1130 720V640A110 110 0 0 1 1350 640V720Z" /></clipPath><LG id="lb" c="#ffd23cbb,#ffd23c00" /></defs>
        <rect width={W} height={H} fill="#0d0e12" />{A(110, (i) => { const r = mulberry32(i + 8); return <circle key={i} cx={r() * W} cy={r() * 560} r={0.9 + r() * 2.2} fill="#fff" opacity={0.4 + 0.5 * (0.5 + 0.5 * wave(t, 1 + (i % 3), r()))} />; })}
        <g transform="translate(420 260)"><circle r={118} fill="#dfe3ea" /><path d="M-60 -70Q0 -96 50 -60Q40 -10 -10 -6Q-60 -10 -60 -70ZM10 30Q60 10 84 44Q60 90 20 84Q-6 60 10 30ZM-96 10Q-70 20 -64 56Q-84 60 -98 40Z" fill="#7d8594" /><path d="M0 -118A118 118 0 0 1 0 118A150 150 0 0 0 0 -118Z" fill="#0d0e12" opacity={0.8} /><circle r={118} fill="url(#h2)" opacity={0.5} /></g>
        <path d="M0 640L200 560L380 620L560 540L760 610L960 560L1200 600L1440 530L1680 600L1920 550V800H0Z" fill="#6a6f7a" /><path d="M0 640L200 560L380 620L560 540L760 610L960 560L1200 600L1440 530L1680 600L1920 550V800H0Z" fill="url(#h1)" opacity={0.7} />
        <path d="M0 720Q400 660 820 700Q1240 640 1660 700L1920 690V1080H0Z" fill="#b4b9c3" /><path d="M820 700Q1240 650 1660 700Q1600 800 1240 806Q880 800 820 700Z" fill="#4b4f59" /><path d="M840 712Q1240 790 1640 712Q1590 800 1240 806Q890 800 840 712Z" fill="#8d93a0" /><path d="M820 700Q1240 650 1660 700" stroke="#e6e9ef" strokeWidth={9} fill="none" />
        <path d="M1060 742V640A180 180 0 0 1 1420 640V742Q1240 776 1060 742Z" fill="#dfe3ea" /><path d="M1240 460A180 180 0 0 1 1420 640V742Q1330 760 1240 758Z" fill="url(#h1)" opacity={0.5} /><path d="M1060 640A180 180 0 0 1 1420 640" stroke="#fff" strokeWidth={8} fill="none" />
        <g clipPath="url(#d)"><rect x={1130} y={520} width={220} height={210} fill="#1b1c22" /><rect x={1130} y={520} width={220} height={210} fill="#ffd23c" opacity={dr * 0.9} />{[0, 1, 2].map((i) => <g key={i} opacity={dr}><rect x={1150 + i * 64} y={580} width={52} height={150} rx={5} fill="#3a3320" />{A(6, (j) => <circle key={j} cx={1164 + i * 64 + (j % 2) * 24} cy={600 + Math.floor(j / 2) * 34} r={5} fill="#fff" opacity={0.5 + 0.5 * wave(t, 4, j * 0.2 + i * 0.3)} />)}</g>)}<rect x={1020 - 0} y={520} width={220} height={210} fill="#6a6f7a" transform={`translate(${-112 * dr} 0)`} /><rect x={1240} y={520} width={220} height={210} fill="#6a6f7a" transform={`translate(${112 * dr} 0)`} />{[-1, 1].map((s) => <g key={s} transform={`translate(${1240 + s * 112 * dr} 0)`}><path d={`M${s * 14} 540V730M${s * 60} 540V730`} stroke="#0d0e12" strokeWidth={6} /><rect x={s > 0 ? 6 : -40} y={650} width={34} height={12} fill="#ffd23c" /></g>)}</g><path d="M1130 724V640A110 110 0 0 1 1350 640V724" stroke="#0d0e12" strokeWidth={12} fill="none" />
        <path d="M1150 740H1330L1450 860H1010Z" fill="url(#lb)" opacity={dr} /><path d="M1380 520V400M1380 400l-44 -30M1380 400l44 -30" stroke="#dfe3ea" strokeWidth={8} /><path d="M1330 358A50 30 0 0 0 1430 358Z" fill="#dfe3ea" /><circle cx={1380} cy={346} r={8} fill="#ffd23c" opacity={0.3 + 0.7 * Math.max(0, wave(t, 4))} />
        {[[260, 800, 90], [620, 860, 50], [1700, 820, 110], [420, 980, 120], [1500, 1000, 80]].map(([x, y, r], i) => <g key={i}><ellipse cx={x} cy={y} rx={r} ry={r * 0.26} fill="#7d8390" /><ellipse cx={x} cy={y} rx={r} ry={r * 0.26} fill="url(#h1)" opacity={0.6} /><path d={`M${x - r} ${y}A${r} ${r * 0.26} 0 0 0 ${x + r} ${y}`} stroke="#eef0f4" strokeWidth={6} fill="none" /></g>)}<path d="M0 940Q600 900 1200 945T1920 930V1080H0Z" fill="#dfe3ea" /><path d="M0 1000Q600 960 1200 1005T1920 990V1080H0Z" fill="url(#h2)" />
        <g transform={`translate(${rx} ${ry}) rotate(${ra})`}>{A(7, (i) => <circle key={i} cx={-130 - i * 24} cy={6 - i * 4 - 10 * Math.abs(wave(t, 8, i * 0.2))} r={13 - i * 1.3} fill="#b4b9c3" opacity={0.7 - i * 0.09} />)}<ellipse cy={26} rx={150} ry={10} fill="#0d0e12" opacity={0.3} /><rect x={-104} y={-76} width={208} height={50} rx={14} fill="#ffd23c" /><rect x={-104} y={-50} width={208} height={24} rx={10} fill="#d9a91a" /><path d="M-30 -76L-10 -140H70L96 -76Z" fill="#dfe3ea" /><path d="M2 -128H62L80 -86H-10Z" fill="#1b1c22" /><path d="M-80 -76V-150" stroke="#dfe3ea" strokeWidth={7} /><path d="M-118 -170A40 24 0 0 0 -42 -170Z" fill="#dfe3ea" transform={`rotate(${14 * wave(t, 2)} -80 -160)`} />{[-76, 0, 76].map((x) => <g key={x} transform={`translate(${x} -6) rotate(${rx / 32 * 57.3})`}><circle r={32} fill="#1b1c22" /><circle r={17} fill="#8d93a0" />{[0, 1, 2, 3, 4, 5].map((j) => <rect key={j} x={-4} y={-35} width={8} height={9} fill="#1b1c22" transform={`rotate(${j * 60})`} />)}<path d="M0 -14V14M-14 0H14" stroke="#1b1c22" strokeWidth={4} /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
