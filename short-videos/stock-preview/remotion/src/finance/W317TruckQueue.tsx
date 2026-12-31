import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Gouache: trak beratur panjang di palang sempadan; palang naik, satu trak dilepaskan, yang lain mara satu tempat. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const r = mulberry32(317);
const ST = Array.from({length: 150}, () => ({x: r() * W, y: r() * 560, w: 80 + r() * 260, h: 6 + r() * 18, a: r() * 6 - 3, c: ['#d7ebf0', '#a9cfdc', '#f8efe2', '#bfdde6'][Math.floor(r() * 4)], o: 0.15 + r() * 0.3}));
const GR = Array.from({length: 120}, () => ({x: r() * W, y: 700 + r() * 80, w: 40 + r() * 120, c: ['#8fb48b', '#6f9c7c', '#b2c99a', '#5d8a72'][Math.floor(r() * 4)]}));
const RD = Array.from({length: 90}, () => ({x: r() * W, y: 900 + r() * 170, w: 60 + r() * 200, c: ['#6d7f8c', '#52636f', '#7f919d'][Math.floor(r() * 3)]}));
const TC = ['#d9483b', '#f2efe4', '#e9a23c', '#3d7f9c', '#d9483b', '#f2efe4'], CC = ['#f2efe4', '#3d7f9c', '#f2efe4', '#e9a23c', '#f2efe4', '#d9483b'];
const Truck: React.FC<{k: number; roll: number; t: number; idle: number}> = ({k, roll, t, idle}) => { const c = TC[k], b = CC[k], j = idle * 1.6 * wave(t, 40, k * 0.3); return <g>
  <ellipse cx={-20} cy={8} rx={300} ry={16} fill="#2a3a46" opacity={0.45} />
  {[0, 1, 2].map((i) => { const q = (t * 6 + i / 3 + k * 0.17) % 1; return <circle key={i} cx={-318 - q * 90} cy={-46 - q * 50} r={8 + q * 26} fill="#e8edf0" opacity={Math.sin(q * Math.PI) * 0.5} />; })}
  <g transform={`translate(0 ${j})`}><path d="M-300 -262L120 -266L122 -64L-300 -60Z" fill={b} /><path d="M-300 -262L120 -266L121 -236L-300 -230Z" fill="#fff" opacity={0.35} /><path d="M-300 -110L122 -114L122 -64L-300 -60Z" fill="#20303c" opacity={0.16} /><path d="M-240 -168C-120 -190 -20 -150 80 -176" stroke={c} strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.85} />{[-190, -80, 30].map((x) => <path key={x} d={`M${x} -258V-66`} stroke="#20303c" strokeWidth={3} opacity={0.18} />)}
    <path d="M140 -56V-196C142 -214 160 -222 180 -222H214C232 -222 240 -210 246 -192L262 -132C276 -126 282 -116 282 -100V-56Z" fill={c} /><path d="M184 -202H212C222 -202 226 -196 230 -186L242 -136H184Z" fill="#2f4d60" /><path d="M192 -196L206 -196L190 -150Z" fill="#bfe0ea" opacity={0.7} /><path d="M140 -100H282V-84H140Z" fill="#fff" opacity={0.25} /><circle cx={272} cy={-82} r={9} fill="#ffe7a0" /><rect x={-306} y={-64} width={594} height={18} fill="#33434f" /></g>
  {[-240, -170, 190].map((x) => <g key={x} transform={`translate(${x} -34) rotate(${roll})`}><circle r={40} fill="#2b3740" /><circle r={21} fill="#c4ced2" /><path d="M-14 0H14M0 -14V14" stroke="#2b3740" strokeWidth={5} /></g>)}</g>; };
