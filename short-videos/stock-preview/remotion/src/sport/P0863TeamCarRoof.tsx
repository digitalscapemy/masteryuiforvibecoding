import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, C, G, mod, P2, rnd, S} from './kit1720';

/** Kereta sokongan retro membawa basikal di atas bumbung sepanjang jalan peringkat. */
export const P0863TeamCarRoof: React.FC = () => {
  const t = useT(), P = 2400, bob = 5 * wave(t, 6), X = 900 + 50 * wave(t, 1), IK = '#2b2a33', RD = '#d8432f', CR = '#fbf0d6';
  const wl = (x: number) => <g transform={`translate(${x} 862)`}><circle r={86} fill={IK} /><circle r={62} fill={CR} /><circle r={50} fill="#b9c0c6" /><g transform={`rotate(${t * 360 * 9})`}>{arr(10, (i) => <path key={i} d="M-7 -44H7L4 -18H-4Z" fill={IK} transform={`rotate(${i * 36})`} />)}</g><circle r={14} fill={RD} /></g>;
  return <S bg="#bfe0d6">
    <defs><G id="s" s={[[0, '#8ecbc8'], [0.7, '#e7efd0'], [1, '#fbf0d6']]} /><G id="c" s={[[0, '#ee6a4f'], [0.5, RD], [1, '#a82b1f']]} /><G id="w" s={[[0, '#dff2f4'], [1, '#8fbcc6']]} v={[0, 0, 1, 1]} /></defs>
    <rect width={1920} height={1080} fill="url(#s)" /><circle cx={330} cy={220} r={96} fill={CR} />
    {[[1, 560, '#a6cdb0', 90], [2, 640, '#7fb58c', 70]].map(([sp, y, c, a], j) => <g key={j} transform={`translate(${-mod(t * (sp as number)) * P} 0)`}>{[0, 1].map((q) => <path key={q} transform={`translate(${q * P} 0)`} d={`M0 ${y}C300 ${(y as number) - (a as number) * 1.6} 500 ${y} 800 ${(y as number) - 30}S1200 ${(y as number) - (a as number) * 1.9} 1600 ${(y as number) - 20}S2200 ${(y as number) - 60} 2400 ${y}V900H0Z`} fill={c as string} />)}</g>)}
    <g transform={`translate(${-mod(t * 4) * P} 0)`}>{[0, 1].map((q) => arr(8, (i) => { const x = q * P + i * 300 + 60; return <g key={q + '-' + i}><rect x={x - 10} y={600} width={20} height={180} fill="#7a5a3c" /><path d={C([[x - 90, 620], [x - 110, 520], [x - 50, 420], [x, 380 - (i % 3) * 30], [x + 56, 420], [x + 108, 520], [x + 88, 620]], true)} fill={i % 2 ? '#3f8a5f' : '#5ba06b'} /><path d={C([[x + 20, 600], [x + 70, 500], [x + 30, 420], [x + 88, 510], [x + 80, 610]], true)} fill="#2b6a48" opacity={0.5} /></g>; }))}</g>
    <path d="M-20 776H1940V1100H-20Z" fill="#8f979c" /><path d="M-20 764H1940V790H-20Z" fill={CR} /><path d="M-20 940H1940V1100H-20Z" fill="#7d858b" />{arr(9, (i) => <rect key={i} x={mod(i * 300 - t * 300 * 16, 2700) - 300} y={990} width={170} height={17} fill={CR} />)}
    <ellipse cx={X + 10} cy={950} rx={560} ry={20} fill={IK} opacity={0.35} />
    <g transform={`translate(${X - 900} ${bob})`}>
      {/* basikal atas rak */}
      {arr(4, (i) => <Bike key={i} x={640 + i * 176} y={398} s={0.7} n={10} a={t * 360 * (i % 2 ? 2 : 3)} k={40} rot={0.8 * wave(t, 6, i * 0.1)} c={{f: [CR, '#2f8f7a', '#f0b63a', RD][i], tire: IK, rim: '#59606a', seat: IK, bar: IK}} />)}
      <path d="M500 404H1300" stroke={IK} strokeWidth={13} strokeLinecap="round" /><path d="M560 404V452M860 404V442M1170 404V452" stroke={IK} strokeWidth={11} />
      {/* badan kereta */}
      <path d="M330 850C318 760 336 700 420 690L520 680C580 540 620 448 720 444H1080C1180 444 1250 560 1310 672C1420 680 1500 700 1516 770L1520 850Q1516 868 1496 868H352Q332 868 330 850Z" fill="url(#c)" stroke={IK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M334 800H1518V832H336Z" fill={CR} /><path d="M560 676C608 560 650 486 720 482H846V676Z" fill="url(#w)" stroke={IK} strokeWidth={7} /><path d="M880 482H1076C1150 484 1204 576 1246 676H880Z" fill="url(#w)" stroke={IK} strokeWidth={7} /><path d="M640 660L730 500M680 660L770 500M960 660L1050 500" stroke="#fff" strokeWidth={12} opacity={0.5} />
      <path d="M862 482V840M560 690V800" stroke={IK} strokeWidth={5} /><path d="M790 718h52M1120 718h52" stroke={CR} strokeWidth={12} strokeLinecap="round" /><path d="M700 720C900 700 1000 760 1180 742" stroke={CR} strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.9} />
      <path d="M1460 720Q1512 724 1514 772H1462Z" fill="#ffe59a" stroke={IK} strokeWidth={6} /><path d="M1516 760L1900 690V880L1516 800Z" fill="#fff3c0" opacity={0.22} /><rect x={326} y={716} width={26} height={54} rx={8} fill="#ffb199" stroke={IK} strokeWidth={5} /><path d="M310 846H380M1470 846H1540" stroke="#b9c0c6" strokeWidth={22} strokeLinecap="round" />
      <path d="M420 690V560" stroke={IK} strokeWidth={5} /><path d={`M420 562q36 ${-12 + 8 * wave(t, 8)} 74 ${4 * wave(t, 8, 0.2)}v40q-38 ${10 * wave(t, 8, 0.1)} -74 0z`} fill="#2f8f7a" stroke={IK} strokeWidth={4} />
      <path d="M470 868A104 104 0 0 1 678 868M1214 868A104 104 0 0 1 1422 868" fill={IK} />
    </g>{wl(X - 326)}{wl(X + 418)}
    {rnd(6, 9, (r, i) => { const q = mod(t * 8 + i / 9); return <circle key={i} cx={X - 560 - q * 260} cy={930 - q * 40 - r() * 20} r={(10 + 30 * q)} fill={CR} opacity={0.6 * (1 - q)} />; })}
    <g transform={`translate(${-mod(t * 12) * P} 0)`}>{[0, 1].map((q) => arr(4, (i) => <g key={q + '-' + i} transform={`translate(${q * P + i * 600 + 200} 0)`}><rect x={-9} y={960} width={18} height={120} fill={CR} /><rect x={-9} y={980} width={18} height={26} fill={RD} /><path d={C([[90, 1090], [110, 1040], [150, 1020], [190, 1046], [214, 1090]] as P2[])} fill="#3f8a5f" /></g>))}</g>
  </S>;
};
