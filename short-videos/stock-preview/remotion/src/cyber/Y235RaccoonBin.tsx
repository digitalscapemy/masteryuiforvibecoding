import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kartun: rakun menyelongkar tong berisi dokumen tidak dimusnahkan pada waktu malam ("dumpster diving"). */
const R = mulberry32(235);
const WIN = Array.from({length: 44}, () => ({x: R() * W, y: 90 + R() * 420, on: R() > 0.6, p: R()}));
const Page: React.FC<{r?: number}> = ({r = 0}) => <g transform={`rotate(${r})`}><path d="M-42 -54H24L42 -36V54H-42Z" fill="#fff8e4" /><path d="M24 -54V-36H42Z" fill="#c9c3dd" /><rect x={-28} y={-32} width={38} height={8} fill="#ff7b6b" /><path d="M-28 -10H28M-28 8H28M-28 26H12" stroke="#a9a6c9" strokeWidth={6} /></g>;
const GRAB = [0];

export const Y235RaccoonBin: React.FC = () => {
  const t = useT(), c = (t * 2) % 1, up = Math.sin(Math.PI * Math.min(1, c / 0.62)) ** 2 * (c < 0.62 ? 1 : 0), hd = wave(t, 2, 0.1) * 5, tail = wave(t, 2) * 12, blink = Math.exp(-(((t - 0.3) / 0.008) ** 2)) + Math.exp(-(((t - 0.78) / 0.008) ** 2));
  const G = '#7d8096', D = '#3a3a55', LT = '#c9cbdc';
  const toss = (k: number) => { const u = (t * 2 + k) % 1; return u; };
  return (
    <AbsoluteFill style={{background: '#2a2560'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="s" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#1d1b52" /><stop offset="1" stopColor="#5a4a96" /></linearGradient>
          <linearGradient id="b" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ffe08a" stopOpacity="0.6" /><stop offset="1" stopColor="#ffe08a" stopOpacity="0.05" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#s)" />
        <circle cx={330} cy={190} r={74} fill="#fff1c4" /><circle cx={300} cy={174} r={64} fill="#24215c" opacity={0.9} />
        <path d="M0 900V330H190V230H430V420H600V160H880V360H1060V260H1330V440H1500V190H1740V340H1920V900Z" fill="#37307a" />
        {WIN.map((w, i) => <rect key={i} x={w.x} y={w.y + 160} width={26} height={34} fill={w.on ? '#ffd46b' : '#4b429a'} opacity={w.on ? 0.55 + 0.35 * wave(t, 1, w.p) : 0.7} />)}
        <path d="M0 620H1920V880H0Z" fill="#2b2566" />{Array.from({length: 49}, (_, i) => <path key={i} d={`M${i * 40} 612V880`} stroke="#3d3684" strokeWidth={22} />)}<path d="M0 660H1920M0 830H1920" stroke="#231e57" strokeWidth={15} />
        <path d="M0 870H1920V1080H0Z" fill="#4b4391" /><path d="M0 870H1920V886H0Z" fill="#6a60b4" />
        {/* lampu jalan */}
        <path d="M1740 890V150Q1740 90 1670 90H1500" stroke="#17143f" strokeWidth={22} fill="none" strokeLinecap="round" /><path d="M1440 84H1560L1540 124H1460Z" fill="#17143f" /><ellipse cx={1500} cy={126} rx={44} ry={12} fill="#fff8d6" /><path d="M1456 128L1000 1040H1840L1544 128Z" fill="url(#b)" /><ellipse cx={1400} cy={980} rx={440} ry={64} fill="#ffe08a" opacity={0.3} />
        {Array.from({length: 8}, (_, i) => { const a = 6.2832 * (t * (2 + (i % 3)) + i * 0.17); return <circle key={i} cx={1500 + Math.cos(a) * (36 + i * 9)} cy={170 + Math.sin(a * 2) * (16 + i * 4)} r={4.5} fill="#fff8d6" />; })}
        {/* ekor + badan belakang rakun (berdiri di atas peti di belakang tong) */}
        <ellipse cx={1300} cy={990} rx={360} ry={34} fill="#17143f" opacity={0.5} />
        <g transform={`rotate(${tail} 1470 700)`}><path d="M1452 720C1540 740 1640 690 1672 590C1690 530 1650 490 1610 510C1580 526 1590 570 1560 610C1530 640 1490 640 1450 640Z" fill={G} />{[[1532, 690, 1512, 624], [1604, 646, 1560, 598], [1656, 580, 1592, 556]].map(([a, b, x, y], i) => <path key={i} d={`M${a} ${b}Q${(a + x) / 2 + 10} ${(b + y) / 2 + 4} ${x} ${y}`} stroke={D} strokeWidth={30} strokeLinecap="round" />)}<path d="M1672 540C1672 500 1640 492 1614 510C1602 520 1600 536 1596 548Z" fill={D} /></g>
        <path d="M1180 760C1180 600 1240 520 1340 520C1450 520 1500 620 1490 770Z" fill={G} /><path d="M1230 760C1230 650 1270 590 1330 590C1390 590 1410 660 1410 760Z" fill={LT} />
        {/* helaian terbang */}
        {GRAB.map((k) => { const u = toss(k), v = Math.max(0, (u - 0.3) / 0.7); return u > 0.3 ? <g key={k} transform={`translate(${1150 - v * 560 + 40 * Math.sin(v * 9)} ${405 - 200 * Math.sin(v * 2.4) + 560 * v * v}) scale(${Math.min(1, (1 - v) * 7)})`}><Page r={-4 - 300 * v} /></g> : null; })}
        {/* kepala */}
        <g transform={`translate(1330 440) rotate(${hd - 4})`}>
          <path d="M-104 -74C-122 -150 -90 -170 -44 -112ZM104 -74C122 -150 90 -170 44 -112Z" fill={G} /><path d="M-94 -88C-104 -132 -84 -142 -58 -108ZM94 -88C104 -132 84 -142 58 -108Z" fill={D} />
          <path d="M0 -122C84 -122 142 -62 150 10C120 64 62 86 0 92C-62 86 -120 64 -150 10C-142 -62 -84 -122 0 -122Z" fill={G} /><path d="M-150 10C-130 -10 -120 -30 -84 -46C-40 -60 -20 -30 0 -20C20 -30 40 -60 84 -46C120 -30 130 -10 150 10C120 64 62 86 0 92C-62 86 -120 64 -150 10Z" fill="#eceaf6" />
          <path d="M-134 14C-120 -30 -60 -48 -26 -18C-24 18 -70 50 -134 14ZM134 14C120 -30 60 -48 26 -18C24 18 70 50 134 14Z" fill={D} /><path d="M0 -122L-16 -40L0 -16L16 -40Z" fill={D} />
          <g transform={`scale(1 ${1 - 0.9 * Math.min(1, blink)})`}><circle cx={-66} cy={-2} r={19} fill="#fff" /><circle cx={66} cy={-2} r={19} fill="#fff" /><circle cx={-68 - up * 5} cy={2} r={11} fill="#17143f" /><circle cx={62 - up * 5} cy={2} r={11} fill="#17143f" /><circle cx={-73} cy={-5} r={4} fill="#fff" /><circle cx={57} cy={-5} r={4} fill="#fff" /></g>
          <ellipse cy={36} rx={23} ry={16} fill="#17143f" /><ellipse cx={-6} cy={31} rx={7} ry={4} fill="#8a86b8" /><path d="M0 50V62M0 62Q-16 76 -30 66M0 62Q16 76 30 66" stroke="#17143f" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
        {/* timbunan dokumen di dalam tong */}
        {Array.from({length: 11}, (_, i) => <g key={i} transform={`translate(${1010 + i * 42} ${668 - (i % 3) * 22 + 5 * wave(t, 4, i * 0.2)}) scale(0.95)`}><Page r={-50 + ((i * 41) % 100)} /></g>)}
        {/* tangan + helaian diangkat */}
        <g><path d={`M1220 650C1180 ${640 - up * 70} 1160 ${620 - up * 120} ${1150} ${640 - up * 190}`} stroke={G} strokeWidth={52} fill="none" strokeLinecap="round" /><g transform={`translate(1140 ${600 - up * 195})`}>{c < 0.3 ? <g transform={`scale(${Math.min(1, c * 12)})`}><Page r={-20 + up * 16} /></g> : null}<path d="M-20 20C-34 2 -14 -12 -4 2C4 -14 24 -6 18 12C34 14 26 40 8 40C-8 44 -18 36 -20 20Z" fill={D} transform="translate(10 38)" /></g>
          <path d={`M1420 640C1450 660 1440 700 ${1420} ${694 + 6 * wave(t, 4)}`} stroke={G} strokeWidth={50} fill="none" strokeLinecap="round" /><path d="M1394 690C1386 676 1402 668 1410 680C1418 666 1436 672 1434 686C1450 690 1444 712 1424 712C1406 714 1396 706 1394 690Z" fill={D} /></g>
        {/* tong */}
        <path d="M950 706H1530L1490 990H990Z" fill="#3f9c8f" /><path d="M950 706H1530L1524 748H956Z" fill="#2b7a72" /><path d="M930 690H1550V730H930Z" fill="#5cc2b2" /><path d="M930 690H1550V702H930Z" fill="#a5ebdd" />{[1040, 1140, 1240, 1340, 1440].map((x) => <path key={x} d={`M${x} 766L${1240 + (x - 1240) * 0.88} 966`} stroke="#2b7a72" strokeWidth={17} strokeLinecap="round" />)}
        <circle cx={1040} cy={996} r={24} fill="#17143f" /><circle cx={1440} cy={996} r={24} fill="#17143f" /><circle cx={1040} cy={996} r={9} fill="#8a86b8" /><circle cx={1440} cy={996} r={9} fill="#8a86b8" />
        {/* helaian di tanah */}
        {[[820, 1000, 74], [690, 968, -62], [560, 1022, 82], [860, 1048, -80], [1620, 1030, 70]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) scale(1 0.5) rotate(${r + 3 * wave(t, 1, i * 0.2)})`}><Page /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
