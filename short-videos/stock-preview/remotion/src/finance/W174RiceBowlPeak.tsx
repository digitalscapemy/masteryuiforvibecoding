import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papercut: mangkuk nasi menjulang seperti gunung; laluan zigzag ke bendera kosong, awan mengelilingi, wap naik. */
const r = mulberry32(34), X = 1220;
const RG = Array.from({length: 7}, (_, k) => { const y = 690 - k * 82, w = 400 - k * 54, q = mulberry32(k + 5); return {y, w, d: `M${X - w} ${y + 90}` + Array.from({length: 13}, (_, i) => { const u = i / 12, h = Math.sin(Math.PI * u) ** 0.8 * (118 - k * 3); return `Q${(X - w + (u - 0.04) * 2 * w).toFixed(0)} ${(y + 60 - h - 16 - q() * 16).toFixed(0)} ${(X - w + u * 2 * w).toFixed(0)} ${(y + 70 - h).toFixed(0)}`; }).join('') + `L${X + w} ${y + 90}Z`}; });
const GR = Array.from({length: 300}, () => { const k = Math.floor(r() * 7), g = RG[k], u = 0.1 + r() * 0.8; return {x: X - g.w + u * 2 * g.w, y: g.y + 62 - Math.sin(Math.PI * u) ** 0.8 * 104 * r(), a: r() * 180, k}; });
const CL = 'M-190 40C-244 40 -244 -26 -186 -30C-184 -92 -96 -110 -60 -62C-30 -122 66 -116 82 -52C132 -84 200 -48 190 2C240 4 238 40 200 40Z';
const Cloud: React.FC<{x: number; y: number; s: number; c?: string}> = ({x, y, s, c = '#fff'}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d={CL} fill="#7a4a3a" opacity={0.18} transform="translate(7 13)" /><path d={CL} fill={c} /></g>;
const ZG = [[950, 716], [1420, 640], [1060, 560], [1340, 470], [1130, 386], [1270, 300], [1220, 196]];

export const W174RiceBowlPeak: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#ffcfae'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fb9dc" /><stop offset=".5" stopColor="#fbd9c0" /><stop offset="1" stopColor="#ffb68e" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#sk)" />{[230, 176, 122].map((q, i) => <g key={q}><circle cx={430} cy={330} r={q + 5} fill="#7a4a3a" opacity={0.1} /><circle cx={430} cy={325} r={q} fill={['#ffe3c4', '#ffc58e', '#ff9d63'][i]} /></g>)}
        <path d="M0 760L230 560L430 720L640 540L880 760L1500 700L1760 500L1920 620V1080H0Z" fill="#e7a48a" opacity={0.7} /><path d="M0 860L200 740L420 850L700 700L960 860L1600 800L1800 690L1920 760V1080H0Z" fill="#c97b6a" opacity={0.75} />
        <Cloud x={((300 + t * 2400) % 2400) - 240} y={180} s={0.7} c="#fff4ea" /><Cloud x={((1500 + t * 2400) % 2400) - 240} y={420} s={0.5} c="#fff4ea" />
        {/* bakul nasi: lapisan dari belakang (atas) ke depan */}
        <ellipse cx={X} cy={742} rx={452} ry={62} fill="#24507a" />
        {[...RG].reverse().map((g, i) => { const k = 6 - i; return <g key={k}><path d={g.d} fill="#8a6a5a" opacity={0.2} transform="translate(0 -9)" /><path d={g.d} fill={['#fffdf6', '#fbf3e4', '#fffaf0', '#f6ead6', '#fffdf6', '#f8efdd', '#ffffff'][k]} />{GR.filter((q) => q.k === k).map((q, j) => <ellipse key={j} cx={q.x} cy={q.y} rx={11} ry={4.6} transform={`rotate(${q.a} ${q.x} ${q.y})`} fill={j % 2 ? '#fff' : '#e9dcc3'} />)}</g>; })}
        <path d={`M${ZG.map((p) => p.join(' ')).join('L')}`} stroke="#ff7a4a" strokeWidth={11} fill="none" strokeDasharray="4 24" strokeLinecap="round" strokeLinejoin="round" strokeDashoffset={-t * 28 * 8} />
        {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={ZG[i][0]} cy={ZG[i][1]} r={12 + 5 * Math.max(0, wave(t, 2, -i / 6)) ** 4} fill="#ff7a4a" stroke="#fff" strokeWidth={5} />)}
        {/* bendera tanda harga kosong */}
        <path d={`M${X} 210V52`} stroke="#7a3d22" strokeWidth={12} strokeLinecap="round" /><g transform={`translate(${X + 4} 56)`}><path d={`M0 0C50 ${-12 + wave(t, 3) * 12} 90 ${14 + wave(t, 3, 0.2) * 12} 142 ${wave(t, 3, 0.35) * 10}L182 ${40 + wave(t, 3, 0.45) * 9}L142 ${82 + wave(t, 3, 0.35) * 10}C90 ${94 + wave(t, 3, 0.2) * 12} 50 ${70 + wave(t, 3) * 12} 0 82Z`} fill="#7a4a3a" opacity={0.2} transform="translate(8 12)" /><path d={`M0 0C50 ${-12 + wave(t, 3) * 12} 90 ${14 + wave(t, 3, 0.2) * 12} 142 ${wave(t, 3, 0.35) * 10}L182 ${40 + wave(t, 3, 0.45) * 9}L142 ${82 + wave(t, 3, 0.35) * 10}C90 ${94 + wave(t, 3, 0.2) * 12} 50 ${70 + wave(t, 3) * 12} 0 82Z`} fill="#f0563c" /><circle cx={144} cy={41 + wave(t, 3, 0.4) * 10} r={10} fill="#ffe3c4" /></g>
        {/* mangkuk */}
        <path d={`M${X - 466} 740C${X - 440} 930 ${X - 280} 1010 ${X - 170} 1016V1046H${X + 170}V1016C${X + 280} 1010 ${X + 440} 930 ${X + 466} 740C${X + 300} 806 ${X - 300} 806 ${X - 466} 740Z`} fill="#7a4a3a" opacity={0.25} transform="translate(10 14)" /><path d={`M${X - 466} 740C${X - 440} 930 ${X - 280} 1010 ${X - 170} 1016V1046H${X + 170}V1016C${X + 280} 1010 ${X + 440} 930 ${X + 466} 740C${X + 300} 806 ${X - 300} 806 ${X - 466} 740Z`} fill="#2f6fa8" /><path d={`M${X - 466} 740C${X - 300} 806 ${X + 300} 806 ${X + 466} 740L${X + 458} 782C${X + 300} 846 ${X - 300} 846 ${X - 458} 782Z`} fill="#fff4ea" />
        {Array.from({length: 11}, (_, i) => { const u = (i - 5) / 5, x = X + u * 380, y = 908 - u * u * 46; return <g key={i} transform={`translate(${x} ${y}) rotate(${-u * 26}) scale(${1 - Math.abs(u) * 0.3})`}>{[44, 30, 16].map((q, j) => <path key={q} d={`M${-q} 0A${q} ${q} 0 0 1 ${q} 0Z`} fill={j % 2 ? '#2f6fa8' : '#a9d3ec'} />)}</g>; })}
        {/* penyepit bersandar */}
        <path d={`M1500 760L1846 330L1866 346L1530 776Z`} fill="#7a4a3a" opacity={0.25} transform="translate(10 14)" /><path d="M1500 760L1846 330L1866 346L1530 776Z" fill="#c9563a" /><path d="M1560 772L1880 380L1900 398L1588 790Z" fill="#a8402a" /><path d="M1812 372L1846 330L1866 346L1832 388ZM1848 420L1880 380L1900 398L1868 436Z" fill="#ffd28a" />
        {[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1; return <path key={i} d={`M${1000 + i * 190} ${470 - i * 90 - u * 170}c-26 -34 26 -58 0 -92s26 -58 0 -92`} stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.65 * Math.sin(Math.PI * u)} />; })}
        <Cloud x={940 + wave(t, 1) * 40} y={500} s={0.78} /><Cloud x={1480 + wave(t, 1, 0.4) * 36} y={390} s={0.62} /><Cloud x={870 + wave(t, 1, 0.7) * 30} y={690} s={0.6} /><Cloud x={1600 + wave(t, 1, 0.2) * 34} y={640} s={0.85} />
        <path d="M0 1000C400 950 1500 1050 1920 990V1080H0Z" fill="#7a4a3a" opacity={0.2} transform="translate(0 -8)" /><path d="M0 1004C400 954 1500 1054 1920 994V1080H0Z" fill="#a85a4c" /><circle r={0} cx={TAU} />
      </svg>
    </AbsoluteFill>
  );
};
