import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Vektor rata siang hari: traktor elektrik mengecas bawah garaj suria, tenaga turun dari panel melalui kabel ke bateri. */
const Wheel: React.FC<{x: number; y: number; r: number; hub: string}> = ({x, y, r, hub}) => (
  <g transform={`translate(${x} ${y})`}>{Array.from({length: 18}, (_, i) => <path key={i} transform={`rotate(${i * 20})`} d={`M-9 ${-r - 7}H9L13 ${-r + 14}H-13Z`} fill="#22303f" />)}<circle r={r} fill="#2d3e50" /><circle r={r * 0.8} fill="#22303f" /><circle r={r * 0.6} fill={hub} /><circle r={r * 0.6} fill="none" stroke="#ffffff" strokeWidth={5} opacity={0.5} /><circle r={r * 0.4} fill="#d9e2e6" />{[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} r={r * 0.05} cx={Math.cos((a * Math.PI) / 180) * r * 0.27} cy={Math.sin((a * Math.PI) / 180) * r * 0.27} fill="#7d8f99" />)}<circle r={r * 0.13} fill={hub} /></g>
);
const Pulse: React.FC<{d: string; t: number; n: number; k: number; w?: number}> = ({d, t, n, k, w = 9}) => <path d={d} pathLength={100} fill="none" stroke="#fff27a" strokeWidth={w} strokeLinecap="round" strokeDasharray={`${34 / n} ${66 / n}`} strokeDashoffset={-t * (100 / n) * k} />;
const CORD = 'M1496 640C1440 640 1450 860 1390 880C1320 902 1310 700 1236 690';
const FEED = 'M1562 330V470';

