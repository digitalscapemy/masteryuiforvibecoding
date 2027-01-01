import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {fr, seq, sm, Sv} from './P0601StartCorral';

const R = '#d9422e', C = '#f8ead0', B = '#1d5c86', D = '#1c2b38';
/** Kereta pendahulu elektrik dengan papan titik di bumbung, poster retro tepi pantai. */
export const P0698LeadCarClock: React.FC = () => {
  const t = useT(), LP = 1200, sx = (k: number) => -fr(k * t) * LP, b = 4 * Math.sin(TAU * 8 * t), wh = (x: number) => <g transform={`translate(${x} 846)`}><circle r={88} fill={D} /><circle r={56} fill={C} /><circle r={56} fill="none" stroke="#b9c3c9" strokeWidth={6} /><g transform={`rotate(${t * 360 * 9})`}>{seq(5, (i) => <path key={i} d="M-9 -12L-13 -48H13L9 -12Z" fill={B} transform={`rotate(${i * 72})`} />)}</g><circle r={14} fill={R} /></g>;
  return (
    <Sv bg="#f5c77a">
      <rect width={W} height={620} fill="#f9d898" />{seq(13, (i) => { const a = Math.PI + (i / 12) * Math.PI; return <path key={i} d={`M420 560L${420 + Math.cos(a) * 1900} ${560 + Math.sin(a) * 1900}L${420 + Math.cos(a + 0.13) * 1900} ${560 + Math.sin(a + 0.13) * 1900}Z`} fill="#fbe7b9" />; })}<circle cx={420} cy={520} r={150} fill={R} />
      <rect y={540} width={W} height={130} fill={B} />{seq(4, (i) => <g key={i} transform={`translate(${-fr((i % 2 ? 1 : -1) * t + i * 0.3) * 120} 0)`}><path d={`M-20 ${560 + i * 28}${seq(18, () => 'q30 -12 60 0t60 0').join('')}`} stroke="#7fb9cf" strokeWidth={6} fill="none" /></g>)}
      <g transform={`translate(${1500 - 260 * fr(t) * 0 + 40 * wave(t, 1)} 540)`}><path d="M-90 0H90L60 32H-62Z" fill={C} /><path d="M-4 -6V-150L84 -12ZM-14 -14V-120L-74 -14Z" fill={C} /><path d="M-4 -90L46 -66L50 -60H-4Z" fill={R} /></g>
      <g transform={`translate(${sx(1)} 0)`}>{seq(4, (q) => <g key={q} transform={`translate(${q * LP} 0)`}><path d={sm([[0, 700], [180, 610], [420, 660], [640, 560], [900, 650], [1200, 700]]) + 'V760H0Z'} fill="#3f8f78" /></g>)}</g>
      <g transform={`translate(${sx(2)} 0)`}>{seq(4, (q) => <g key={q} transform={`translate(${q * LP} 0)`}>{[140, 720].map((x, i) => <g key={i} transform={`translate(${x} 740) scale(${i ? 1 : 1.2})`}><path d="M-10 0Q-4 -130 22 -250L36 -246Q16 -130 12 0Z" fill="#7a4a2c" /><g transform="translate(28 -250)">{[-175, -140, -100, -62, -25, 8].map((a, k) => <path key={k} d="M0 0Q60 -44 136 14Q60 -8 0 10Z" fill={k % 2 ? '#1f6b58' : '#2f8a6d'} transform={`rotate(${a + 4 * wave(t, 3, k * 0.15 + i * 0.3)})`} />)}</g></g>)}<path d="M0 726H1200V780H0Z" fill="#e7c48a" /><path d="M0 726H1200" stroke={C} strokeWidth={10} />{seq(20, (i) => <path key={i} d={`M${i * 60 + 10} 690v42`} stroke={C} strokeWidth={9} />)}<path d="M0 694H1200" stroke={C} strokeWidth={9} /></g>)}</g>
      <rect y={776} width={W} height={304} fill="#54606b" /><rect y={776} width={W} height={16} fill="#3d4852" />
      <g transform={`translate(${sx(4)} 0)`}>{seq(13, (i) => <path key={i} d={`M${i * 300} 1000h160l-24 22h-160Z`} fill={C} />)}</g>
      <ellipse cx={980} cy={930} rx={530} ry={20} fill={D} opacity={0.5} />
      {/* kereta retro kotak-bulat asli */}
      <g transform={`translate(0 ${b})`}>
        <path d="M560 846C520 840 510 800 522 740C530 700 560 676 620 668L720 560C750 528 780 516 830 514H1090C1150 516 1180 530 1214 566L1300 664C1380 672 1440 690 1456 740C1466 790 1462 838 1430 846Z" fill={R} /><path d="M516 770H1462C1464 806 1456 840 1430 846H560C528 842 514 814 516 770Z" fill={C} /><path d="M516 764H1462" stroke={D} strokeWidth={7} />
        <path d="M668 662L744 578C762 558 782 550 816 550H930V662Z" fill="#bfe3ea" /><path d="M958 550H1084C1126 550 1150 562 1174 588L1238 662H958Z" fill="#bfe3ea" /><path d="M760 662L846 550H890L800 662ZM1010 662L1096 552L1130 560L1060 662Z" fill="#fff" opacity={0.55} />
        <path d="M944 672V838M620 672C600 700 606 740 612 764" stroke="#a82c1b" strokeWidth={6} fill="none" /><rect x={980} y={700} width={56} height={13} rx={6} fill={C} /><circle cx={1424} cy={722} r={29} fill="#fff6d2" stroke={D} strokeWidth={6} /><path d="M1452 708L1640 672V800L1452 736Z" fill="#fff6d2" opacity={0.28 + 0.06 * wave(t, 4)} /><rect x={518} y={706} width={20} height={44} rx={8} fill="#ffb02e" />
        <path d="M620 720h120l-16 20H620ZM620 752h84" stroke={C} strokeWidth={0} fill={C} opacity={0.9} /><path d="M1180 700l-26 40h22l-8 36l34 -46h-22l10 -30Z" fill="#ffd34a" />
        {/* papan titik di bumbung */}
        <path d="M800 514V478M1100 514V478" stroke={D} strokeWidth={14} /><rect x={716} y={322} width={470} height={160} rx={16} fill={D} /><rect x={730} y={336} width={442} height={132} rx={9} fill="#0e171f" />
        {seq(21, (i) => seq(6, (j) => { const h = 3 + 2.4 * Math.sin(TAU * (2 * t - i / 14)) + 0.8 * Math.sin(TAU * (5 * t + i / 5)), on = 5 - j < h; return <circle key={`${i}${j}`} cx={751 + i * 20} cy={350 + j * 21} r={7.5} fill={on ? (j < 2 ? R : '#ffc23a') : '#26323c'} />; }))}
        <path d="M1216 540V420" stroke={D} strokeWidth={5} /><path d={`M1216 424Q1180 ${412 + 10 * wave(t, 6)} 1140 ${430 + 10 * wave(t, 6, 0.2)}L1216 458Z`} fill="#ffc23a" transform="translate(4 0)" />
      </g>
      {wh(700)}{wh(1276)}
      {seq(4, (i) => { const u = fr(t * 6 + i / 4); return <path key={i} d={`M${480 - u * 420} ${690 + i * 44}h${-90 - i * 16}`} stroke={C} strokeWidth={9} strokeLinecap="round" opacity={1 - u} />; })}
      <rect x={22} y={22} width={W - 44} height={H - 44} fill="none" stroke={C} strokeWidth={22} />
    </Sv>
  );
};
