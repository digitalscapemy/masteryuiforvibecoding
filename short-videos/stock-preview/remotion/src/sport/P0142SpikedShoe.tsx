import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kasut golf terurai: bahagian atas, tapak dalam, kusyen, tapak luar dan tujuh pepaku berputar; bercantum kembali. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;

export const P0142SpikedShoe: React.FC = () => {
  const t = useT();
  const e = ss(0.04, 0.96, 0.5 - 0.5 * Math.cos(TAU * t + 2.3)), sp = t * 360 * 2, fl = 5 * wave(t, 1);
  const SOLE = 'M420 0Q400 -50 470 -56Q640 -50 800 -58Q1010 -70 1210 -50Q1400 -40 1440 -10Q1450 20 1390 24H480Q430 24 420 0Z';
  return (
    <AbsoluteFill style={{background: '#e9f3ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.5} cy={0.4} r={0.85} c={['#ffffff', '#dff0e8', '#a9d0bf']} /><LG id="up" c={['#ffffff', '#f0f4f4', '#c3ced0']} /><LG id="gr" c={['#4fd08f', '#1f9a66', '#12694a']} /><LG id="cu" c={['#ffe27a', '#f5b52e', '#c98412']} /><LG id="in" c={['#5f7a8c', '#37505f']} /><LG id="ou" c={['#f4f8f8', '#b9c8cb', '#7f9296']} /><RG id="sk" cx={0.4} cy={0.3} r={0.8} c={['#7fe8b4', '#1f9a66', '#0f5a3e']} /></defs><rect width={W} height={H} fill="url(#b)" />{[260, 380, 500].map((r, i) => <circle key={r} cx={930} cy={500} r={r + 8 * wave(t, 1, i * 0.2)} fill="none" stroke="#fff" strokeWidth={9} opacity={0.7} />)}<ellipse cx={930} cy={990} rx={480 - 60 * e} ry={28} fill="#3f6a5a" opacity={0.3 - 0.1 * e} />
        {[560, 930, 1290].map((x) => <path key={x} d={`M${x} ${560 - 190 * e}V${820 + 150 * e}`} stroke="#3f8f70" strokeWidth={4} strokeDasharray="6 14" strokeLinecap="round" opacity={e} />)}
        <g transform={`translate(0 ${fl})`}>
          {[500, 620, 760, 930, 1090, 1230, 1350].map((x, i) => <g key={x} transform={`translate(${x} ${786 + 170 * e})`}><path d="M-9 -40H9V-8H-9Z" fill="#9fb0b4" opacity={e} /><g transform={`scale(1 0.5) rotate(${sp + i * 20})`}>{A(7, (k) => <path key={k} d="M-9 -12L-13 -52Q0 -62 13 -52L9 -12Z" fill={k % 2 ? '#1f9a66' : '#3fc488'} transform={`rotate(${(k * 360) / 7})`} />)}</g><ellipse rx={27} ry={14} fill="url(#sk)" /><ellipse cy={-3} rx={11} ry={5} fill="#eafff4" /></g>)}
          <g transform={`translate(0 ${752 + 90 * e})`}><path d={SOLE} fill="url(#ou)" transform="translate(0 12)" /><path d={SOLE} fill="url(#gr)" opacity={0.95} /><path d="M440 -30Q640 -26 800 -32Q1010 -44 1400 -20" stroke="#a5f0c9" strokeWidth={7} fill="none" /></g><g transform={`translate(0 ${720 + 14 * e})`}><path d={SOLE} fill="url(#cu)" transform="translate(18 0) scale(0.98 1)" />{A(22, (i) => <ellipse key={i} cx={490 + i * 41} cy={-16} rx={12} ry={17} fill="#fff" opacity={0.45} />)}</g>
          <g transform={`translate(0 ${688 - 62 * e})`} opacity={0.35 + 0.65 * e}><path d="M450 0Q440 -34 520 -36Q900 -30 1200 -40Q1400 -34 1410 -6Q1400 16 1340 16H500Q456 16 450 0Z" fill="url(#in)" />{A(18, (i) => <path key={i} d={`M${500 + i * 50} -26l24 34`} stroke="#8fb3c6" strokeWidth={4} opacity={0.6} />)}</g>
          <g transform={`translate(0 ${-170 * e})`}><path d="M452 690Q430 540 470 420Q490 380 560 400Q620 430 700 400Q760 380 800 430Q900 560 1100 590Q1360 610 1420 670Q1436 700 1400 704H480Q454 706 452 690Z" fill="url(#up)" /><path d="M452 690Q440 600 448 520Q560 560 610 704H480Q454 706 452 690Z" fill="url(#gr)" /><path d="M1180 600Q1360 612 1420 670Q1436 700 1400 704H1160Q1230 660 1180 600Z" fill="#dfe8e8" />{A(44, (i) => { const x = 1190 + (i % 9) * 22, y = 626 + Math.floor(i / 9) * 15; return y < 696 && x < 1400 - (694 - y) * 0.7 && <circle key={i} cx={x} cy={y} r={3.400} fill="#9fb3b3" />; })}<path d="M640 704Q690 560 830 500Q900 580 1000 600Q900 620 860 704Z" fill="#1f9a66" opacity={0.9} /><path d="M700 704Q750 600 850 556Q890 590 930 604Q850 640 820 704Z" fill="#7fe8b4" opacity={0.8} />
            <path d="M470 420Q490 380 560 400Q620 430 700 400Q760 380 800 430L770 462Q620 480 486 462Z" fill="#37505f" /><path d="M700 400Q770 360 800 300Q850 310 850 360Q840 420 800 440Z" fill="url(#gr)" />{A(6, (i) => { const x = 800 + i * 47, y = 446 + i * 24 - i * i * 0.9; return <g key={i}><path d={`M${x - 42} ${y + 50}Q${x - 16} ${y + 24} ${x - 2} ${y + 14}`} stroke="#fff" strokeWidth={15} strokeLinecap="round" fill="none" /><path d={`M${x - 42} ${y + 50}Q${x - 16} ${y + 24} ${x - 2} ${y + 14}`} stroke="#8fa3a8" strokeWidth={3} strokeLinecap="round" fill="none" /><circle cx={x - 42} cy={y + 50} r={7} fill="#37505f" /></g>; })}<path d="M480 660Q700 676 900 668T1400 690" stroke="#b9c8cb" strokeWidth={4} strokeDasharray="12 8" fill="none" /></g></g>
        <g opacity={ss(0.55, 0.95, e)}>{[[1470, 430, 330], [1470, 625, 620], [1500, 730, 770], [1500, 842, 890]].map(([x, y, y2], i) => <g key={i}><path d={`M${x - 40} ${y}H${x + 40}L${x + 90} ${y2 - 20 + 0 * i}H${x + 150}`} stroke="#1f6a4c" strokeWidth={4} fill="none" /><circle cx={x - 40} cy={y} r={9} fill="#1f9a66" /><rect x={x + 164} y={y2 - 34} width={130 - i * 14} height={12} rx={6} fill="#1f6a4c" /><rect x={x + 164} y={y2 - 12} width={84} height={9} rx={4} fill="#8fbfa9" /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
