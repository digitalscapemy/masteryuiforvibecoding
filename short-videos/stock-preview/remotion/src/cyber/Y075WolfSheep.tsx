import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(175);
const FUZ = Array.from({length: 260}, () => [r(), r(), r() * 360, 10 + r() * 16]);
const CLOUD = (n: number, rx: number, ry: number, q: number) => Array.from({length: n}, (_, i) => { const a = (i / n) * TAU; return [Math.cos(a) * rx, Math.sin(a) * ry, q * (0.9 + 0.2 * Math.sin(i * 2.4))]; });
const WO = CLOUD(15, 150, 88, 54), SM = CLOUD(12, 150, 88, 54);
const st = (c: string) => ({fill: 'none', stroke: c, strokeWidth: 5, strokeDasharray: '15 11', strokeLinecap: 'round' as const});
const Wool: React.FC<{c: string; s: string}> = ({c, s}) => <g>{WO.map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={q} fill={c} />)}<ellipse rx={150} ry={92} fill={c} />{SM.map(([x, y, q], i) => i % 2 === 0 && <path key={i} d={`M${x * 0.62 - 20} ${y * 0.6}a20 20 0 1 1 24 22`} {...st(s)} strokeWidth={4.5} strokeDasharray="9 8" />)}{WO.map(([x, y, q], i) => <path key={i} d={`M${x + Math.cos((i / 15) * TAU - 0.6) * (q - 10)} ${y + Math.sin((i / 15) * TAU - 0.6) * (q - 10)}A${q - 10} ${q - 10} 0 0 1 ${x + Math.cos((i / 15) * TAU + 0.6) * (q - 10)} ${y + Math.sin((i / 15) * TAU + 0.6) * (q - 10)}`} {...st(s)} />)}</g>;
/** Kraf felt: serigala menyamar dengan selimut bulu biri-biri di tengah kawanan; mata melirik, ekor terkeluar, biri-biri meragut. */
export const Y075WolfSheep: React.FC = () => {
  const t = useT(), look = wave(t, 1) > 0 ? Math.min(1, wave(t, 1) * 3) : Math.max(-1, wave(t, 1) * 3), bl = Math.abs(((t * 3 + 0.2) % 1) - 0.5) < 0.03 ? 0.1 : 1;
  const Sheep: React.FC<{x: number; y: number; s: number; p: number; f?: number}> = ({x, y, s, p, f = 1}) => { const g = wave(t, 2, p) * 5, ch = wave(t, 8, p) * 3; return <g transform={`translate(${x} ${y}) scale(${s * f} ${s})`}><ellipse cx={10} cy={186} rx={210} ry={20} fill="#2c5a34" opacity={0.35} />{[-90, -40, 50, 100].map((k, i) => <path key={k} d={`M${k} 70V178`} stroke={i % 2 ? '#4a4252' : '#5e5568'} strokeWidth={30} strokeLinecap="round" />)}<Wool c="#fbf6ea" s="#d3c7ae" /><g transform={`translate(190 ${40 + g}) rotate(${26 + g})`}><ellipse cx={-34} cy={-34} rx={34} ry={15} fill="#4a4252" transform="rotate(24 -34 -34)" /><path d="M-30 -46C10 -66 50 -50 60 -10C66 30 50 74 20 80C-14 78 -44 20 -30 -46Z" fill="#5e5568" /><path d="M-20 -36C10 -52 40 -40 48 -8C52 26 40 60 20 68" {...st('#857b92')} strokeWidth={4} /><circle cx={22} cy={-6} r={8} fill="#fff" /><circle cx={23} cy={-5} r={4.5} fill="#1d1824" /><path d={`M14 ${62 + ch * 0.4}q14 ${6 + ch} 24 -2`} stroke="#1d1824" strokeWidth={4.5} fill="none" strokeLinecap="round" /><circle cx={-24} cy={-52} r={26} fill="#fbf6ea" /><circle cx={2} cy={-62} r={22} fill="#fbf6ea" /></g><circle cx={-200} cy={-10} r={26} fill="#fbf6ea" /></g>; };
  return (
    <AbsoluteFill style={{background: '#a9d9e8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#a9d9e8" />
        <circle cx={1580} cy={210} r={110} fill="#ffd76a" /><circle cx={1580} cy={210} r={94} {...st('#e6a93a')} />{Array.from({length: 12}, (_, i) => <path key={i} d="M1580 74V40" stroke="#ffd76a" strokeWidth={20} strokeLinecap="round" transform={`rotate(${i * 30 + t * 30} 1580 210)`} />)}
        {[[330, 190, 1.1, 0], [980, 130, 0.85, 0.4], [1280, 300, 0.6, 0.7]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 40} ${y}) scale(${s})`}><path d="M-170 50C-190 0 -130 -20 -104 -4C-90 -70 -10 -76 10 -26C50 -60 110 -34 106 8C160 0 190 30 170 50Z" fill="#88bccd" transform="translate(8 12)" /><path d="M-170 50C-190 0 -130 -20 -104 -4C-90 -70 -10 -76 10 -26C50 -60 110 -34 106 8C160 0 190 30 170 50Z" fill="#fff" /><path d="M-154 38C-166 8 -126 -6 -98 12C-84 -50 -14 -58 4 -8C46 -42 98 -20 92 20C142 14 170 26 158 38Z" {...st('#bcd9e4')} /></g>)}
        {[['M0 560C300 430 640 520 960 460C1300 400 1640 480 1920 410V1080H0Z', '#8cc68a', '#6da86e'], ['M0 700C360 580 700 690 1100 620C1400 570 1700 640 1920 590V1080H0Z', '#6fb574', '#528f59'], ['M0 850C400 770 900 850 1300 790C1600 750 1800 790 1920 770V1080H0Z', '#559f61', '#3d7c49']].map(([d, c, s], i) => <g key={i}><path d={d} fill="#2c5a34" opacity={0.2} transform="translate(0 -9)" /><path d={d} fill={c} /><path d={d} {...st(s)} transform="translate(0 20)" /></g>)}
        {/* pagar felt */}
        {Array.from({length: 13}, (_, i) => <g key={i} transform={`translate(${i * 160 + 10} ${540 - i * 7 + 20 * Math.sin(i * 0.8)})`}><rect x={-13} y={-60} width={26} height={110} rx={9} fill="#c48a58" /><path d="M-4 -48V40" {...st('#9a6538')} strokeWidth={4} /></g>)}
        <Sheep x={420} y={620} s={0.62} p={0.1} /><Sheep x={1560} y={610} s={0.6} p={0.5} f={-1} />
        {/* serigala menyamar */}
        <g transform="translate(980 690)">
          <ellipse cx={0} cy={222} rx={330} ry={30} fill="#2c5a34" opacity={0.4} />
          <g transform={`rotate(${wave(t, 3) * 9} -190 30)`}><path d="M-180 20C-280 10 -350 -40 -370 -110C-320 -130 -240 -90 -170 -30Z" fill="#6c7484" /><path d="M-370 -110C-320 -130 -300 -118 -276 -92C-300 -76 -330 -66 -352 -70Z" fill="#e9ecf2" /><path d="M-200 0C-270 -16 -320 -50 -340 -86" {...st('#98a1b2')} /></g>
          {[-120, -54, 60, 128].map((k, i) => <g key={k}><path d={`M${k} 70V200`} stroke={i % 2 ? '#525a6a' : '#6c7484'} strokeWidth={42} strokeLinecap="round" /><path d={`M${k - 14} 216h42`} stroke={i % 2 ? '#525a6a' : '#6c7484'} strokeWidth={28} strokeLinecap="round" /><path d={`M${k + 6} 222v8M${k + 20} 222v8`} stroke="#fff" strokeWidth={6} strokeLinecap="round" /></g>)}
          <ellipse cy={30} rx={190} ry={96} fill="#6c7484" />
          <g transform={`translate(-6 ${-26 + wave(t, 2) * 3}) scale(1.24 1.12)`}><Wool c="#fffaf0" s="#d3c7ae" /></g>
          {/* tali selimut */}
          <path d="M110 40C130 90 150 100 190 70" stroke="#e0663f" strokeWidth={13} fill="none" strokeLinecap="round" />
          <g transform={`translate(212 ${-46 + wave(t, 2, 0.15) * 5})`}>
            <path d="M-60 -70L-74 -190L6 -112Z" fill="#525a6a" /><path d="M-52 -92L-62 -160L-16 -116Z" fill="#f0a3a3" /><path d="M40 -112L104 -190L104 -70Z" fill="#6c7484" /><path d="M56 -112L92 -156L92 -90Z" fill="#f0a3a3" />
            <path d="M-86 -20C-92 -100 -40 -134 20 -134C84 -134 126 -96 118 -26C150 -10 206 6 220 34C222 60 180 74 130 72C90 100 0 104 -50 66C-80 40 -86 10 -86 -20Z" fill="#6c7484" /><path d="M30 20C80 -2 170 0 220 34C222 60 180 74 130 72C90 100 40 92 30 60C26 44 24 30 30 20Z" fill="#e9ecf2" /><path d="M-70 -18C-74 -86 -34 -116 20 -118C74 -116 108 -84 102 -30" {...st('#98a1b2')} /><ellipse cx={212} cy={28} rx={22} ry={17} fill="#262331" />
            <path d="M74 66Q130 74 190 58" stroke="#262331" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M150 68l9 22l10 -25ZM112 70l8 20l11 -20Z" fill="#fff" />
            <g transform={`translate(38 -38) scale(1 ${bl})`}><ellipse rx={29} ry={22} fill="#ffd84a" /><ellipse cx={look * 12} cy={2} rx={7} ry={17} fill="#1d1824" /></g><path d="M4 -72L74 -54" stroke="#3c4250" strokeWidth={12} strokeLinecap="round" /><path d="M-52 20C-40 40 -10 56 10 58" {...st('#98a1b2')} />
            {[[-50, -112, 38], [-6, -138, 42], [44, -140, 38], [88, -116, 30]].map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={q} fill="#fffaf0" />)}{[[-50, -112, 26], [-6, -138, 29], [44, -140, 26]].map(([x, y, q], i) => <path key={i} d={`M${x - q} ${y}A${q} ${q} 0 0 1 ${x + q * 0.6} ${y - q * 0.8}`} {...st('#d3c7ae')} />)}
          </g>
        </g>
        <Sheep x={340} y={800} s={1.02} p={0.3} /><Sheep x={1590} y={812} s={1.05} p={0.75} f={-1} />
        {/* rumput dan bunga */}
        {Array.from({length: 40}, (_, i) => { const x = i * 50 + ((i * 31) % 30), h = 40 + ((i * 47) % 44), s = wave(t, 2, i * 0.06) * 9; return <g key={i}><path d={`M${x} 1084Q${x} ${1080 - h * 0.6} ${x + s} ${1076 - h}`} stroke={i % 2 ? '#3d7c49' : '#2f6a3c'} strokeWidth={14} strokeLinecap="round" fill="none" />{i % 6 === 2 && <g transform={`translate(${x + s} ${1070 - h})`}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cy={-13} r={11} fill={i % 4 ? '#ff9ab0' : '#fff'} transform={`rotate(${a})`} />)}<circle r={9} fill="#ffd76a" /></g>}</g>; })}
        {FUZ.map(([x, y, a, l], i) => <path key={i} d={`M${x * W} ${y * H}q${Math.cos(a) * l} ${Math.sin(a) * l} ${Math.cos(a + 0.8) * l * 1.6} ${Math.sin(a + 0.8) * l * 1.6}`} stroke={i % 2 ? '#fff' : '#1f3a30'} strokeWidth={1.7} fill="none" opacity={0.16} />)}
      </svg>
    </AbsoluteFill>
  );
};
