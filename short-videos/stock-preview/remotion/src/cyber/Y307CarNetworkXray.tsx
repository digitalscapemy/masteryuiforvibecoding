import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Blueprint kereta: rangkaian ECU, nadi merah masuk dari antena bumbung ke brek, enjin dan stereng. */
const L = {fill: 'none', stroke: '#e6f4ff', strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const NODES: Record<string, [number, number, number]> = {ant: [1105, 372, 0], gw: [990, 640, 0.1], dash: [800, 560, 0.18], eng: [520, 640, 0.27], bf: [432, 800, 0.36], br: [1412, 800, 0.36], bat: [1090, 770, 0.2], cam: [845, 440, 0.24], tail: [1570, 610, 0.34], door: [1010, 540, 0.17]};
const LINKS: [string, string, string][] = [['ant', 'gw', 'M1105 372V430H1060V600L990 640'], ['gw', 'dash', 'M990 640H880V560H800'], ['dash', 'eng', 'M800 560H700V640H520'], ['eng', 'bf', 'M520 640V730L432 800'], ['gw', 'bat', 'M990 640V720H1090V770'], ['bat', 'br', 'M1090 770H1290V740L1412 800'], ['gw', 'tail', 'M990 640H1330V610H1570'], ['dash', 'cam', 'M800 560V480L845 440'], ['gw', 'door', 'M990 640V590L1010 540']];
const Wheel: React.FC<{x: number; t: number; hot: number}> = ({x, t, hot}) => (
  <g transform={`translate(${x} 800)`}><circle r={118} fill="#0f3f86" /><circle r={118} {...L} strokeWidth={6} /><circle r={98} {...L} strokeWidth={2} /><circle r={80} {...L} />
    <g transform={`rotate(${-t * 360 * 3})`}>{Array.from({length: 10}, (_, i) => <g key={i} transform={`rotate(${i * 36})`}><path d="M-7 -22L-12 -76M7 -22L12 -76" {...L} strokeWidth={3} /></g>)}<circle r={22} {...L} /></g>
    <circle r={56} fill="none" stroke={hot > 0.3 ? '#ff4d5e' : '#8ec7ff'} strokeWidth={9} strokeDasharray="6 8" opacity={0.85} transform={`rotate(${-t * 360 * 3})`} /><path d="M34 -52A62 62 0 0 1 62 -6L46 -4A46 46 0 0 0 26 -39Z" fill={hot > 0.3 ? '#ff4d5e' : '#8ec7ff'} /></g>
);

export const Y307CarNetworkXray: React.FC = () => {
  const t = useT(), heat = (d: number) => Math.min(1, Math.max(0, pulse(t, 0.16 + d + 0.16, 0.19) * 1.5 - 0.15));
  return (
    <AbsoluteFill style={{background: '#0f3f86'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.5" cy="0.55" r="0.75"><stop offset="0" stopColor="#1f63bb" /><stop offset="1" stopColor="#0a2d66" /></radialGradient><radialGradient id="hot"><stop offset="0" stopColor="#ff4d5e" stopOpacity="0.85" /><stop offset="1" stopColor="#ff4d5e" stopOpacity="0" /></radialGradient>
          <pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#bfe0ff" strokeWidth="1" opacity="0.2" /></pattern><pattern id="g2" width="200" height="200" patternUnits="userSpaceOnUse"><path d="M200 0H0V200" fill="none" stroke="#bfe0ff" strokeWidth="2" opacity="0.28" /></pattern></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g)" /><rect width={W} height={H} fill="url(#g2)" />
        <rect x={36} y={36} width={W - 72} height={H - 72} {...L} strokeWidth={3} opacity={0.6} />
        {/* jalan bergerak */}
        <path d="M80 922H1840" {...L} strokeWidth={5} /><path d="M80 950H1840" {...L} strokeDasharray="70 50" strokeDashoffset={-t * 120 * 12} strokeWidth={4} opacity={0.65} />
        {/* badan */}
        <path d="M216 790C206 720 214 668 262 640C350 604 470 584 610 572C700 480 790 424 900 404C1040 384 1210 388 1330 424C1430 456 1510 520 1560 560C1640 572 1690 596 1702 640C1716 700 1712 760 1700 800H1546A134 134 0 0 0 1278 800H566A134 134 0 0 0 298 800H232Q218 800 216 790Z" fill="#2f7fd6" fillOpacity={0.24} {...{stroke: L.stroke, strokeWidth: 6, strokeLinejoin: 'round'}} />
        <path d="M690 566C760 494 830 452 930 438L944 566ZM972 434C1090 424 1210 430 1296 452C1370 480 1420 520 1456 562L966 566Z" fill="#9fd4ff" fillOpacity={0.16} stroke={L.stroke} strokeWidth={4} />
        <path d="M958 436V780M690 566L668 780M1280 566C1270 640 1262 700 1262 720M232 700H640M1470 700H1706M610 572L640 560M1070 620H1130M740 620" {...L} strokeWidth={3} opacity={0.8} /><path d="M226 660L320 636L306 676L222 690ZM1640 590L1702 640L1650 640Z" {...L} fill="#dff1ff" fillOpacity={0.5} />
        {/* enjin, bateri, tempat duduk, stereng */}
        <g {...L} strokeWidth={3}><path d="M400 660H640V760H400ZM420 640H620V660M430 620H470V640M500 620H540V640M570 620H610V640" fill="#1b57a6" fillOpacity={0.7} />{[0, 1, 2, 3].map((i) => { const y = 712 + 14 * wave(t, 6, [0, 0.5, 0.5, 0][i]); return <g key={i}><path d={`M${414 + i * 56} 672V750M${456 + i * 56} 672V750`} /><rect x={418 + i * 56} y={y - 18} width={34} height={24} fill="#cfe9ff" fillOpacity={0.55} /><path d={`M${435 + i * 56} ${y + 6}V756`} /></g>; })}
          <path d="M860 760C850 680 880 660 940 664M900 664L936 540Q944 520 964 528L972 560L950 690M1170 760C1160 690 1190 664 1240 668M1206 664L1246 552Q1256 532 1274 540" /><ellipse cx={822} cy={600} rx={12} ry={44} transform={`rotate(${24 + 16 * wave(t, 3) * Math.min(1, heat(0.18) * 1.2)} 822 600)`} strokeWidth={6} />
          <rect x={1010} y={744} width={220} height={48} rx={6} fill="#1b57a6" fillOpacity={0.8} />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={1022 + i * 41} y={753} width={32} height={30} fill="#bfe6ff" fillOpacity={0.25 + 0.5 * Math.max(0, wave(t, 3, -i / 5))} />)}</g>
        <Wheel x={432} t={t} hot={heat(0.36)} /><Wheel x={1412} t={t} hot={heat(0.36)} />
        {/* rangkaian */}
        {LINKS.map(([a, b, d]) => { const h = Math.max(0, heat((NODES[a][2] + NODES[b][2]) / 2)); return <g key={a + b}><path d={d} fill="none" stroke="#7fd4ff" strokeWidth={7} strokeLinejoin="round" /><path d={d} fill="none" stroke="#ff4d5e" strokeWidth={9} strokeLinejoin="round" opacity={h} /><path d={d} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="14 36" strokeDashoffset={-t * 50 * 14} strokeLinejoin="round" /></g>; })}
        {Object.entries(NODES).map(([k, [x, y, d]]) => { const h = heat(d); return <g key={k} transform={`translate(${x} ${y})`}><circle r={100} fill="url(#hot)" opacity={h} /><g transform={`scale(${1 + 0.2 * h * (0.7 + 0.3 * wave(t, 10))})`}><rect x={-24} y={-24} width={48} height={48} rx={7} fill={h > 0.35 ? '#ff4d5e' : '#0d3a80'} stroke="#fff" strokeWidth={4} /><path d="M-34 -12H-24M-34 0H-24M-34 12H-24M24 -12H34M24 0H34M24 12H34M-12 -34V-24M0 -34V-24M12 -34V-24M-12 24V34M0 24V34M12 24V34" stroke="#fff" strokeWidth={3} />{h > 0.35 ? <path d="M0 -13V4M0 11V13" stroke="#fff" strokeWidth={6} strokeLinecap="round" /> : <circle r={8} fill="#7fd4ff" />}</g></g>; })}
        {/* isyarat penyerang */}
        {[0, 1, 2, 3].map((i) => { const k = (t * 4 + i / 4) % 1, r = 330 * (1 - k) + 34; return <path key={i} d={`M${1105 - r * 0.7} ${372 - r * 0.72}A${r} ${r} 0 0 1 ${1105 + r * 0.7} ${372 - r * 0.72}`} fill="none" stroke="#ff4d5e" strokeWidth={8} strokeLinecap="round" opacity={Math.sin(Math.PI * k) * (0.25 + 0.75 * pulse(t, 0.22, 0.2))} />; })}
        {/* garis ukuran */}
        <g {...L} strokeWidth={2} opacity={0.7}><path d="M216 850V1000M1702 850V1000M216 984H1702M232 976L216 984L232 992M1686 976L1702 984L1686 992M1760 404V800M1752 420L1760 404L1768 420M1752 784L1760 800L1768 784M1340 404H1776" /><path d="M432 800V1010M1412 800V1010" strokeDasharray="14 10" /></g>
        <circle cx={432} cy={800} r={150 + 6 * Math.sin(TAU * t)} {...L} strokeWidth={2} strokeDasharray="10 12" opacity={0.6} />
      </svg>
    </AbsoluteFill>
  );
};
