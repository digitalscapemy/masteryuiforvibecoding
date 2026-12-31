import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Papercut ladang angin tepi laut: bilah kertas berputar, awan berlapis lalu, satu turbin merah berputar terbalik. */
const P: React.FC<{d: string; c: string; dx?: number; dy?: number; tr?: string}> = ({d, c, dx = 5, dy = 9, tr}) => <g transform={tr}><path d={d} fill="#123a55" opacity={0.12} transform={`translate(${dx * 2} ${dy * 2})`} /><path d={d} fill="#123a55" opacity={0.2} transform={`translate(${dx} ${dy})`} /><path d={d} fill={c} /></g>;
const BLADE = 'M-9 0C-20 -40 -15 -130 -3 -250L4 -250C12 -150 12 -60 9 0Z';
const CLOUD = 'M-190 34C-226 34 -230 -14 -190 -18C-186 -64 -120 -76 -92 -44C-70 -100 26 -104 44 -48C80 -80 150 -58 144 -16C196 -20 210 34 168 34Z';
const Turb: React.FC<{x: number; y: number; s: number; r: number; c: string; hub: string}> = ({x, y, s, r, c, hub}) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <P c={c} d="M-8 0L-17 470H17L8 0Z" /><P c={hub} d="M-20 -17H34Q46 -17 46 0T34 17H-20Z" />
  {/* bayang mengikut arah cahaya, bukan putaran */}
  <g transform={`translate(8 14) rotate(${r})`} opacity={0.2}>{[0, 120, 240].map((a) => <path key={a} d={BLADE} fill="#123a55" transform={`rotate(${a})`} />)}</g>
  <g transform={`rotate(${r})`}>{[0, 120, 240].map((a) => <g key={a} transform={`rotate(${a})`}><path d={BLADE} fill={c} /><path d="M-9 0C-20 -40 -15 -130 -3 -250L-1 -250C-6 -130 -6 -50 0 0Z" fill="#123a55" opacity={0.1} /></g>)}</g>
  <circle r={19} cx={2} cy={4} fill="#123a55" opacity={0.25} /><circle r={18} fill={hub} /><circle r={7} fill="#fff" /></g>;
const hill = (y: number, a: number, p: number, k: number) => `M-40 1120V${y}${Array.from({length: 21}, (_, i) => `L${-40 + i * 100} ${(y + a * Math.sin(i * k + p) + a * 0.4 * Math.sin(i * k * 2.3 + p)).toFixed(1)}`).join('')}V1120Z`;
const wavep = (y: number, off: number) => { let d = `M-160 1120V${y}`; for (let x = -160 + (off % 120); x < 2080; x += 120) d += `Q${x + 30} ${y - 26} ${x + 60} ${y}T${x + 120} ${y}`; return `${d}V1120Z`; };

export const Y356TurbineShadow: React.FC = () => {
  const t = useT(), pul = 0.5 + 0.5 * wave(t, 4);
  return (
    <AbsoluteFill style={{background: '#cfeaf6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#bfe4f3" />{[620, 500, 380, 260].map((r, i) => <P key={r} c={['#cdeaf5', '#dcf1f8', '#ecf8fb', '#fff6dd'][i]} dx={0} dy={4} d={`M${480 - r} 330A${r} ${r} 0 1 1 ${480 + r} 330A${r} ${r} 0 1 1 ${480 - r} 330Z`} tr={`rotate(${wave(t, 1, i * 0.1) * 2} 480 330)`} />)}<P c="#ffd98a" d="M330 330A150 150 0 1 1 630 330A150 150 0 1 1 330 330Z" />
        {[[140, 170, 0.95, 1], [900, 110, 0.7, 1], [1500, 210, 1.15, 1]].map(([x, y, s], i) => { const X = (((x as number) + t * 2400) % 2400) - 240; return <P key={i} c={i % 2 ? '#fff' : '#f7fcfe'} d={CLOUD} dy={12} tr={`translate(${X} ${y}) scale(${s})`} />; })}
        <P c="#9fcfd8" dy={7} d={hill(690, 50, 0.4, 0.5)} /><Turb x={300} y={470} s={0.5} r={t * 360 * 3 + 20} c="#f2fafc" hub="#cfe3ea" /><Turb x={1740} y={450} s={0.52} r={t * 360 * 3 + 80} c="#f2fafc" hub="#cfe3ea" /><Turb x={760} y={500} s={0.42} r={t * 360 * 4 + 50} c="#f2fafc" hub="#cfe3ea" />
        <P c="#7fbcb5" dy={8} d={hill(770, 44, 2, 0.42)} />
        <Turb x={560} y={430} s={0.86} r={t * 360 * 2 + 10} c="#ffffff" hub="#d8e6ec" />
        {/* turbin merah: terbalik dan laju, dengan cincin amaran */}
        {[0, 1, 2].map((i) => { const k = (t * 3 + i / 3) % 1; return <circle key={i} cx={1330} cy={400} r={70 + k * 270} fill="none" stroke="#ef5a4c" strokeWidth={17 * (1 - k) + 2} opacity={Math.sin(Math.PI * k) * 0.75} />; })}
        <Turb x={1330} y={400} s={1} r={-t * 360 * 6} c="#ef5a4c" hub="#b83329" />
        <P c="#5da394" dy={9} d={hill(860, 36, 4, 0.47)} />
        {Array.from({length: 13}, (_, i) => { const x = 40 + i * 152 + ((i * 53) % 60), y = 862 + ((i * 31) % 26); return <g key={i} transform={`translate(${x} ${y}) rotate(${2 * wave(t, 2, i * 0.13)})`}><P c={i % 2 ? '#3f8577' : '#4d9685'} dx={3} dy={5} d="M0 -96C30 -60 34 -22 0 0C-34 -22 -30 -60 0 -96Z" /></g>; })}
        {/* rumah kecil */}
        <P c="#fff6dd" d="M900 900V832L960 786L1020 832V900Z" /><P c="#ef5a4c" d="M884 838L960 776L1036 838L1024 852L960 800L896 852Z" /><path d="M942 900V856H978V900Z" fill="#7fbcb5" /><circle cx={960} cy={830} r={10} fill="#ffd98a" opacity={0.5 + 0.5 * pul} />
        <P c="#3a93b5" dy={-6} dx={0} d={wavep(944, t * 120 * 3)} /><P c="#2b7ea3" dy={-6} dx={0} d={wavep(990, 60 - t * 120 * 2 + 240)} /><P c="#1f688c" dy={-6} dx={0} d={wavep(1036, t * 120 * 4)} />
        <g transform={`translate(${430 + 14 * wave(t, 1)} ${948 + 6 * wave(t, 3)}) rotate(${4 * wave(t, 3, 0.2)})`}><P c="#fff" d="M4 -92L60 -14H4Z" /><P c="#ffd98a" d="M-4 -76L-44 -14H-4Z" /><P c="#ef5a4c" d="M-60 -4H70L46 26H-42Z" /></g>
      </svg>
    </AbsoluteFill>
  );
};
