// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const FH = 540, XL = 150, XR = 1180, SX = 590, SW = 190;
const WALL = ['#2f6b4f', '#e0b36a', '#7d6a8f', '#9a4f38', '#17305c'], FL = ['#1d4634', '#b98542', '#574768', '#6b3022', '#0c1c3c'];
const Gear = ({x, y, r, a, f}) => <g transform={`translate(${x} ${y}) rotate(${a})`}>{rg(10, (i) => <rect key={i} x={-r * 0.13} y={-r * 1.2} width={r * 0.26} height={r * 0.4} fill={f} transform={`rotate(${i * 36})`} />)}<circle r={r} fill={f} /><circle r={r * 0.68} fill="#00000033" /><circle r={r * 0.25} fill="#f3d9a8" /></g>;
const Room = ({k, t}) => {
  if (k === 0) return <g>{rg(7, (i) => <g key={i} transform={`translate(${190 + (i < 4 ? i * 105 : i * 105 + 190)} 500) rotate(${4 * wave(t, 2, i * 0.3)})`}>{rg(7, (j) => <path key={j} d={`M0 0Q${(j - 3) * 26} -150 ${(j - 3) * 62} ${-150 + Math.abs(j - 3) * 32}Q${(j - 3) * 18} -90 0 0`} fill={['#4fa36c', '#62bb7c', '#3c8a5b'][(i + j) % 3]} />)}</g>)}<ellipse cx={360} cy={497} rx={60} ry={42} fill="#efe3c2" /><path d="M310 480l22 14 20-18 24 20 20-16 18 12" stroke="#a98d5b" strokeWidth={6} fill="none" /><circle cx={960} cy={130} r={44} fill="#ffd27a" /></g>;
  if (k === 1) return <g><path d="M170 500L350 210L530 500Z" fill="#f4d79b" /><path d="M350 210L530 500H400Z" fill="#c9974e" />{rg(3, (i) => <g key={i}><rect x={850 + i * 110} y={190} width={56} height={310} fill="#f6e0ae" /><rect x={838 + i * 110} y={170} width={80} height={26} fill="#fff0c8" /><rect x={838 + i * 110} y={478} width={80} height={22} fill="#fff0c8" /><rect x={888 + i * 110} y={196} width={18} height={282} fill="#00000018" /></g>)}</g>;
  if (k === 2) return <g>{[210, 380].map((x) => <path key={x} d={`M${x} 400V230a55 75 0 0 1 110 0V400Z`} fill="#26324f" stroke="#a695b8" strokeWidth={12} />)}<circle cx={265} cy={240} r={16} fill="#f4f0d2" />{[880, 1080].map((x, i) => <g key={x}><path d={`M${x - 12} 330h24l-6 90h-12Z`} fill="#4a3322" /><path d={`M${x} ${236 - 14 * wave(t, 6, i * 0.3)}C${x + 34} 290 ${x + 20} 334 ${x} 334S${x - 34} 290 ${x} ${236 - 14 * wave(t, 6, i * 0.3)}`} fill="#ffb347" /><path d={`M${x} 280Q${x + 16} 312 ${x} 330Q${x - 16} 312 ${x} 280`} fill="#fff1b8" /></g>)}<path d="M930 500V330h100V500Z" fill="#c33f4f" /><path d="M930 500V330h100V500l-50-36Z" fill="#e2586a" /></g>;
  if (k === 3) return <g><Gear x={290} y={270} r={100} a={t * 360} f="#d9914f" /><Gear x={468} y={380} r={74} a={-t * 360 - 14} f="#b56b3a" /><rect x={860} y={260} width={130} height={240} fill="#4b2419" /><rect x={885} y={300} width={80} height={60} rx={8} fill="#ffb14d" opacity={0.75 + 0.25 * wave(t, 8)} /><rect x={1030} y={200 + 60 * wave(t, 4)} width={90} height={60} fill="#e6c08e" /><rect x={1066} y={230 + 60 * wave(t, 4)} width={18} height={280} fill="#d2d2d2" /><rect x={1020} y={430} width={110} height={70} fill="#4b2419" /></g>;
  return <g>{rg(4, (i) => <g key={i}><rect x={180 + i * 98} y={180} width={84} height={320} rx={8} fill="#0a1430" />{rg(9, (j) => <g key={j}><rect x={192 + i * 98} y={196 + j * 33} width={60} height={20} rx={4} fill="#22407a" /><circle cx={242 + i * 98} cy={206 + j * 33} r={5} fill="#5df2d6" opacity={0.35 + 0.65 * (0.5 + 0.5 * wave(t, 1 + ((i * 3 + j) % 4), i * 0.3 + j * 0.17))} /></g>)}</g>)}<circle cx={985} cy={330} r={170} fill="url(#og)" /><circle cx={985} cy={330} r={72} fill="url(#or)" />{rg(3, (i) => <ellipse key={i} cx={985} cy={330} rx={130} ry={42} fill="none" stroke="#8ff5ff" strokeWidth={4} transform={`rotate(${i * 60 + t * 180} 985 330)`} />)}<path d="M930 500l20-60h70l20 60Z" fill="#33548f" /></g>;
};
/** lif kaca melintasi tingkat zaman berlainan: tingkat bergulir, lif terapung. */
export const Z0801EraElevator: React.FC = () => {
  const t = useT();
  const y0 = t * 5 * FH, by = 8 * wave(t, 3);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#f7ead2'], [1, '#e9c9a4']]} /><LG id="sh" h s={[[0, '#14161f'], [0.5, '#2a2e3d'], [1, '#14161f']]} /><RG id="og" s={[[0, '#5ff', 0.55], [1, '#5ff', 0]]} /><RG id="or" c={[0.38, 0.35, 0.7]} s={[[0, '#fff'], [0.4, '#8ff5ff'], [1, '#1d78c8']]} /><LG id="lt" s={[[0, '#fff3c0', 0.55], [1, '#fff3c0', 0]]} /><clipPath id="cp"><rect x={XL} width={XR - XL} height={H} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {rg(5, (i) => <circle key={i} cx={1480} cy={560} r={720 - i * 130} fill="#fff" opacity={0.06} />)}
        <rect x={XR} width={46} height={H} fill="#c79b6d" /><rect x={XL + 30} y={0} width={XR - XL + 60} height={H} fill="#00000022" />
        <g clipPath="url(#cp)">
          {rg(8, (i) => { const k = ((4 - i) % 5 + 5) % 5, y = ((i * FH + y0) % (5 * FH)) - FH; return y > H || i > 4 ? null : <g key={i} transform={`translate(0 ${y})`}><rect x={XL} width={XR - XL} height={FH} fill={WALL[k]} /><rect x={XL} width={XR - XL} height={150} fill="url(#lt)" opacity={0.35} /><Room k={k} t={t} /><rect x={XL} y={498} width={XR - XL} height={42} fill={FL[k]} /><rect x={XL} y={498} width={XR - XL} height={7} fill="#fff" opacity={0.3} /></g>; })}
          <rect x={SX} width={SW} height={H} fill="url(#sh)" opacity={0.93} />
          {rg(13, (i) => <rect key={i} x={SX} y={((i * 90 + y0) % 1170) - 90} width={SW} height={5} fill="#4a5068" />)}
          <path d={`M${SX + 70} 0V330M${SX + 120} 0V330`} stroke="#aab" strokeWidth={4} />
          <g transform={`translate(0 ${by})`}><rect x={SX + 10} y={330} width={SW - 20} height={280} rx={18} fill="#fff6cf" opacity={0.28} /><rect x={SX + 4} y={312} width={SW - 8} height={34} rx={10} fill="#e8a33c" /><rect x={SX + 4} y={596} width={SW - 8} height={34} rx={10} fill="#e8a33c" /><rect x={SX + 10} y={346} width={SW - 20} height={250} fill="none" stroke="#ffe7a8" strokeWidth={6} /><circle cx={SX + 95} cy={500} r={90} fill="url(#og)" /><circle cx={SX + 95} cy={500 + 6 * wave(t, 5)} r={34} fill="url(#or)" /><path d={`M${SX + 30} 360L${SX + 70} 360L${SX + 34} 560Z`} fill="#fff" opacity={0.28} /></g>
        </g>
        <rect x={XL - 26} width={30} height={H} fill="#e3bd8e" /><rect x={XR - 4} width={14} height={H} fill="#f0d3ab" />
      </svg>
    </AbsoluteFill>
  );
};