export const F391TractorCharge: React.FC = () => {
  const t = useT(), lv = (t * 2) % 1; // bar bateri mengisi dua kali
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#58b7e8" /><stop offset="1" stopColor="#d6f1fa" /></linearGradient>
        <linearGradient id="pn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3f86d6" /><stop offset="1" stopColor="#173f86" /></linearGradient>
        <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff5a4a" /><stop offset="1" stopColor="#d22f33" /></linearGradient>
        <radialGradient id="gw"><stop offset="0" stopColor="#fff7a8" stopOpacity="0.9" /><stop offset="1" stopColor="#fff7a8" stopOpacity="0" /></radialGradient>
        <clipPath id="rf"><path d="M720 268L1752 150V206L720 324Z" /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#sk)" />
      {[[210, 190, 1.1, 0], [620, 120, 0.7, 0.4], [470, 370, 0.8, 0.7]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 44} ${y}) scale(${s})`}><path d="M-170 34C-206 34 -206 -14 -160 -16C-150 -64 -84 -76 -54 -40C-24 -92 60 -84 72 -30C116 -48 160 -18 144 12C170 18 168 34 150 34Z" fill="#fff" opacity={0.92} /><path d="M-170 34C-190 34 -196 18 -190 6C-140 22 60 22 146 8C168 16 168 34 150 34Z" fill="#c5e7f5" /></g>)}
      <path d="M0 700C240 610 480 640 760 690C1080 620 1420 640 1920 690V900H0Z" fill="#9ed48a" /><path d="M0 760C320 700 640 730 960 760C1300 720 1600 730 1920 756V900H0Z" fill="#79bd6b" />
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M${-60 + i * 110} 762C${40 + i * 90} 742 ${120 + i * 90} 736 ${220 + i * 84} 734`} stroke="#5da655" strokeWidth={6} fill="none" opacity={0.7} />)}
      {[60, 170, 300, 520].map((x, i) => <g key={x} transform={`translate(${x} ${752 - (i % 2) * 12}) scale(${0.8 + (i % 3) * 0.2}) rotate(${wave(t, 1, i * 0.2) * 1.4})`}><rect x={-6} y={-30} width={12} height={36} fill="#7b5a44" /><circle cy={-74} r={48} fill="#3f9a5a" /><circle cx={-14} cy={-88} r={30} fill="#5cb974" /></g>)}
      <rect y={880} width={W} height={200} fill="#d3cdbf" /><rect y={880} width={W} height={12} fill="#f2ede1" /><path d="M640 1000H1880" stroke="#fff" strokeWidth={10} strokeDasharray="70 40" opacity={0.7} />
      <path d="M0 890V1080H560C500 1010 540 940 470 890Z" fill="#8d5f41" />{Array.from({length: 4}, (_, i) => <path key={i} d={`M0 ${920 + i * 44}H${490 + i * 14}`} stroke="#6f4630" strokeWidth={9} />)}
      {Array.from({length: 20}, (_, i) => { const x = 28 + (i % 7) * 72, y = 924 + Math.floor(i / 7) * 60; return <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 2, i * 0.13) * 4})`}><path d="M0 4C-26 -6 -30 -30 -24 -44C-6 -40 0 -20 0 4C0 -20 6 -40 24 -44C30 -30 26 -6 0 4Z" fill="#58b34c" /><path d="M0 4C-10 -14 -8 -44 0 -56C8 -44 10 -14 0 4Z" fill="#9adb6a" /></g>; })}
      {/* garaj suria */}
      <path d="M860 300L846 884H884L888 296Z" fill="#8fa2ad" /><path d="M1690 214L1690 884H1728L1722 210Z" fill="#8fa2ad" /><path d="M860 300L846 884H858L870 299ZM1690 214V884H1702L1701 213Z" fill="#c9d6dc" />
      <path d="M700 300L1772 178V204L700 328Z" fill="#5f7380" /><path d="M720 268L1752 150L1772 178L700 300Z" fill="url(#pn)" stroke="#e9f3f8" strokeWidth={7} strokeLinejoin="round" />
      {Array.from({length: 11}, (_, i) => { const u = (i + 1) / 12; return <path key={i} d={`M${720 + 1032 * u} ${268 - 118 * u}L${700 + 1072 * u} ${300 - 122 * u}`} stroke="#e9f3f8" strokeWidth={5} />; })}
      <g clipPath="url(#rf)">{[0, 1].map((k) => <path key={k} d={`M${520 + ((t + k / 2) % 1) * 1500} 340l70 -240h120l-70 240Z`} fill="#fff" opacity={0.45} />)}</g>
      <Pulse d="M760 316L1562 226" t={t} n={5} k={10} w={8} />
      <path d={FEED} stroke="#5f7380" strokeWidth={24} /><path d="M1562 214V470" stroke="#42535e" strokeWidth={20} /><Pulse d="M1562 226V470" t={t} n={2} k={4} />
      {/* stesen cas */}
      <ellipse cx={1570} cy={892} rx={130} ry={16} fill="#8f8877" opacity={0.6} /><rect x={1486} y={462} width={152} height={424} rx={26} fill="#f8fbfc" /><path d="M1600 462H1612A26 26 0 0 1 1638 488V860A26 26 0 0 1 1612 886H1600Z" fill="#c5d2d8" /><rect x={1508} y={490} width={90} height={118} rx={12} fill="#1f3b4d" />
      <g transform={`translate(1553 549) scale(${1 + 0.07 * wave(t, 4)})`}><path d="M8 -44L-26 6H-4L-10 44L26 -10H4Z" fill="#7dff9a" /></g>
      {[0, 1, 2].map((k) => <circle key={k} cx={1526 + k * 27} cy={634} r={8} fill={wave(t, 4, -k * 0.2) > 0 ? '#4fd675' : '#c5d2d8'} />)}<rect x={1508} y={672} width={90} height={150} rx={12} fill="#e3ebee" />{[0, 1, 2, 3].map((k) => <rect key={k} x={1522} y={690 + k * 32} width={62} height={12} rx={6} fill="#c5d2d8" />)}
      {/* traktor */}
      <ellipse cx={1010} cy={898} rx={420} ry={22} fill="#8f8877" opacity={0.65} />
      <path d="M940 640H1236C1262 640 1276 664 1278 690L1284 770H900Z" fill="url(#bd)" /><path d="M940 640H1236C1262 640 1276 664 1277 680H930Z" fill="#ff8a78" /><path d="M900 770H1284V806H900Z" fill="#33475a" />
      {/* bateri kaca di bonet */}
      <rect x={986} y={690} width={194} height={62} rx={12} fill="#1f3b4d" /><rect x={1180} y={708} width={10} height={26} rx={4} fill="#1f3b4d" />{[0, 1, 2, 3, 4].map((k) => { const o = lv * 6 > k + 0.6 ? 1 : Math.max(0, lv * 6 - k + 0.4), f = lv > 0.93 ? 1 - (lv - 0.93) / 0.07 : 1; return <rect key={k} x={996 + k * 36} y={699} width={30} height={44} rx={6} fill="#7dff9a" opacity={0.14 + 0.86 * Math.min(1, Math.max(0, o)) * f} />; })}
      {/* kabin kosong */}
      <path d="M676 452H930L946 480L936 770H706L668 486Z" fill="#33475a" /><path d="M704 486H908L900 660H724Z" fill="#a9e0f2" /><path d="M724 486H800L744 640L722 648Z" fill="#fff" opacity={0.5} /><path d="M812 486V664" stroke="#33475a" strokeWidth={11} /><path d="M652 430H948C960 430 964 452 948 456H660C646 456 642 432 652 430Z" fill="url(#bd)" /><path d="M770 612H850V660H770Z" fill="#33475a" /><path d="M838 650L872 588" stroke="#33475a" strokeWidth={10} strokeLinecap="round" /><ellipse cx={876} cy={582} rx={11} ry={28} fill="none" stroke="#33475a" strokeWidth={8} transform="rotate(26 876 582)" />
      <path d="M690 700C720 610 880 610 906 720L936 770H690Z" fill="url(#bd)" /><path d="M690 700C720 610 880 610 906 720L894 726C866 634 736 634 704 712Z" fill="#ff8a78" />
      <path d="M1284 700h18v40h-18z" fill="#fff6c8" /><circle cx={1300} cy={720} r={54} fill="url(#gw)" opacity={0.5 + 0.2 * wave(t, 2)} />
      <Wheel x={794} y={770} r={118} hub="#ffc93c" /><Wheel x={1190} y={818} r={70} hub="#ffc93c" />
      {/* soket + kabel */}
      <circle cx={1236} cy={690} r={48} fill="url(#gw)" opacity={0.6 + 0.4 * wave(t, 4)} /><path d={CORD} fill="none" stroke="#1f3b4d" strokeWidth={20} strokeLinecap="round" /><path d={CORD} fill="none" stroke="#2f8f6a" strokeWidth={12} strokeLinecap="round" /><Pulse d={CORD} t={t} n={4} k={8} w={8} />
      <rect x={1216} y={668} width={46} height={44} rx={12} fill="#1f3b4d" /><circle cx={1239} cy={690} r={9} fill="#7dff9a" /><rect x={1478} y={622} width={26} height={38} rx={8} fill="#1f3b4d" />
      <circle r={TAU * 0} />
    </svg>
  );
};