export const W317TruckQueue: React.FC = () => {
  const t = useT(), GAP = 640, mv = ss((t - 0.3) / 0.42), bar = ss((t - 0.14) / 0.14) * (1 - ss((t - 0.74) / 0.14)), idle = 1 - Math.sin(Math.PI * Math.min(1, Math.max(0, (t - 0.3) / 0.42)));
  const xs = Array.from({length: 5}, (_, i) => ({x: 1000 - i * GAP + mv * (i ? GAP : GAP * 2), k: i}));
  return (
    <AbsoluteFill style={{background: '#c4dfe7'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill="#c0dde6" />{ST.map((s, i) => <rect key={i} x={s.x - s.w / 2} y={s.y} width={s.w} height={s.h} rx={s.h / 2} fill={s.c} opacity={s.o} transform={`rotate(${s.a} ${s.x} ${s.y})`} />)}
      {[0, 1, 2].map((k) => { const x = ((k / 3 + t) % 1) * (W + 900) - 450; return <g key={k} transform={`translate(${x} ${170 + k * 90})`} fill="#fbf6ea"><ellipse rx={170} ry={34} /><ellipse cx={-40} cy={-28} rx={80} ry={40} /><ellipse cx={46} cy={-22} rx={92} ry={34} fill="#f3e6d6" /></g>; })}
      <path d="M0 640C200 500 420 560 620 470S1080 560 1300 500S1720 440 1920 560V800H0Z" fill="#8fb3bf" /><path d="M620 470C700 440 760 500 860 530C780 560 700 540 620 470Z" fill="#eef4f2" /><path d="M0 700C300 590 620 700 960 640S1560 600 1920 680V900H0Z" fill="#7ba384" />
      {GR.map((g, i) => <rect key={i} x={g.x} y={g.y} width={g.w} height={11} rx={5} fill={g.c} opacity={0.7} />)}
      {[90, 260, 520, 760, 1010, 1690, 1840].map((x, i) => <g key={x} transform={`translate(${x} 790)`}><path d="M-6 0V-60H6V0Z" fill="#5c4a3c" /><path transform={`rotate(${2 * wave(t, 1, i * 0.2)})`} d={`M0 ${-190 - (i % 3) * 30}C46 -140 60 -80 44 -46C20 -34 -20 -34 -44 -46C-60 -80 -46 -140 0 ${-190 - (i % 3) * 30}Z`} fill={i % 2 ? '#3f7360' : '#548a6a'} /></g>)}
      <path d="M0 800H1920V1080H0Z" fill="#5f717e" /><path d="M0 800H1920V816H0Z" fill="#e6dcc8" />{RD.map((g, i) => <rect key={i} x={g.x - 60} y={g.y} width={g.w} height={9} rx={4} fill={g.c} opacity={0.6} />)}{Array.from({length: 9}, (_, i) => <rect key={i} x={i * 230 + 20} y={1010} width={130} height={15} rx={5} fill="#f4ead2" opacity={0.9} />)}
      {/* pos kawalan */}
      <g transform="translate(1640 850)"><path d="M-10 0V-290H150V0Z" fill="#f2e6cf" /><path d="M-40 -290L70 -350L180 -290V-266H-40Z" fill="#c2412f" /><rect x={16} y={-230} width={108} height={90} fill="#3a5c70" /><path d="M26 -222L60 -222L30 -160Z" fill="#cfe7ee" opacity={0.6} /><path d="M-10 -90H150" stroke="#c2412f" strokeWidth={16} /><circle cx={70} cy={-376} r={18} fill={bar > 0.5 ? '#63c48a' : '#e6432f'} /><circle cx={70} cy={-376} r={44} fill={bar > 0.5 ? '#63c48a' : '#e6432f'} opacity={0.22 + 0.12 * wave(t, 6)} /></g>
      {xs.map(({x, k}) => <g key={k} transform={`translate(${x} 940)`}><Truck k={0} roll={mv * (k ? 900 : 1800)} t={t} idle={idle} /></g>)}
      {/* palang */}
      <g transform="translate(1610 960)"><rect x={-26} y={-150} width={52} height={150} rx={6} fill="#2f3e49" /><g transform={`translate(0 -128) rotate(${bar * 74})`}><rect x={-300} y={-13} width={340} height={26} rx={8} fill="#f8f1e2" />{Array.from({length: 4}, (_, i) => <path key={i} d={`M${-284 + i * 72} -13H${-248 + i * 72}L${-262 + i * 72} 13H${-298 + i * 72}Z`} fill="#d8402f" />)}<circle r={18} fill="#e9a23c" /></g></g>
    </svg></AbsoluteFill>
  );
};
