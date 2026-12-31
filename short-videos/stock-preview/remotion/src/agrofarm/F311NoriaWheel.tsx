import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cetak ukiran kayu: roda noria berbaldi mengangkat air sungai ke akueduk batu. */
const INK = '#231a17', PAP = '#f0e2c4', RED = '#b8452b', BL = '#2f6f78';
const C = {x: 700, y: 560, R: 400}, N = 16;
const r = mulberry32(31);
const CUT = Array.from({length: 150}, () => ({x: r() * W, y: r() * 560, l: 30 + r() * 150, o: r()}));
const STONE = Array.from({length: 3}, (_, j) => Array.from({length: 12}, (_, i) => ({x: 1090 + i * 78 + (j % 2) * 38, y: 214 + j * 44, w: 74, j: r()}))).flat();
export const F311NoriaWheel: React.FC = () => {
  const t = useT();
  const rot = t / 2; // separuh pusingan = 8 baldi, simetri 16
  const wl = 868;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: PAP}}>
      <defs>
        <pattern id="h1" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><rect width="14" height="6" fill={INK} /></pattern>
        <pattern id="h2" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)"><rect width="11" height="6.5" fill={INK} /></pattern>
        <pattern id="gr" width="210" height="46" patternUnits="userSpaceOnUse"><path d="M0 8Q50 2 105 9T210 8M0 22Q60 30 110 21T210 23M0 37Q40 32 100 38T210 36" stroke={PAP} strokeWidth="2.4" fill="none" opacity="0.6" /></pattern>
        <clipPath id="up"><rect width={W} height={wl + 8} /></clipPath>
      </defs>
      <rect width={W} height={H} fill={PAP} />
      {/* matahari berjalur + goresan langit */}
      <g>{CUT.map((c, i) => <path key={i} d={`M${c.x} ${c.y}q${c.l / 2} ${-5} ${c.l} 0`} stroke={i % 5 ? '#d9bf90' : '#c9a873'} strokeWidth={2 + c.o * 4} strokeLinecap="round" fill="none" />)}</g>
      {[0, 1].map((i) => <g key={i} transform={`translate(${1250 + i * 330 + wave(t, 1, i * 0.3) * 40} ${150 - i * 40})`}>{[0, 1, 2, 3].map((k) => <path key={k} d={`M${-130 + k * 24} ${k * 15}Q0 ${-22 + k * 15} ${130 - k * 14} ${k * 15}`} stroke={INK} strokeWidth={6 - k} fill="none" strokeLinecap="round" />)}</g>)}
      {/* bukit */}
      <path d="M0 640C140 560 260 520 420 590C560 640 700 560 900 580C1100 600 1240 500 1430 540C1620 580 1760 520 1920 560V900H0Z" fill={RED} /><path d="M0 640C140 560 260 520 420 590C560 640 700 560 900 580C1100 600 1240 500 1430 540C1620 580 1760 520 1920 560V900H0Z" fill="url(#h1)" opacity={0.5} />
      <path d="M0 720C240 670 480 700 700 720C1000 740 1300 690 1920 730V900H0Z" fill={INK} />{Array.from({length: 60}, (_, i) => <path key={i} d={`M${i * 33} ${742 + (i % 4) * 26}q14 -26 26 -2`} stroke={PAP} strokeWidth={4} fill="none" opacity={0.8} />)}
      {/* pokok sipres */}
      {[60, 150, 1780, 1870].map((x, i) => <g key={i} transform={`translate(${x} 760) scale(${0.9 + (i % 2) * 0.25}) skewX(${wave(t, 1, i * 0.2) * 1.6})`}><path d="M0 0C-50 -60 -44 -230 0 -330C44 -230 50 -60 0 0Z" fill={INK} />{Array.from({length: 11}, (_, k) => <path key={k} d={`M-4 ${-30 - k * 26}q18 -8 ${26 - k * 1.7} -26`} stroke={PAP} strokeWidth={4} fill="none" />)}</g>)}
      {/* akueduk */}
      <path d="M1040 210H1920V900H1800V560A92 92 0 0 0 1616 560V900H1500V560A92 92 0 0 0 1316 560V900H1200V560C1200 500 1150 470 1108 470V900H1060V360L1040 340Z" fill={PAP} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      {STONE.filter((s) => s.x < 1920).map((s, i) => <path key={i} d={`M${s.x} ${s.y + 40}V${s.y + 2}H${s.x + s.w}`} stroke={INK} strokeWidth={4} fill="none" />)}
      {[[1316, 1408], [1616, 1708]].map(([l, m], i) => <g key={i}>{Array.from({length: 9}, (_, k) => { const a = Math.PI + (k / 8) * Math.PI; return <path key={k} d={`M${m + Math.cos(a) * 98} ${560 + Math.sin(a) * 98}L${m + Math.cos(a) * 136} ${560 + Math.sin(a) * 136}`} stroke={INK} strokeWidth={5} />; })}<path d={`M${l - 60} 600h46m-52 50h52m-46 50h46m-52 50h52m-46 50h46m-52 50h52`} stroke={INK} strokeWidth={4} /></g>)}
      <path d="M1108 470C1150 470 1200 500 1200 560V900H1150V600C1150 540 1130 500 1108 500Z" fill="url(#h2)" /><path d="M1440 900V560A92 92 0 0 0 1408 480A92 92 0 0 1 1500 560V900ZM1740 900V560A92 92 0 0 0 1708 480A92 92 0 0 1 1800 560V900Z" fill="url(#h2)" />
      {/* air dalam saluran atas, mengalir ke kanan */}
      <rect x={1040} y={176} width={880} height={38} fill={BL} /><path d="M1036 150V214H1920" stroke={INK} strokeWidth={10} fill="none" />
      <g transform={`translate(${((t * 6) % 1) * 90} 0)`}>{Array.from({length: 12}, (_, i) => <path key={i} d={`M${960 + i * 90} 192q22 -12 45 0t45 0`} stroke={PAP} strokeWidth={5} fill="none" strokeLinecap="round" clipPath="none" />)}</g><rect x={940} y={170} width={96} height={42} fill="none" />
      {/* roda */}
      <g clipPath="url(#up)">
        <path d={`M${C.x - 40} ${C.y}L${C.x - 170} 900H${C.x - 110}L${C.x} ${C.y + 40}L${C.x + 110} 900H${C.x + 170}L${C.x + 40} ${C.y}Z`} fill={INK} />
      </g>
      <g transform={`rotate(${rot * 360} ${C.x} ${C.y})`}>
        {[C.R, C.R - 52, C.R - 190].map((R, i) => <g key={R} fill="none"><circle cx={C.x} cy={C.y} r={R} stroke={INK} strokeWidth={i === 1 ? 12 : 26} />{i !== 1 && <circle cx={C.x} cy={C.y} r={R} stroke={PAP} strokeWidth={7} strokeDasharray={`${(TAU * R) / 32 - 9} 9`} />}</g>)}
        {Array.from({length: N}, (_, i) => { const a = (i / N) * 360; return <g key={i} transform={`translate(${C.x} ${C.y}) rotate(${a})`}><path d={`M20 -9L${C.R} -9V9L20 9Z`} fill={INK} /><path d={`M60 -1H${C.R - 20}`} stroke="#d99a55" strokeWidth={6} /><path d={`M${C.R - 190} 0L${C.R} ${-(TAU * C.R) / N + 20}`} stroke={INK} strokeWidth={8} /><rect x={C.R - 46} y={-32} width={112} height={11} fill={INK} /></g>; })}
        <circle cx={C.x} cy={C.y} r={66} fill={INK} /><circle cx={C.x} cy={C.y} r={46} fill="#d99a55" />{Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45} ${C.x} ${C.y})`} d={`M${C.x + 18} ${C.y}h22`} stroke={INK} strokeWidth={6} />)}<circle cx={C.x} cy={C.y} r={14} fill={INK} />
      </g>
      {/* baldi tergantung tegak pada rim, condong mencurah di atas kanan */}
      {Array.from({length: N}, (_, i) => {
        const u = (((i / N + rot) % 1) + 1) % 1, a = u * TAU - Math.PI / 2; // 0 = puncak, ikut arah jam
        const x = C.x + Math.cos(a) * (C.R + 34), y = C.y + Math.sin(a) * (C.R + 34);
        const pour = Math.exp(-(((u - 0.075) / 0.045) ** 2)), full = u > 0.56 || u < 0.075 ? 1 : Math.max(0, 1 - (u - 0.075) / 0.06);
        const tilt = pour * 80 + (u > 0.12 && u < 0.5 ? 22 * Math.exp(-((u - 0.2) ** 2) * 90) : 0);
        return <g key={i} transform={`translate(${x} ${y}) rotate(${tilt})`}><path d="M-32 -26H32L25 34H-25Z" fill="#d99a55" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d="M-29 -4H29M-27 16H27" stroke={INK} strokeWidth={5} /><path d="M-10 -24V32M10 -24V32" stroke={INK} strokeWidth={2.5} />{full > 0.05 && <path d={`M-30 -24Q0 ${-24 - 13 * full} 30 -24Z`} fill={BL} stroke={INK} strokeWidth={4} />}</g>;
      })}
      {/* curahan dari baldi ke saluran */}
      {(() => { const g = Math.min(1, 1.5 * Math.pow(0.5 + 0.5 * Math.cos(TAU * (8 * t - 0.25)), 1.3)); return <g opacity={g}><path d={`M930 160C990 ${150} 1050 ${158} 1078 186H1048C1026 176 984 176 940 ${186}Z`} fill={BL} stroke={INK} strokeWidth={5} />{Array.from({length: 9}, (_, i) => { const u = (t * 8 + i / 9) % 1; return <circle key={i} cx={930 + u * 130} cy={152 + u * u * 34 - Math.sin(u * 3.1) * 22 + (i % 3) * 7} r={5 + (i % 3) * 2} fill={i % 2 ? PAP : BL} stroke={INK} strokeWidth={3} opacity={Math.min(1, u * 6, (1 - u) * 6)} />; })}</g>; })()}
      {/* sungai */}
      <path d={`M0 ${wl}H1920V1080H0Z`} fill={BL} /><rect x={0} y={wl} width={W} height={212} fill="url(#gr)" /><path d={`M0 ${wl}H1920`} stroke={INK} strokeWidth={9} />
      {[0, 1, 2, 3].map((j) => <g key={j} transform={`translate(${((t * (3 - (j % 2))) % 1) * 160 - 160} 0)`}>{Array.from({length: 14}, (_, i) => <path key={i} d={`M${i * 160 + j * 40} ${wl + 34 + j * 46}c24 -26 50 -26 70 -4c12 14 34 14 50 2`} stroke={j % 2 ? INK : PAP} strokeWidth={9 - j} fill="none" strokeLinecap="round" />)}</g>)}
      {[-1, 1].map((s) => [0, 1, 2].map((i) => { const u = (t * 4 + i / 3) % 1; return <path key={`${s}${i}`} d={`M${C.x + s * (190 + u * 120)} ${wl + 2}q${s * 14} ${-30 * (1 - u)} ${s * 34} ${-4}`} stroke={PAP} strokeWidth={8 * (1 - u)} fill="none" strokeLinecap="round" />; }))}
      <path d="M0 1080V1000L90 960L170 1010L240 1080ZM1700 1080L1770 1000L1850 1030L1920 960V1080Z" fill={INK} /><path d="M30 1030l50 -34M60 1056l70 -44M1790 1050l40 -26M1840 1064l60 -50" stroke={PAP} strokeWidth={6} />
    </svg>
  );
};
