import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Isometrik: kilang mengecap kad kredit atas konveyor; kepingan kosong jadi kad selepas penekan. */
const O = {x: 900, y: 640}, C = 0.866;
const P = (x: number, y: number, z = 0) => [O.x + (x - y) * C, O.y + (x + y) * 0.5 - z];
const pg = (...q: number[][]) => q.map((a) => P(a[0], a[1], a[2] ?? 0).map((v) => v.toFixed(1)).join(',')).join(' ');
const Box: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: string[]}> = ({x, y, z = 0, w, d, h, c}) => (
  <g strokeWidth={1.4} strokeLinejoin="round"><polygon points={pg([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[1]} stroke={c[1]} /><polygon points={pg([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])} fill={c[2]} stroke={c[2]} /><polygon points={pg([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[0]} stroke={c[0]} /></g>
);
const Y = ['#ffd84d', '#e6ad1c', '#b97f0a'], N = ['#5a5fd0', '#3b3fa6', '#292c80'], G = ['#e9ecfa', '#b9bfe3', '#8f96c4'], DK = ['#343983', '#23275f', '#181b46'];
const STEP = 230, K = 5, COL = [['#ff6f91', '#d6456b'], ['#4fd3c4', '#2aa496'], ['#ffd84d', '#dba21a'], ['#8d7bff', '#6553dc'], ['#ff9b54', '#d9702b']];

export const W121CardFactory: React.FC = () => {
  const t = useT(), s = t * K, n = Math.floor(s), u = s - n, mv = u < 0.55 ? (1 - Math.cos((Math.PI * u) / 0.55)) / 2 : 1; // gerak kemudian henti
  const q = u < 0.55 ? 0 : (u - 0.55) / 0.45, dn = q < 0.3 ? (q / 0.3) ** 2.5 : q < 0.5 ? 1 : 1 - ((q - 0.5) / 0.5) ** 0.8, hz = 210 - 142 * dn;
  const base = -40; // x penekan
  const pos = (i: number) => base + (i - 5) * STEP + mv * STEP;
  const Card: React.FC<{i: number}> = ({i}) => {
    const x = pos(i), blank = !(i >= 5 || (i === 4 && u > 0.55 && q >= 0.3));
    const c = COL[(((n - i) % K) + K) % K], z = 47, w = 150, d = 96;
    return <g><polygon points={pg([x - w / 2 + 8, -d / 2 + 8, 41], [x + w / 2 + 8, -d / 2 + 8, 41], [x + w / 2 + 8, d / 2 + 8, 41], [x - w / 2 + 8, d / 2 + 8, 41])} fill="#101238" opacity={0.45} /><Box x={x - w / 2} y={-d / 2} z={40} w={w} d={d} h={7} c={blank ? ['#fff', '#cdd2ec', '#a7aed6'] : [c[0], c[1], c[1]]} />
      {!blank && <><polygon points={pg([x - w / 2, -d / 2 + 14, z], [x + w / 2, -d / 2 + 14, z], [x + w / 2, -d / 2 + 34, z], [x - w / 2, -d / 2 + 34, z])} fill="#1b1d4c" /><polygon points={pg([x - 58, 2, z], [x - 28, 2, z], [x - 28, 26, z], [x - 58, 26, z])} fill="#fff3bf" /><polygon points={pg([x + 4, 24, z], [x + 60, 24, z], [x + 60, 33, z], [x + 4, 33, z])} fill="#fff" opacity={0.9} /></>}</g>;
  };
  const roll = Array.from({length: 50}, (_, i) => -1350 + i * 57.5);
  return (
    <AbsoluteFill style={{background: '#4146b8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6d73e8" /><stop offset=".55" stopColor="#4a4fc6" /><stop offset="1" stopColor="#2f3392" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 26}, (_, i) => <g key={i}><path d={`M${P(-1500 + i * 130, -1300).join(' ')}L${P(-1500 + i * 130, 1300).join(' ')}M${P(-1700, -1500 + i * 130).join(' ')}L${P(1700, -1500 + i * 130).join(' ')}`} stroke="#fff" strokeWidth={2} opacity={0.07} /></g>)}
        <polygon points={pg([-1100, 80], [1300, 80], [1300, 190], [-1100, 190])} fill="#20236a" opacity={0.35} />
        <g transform="translate(900 640) scale(.8) translate(-900 -640)">{/* gudang belakang: silo + timbunan */}
        {[[-560, -420], [-360, -420]].map(([x, y], i) => <g key={i}><Box x={x} y={y} w={150} d={150} h={260 + i * 60} c={i ? Y : N} /><Box x={x + 20} y={y + 20} z={260 + i * 60} w={110} d={110} h={26} c={G} />{[0, 1, 2].map((k) => <polygon key={k} points={pg([x + 151, y + 30, 50 + k * 70], [x + 151, y + 120, 50 + k * 70], [x + 151, y + 120, 84 + k * 70], [x + 151, y + 30, 84 + k * 70])} fill={wave(t, 2, k * 0.3 + i * 0.4) > 0 ? '#ffe98f' : '#1d2060'} />)}</g>)}
        {/* konveyor */}
        <Box x={-1360} y={-86} w={2800} d={172} h={34} c={DK} />
        {roll.map((x) => <polygon key={x} points={pg([x + ((mv * STEP) % 57.5), -76, 35], [x + 8 + ((mv * STEP) % 57.5), -76, 35], [x + 8 + ((mv * STEP) % 57.5), 76, 35], [x + ((mv * STEP) % 57.5), 76, 35])} fill="#6a70cf" opacity={0.8} />)}
        <polygon points={pg([-1360, 74, 36], [1440, 74, 36], [1440, 86, 36], [-1360, 86, 36])} fill="#ffd84d" /><polygon points={pg([-1360, -86, 36], [1440, -86, 36], [1440, -74, 36], [-1360, -74, 36])} fill="#ffd84d" />
        {Array.from({length: 15}, (_, i) => <g key={i} transform={`translate(${P(-980 + i * 150, 87, 17).join(' ')})`}><ellipse rx={11} ry={13} fill="#ffd84d" /><path d="M0 -9V9" stroke="#7a5506" strokeWidth={4} transform={`rotate(${(n + mv) * 72 * 2.5})`} /></g>)}
        {/* tiang belakang mesin */}
        <Box x={base - 130} y={-190} w={56} d={56} h={420} c={Y} /><Box x={base + 74} y={-190} w={56} d={56} h={420} c={Y} />
        {Array.from({length: 14}, (_, i) => <Card key={i} i={i - 3} />)}
        {/* penekan */}
        <Box x={base - 34} y={-34} z={hz + 58} w={68} d={68} h={420 - hz - 58 + 10} c={G} />
        <Box x={base - 96} y={-70} z={hz} w={192} d={140} h={58} c={['#ff7d5c', '#dd5436', '#b03a20']} />
        <Box x={base - 150} y={-200} z={420} w={300} d={300} h={96} c={N} /><polygon points={pg([base - 110, 100.5, 440], [base + 110, 100.5, 440], [base + 110, 100.5, 496], [base - 110, 100.5, 496])} fill="#ffd84d" />{[0, 1, 2, 3, 4].map((i) => <polygon key={i} points={pg([base - 104 + i * 44, 101, 441], [base - 82 + i * 44, 101, 441], [base - 62 + i * 44, 101, 495], [base - 84 + i * 44, 101, 495])} fill="#1b1d4c" />)}
        <Box x={base - 60} y={-120} z={516} w={120} d={120} h={34} c={Y} /><g transform={`translate(${P(base, -60, 566).join(' ')})`}><ellipse cy={6} rx={26} ry={15} fill="#8c1f1f" /><path d="M-26 6V-14A26 26 0 0 1 26 -14V6Z" fill={q > 0 ? '#ff5b45' : '#b5382b'} />{q > 0 && [0, 1, 2, 3, 4].map((k) => <path key={k} d="M0 -52V-74" stroke="#ffd0b0" strokeWidth={7} strokeLinecap="round" transform={`rotate(${-70 + k * 35} 0 -14)`} />)}</g>
        <Box x={base - 130} y={86} w={56} d={56} h={420} c={Y} /><Box x={base + 74} y={86} w={56} d={56} h={420} c={Y} />
        {/* wap tekan */}
        {q > 0.28 && [0, 1, 2, 3, 4, 5].map((i) => { const k = (q - 0.28) / 0.72, a = (i / 6) * TAU, p = P(base + Math.cos(a) * (110 + k * 110), Math.sin(a) * (80 + k * 90) + 20, 60 + k * 60); return <circle key={i} cx={p[0]} cy={p[1]} r={28 * Math.sin(Math.PI * Math.min(1, k + 0.12))} fill="#fff" opacity={0.75 * (1 - k)} />; })}
        {/* timbunan kad siap */}
        {[0, 1].map((k) => <g key={k}>{Array.from({length: 7 + k * 4}, (_, i) => <Box key={i} x={330 + k * 210 + (i % 2) * 5} y={-330 + (i % 3) * 3} z={i * 15} w={140} d={96} h={12} c={[COL[(i + k) % K][0], COL[(i + k) % K][1], COL[(i + k) % K][1]]} />)}</g>)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
