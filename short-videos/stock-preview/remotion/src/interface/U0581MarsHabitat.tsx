// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** habitat data di dataran merah | debu berpusar, antena berputar | Marikh | depan | flat tekstur | karat, pic | atas */
export const U0581MarsHabitat: React.FC = () => {
  const t = useT();
  const dune = (y, a, n, p, c, k) => <path key={k} d={`M0 1090V${y}` + A(61, (i) => `L${i * 32} ${(y + a * Math.sin(TAU * i / 60 * n + p) + a * 0.4 * Math.sin(TAU * i / 60 * n * 2.3 + p * 2)).toFixed(1)}`).join('') + 'V1090Z'} fill={c} />;
  const dome = (x, y, r, k) => <g key={k} transform={`translate(${x} ${y})`}><ellipse cx={r * 0.25} cy={8} rx={r * 1.3} ry={r * 0.13} fill="#6f2413" opacity={0.35} /><path d={`M${-r} 0A${r} ${r * 0.86} 0 0 1 ${r} 0Z`} fill="#fbe9d8" /><path d={`M${r * 0.2} ${-r * 0.84}A${r} ${r * 0.86} 0 0 1 ${r} 0H${r * 0.42}Q${r * 0.5} ${-r * 0.5} ${r * 0.2} ${-r * 0.84}Z`} fill="#e3b99a" />{[-0.58, -0.2, 0.18, 0.56].map((q, i) => <rect key={i} x={q * r - r * 0.11} y={-r * (0.5 - Math.abs(q) * 0.2)} width={r * 0.24} height={r * 0.22} rx={r * 0.06} fill="#4a1f1a" />)}{[-0.58, -0.2, 0.18, 0.56].map((q, i) => <rect key={`w${i}`} x={q * r - r * 0.08} y={-r * (0.47 - Math.abs(q) * 0.2)} width={r * 0.18} height={r * 0.16} rx={r * 0.04} fill="#ffd27a" opacity={0.45 + 0.55 * wave(t, 2, i * 0.23 + k * 0.1)} />)}<path d={`M${-r - 14} 0H${r + 14}V16H${-r - 14}Z`} fill="#a64526" />{A(7, (i) => <rect key={i} x={-r * 0.9 + i * r * 0.28} y={-r * 0.17} width={r * 0.17} height={r * 0.06} fill="#c9633c" />)}</g>;
  const az = Math.cos(TAU * t);
  return (
    <AbsoluteFill style={{background: '#e8a27a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="sk" c="#c9694a,#e59a72,#f8d3ac" /><pattern id="tx" width="140" height="140" patternUnits="userSpaceOnUse">{A(40, (i) => <circle key={i} cx={(i * 47) % 140} cy={(i * 83) % 140} r={1.5 + (i % 3)} fill={i % 2 ? '#fff' : '#5f1f10'} opacity={0.11} />)}</pattern><LG id="ds" h c="#ffe3c400,#ffe3c4cc,#ffe3c400" /></defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={430} cy={250} r={64} fill="#fff1dc" /><circle cx={430} cy={250} r={110} fill="#fff1dc" opacity={0.25} /><circle cx={720} cy={150} r={22} fill="#f2c49c" /><circle cx={726} cy={146} r={6} fill="#d99a72" />
        <path d="M0 620L160 520L280 560L460 440H640L760 560L940 590L1120 470L1300 450L1420 560L1640 500L1920 600V800H0Z" fill="#c26a48" /><path d="M460 440H640L760 560L690 540L640 480H500L430 560L340 520Z" fill="#d98560" />{dune(660, 26, 2, 0.5, '#b4502f', 1)}
        {A(7, (i) => { const u = fr(i * 0.143 + t), r = mulberry32(i + 4); return <ellipse key={i} cx={-500 + u * 2920} cy={560 + i * 40 + 20 * Math.sin(u * 9 + i)} rx={420} ry={20 + r() * 26} fill="url(#ds)" opacity={0.55} />; })}{dune(760, 22, 3, 2, '#9c3f22', 2)}
        {dome(1560, 800, 120, 1)}<path d="M1100 806h400v-40h-400Z" fill="#e3b99a" /><path d="M1100 766h400v12h-400Z" fill="#fbe9d8" />{dome(1060, 812, 180, 2)}{dome(1740, 850, 84, 3)}
        <g transform="translate(1370 760)"><path d="M-60 50L-10 -130H10L60 50M-44 0H44M-30 -56H30" stroke="#4a1f1a" strokeWidth={11} fill="none" strokeLinecap="round" /><g transform="translate(0 -150)"><g transform={`scale(${0.25 + 0.75 * Math.abs(az) } 1) scale(${az < 0 ? -1 : 1} 1)`}><path d="M-34 -96Q70 -60 52 92Q-60 40 -34 -96Z" fill="#a64526" /><path d="M-34 -96Q-10 20 52 92Q100 -20 -34 -96Z" fill="#fbe9d8" /><path d="M20 -10L96 -48" stroke="#4a1f1a" strokeWidth={7} /><circle cx={98} cy={-49} r={11} fill="#ffd27a" /></g></g></g>
        <g transform={`translate(${470 + 90 * wave(t, 1)} 880)`}><ellipse cx={10} cy={42} rx={120} ry={10} fill="#5f1f10" opacity={0.4} /><path d="M-84 -30H84L96 4H-96Z" fill="#fbe9d8" /><path d="M-96 4H96V14H-96Z" fill="#c9633c" />{[-70, 0, 70].map((x) => <g key={x}><circle cx={x} cy={22} r={23} fill="#4a1f1a" /><path d="M-15 0H15M0 -15V15" stroke="#e3b99a" strokeWidth={5} transform={`translate(${x} 22) rotate(${224 * wave(t, 1)})`} /></g>)}<path d="M40 -30V-82" stroke="#4a1f1a" strokeWidth={8} /><rect x={20} y={-104} width={46} height={26} rx={6} fill="#a64526" /><circle cx={56} cy={-91} r={7} fill="#ffd27a" /><path d="M-76 -34L-10 -48V-32H-76Z" fill="#54405f" /></g>
        {dune(930, 20, 2, 4, '#7f2f18', 3)}{A(12, (i) => { const r = mulberry32(i + 60); return <path key={i} d={`M${r() * W} ${960 + r() * 90}q${14 + r() * 20} -34 ${50 + r() * 20} 0Z`} fill="#5f1f10" />; })}{A(46, (i) => { const r = mulberry32(i + 90), u = fr(r() + t * (1 + (i % 3))); return <circle key={i} cx={-20 + u * 1960} cy={420 + r() * 620 + 24 * Math.sin(u * 12 + i)} r={2 + r() * 5} fill="#ffe3c4" opacity={0.65 * Math.sin(Math.PI * u)} />; })}<rect width={W} height={H} fill="url(#tx)" />
      </svg>
    </AbsoluteFill>
  );
};
