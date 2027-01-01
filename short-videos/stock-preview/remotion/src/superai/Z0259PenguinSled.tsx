// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';



/** Penguin robot meluncur atas perut menuruni cerun ais, bentuk geometri bauhaus. */
export const Z0259PenguinSled: React.FC = () => {
  const t = useT();
  const P0 = 2160, sc = t * P0 * 2, tl = 9 * wave(t, 3), bob = 10 * wave(t, 6);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect width={W} height={H} fill="#cfe9f2" /><circle cx={1420} cy={300} r={190} fill="#ff7a2a" /><path d="M1420 110A190 190 0 0 1 1420 490Z" fill="#ffd34d" />
<g transform="rotate(12 960 540)">{[[0.208333333, 640, 320, ['#a9d3e3', '#7fb6cf']], [0.416666667, 720, 230, ['#fff', '#8fc4da']]].map(([s, y, w, c], k) => Array.from({length: 12}, (_, i) => { const x = ((i * 300 - sc * s) % 3600 + 3600) % 3600 - 700, h = w * [1, 0.7, 1.25][i % 3]; return <g key={k + '-' + i}><path d={`M${x} ${y}L${x + w * 0.7} ${y - h}V${y}Z`} fill={c[0]} /><path d={`M${x + w * 0.7} ${y - h}L${x + w * 1.4} ${y}H${x + w * 0.7}Z`} fill={c[1]} /></g>; }))}
<path d="M-400 716H2400V1700H-400Z" fill="#f7fbfc" /><path d="M-400 716H2400V736H-400Z" fill="#1a1c22" />{Array.from({length: 15}, (_, i) => { const x = ((i * 240 - sc) % 3600 + 3600) % 3600 - 700; return i % 3 === 0 ? <circle key={i} cx={x} cy={880} r={56} fill="#cfe9f2" /> : i % 3 === 1 ? <path key={i} d={`M${x} 820h120v120Z`} fill="#8fc4da" /> : <rect key={i} x={x} y={830} width={110} height={26} fill="#1a1c22" />; })}{Array.from({length: 16}, (_, i) => { const x = ((i * 240 + 90 - sc) % 3840 + 3840) % 3840 - 700; return <path key={i} d={`M${x} 1010a50 50 0 0 1 100 0Z`} fill={i % 2 ? '#ffd34d' : '#cfe9f2'} />; })}
{Array.from({length: 30}, (_, i) => { const u = (t * 12 + i / 30) % 1, a = 0.3 + (i % 7) * 0.13; return <rect key={i} x={560 - u * 520 * Math.cos(a)} y={700 - u * 380 * Math.sin(a) + 300 * u * u} width={22 * (1 - u) + 4} height={22 * (1 - u) + 4} fill={['#fff', '#8fc4da', '#fff'][i % 3]} transform={`rotate(${u * 180} ${560 - u * 520 * Math.cos(a)} ${700 - u * 380 * Math.sin(a) + 300 * u * u})`} />; })}
<g transform={`translate(860 ${582 + bob * 0.5}) rotate(${bob * 0.25})`}><path d={`M-330 40L-450 ${-10 + tl}L-430 ${80 + tl}Z`} fill="#ff7a2a" /><path d={`M-340 60L-470 ${80 - tl}L-420 ${130 - tl}Z`} fill="#ffd34d" /><path d="M-340 60A190 190 0 0 1 -150 -130H150V130H-270A70 70 0 0 1 -340 60Z" fill="#1a1c22" /><path d="M-300 130Q-160 30 150 40V130Z" fill="#fff" /><rect x={-150} y={-130} width={26} height={260} fill="#3a7fb8" /><circle cx={-40} cy={-40} r={34} fill="#ffd34d" /><circle cx={-40} cy={-40} r={14} fill="#1a1c22" />
<g transform={`translate(-20 20) rotate(${-26 + 16 * wave(t, 6)})`}><path d="M0 -36H-190A36 36 0 0 0 -190 36H0A36 36 0 0 0 0 -36Z" fill="#3a7fb8" /><circle r={15} fill="#fff" /></g>
<g transform={`translate(190 -60) rotate(${4 * wave(t, 4)})`}><circle r={150} fill="#1a1c22" /><path d="M0 -150A150 150 0 0 1 0 150Z" fill="#fff" /><path d="M0 -150A150 150 0 0 1 150 0H0Z" fill="#1a1c22" /><path d="M120 -36L270 0L120 40Z" fill="#ff7a2a" /><path d="M120 2L270 0L120 40Z" fill="#d9561a" /><circle cx={50} cy={-40} r={42} fill="#fff" /><circle cx={60} cy={-36} r={22} fill="#1a1c22" /><circle cx={70} cy={-44} r={8} fill="#fff" /><path d="M-40 -144L-70 -230" stroke="#1a1c22" strokeWidth={12} /><circle cx={-72} cy={-240} r={24} fill="#ff7a2a" /><rect x={-92} y={-20} width={60} height={60} rx={30} fill="#ffd34d" /></g></g>
<path d={`M${500} 716Q860 ${690} 1030 716Z`} fill="#8fc4da" /></g>
    </svg></AbsoluteFill>
  );
};
