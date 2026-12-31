import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const Lay: React.FC<{d: string; c: string; o?: number; e?: boolean}> = ({d, c, o = 0.35, e}) => <g><path d={d} fill="#03081f" opacity={o} transform="translate(12 16)" fillRule={e ? 'evenodd' : undefined} /><path d={d} fill={c} fillRule={e ? 'evenodd' : undefined} /></g>;
const Wheel: React.FC<{x: number; y: number; a: number}> = ({x, y, a}) => <g transform={`translate(${x} ${y})`}><circle r={76} fill="#03081f" opacity={0.4} cx={9} cy={12} /><circle r={76} fill="#b5571f" /><circle r={58} fill="#ffb35c" /><g transform={`rotate(${a})`}>{[0, 45, 90, 135].map((k) => <rect key={k} x={-60} y={-7} width={120} height={14} fill="#b5571f" transform={`rotate(${k})`} />)}</g><circle r={20} fill="#7a3410" /><circle r={9} fill="#ffd79a" /></g>;
/** Kuda Troya papercut: bergolek ke depan dan belakang di hadapan gerbang pelayan, perut terbuka mendedahkan mata merah. */
export const Y053TrojanHorse: React.FC = () => {
  const t = useT(), mv = ss(0.04, 0.32, t) - ss(0.68, 0.98, t), x = -60 + 250 * mv, rot = ((250 * mv) / (TAU * 76)) * 360, rk = wave(t, 8) * 0.8 * (Math.sin(Math.PI * mv) + 0.15), op = ss(0.38, 0.48, t) - ss(0.58, 0.67, t), bl = Math.abs(wave(t, 1, 0)) ;
  const eyes = [[-70, 0], [-10, 12], [50, -4], [104, 10]];
  return (
    <AbsoluteFill style={{background: '#0a1540'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c1a52" /><stop offset="1" stopColor="#2d4aa3" /></linearGradient><radialGradient id="mn"><stop offset="0" stopColor="#fff0c8" stopOpacity="0.5" /><stop offset="1" stopColor="#fff0c8" stopOpacity="0" /></radialGradient><radialGradient id="rd"><stop offset="0" stopColor="#ff3a3a" stopOpacity="0.75" /><stop offset="1" stopColor="#ff3a3a" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <circle cx={420} cy={250} r={330} fill="url(#mn)" /><circle cx={428} cy={258} r={118} fill="#03081f" opacity={0.3} /><circle cx={420} cy={250} r={116} fill="#ffeec6" />
        {Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 263) % 1920} cy={(i * 97) % 520} r={2 + (i % 3)} fill="#dfe8ff" opacity={0.5 + 0.4 * wave(t, 1 + (i % 3), i * 0.17)} />)}
        <Lay d="M0 760C200 640 380 700 560 650C760 600 900 700 1100 660C1400 600 1640 700 1920 620V1080H0Z" c="#24408f" o={0.25} />
        <Lay d="M0 840C260 760 520 800 760 780C1100 750 1500 800 1920 740V1080H0Z" c="#1b3178" o={0.3} />
        {/* gerbang pelayan */}
        <Lay d="M1330 900V330H1370V280H1430V330H1480V280H1540V330H1590V280H1650V330H1700V280H1760V330H1800V900Z" c="#5470c9" />
        <Lay d="M1270 920V230H1300V180H1350V230H1390V180H1440V230H1460V920Z" c="#7f9be8" /><Lay d="M1690 920V230H1710V180H1760V230H1800V180H1850V230H1880V920Z" c="#7f9be8" />
        {[1290, 1710].map((q) => Array.from({length: 7}, (_, i) => <g key={`${q}${i}`}><rect x={q} y={290 + i * 82} width={150} height={56} rx={8} fill="#24408f" /><circle cx={q + 24} cy={318 + i * 82} r={8} fill={wave(t, 3 + (i % 3), i * 0.21 + q) > 0 ? '#7dffc0' : '#3e5cb8'} /><rect x={q + 46} y={312 + i * 82} width={82} height={10} rx={5} fill="#5470c9" /></g>))}
        <Lay d="M1470 920V640A106 120 0 0 1 1682 640V920Z" c="#0a1540" /><path d="M1500 920V650A76 90 0 0 1 1652 650V920Z" fill="#ffcf7a" opacity={0.85} />{[0, 1, 2, 3].map((i) => <rect key={i} x={1512 + i * 40} y={550} width={13} height={370 - 300 * mv} fill="#0a1540" />)}
        <Lay d="M0 912C300 880 700 900 1100 900C1500 900 1700 890 1920 906V1080H0Z" c="#12225c" />
        {/* kuda */}
        <g transform={`translate(${x} 0) rotate(${rk} 760 900)`}>
          <Lay d="M330 860H1010V812H330Z" c="#d9762c" />
          <Lay d="M420 820L450 600L540 590L520 820ZM860 820L850 600L940 580L960 820Z" c="#d9762c" />
          <Lay d="M372 470C330 520 330 620 360 720C380 660 400 610 440 580Z" c="#7a3410" />
          <Lay d="M400 480C520 430 700 450 800 440C850 380 870 300 900 230L880 180L930 205L960 170L972 220C1010 240 1060 290 1090 330C1096 360 1070 380 1040 376C1000 360 980 356 960 370C970 460 960 560 920 640C780 690 540 690 420 640C390 590 386 520 400 480Z" c="#ff9a3d" />
          <Lay d="M900 230C860 240 836 300 820 360C800 400 780 420 750 438L800 446C850 390 880 320 914 244Z" c="#7a3410" o={0.25} />
          {Array.from({length: 5}, (_, i) => <path key={i} d={`M${440 + i * 8} ${510 + i * 32}C${560} ${490 + i * 34} ${720} ${500 + i * 33} ${930 - i * 6} ${470 + i * 38}`} stroke="#d9762c" strokeWidth={5} fill="none" />)}
          <circle cx={968} cy={268} r={16} fill="#0a1540" /><circle cx={968} cy={268} r={8} fill="#ff5a4a" opacity={0.4 + 0.6 * op} /><path d="M1050 340l20 -4" stroke="#7a3410" strokeWidth={8} strokeLinecap="round" />
          <path d="M900 330C940 340 960 330 984 306M930 380L1010 360" stroke="#24408f" strokeWidth={11} fill="none" />
          {/* pintu perut */}
          <rect x={540} y={510} width={250} height={116} rx={10} fill="#120a24" />{op > 0.02 && <ellipse cx={665} cy={568} rx={190} ry={120} fill="url(#rd)" opacity={0.6 * op} />}
          {eyes.map(([ex, ey], i) => { const b = Math.max(0.08, Math.min(1, op * 1.5 - 0.2) * (Math.abs(((t * 5 + i * 0.27) % 1) - 0.5) < 0.05 ? 0.1 : 1)); return op > 0.2 && <g key={i} transform={`translate(${650 + ex} ${566 + ey}) scale(1 ${b})`}><ellipse cx={-13} rx={10} ry={12} fill="#ff4a4a" /><ellipse cx={13} rx={10} ry={12} fill="#ff4a4a" /><circle cx={-11} r={4} fill="#fff" /><circle cx={15} r={4} fill="#fff" /></g>; })}
          <g transform={`translate(0 626) scale(1 ${1 - 1.75 * op}) translate(0 -626)`}><path d="M540 510H790V626H540Z" fill={op > 0.57 ? '#b5571f' : '#ffb35c'} stroke="#d9762c" strokeWidth={6} /><path d="M602 510V626M665 510V626M728 510V626" stroke="#d9762c" strokeWidth={5} />{op < 0.5 && <circle cx={768} cy={540} r={7} fill="#7a3410" />}</g>
          <Wheel x={450} y={862} a={rot} /><Wheel x={890} y={862} a={rot} />
        </g>
        <Lay d="M0 1010C400 966 900 1000 1300 990C1600 984 1800 990 1920 980V1080H0Z" c="#0a1540" />{Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 84} 1030q${8 + wave(t, 2, i * 0.1) * 8} -40 ${20 + wave(t, 2, i * 0.1) * 12} -70q4 40 6 76Z`} fill="#12225c" />)}
        <rect width={0} height={0} opacity={bl} />
      </svg>
    </AbsoluteFill>
  );
};
