import React from 'react';
import {TAU, useT} from '../lib';
import {arr, C, G, mod, P2, S, sm} from './kit1720';

/** Seni garis retro: loceng basikal krom berdering, tuil menjentik, gelombang mengembang. */
export const P0893BellRing: React.FC = () => {
  const t = useT(), IK = '#23323a', RD = '#e8513f', MI = '#a9dcc6', CR = '#fdf3df', q = mod(t * 4), hit = Math.exp(-q * 5), sw = 30 * (q < 0.12 ? sm(0, 0.05, q) * (1 - sm(0.05, 0.12, q)) : 0), vb = 2.2 * hit * Math.sin(TAU * q * 22), BX = 1250, BY = 590;
  return <S bg={MI}>
    <defs><G id="c" s={[[0, '#ffffff'], [0.28, '#cfdde0'], [0.45, '#5f7780'], [0.52, '#eef5f5'], [0.75, '#a8bfc5'], [1, '#48606a']]} /><G id="b" s={[[0, '#ffffff'], [0.3, '#9fb5bb'], [0.55, '#425a63'], [0.7, '#dfeaec'], [1, '#6d868e']]} /><pattern id="d" width={26} height={26} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={13} cy={13} r={4} fill="#8fcab1" /></pattern></defs>
    <rect width={1920} height={1080} fill={MI} /><rect width={1920} height={1080} fill="url(#d)" /><circle cx={BX} cy={BY - 60} r={430} fill={CR} />
    {arr(4, (k) => { const u = mod(t * 4 + k / 4), r = 330 + u * 760; return <g key={k} opacity={1 - u}>{[-1, 1].map((s) => <path key={s} d={`M${BX + s * r * Math.cos(0.75)} ${BY - 60 - r * Math.sin(0.75)}A${r} ${r} 0 0 ${s > 0 ? 1 : 0} ${BX + s * r * Math.cos(0.45)} ${BY - 60 + r * Math.sin(0.45)}`} stroke={k % 2 ? RD : IK} strokeWidth={18 * (1 - u) + 4} fill="none" strokeLinecap="round" />)}</g>; })}
    {/* hendal */}
    <path d="M-40 930C300 930 480 800 760 800H1960" stroke={IK} strokeWidth={96} fill="none" /><path d="M-40 930C300 930 480 800 760 800H1960" stroke="url(#b)" strokeWidth={78} fill="none" /><path d="M-40 904C300 904 480 775 760 775H1960" stroke="#fff" strokeWidth={10} fill="none" opacity={0.8} />
    <path d="M-40 930C140 930 260 900 370 862" stroke={IK} strokeWidth={128} fill="none" /><path d="M-40 930C140 930 260 900 366 863" stroke={RD} strokeWidth={110} fill="none" />{arr(8, (i) => <path key={i} d={`M${i * 48 - 20} ${874 - i * i * 1.1}l14 108`} stroke="#a8301f" strokeWidth={10} strokeLinecap="round" />)}
    {/* pengapit */}
    <rect x={BX - 76} y={736} width={152} height={128} rx={18} fill={IK} /><rect x={BX - 64} y={746} width={128} height={108} rx={12} fill="url(#c)" /><circle cx={BX} cy={838} r={9} fill={IK} /><rect x={BX - 26} y={700} width={52} height={50} fill={IK} />
    {/* tuil */}
    <g transform={`rotate(${-sw} ${BX - 250} 706)`}><path d={C([[BX - 236, 692], [BX - 330, 676], [BX - 420, 690], [BX - 462, 740], [BX - 430, 764], [BX - 396, 726], [BX - 320, 718], [BX - 240, 730]] as P2[], true)} fill="url(#c)" stroke={IK} strokeWidth={9} strokeLinejoin="round" /></g><circle cx={BX - 236} cy={710} r={17} fill={RD} stroke={IK} strokeWidth={8} />
    {/* kubah */}
    <g transform={`rotate(${vb} ${BX} 720)`}><path d={`M${BX - 300} 700C${BX - 300} 480 ${BX - 170} 350 ${BX} 350S${BX + 300} 480 ${BX + 300} 700Z`} fill="url(#c)" stroke={IK} strokeWidth={11} strokeLinejoin="round" /><path d={`M${BX - 322} 690H${BX + 322}Q${BX + 334} 712 ${BX + 322} 732H${BX - 322}Q${BX - 334} 712 ${BX - 322} 690Z`} fill="url(#b)" stroke={IK} strokeWidth={10} /><path d={`M${BX - 236} 640C${BX - 220} 510 ${BX - 140} 420 ${BX - 40} 394`} stroke="#fff" strokeWidth={22} fill="none" strokeLinecap="round" /><path d={`M${BX + 60} 560q50 -40 120 -30q-30 50 -110 60z`} fill={RD} opacity={0.5} /><path d={`M${BX + 250} 660C${BX + 246} 560 ${BX + 200} 470 ${BX + 130} 420`} stroke={IK} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} /><rect x={BX - 44} y={318} width={88} height={40} rx={14} fill={RD} stroke={IK} strokeWidth={9} /><circle cx={BX} cy={310} r={20} fill="url(#c)" stroke={IK} strokeWidth={8} /></g>
    {arr(7, (i) => { const a = -2.75 + i * 0.4, r0 = 400, l = 90 * hit; return <path key={i} d={`M${BX + r0 * Math.cos(a)} ${BY - 60 + r0 * Math.sin(a)}l${l * Math.cos(a)} ${l * Math.sin(a)}`} stroke={RD} strokeWidth={17 * hit} strokeLinecap="round" />; })}
  </S>;
};
