import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Ukiran kayu: gegendang, tukul, andas dan rakap bergetar berantai seperti tuil; gelombang bunyi masuk dari kiri. */
const INK = '#1d1a17', PA = '#f1e4c8', RED = '#c8402c', R = mulberry32(157);
const GOU = Array.from({length: 120}, () => [R() * W, R() * H, 20 + R() * 90, R()]);
const Hatch: React.FC<{id: string; a: number; g: number; w: number}> = ({id, a, g, w}) => <pattern id={id} width={g} height={g} patternUnits="userSpaceOnUse" patternTransform={`rotate(${a})`}><rect width={g} height={w} fill={INK} /></pattern>;
export const D157EarBones: React.FC = () => {
  const t = useT(), K = 16, A = 0.55 + 0.45 * wave(t, 2), v = wave(t, K) * A, m = v * 5.2, inc = wave(t, K, -0.08) * A * 5.4, st = wave(t, K, -0.15) * A * 15;
  const Bone: React.FC<{d: string; sh: string}> = ({d, sh}) => <><path d={d} fill={PA} stroke={INK} strokeWidth={11} strokeLinejoin="round" /><path d={sh} fill="url(#h1)" /><path d={d} fill="none" stroke={INK} strokeWidth={11} strokeLinejoin="round" /></>;
  return (
    <AbsoluteFill style={{background: PA}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><Hatch id="h1" a={-35} g={11} w={5} /><Hatch id="h2" a={18} g={14} w={8} /><Hatch id="h3" a={90} g={12} w={5} /><clipPath id="can"><path d="M-20 300C200 330 380 318 520 300L560 800C380 782 200 772 -20 806Z" /></clipPath></defs>
        <rect width={W} height={H} fill={PA} />
        {GOU.map((g, i) => <path key={i} d={`M${g[0]} ${g[1]}q${g[2] / 2} ${6 * (g[3] - 0.5)} ${g[2]} 0`} stroke={INK} strokeWidth={2 + g[3] * 2} opacity={0.07} fill="none" strokeLinecap="round" />)}
        {/* dinding saluran telinga */}
        <path d="M-20 -20H640C620 90 590 190 520 300C380 318 200 330 -20 300Z" fill={INK} /><path d="M-20 1100V806C200 772 380 782 560 800C620 880 640 980 650 1100Z" fill={INK} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i} fill="none" stroke={PA} strokeLinecap="round" strokeWidth={6}><path d={`M-20 ${264 - i * 40}C200 ${294 - i * 40} 360 ${284 - i * 41} ${486 + i * 16} ${264 - i * 40}`} strokeDasharray={`${120 + i * 14} 16`} /><path d={`M-20 ${846 + i * 40}C200 ${812 + i * 40} 380 ${822 + i * 40} ${552 + i * 14} ${840 + i * 40}`} strokeDasharray={`${100 + i * 17} 18`} /></g>)}
        {/* gelombang bunyi merah dalam saluran */}
        <g clipPath="url(#can)">{Array.from({length: 9}, (_, i) => { const u = (i / 9 + t * 4) % 1, x = -80 + u * 640, w = 16 * (0.7 + 0.5 * A); return <path key={i} d={`M${x} 250Q${x + 74} 550 ${x} 860L${x + w} 860Q${x + 74 + w * 1.5} 550 ${x + w} 250Z`} fill={RED} opacity={Math.min(1, u * 5)} />; })}</g>
        {/* gegendang */}
        <g transform="translate(548 552)"><path d={`M-26 -262Q${64 + v * 15} ${-10} 16 252`} stroke={INK} strokeWidth={36} fill="none" strokeLinecap="round" /><path d={`M-26 -262Q${64 + v * 15} ${-10} 16 252`} stroke={PA} strokeWidth={16} fill="none" strokeLinecap="round" /><path d={`M-26 -262Q${64 + v * 15} ${-10} 16 252`} stroke={RED} strokeWidth={6} fill="none" strokeDasharray="20 12" /><circle cx={-26} cy={-268} r={24} fill={INK} /><circle cx={16} cy={256} r={24} fill={INK} /></g>
        {/* tukul (maleus): berpusing di kepala */}
        <g transform={`rotate(${-m * 0.5} 735 330)`}><Bone d="M690 258C740 214 816 236 824 300C830 350 800 384 768 392C744 440 706 520 640 610C622 634 588 622 598 594C634 520 668 440 688 382C650 350 654 290 690 258Z" sh="M770 240C816 244 832 290 818 340C806 372 786 386 768 392C744 440 706 520 640 610C628 624 612 624 604 618C660 540 706 456 730 384C776 356 790 300 770 240Z" /><path d="M700 292Q728 268 760 276" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" /></g>
        {/* andas (inkus) */}
        <g transform={`rotate(${inc * 0.6} 868 330)`}><Bone d="M812 262C862 220 944 232 972 280C1010 292 1062 300 1092 318C1106 330 1096 348 1078 346C1040 346 1002 350 974 354C966 430 976 512 1002 580C1024 596 1016 626 990 624C958 620 944 596 940 570C912 500 902 430 904 368C856 372 822 344 812 312Z" sh="M930 240C980 262 984 320 974 354C966 430 976 512 1002 580C1024 596 1016 626 990 624C980 622 970 618 964 612C930 520 924 430 938 352C958 316 956 272 930 240Z" /><path d="M836 292Q866 264 906 268" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" /></g>
        {/* rakap (stapes) menolak tingkap bujur */}
        <g transform={`translate(${st} 0)`}><path fillRule="evenodd" d="M1012 574C1036 566 1052 578 1056 592C1120 556 1186 536 1246 530V692C1186 686 1120 668 1056 632C1050 648 1034 656 1014 650C992 640 992 584 1012 574ZM1092 612C1136 582 1184 568 1218 564V658C1184 654 1136 642 1092 612Z" fill={PA} stroke={INK} strokeWidth={11} strokeLinejoin="round" /><path d="M1056 632C1120 668 1186 686 1246 692V664C1190 658 1130 646 1084 616Z" fill="url(#h1)" /><rect x={1240} y={506} width={36} height={212} rx={16} fill={PA} stroke={INK} strokeWidth={11} /><rect x={1258} y={514} width={12} height={196} rx={6} fill="url(#h3)" /></g>
        {/* tingkap bujur + cecair koklea */}
        <path d={`M1300 440C1330 420 1420 400 1500 420C1620 450 1660 560 1620 660C1580 760 1440 800 1340 780C1310 772 1296 750 1296 730V${716}Q${1306 + st * 0.7} 612 1296 508Z`} fill={INK} />
        {[0, 1, 2, 3, 4].map((i) => { const u = (i / 5 + t * 8) % 1, r = 40 + u * 250; return <path key={i} d={`M${1306 + r * 0.42} ${612 - r * 0.52}Q${1306 + r} 612 ${1306 + r * 0.42} ${612 + r * 0.52}`} stroke={i % 2 ? PA : RED} strokeWidth={12 * (1 - u) + 3} fill="none" strokeLinecap="round" opacity={u > 0.85 ? (1 - u) / 0.15 : 1} />; })}
        {/* matahari ukiran di ruang kanan atas: corak pancaran */}
        <g transform="translate(1650 200)">{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15 + 15 * t})`} d={`M-5 -92L0 ${-150 - (i % 2) * 26 - 10 * A}L5 -92Z`} fill={i % 2 ? RED : INK} />)}<circle r={76} fill="none" stroke={INK} strokeWidth={9} /><circle r={62} fill="url(#h2)" /><circle r={34} fill={RED} /></g>
        <rect x={22} y={22} width={W - 44} height={H - 44} fill="none" stroke={INK} strokeWidth={12} />
      </svg>
    </AbsoluteFill>
  );
};
