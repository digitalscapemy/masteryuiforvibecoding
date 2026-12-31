import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Poster halftone 1950an: pam tangan besi, tuil dipam dan air memancut ke dalam baldi enamel. */
const R1 = '#c8382c', R2 = '#8f2420', R3 = '#e8604a', DK = '#1f3a36', CR = '#f7ecd0', TL = '#2d8f83';
export const F312HandPump: React.FC = () => {
  const t = useT();
  const s = Math.sin(TAU * 5 * t), lev = -12 + 19 * s; // 5 kayuhan
  const gush = Math.pow(0.5 + 0.5 * Math.sin(TAU * (5 * t - 0.2)), 0.8);
  const PX = 1200, PY = 250, rod = Math.sin((lev * Math.PI) / 180) * -112;
  const sx = 1000, sy = 470, gw = 20 + gush * 22, end = 838, far = 150 + gush * 24;
  const stream = (o: number, w: number) => `M${sx + 4} ${sy - w + o}C${sx - far * 0.7} ${sy - w + 6 + o} ${sx - far - w} ${sy + 120} ${sx - far - w} ${end}H${sx - far + w}C${sx - far + w} ${sy + 150} ${sx - far * 0.6} ${sy + w + 30 + o} ${sx + 4} ${sy + w + o}Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#efb93f'}}>
      <defs>
        <pattern id="dt" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="13" cy="13" r="6.5" fill="#e09a22" /></pattern>
        <pattern id="dt2" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="7" cy="7" r="4.2" fill={R2} /></pattern>
        <pattern id="dt3" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="8" cy="8" r="4.4" fill="#1d6f66" /></pattern>
        <radialGradient id="mk" gradientUnits="userSpaceOnUse" cx="1080" cy="560" r="980"><stop offset="0.35" stopColor="#000" /><stop offset="1" stopColor="#fff" /></radialGradient><mask id="m1"><rect width={W} height={H} fill="url(#mk)" /></mask>
        <clipPath id="bk"><path d="M716 830H980L944 1000H752Z" /></clipPath>
      </defs>
      <rect width={W} height={H} fill="#f3c34c" />
      <g transform="translate(1100 560)">{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15 + t * 15})`} d="M0 0L-90 -1500H90Z" fill="#f8d576" opacity={i % 2 ? 0.75 : 0} />)}</g>
      <circle cx={1100} cy={520} r={430} fill="#fae6ae" />
      <rect width={W} height={H} fill="url(#dt)" mask="url(#m1)" />
      {/* tanah + pagar */}
      {Array.from({length: 9}, (_, i) => <g key={i} transform={`translate(${40 + i * 230} 0)`}><path d="M0 890V660L34 626L68 660V890Z" fill={CR} /><path d="M44 890V636L68 660V890Z" fill="#dccb9c" /></g>)}<rect x={0} y={702} width={W} height={34} fill={CR} /><rect x={0} y={728} width={W} height={10} fill="#d1bd8b" /><rect x={0} y={806} width={W} height={34} fill={CR} /><rect x={0} y={832} width={W} height={10} fill="#d1bd8b" />
      <path d="M0 880C400 850 900 860 1300 870C1600 878 1800 866 1920 872V1080H0Z" fill={TL} /><path d="M0 960C500 930 1200 950 1920 930V1080H0Z" fill="url(#dt3)" />
      {Array.from({length: 26}, (_, i) => { const x = (i * 151) % 1920, y = 900 + ((i * 67) % 150), w = wave(t, 2, x / 900) * 9; return <path key={i} d={`M${x - 14} ${y}Q${x - 12} ${y - 26} ${x - 24 + w} ${y - 44}Q${x - 6} ${y - 30} ${x} ${y}Q${x + 2} ${y - 34} ${x + 12 + w} ${y - 60}Q${x + 12} ${y - 26} ${x + 14} ${y}Z`} fill={i % 3 ? DK : '#57b39d'} />; })}
      {/* pelantar batu */}
      <path d="M1010 930L1060 850H1380L1440 930Z" fill="#e7d9b0" /><path d="M1010 930H1440V976H1010Z" fill="#b9a878" /><path d="M1120 930V976M1240 930V976M1350 930V976" stroke="#8d7c50" strokeWidth={5} />
      <ellipse cx={850} cy={1004} rx={210} ry={26} fill={DK} opacity={0.6} />
      {/* badan pam */}
      <path d="M1130 862H1312L1296 822H1146Z" fill={R2} /><rect x={1168} y={500} width={106} height={330} fill={R1} /><rect x={1240} y={500} width={34} height={330} fill="url(#dt2)" /><rect x={1180} y={510} width={14} height={310} fill={R3} />
      {[1146, 1282].map((x) => <circle key={x} cx={x + 6} cy={846} r={8} fill={CR} />)}
      {[590, 740].map((y) => <rect key={y} x={1156} y={y} width={130} height={26} rx={8} fill={R2} />)}
      <path d="M1140 380C1140 350 1160 336 1180 330H1262C1284 338 1304 350 1304 380V500H1140Z" fill={R1} /><path d="M1250 334C1284 338 1304 350 1304 380V500H1250Z" fill="url(#dt2)" /><path d="M1158 384C1158 366 1168 356 1184 352V486H1158Z" fill={R3} /><rect x={1128} y={492} width={188} height={28} rx={10} fill={R2} />
      {/* muncung */}
      <path d="M1146 408C1090 408 1050 420 1012 438L992 430V506L1014 500C1060 482 1100 478 1146 480Z" fill={R1} /><path d="M1146 456C1096 456 1056 464 1012 482L992 506L1014 500C1060 482 1100 478 1146 480Z" fill={R2} /><path d="M1130 420C1086 422 1052 432 1020 446" stroke={R3} strokeWidth={10} fill="none" strokeLinecap="round" /><rect x={984} y={422} width={22} height={92} rx={9} fill={R2} />
      {/* rod + tuil */}
      <path d={`M${PX + 16} 336V${PY + 40 + rod}`} stroke={CR} strokeWidth={18} /><path d={`M${PX + 16} 336V${PY + 40 + rod}`} stroke="#b9a878" strokeWidth={5} transform="translate(5 0)" />
      <path d="M1282 340L1310 220L1346 220L1310 350Z" fill={R2} />
      <g transform={`rotate(${lev} 1326 236)`}><path d="M1190 222C1240 214 1300 216 1340 220C1460 230 1560 262 1690 340L1676 372C1560 300 1450 268 1330 258C1290 256 1240 256 1194 262Z" fill={R1} /><path d="M1200 230C1300 222 1380 228 1450 244C1540 266 1610 300 1680 344" stroke={R3} strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M1640 322L1690 340L1746 376C1764 390 1748 416 1728 406L1676 372L1628 344Z" fill={DK} /></g>
      <circle cx={1326} cy={236} r={24} fill={CR} /><circle cx={1326} cy={236} r={10} fill={R2} /><circle cx={PX + 16} cy={PY - 10 + rod} r={15} fill={CR} />
      {/* baldi belakang */}
      <path d="M706 836A142 26 0 0 1 990 836A142 26 0 0 1 706 836Z" fill={DK} />
      <g><ellipse cx={848} cy={846 + 0} rx={128} ry={19} fill="#4fc0c4" />{[0, 1, 2].map((i) => { const u = (t * 5 + i / 3) % 1; return <ellipse key={i} cx={848} cy={846} rx={26 + u * 98} ry={4 + u * 14} fill="none" stroke={CR} strokeWidth={4 * (1 - u)} />; })}</g>
      {/* air */}
      <path d={stream(0, gw)} fill="#2fa3b5" /><path d={stream(-4, gw * 0.62)} fill="#7fd6d6" /><path d={stream(-8, gw * 0.2)} fill={CR} />
      {Array.from({length: 5}, (_, i) => { const u = (t * 10 + i / 5) % 1; return <path key={i} d={`M${sx - far + (i - 2) * 9} ${560 + u * 230}v46`} stroke={CR} strokeWidth={6} strokeLinecap="round" opacity={Math.sin(Math.PI * u)} />; })}
      {Array.from({length: 18}, (_, i) => { const u = (t * 5 + (i * 0.618) % 1) % 1, d = (((i * 0.37) % 1) - 0.5) * 2; return <ellipse key={i} cx={848 + d * (30 + 150 * u)} cy={836 - (70 + ((i * 41) % 90)) * 4 * u * (1 - u) * 0.75} rx={8} ry={11} fill={i % 3 ? '#2fa3b5' : CR} opacity={Math.min(1, u * 8, (1 - u) * 6)} />; })}
      {/* baldi hadapan */}
      <path d="M706 836C712 858 984 858 990 836L952 1004C940 1020 756 1020 744 1004Z" fill={CR} /><path d="M900 851C950 848 984 844 990 836L952 1004C944 1012 920 1015 890 1016Z" fill="#d6c496" /><path d="M706 836C712 858 984 858 990 836" stroke={DK} strokeWidth={12} fill="none" strokeLinecap="round" /><path d="M724 912C790 926 906 926 972 912L966 938C900 950 796 950 730 938Z" fill={TL} /><path d="M740 870L764 1000" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.8} />
      <path d="M714 846C640 900 664 1010 744 990" stroke={DK} strokeWidth={8} fill="none" strokeLinecap="round" />
    </svg>
  );
};
