import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Mesin jahit kuno di tepi tingkap: roda dan tali sawat berputar, jarum menjahit, kain hijau pudina bergerak ke kiri. */
const P = 240, STI = 24, TY = 800; // tempoh corak kain, jarak jahitan, permukaan meja
const G = '#e8b84a';

export const M199SewingMachine: React.FC = () => {
  const t = useT(), N = 20, a = TAU * t * N, nd = -Math.cos(a) * 44, sh = t * STI * N, lev = Math.sin(a + 0.7) * 26, NX = 905;
  const fy = (x: number) => (x < NX ? TY - 22 : TY - 22) + (x < 520 ? Math.pow((520 - x) / 520, 2) * 30 : 0);
  return (
    <AbsoluteFill style={{background: '#f6dfc4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbe9cf" /><stop offset="1" stopColor="#efc79d" /></linearGradient>
          <linearGradient id="bk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a4f5c" /><stop offset="0.22" stopColor="#23262f" /><stop offset="1" stopColor="#101218" /></linearGradient>
          <linearGradient id="sl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8d979f" /><stop offset="0.4" stopColor="#fbfdfd" /><stop offset="1" stopColor="#6b757d" /></linearGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c98a50" /><stop offset="1" stopColor="#8a5228" /></linearGradient>
          <pattern id="fb" width={P} height="120" patternUnits="userSpaceOnUse" x={-sh % P}><rect width={P} height="120" fill="#8fd4bd" /><g fill="#f7fbf0"><path d="M60 60C44 46 44 26 60 12C76 26 76 46 60 60ZM60 60C44 74 44 94 60 108C76 94 76 74 60 60ZM60 60C46 44 26 44 12 60C26 76 46 76 60 60ZM60 60C74 44 94 44 108 60C94 76 74 76 60 60Z" /></g><circle cx="60" cy="60" r="8" fill="#e8b84a" /><g fill="#4fa58c"><circle cx="180" cy="60" r="12" /><circle cx="180" cy="28" r="6" /><circle cx="180" cy="92" r="6" /><circle cx="148" cy="60" r="6" /><circle cx="212" cy="60" r="6" /></g></pattern>
          <clipPath id="ln"><rect x={0} y={0} width={NX - 4} height={H} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {/* tingkap */}
        <g><path d="M130 690V300C130 150 250 90 340 60C430 90 550 150 550 300V690Z" fill="#bfe6ea" stroke="#fff8ea" strokeWidth={22} /><path d="M142 690V560C220 520 300 580 380 540S500 520 538 550V690Z" fill="#8cc79a" /><circle cx={440} cy={230} r={42} fill="#fff3c4" /><path d="M340 70V690M136 380H544" stroke="#fff8ea" strokeWidth={14} /><path d="M100 690H580V716H100Z" fill="#fff8ea" /><g transform="translate(210 690)"><path d="M-34 0L-42 -56H42L34 0Z" fill="#d9713f" />{[-50, -22, 6, 34, 60].map((r, i) => <path key={r} transform={`translate(0 -56) rotate(${r - 5 + wave(t, 1, i / 5) * 5})`} d="M0 0C-16 -30 -12 -70 0 -96C12 -70 16 -30 0 0Z" fill={i % 2 ? '#3f8f5f' : '#5cb07a'} />)}</g></g>
        <path d="M150 720L560 720L980 800H480Z" fill="#fff6d8" opacity={0.35 + 0.05 * wave(t, 1)} />
        {/* meja */}
        <path d={`M0 ${TY}H${W}V1080H0Z`} fill="url(#tb)" /><path d={`M0 ${TY}H${W}V${TY + 14}H0Z`} fill="#eab37a" />{[870, 950, 1030].map((y, i) => <path key={y} d={`M${100 + i * 160} ${y}q300 -18 620 0t620 0`} stroke="#6b3b18" strokeWidth={4} opacity={0.35} fill="none" />)}
        {/* bobin benang */}
        {[[150, '#d9466a', '#ffa0b6'], [262, '#4a78c9', '#a8c6f7'], [374, '#e8b84a', '#ffe6a6']].map(([x, c, l], i) => <g key={i} transform={`translate(${x + 40} ${1000 + (i % 2) * 14})`}><ellipse cx={8} cy={58} rx={54} ry={12} fill="#4a2610" opacity={0.4} /><rect x={-46} y={40} width={92} height={16} rx={6} fill="#f0cf9f" /><rect x={-34} y={-46} width={68} height={88} fill={c as string} />{Array.from({length: 9}, (_, k) => <path key={k} d={`M-34 ${-40 + k * 10}l68 5`} stroke={l as string} strokeWidth={3.5} />)}<rect x={-46} y={-62} width={92} height={16} rx={6} fill="#f0cf9f" /></g>)}
        {/* tapak mesin */}
        <path d={`M700 ${TY - 14}H1720C1740 ${TY - 14} 1750 ${TY} 1750 ${TY + 16}V${TY + 50}H690V${TY + 10}Z`} fill="url(#bk)" /><path d={`M716 ${TY + 22}H1732`} stroke={G} strokeWidth={5} /><path d={`M716 ${TY + 34}H1732`} stroke={G} strokeWidth={2} />
        {/* badan */}
        <path d={`M1500 ${TY - 14}C1512 700 1500 610 1452 560C1420 530 1300 520 1180 522C1080 524 1010 530 984 560V640H830V470C830 400 870 372 930 368C1100 356 1380 330 1500 352C1620 372 1660 450 1662 560C1664 660 1660 720 1672 ${TY - 14}Z`} fill="url(#bk)" stroke="#0a0b10" strokeWidth={4} /><path d="M860 420C900 392 1200 392 1470 378C1560 378 1610 420 1624 480" stroke="#aeb6c6" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.6} />
        {/* hiasan emas */}
        <g stroke={G} fill="none" strokeWidth={5} strokeLinecap="round"><path d="M1010 450C1060 410 1110 490 1160 450S1260 410 1310 450S1410 480 1440 440" /><path d="M1060 440c-10 -22 14 -34 24 -18M1160 456c10 24 -14 34 -24 18M1260 440c-10 -22 14 -34 24 -18M1360 456c10 24 -14 34 -24 18" /><path d={`M1556 ${TY - 50}C1530 700 1600 660 1570 600S1600 520 1560 480`} /><path d="M1566 690c24 -8 34 14 18 24M1578 590c-24 -6 -34 16 -18 26" /></g>{[1085, 1210, 1335].map((x) => <g key={x} transform={`translate(${x} 486)`}>{[0, 72, 144, 216, 288].map((r) => <path key={r} transform={`rotate(${r})`} d="M0 0C-8 -8 -7 -18 0 -22C7 -18 8 -8 0 0Z" fill={G} />)}<circle r={4} fill="#23262f" /></g>)}
        {/* roda tangan */}
        <g transform="translate(1712 470)"><rect x={-60} y={-24} width={60} height={48} fill="url(#sl)" /><circle r={138} fill="#23262f" stroke="#0a0b10" strokeWidth={4} /><circle r={112} fill="url(#wl)" /><circle r={138} fill="none" stroke={G} strokeWidth={5} strokeDasharray="40 14" transform={`rotate(${(a / TAU) * 360})`} /><g transform={`rotate(${(a / TAU) * 360})`}>{Array.from({length: 5}, (_, i) => <path key={i} transform={`rotate(${i * 72})`} d="M-11 0C-6 -50 -16 -80 -14 -114H14C16 -80 6 -50 11 0Z" fill="#23262f" />)}<circle cx={0} cy={-124} r={13} fill="url(#sl)" /></g><circle r={34} fill="url(#sl)" stroke="#0a0b10" strokeWidth={3} /><circle r={12} fill={G} /></g>
        {/* gelendong atas + benang */}
        <g transform="translate(1290 344)"><rect x={-4} y={-120} width={8} height={122} fill="url(#sl)" /><rect x={-34} y={-14} width={68} height={12} rx={5} fill="#f0cf9f" /><rect x={-26} y={-90} width={52} height={78} fill="#f7fbf0" />{Array.from({length: 8}, (_, k) => <path key={k} d={`M-26 ${-84 + k * 9 + ((t * N * 9) % 9) * 0}l52 5`} stroke="#8fd4bd" strokeWidth={3} />)}<rect x={-34} y={-100} width={68} height={12} rx={5} fill="#f0cf9f" /></g>
        <path d={`M1264 ${286 + Math.sin(a) * 6}L1010 352L872 398L${862} ${500 + lev}L${NX - 8} 590L${NX} ${640 + nd}`} stroke="#4fa58c" strokeWidth={3.6} fill="none" strokeLinejoin="round" /><circle cx={1010} cy={354} r={9} fill="url(#sl)" />
        {/* kepala + tuas + jarum */}
        <rect x={838} y={440} width={136} height={196} rx={12} fill="#1a1d25" stroke={G} strokeWidth={3} /><path d={`M850 ${470}V${560}`} stroke="#0a0b10" strokeWidth={13} strokeLinecap="round" /><circle cx={862} cy={500 + lev} r={9} fill="url(#sl)" /><circle cx={930} cy={500} r={27} fill="url(#sl)" stroke="#0a0b10" strokeWidth={3} /><circle cx={930} cy={500} r={11} fill={G} /><path d="M960 540v60" stroke={G} strokeWidth={4} />
        <rect x={NX - 9} y={600} width={18} height={76 + nd} fill="url(#sl)" /><rect x={NX - 15} y={668 + nd} width={30} height={26} rx={4} fill="url(#sl)" stroke="#4a525a" strokeWidth={2} /><path d={`M${NX - 4} ${694 + nd}H${NX + 4}L${NX + 1} ${776 + nd}H${NX - 1}Z`} fill="#dfe6ea" stroke="#6b757d" strokeWidth={1.4} />
        <rect x={944} y={600} width={14} height={124} fill="url(#sl)" />
        {/* kain */}
        <path d={`M-20 ${TY + 20}C200 ${TY + 16} 340 ${TY - 26} 560 ${TY - 24}H1190C1290 ${TY - 24} 1330 ${TY - 8} 1400 ${TY - 2 + wave(t, 2) * 3}C1440 ${TY + 40} 1400 ${TY + 120} 1330 ${TY + 128}H-20Z`} fill="#4a2610" opacity={0.3} transform="translate(0 16)" />
        <path d={`M-20 ${TY + 20}C200 ${TY + 16} 340 ${TY - 26} 560 ${TY - 24}H1190C1290 ${TY - 24} 1330 ${TY - 8} 1400 ${TY - 2 + wave(t, 2) * 3}C1440 ${TY + 40} 1400 ${TY + 120} 1330 ${TY + 118}C900 ${TY + 104} 400 ${TY + 128} -20 ${TY + 140}Z`} fill="url(#fb)" /><path d={`M-20 ${TY + 126}C400 ${TY + 114} 900 ${TY + 90} 1330 ${TY + 104}`} stroke={G} strokeWidth={9} fill="none" /><path d={`M-20 ${TY + 20}C200 ${TY + 16} 340 ${TY - 26} 560 ${TY - 24}H1190`} stroke="#d8fbef" strokeWidth={4} fill="none" />
        <g clipPath="url(#ln)"><path d={`M${NX} ${TY - 10}H560C340 ${TY - 12} 200 ${TY + 30} -20 ${TY + 34}`} stroke="#1f5c4b" strokeWidth={5.5} strokeDasharray="16 8" strokeDashoffset={-sh} strokeLinecap="round" fill="none" /></g>
        <path d={`M936 720H966V738C966 ${TY - 26} 940 ${TY - 24} 900 ${TY - 20}L866 ${TY - 24}V${TY - 32}H930Z`} fill="url(#sl)" stroke="#4a525a" strokeWidth={2} /><path d={`M${NX - 1} ${Math.max(TY - 40, 750 + nd)}V${TY - 12}`} stroke="#6b757d" strokeWidth={nd > 6 ? 3 : 0} />
      </svg>
    </AbsoluteFill>
  );
};
