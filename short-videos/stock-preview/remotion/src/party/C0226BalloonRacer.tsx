import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

/** kereta mainan berkuasa belon | roda berputar, belon menghembus | trek kadbod | sisi | claymation-look | hijau limau, ungu | atas */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const md = (v: number) => ((v % 1) + 1) % 1;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; s: (string | number)[][]; c?: number[]; u?: boolean}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
/** Bayang sentuh. */
const Sh: React.FC<{x: number; y: number; r: number; k?: number; o?: number; c?: string}> = ({x, y, r, k = 0.16, o = 0.35, c = '#000000'}) => <g opacity={o}><radialGradient id={'sh' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.5" stopColor={c} stopOpacity={0.6} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={r * k} fill={`url(#sh${c.slice(1)})`} /></g>;
/** Laluan tebal berlorek seperti tiub belon berkilat. */
const Tube: React.FC<{d: string; w: number; c: string; hi?: number}> = ({d, w, c, hi = 0.75}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={mix(c, '#200818', 0.34)} strokeWidth={w} /><path d={d} stroke={mix(c, '#200818', 0.12)} strokeWidth={w * 0.88} transform={`translate(${-w * 0.03} ${-w * 0.04})`} /><path d={d} stroke={c} strokeWidth={w * 0.72} transform={`translate(${-w * 0.06} ${-w * 0.08})`} /><path d={d} stroke={mix(c, '#ffffff', 0.25)} strokeWidth={w * 0.46} transform={`translate(${-w * 0.1} ${-w * 0.14})`} /><path d={d} stroke="#ffffff" strokeOpacity={hi} strokeWidth={w * 0.1} transform={`translate(${-w * 0.16} ${-w * 0.24})`} /></g>;
const Clay: React.FC<{d: string; c: string}> = ({d, c}) => <g><path d={d} fill={mix(c, '#2a0a3a', 0.35)} transform="translate(5 8)" /><path d={d} fill={c} /><path d={d} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={7} transform="translate(5 7) scale(0.985)" /></g>;

export const C0226BalloonRacer: React.FC = () => {
  const t = useT();
const sc = -md(t * 4) * 480, puff = 0.5 + 0.5 * wave(t, 4), bob = wave(t, 8) * 4, r = 1 + 0.05 * puff, a = t * 360 * 6;
  return <AbsoluteFill><Svg>
    <defs><Lg id="bg" s={[[0, '#b59bf2'], [0.7, '#d9c8ff'], [1, '#eadfff']]} /><Rg id="bl" c={[0.35, 0.28, 0.85]} s={[[0, '#f3ffb0'], [0.35, '#b6ec3c'], [0.8, '#6fb51d'], [1, '#3d7a12']]} /></defs><rect width={W} height={H} fill="url(#bg)" />
    <g transform={`translate(${-md(t) * 640} 0)`}>{Array.from({length: 5}, (_, i) => <g key={i} transform={`translate(${i * 640} 0)`}><Clay d="M40 790Q60 560 220 590Q330 470 430 620Q560 610 580 790Z" c="#9c7fe6" /><Clay d="M300 250Q300 210 350 214Q370 170 420 190Q470 180 474 226Q510 232 504 262Q400 282 300 250Z" c="#f6f0ff" /></g>)}</g>
    <rect y={780} width={W} height={300} fill="#c99a62" /><rect y={780} width={W} height={18} fill="#e7bf8a" /><g transform={`translate(${sc} 0)`}>{Array.from({length: 6}, (_, i) => <g key={i} transform={`translate(${i * 480} 0)`}><path d="M0 800V1080M240 800V1080" stroke="#a97a45" strokeWidth={4} opacity={0.6} /><rect x={60} y={918} width={250} height={22} rx={11} fill="#fff6e6" /><Clay d="M390 770L360 690H376L392 742L400 680H416L410 744L434 700H448L420 770Z" c="#4fb06a" />{[0, 1, 2, 3, 4, 5].map((j) => <path key={j} d={`M${j * 80} 1020v60`} stroke="#8f6233" strokeWidth={10} opacity={0.4} />)}</g>)}</g>
    <Sh x={1120} y={906} r={440} k={0.09} o={0.5} c="#4a2a10" />
    {Array.from({length: 7}, (_, i) => { const q = md(i / 7 + t * 4); return <circle key={i} cx={690 - q * 420} cy={650 + Math.sin(i * 2) * 46 * q - q * 30} r={14 + q * 44} fill="#fff" opacity={(1 - q) * 0.75} />; })}
    <g transform={`translate(1120 ${bob})`}>
      <g transform={`translate(-120 570) scale(${r} ${2 - r})`}><path d="M-250 62L-226 34H-196V86H-226Z" fill="#3d7a12" /><path d="M-206 50C-170 -60 -60 -150 70 -146C190 -140 250 -60 236 24C222 110 110 156 -10 150C-110 144 -180 110 -206 66Z" fill="url(#bl)" /><path d="M-20 -106C60 -130 150 -110 182 -50C130 -84 60 -90 -14 -78Q-36 -90 -20 -106Z" fill="#fff" opacity={0.75} /></g>
      <Tube d="M-420 640L-300 650Q-230 656 -210 724" w={30} c="#ff8b5e" />
      <Clay d="M-330 742Q-330 706 -290 706H60L130 640H230L270 706Q360 716 368 780Q370 830 330 830H-300Q-330 830 -330 800Z" c="#7a45d8" /><Clay d="M120 700L152 660H218L240 700Z" c="#bfeaff" /><Clay d="M-290 750H300V782H-290Z" c="#ffd24a" /><circle cx={346} cy={772} r={19} fill="#fff6c4" />
      {[-210, 240].map((x, i) => <g key={i} transform={`translate(${x} 830) rotate(${a})`}><circle cx={0} cy={0} r={84} fill="#2f1c55" /><circle r={74} fill="#45307a" /><circle r={42} fill="#ff8b5e" />{[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={Math.cos(j * 1.257) * 25} cy={Math.sin(j * 1.257) * 25} r={8} fill="#fff2d8" />)}<circle r={9} fill="#fff2d8" />{Array.from({length: 12}, (_, j) => <rect key={j} x={-5} y={-83} width={10} height={14} rx={4} fill="#1f1140" transform={`rotate(${j * 30})`} />)}</g>)}
    </g>
  </Svg></AbsoluteFill>;
};
