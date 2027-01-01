import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit bitmap 5×7. */
const BM: Record<number, string[]> = {2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 0: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
/** Sel "2028": [lajur 0..22, baris 0..6, digit]. */
const CELLS = [2, 0, 2, 8].flatMap((d, n) => BM[d].flatMap((row, j) => row.split('').flatMap((v, i) => (v === '1' ? [[n * 6 + i, j, n]] : []))));
const Q = 80, r = mulberry32(675);
const key = new Map(CELLS.map(([i, j, n]) => [`${i},${j}`, n]));
const TL = Array.from({length: 9}, (_, j) => Array.from({length: 24}, (_, i) => ({i, j, k: key.has(`${i - 0.5 < 0 ? -1 : i},${j - 1}`) ? 1 : 0, v: r()}))).flat();
/** Trem kuning menaiki lorong curam di hadapan dinding jubin biru bertanda 2028, mozek. */
export const N0675TramAzulejo: React.FC = () => {
  const t = useT();
  const u = md(t + 0.84), tx = -700 + 3300 * u, slope = -0.07;
  return (
    <AbsoluteFill style={{background: '#f4f0e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.3" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#12264a" stopOpacity="0.25" /></linearGradient></defs>
<rect width={W} height={H} fill="#d9d3c4" />
{TL.map(({i, j, k, v}, q) => { const g = pulse(t * 1, (i + j) / 34, 0.05); return <g key={q} transform={`translate(${i * Q + 1} ${j * Q + 20})`}><rect width={Q - 3} height={Q - 3} rx={4} fill={k ? '#1f4fa8' : v > 0.5 ? '#f7f5ee' : '#efece2'} />{k ? <><path d="M38 8L68 38L38 68L8 38Z" fill="#3f78d8" /><circle cx={38} cy={38} r={11} fill="#ffd23f" /></> : <><path d="M0 0Q38 10 77 0Q67 38 77 77Q38 67 0 77Q10 38 0 0Z" fill="none" stroke="#8fb2e0" strokeWidth={4} /><circle cx={38} cy={38} r={8} fill="#bcd2ee" /><path d="M38 20v10M38 46v10M20 38h10M46 38h10" stroke="#8fb2e0" strokeWidth={5} /></>}<rect width={Q - 3} height={Q - 3} rx={4} fill="#fff" opacity={0.55 * g} /></g>; })}
<rect y={744} width={W} height={40} fill="#1f4fa8" />{Array.from({length: 48}, (_, i) => <path key={i} d={`M${i * 40 + 4} 780l16 -32l16 32z`} fill="#ffd23f" />)}<rect width={W} height={784} fill="url(#s)" />
<path d="M0 960L1920 826V1080H0Z" fill="#8d8a86" /><path d="M0 930L1920 796V834L0 968Z" fill="#b9b4a8" />{Array.from({length: 150}, (_, i) => { const a = Math.floor(i / 30), x = (i % 30) * 66 + (a % 2) * 33; return <path key={i} d={`M${x} ${990 + a * 32 - x * 0.07}h56v22h-56z`} fill={['#9c9892', '#7d7a77', '#a8a49c'][(i * 7) % 3]} transform={`skewY(0)`} />; })}<path d="M0 1012L1920 878M0 1052L1920 918" stroke="#4a4744" strokeWidth={9} /><path d="M0 1009L1920 875M0 1049L1920 915" stroke="#d9dde0" strokeWidth={3} />
<path d="M0 262L1920 128" stroke="#2c2a2c" strokeWidth={5} />
<g transform={`translate(${tx} ${1028 + tx * slope}) rotate(-4)`}><ellipse cx={300} cy={10} rx={340} ry={16} fill="#2c2a2c" opacity={0.45} /><path d={`M250 -540L330 -640L400 -760M330 -640L270 -760`} stroke="#2c2a2c" strokeWidth={9} fill="none" /><path d="M230 -762H430" stroke="#2c2a2c" strokeWidth={10} /><g transform={`translate(0 ${Math.abs(wave(t, 24)) * 4})`}><path d="M10 -500Q20 -540 70 -540H530Q580 -540 590 -500Z" fill="#f7f5ee" /><rect x={0} y={-504} width={600} height={430} rx={24} fill="#ffc928" /><path d="M0 -250H600V-98Q600 -74 576 -74H24Q0 -74 0 -98Z" fill="#f7f5ee" /><path d="M0 -258H600M0 -228H600" stroke="#1f4fa8" strokeWidth={10} />{[36, 146, 256, 366, 476].map((x, i) => <g key={x}><rect x={x} y={-470} width={90} height={176} rx={12} fill={i === 4 ? '#8fc7e0' : '#6fb0d0'} stroke="#a36a10" strokeWidth={8} /><path d={`M${x + 12} -330L${x + 60} -460`} stroke="#fff" strokeWidth={11} opacity={0.5} /></g>)}<circle cx={560} cy={-170} r={30} fill="#fff3b8" stroke="#a36a10" strokeWidth={8} /><rect x={40} y={-190} width={400} height={60} rx={12} fill="#1f4fa8" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${76 + i * 64} -184l24 24l-24 24l-24 -24z`} fill="#ffd23f" />)}<rect x={40} y={-76} width={520} height={34} rx={8} fill="#3a3436" /></g>{[140, 460].map((x) => <g key={x} transform={`translate(${x} -38)`}><circle r={44} fill="#2c2a2c" /><g transform={`rotate(${t * 360 * 12})`}><path d="M-32 0H32M0 -32V32" stroke="#a8a49c" strokeWidth={9} /></g><circle r={12} fill="#d9dde0" /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
