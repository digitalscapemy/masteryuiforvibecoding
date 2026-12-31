import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Barisan tabung babi plastisin melangkah ke pintu bank yang tertutup, dua tempat setiap loop. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const Pig: React.FC<{t: number; ph: number; c: string; d: string; walk: number}> = ({t, ph, c, d, walk}) => {
  const st = (k: number) => Math.max(0, Math.sin(TAU * (t * 4 + k))) * 26 * walk, sw = (k: number) => Math.cos(TAU * (t * 4 + k)) * 16 * walk, b = Math.abs(Math.sin(TAU * t * 4)) * -9 * walk + wave(t, 2, ph) * 3 * (1 - walk);
  return <g>
    <ellipse cy={6} rx={128} ry={17} fill="#5a7a8a" opacity={0.3} />
    {[[-58, 0.5, d], [42, 0, d]].map(([x, k, f]) => <path key={x} transform={`translate(${+x + sw(+k)} ${-st(+k)})`} d="M-19 -52H19L17 0Q0 8 -17 0Z" fill={String(f)} />)}
    <g transform={`translate(0 ${b})`}>
      <path d={`M-112 -116q-34 -8 -30 -34t24 -8t-8 26t-20 ${wave(t, 4, ph) * 8}`} stroke={d} strokeWidth={11} fill="none" strokeLinecap="round" />
      <path d="M-122 -104C-126 -178 -60 -204 6 -202C78 -200 126 -160 122 -100C118 -46 70 -28 0 -28C-72 -28 -118 -46 -122 -104Z" fill={c} />
      <path d="M-116 -84C-100 -44 -60 -36 0 -36C70 -36 108 -54 119 -92C118 -46 70 -28 0 -28C-66 -28 -106 -42 -116 -84Z" fill={d} opacity={0.75} /><ellipse cx={-36} cy={-172} rx={48} ry={13} transform="rotate(-12 -36 -172)" fill="#fff" opacity={0.4} />
      <rect x={-34} y={-207} width={62} height={12} rx={6} fill="#7a3d52" />
      <path d="M52 -190Q60 -236 96 -222Q104 -196 84 -172Z" fill={d} /><path d="M62 -190Q68 -218 90 -212Q94 -196 82 -180Z" fill={c} />
      <ellipse cx={122} cy={-112} rx={23} ry={31} fill={d} /><ellipse cx={128} cy={-112} rx={17} ry={25} fill={c} /><ellipse cx={126} cy={-119} rx={4} ry={7} fill="#7a3d52" /><ellipse cx={134} cy={-104} rx={4} ry={7} fill="#7a3d52" />
      <circle cx={82} cy={-140} r={10} fill="#3a2433" transform={`translate(0 ${-140 * (1 - (Math.exp(-(((fr(t * 1 + ph) - 0.5) / 0.018) ** 2)) > 0.5 ? 0.15 : 1))}) scale(1 ${Math.exp(-(((fr(t * 1 + ph) - 0.5) / 0.018) ** 2)) > 0.5 ? 0.15 : 1})`} /><circle cx={85} cy={-144} r={3.4} fill="#fff" />
      <ellipse cx={64} cy={-104} rx={17} ry={11} fill="#ff8fa6" opacity={0.6} />
    </g>
    {[[-84, 0, c], [70, 0.5, c]].map(([x, k, f]) => <path key={x} transform={`translate(${+x + sw(+k)} ${-st(+k)})`} d="M-22 -58H22L19 2Q0 12 -19 2Z" fill={String(f)} />)}
  </g>;
};
const PC = [['#ffb3bf', '#e98a9c'], ['#ffd3a1', '#e9ab70'], ['#c9b6f2', '#a48fd6'], ['#a9e0cf', '#79bda8'], ['#ffe08f', '#e2b95a']];
const FP = many(5, 60, (r) => ({x: r() * W, y: r() * H, s: 18 + r() * 40, a: r() * 360, o: r() * 0.12}));

export const W209PiggyQueue: React.FC = () => {
  const t = useT();
  const q = ss(0.3, 0.78, t), walk = ss(0.27, 0.34, t) - ss(0.74, 0.81, t);
  return (
    <AbsoluteFill style={{background: '#bfe6da'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('bg', 1, '#c9efe3', '#9fd6cb')}{L('wl', 0, '#fff4e2', '#f0d9bd')}{L('dr', 0, '#e0846a', '#c4654f')}{G('sh', '#4c7a80 0 .35', '#4c7a80 1 0')}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {FP.map((f, i) => <path key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.a})`} d={`M${-f.s} 0q${f.s} ${-f.s * 0.6} ${f.s * 2} 0`} stroke={i % 2 ? '#fff' : '#3f8f88'} strokeWidth={7} fill="none" opacity={f.o} strokeLinecap="round" />)}
        {[[250, 230, 1], [760, 150, 0.75]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.4) * 24} ${y}) scale(${s})`}><path d="M-130 40C-180 40 -176 -26 -120 -22C-110 -84 -20 -92 2 -46C40 -80 110 -50 100 -8C150 -10 150 40 104 40Z" fill="#fff" /><path d="M-130 40C-160 40 -168 14 -158 0C-120 26 60 26 140 8C140 30 128 40 104 40Z" fill="#cfe9ef" /></g>)}
        <path d="M0 868C400 850 1200 846 1920 860V1080H0Z" fill="#f7c9a8" /><path d="M0 868C400 850 1200 846 1920 860V892C1200 880 400 884 0 900Z" fill="#ffdfc4" /><path d="M0 1010C500 990 1400 1000 1920 994V1080H0Z" fill="#eab08c" />
        <g transform="translate(1380 866) scale(1.12)">
          <ellipse cx={0} cy={6} rx={330} ry={26} fill="url(#sh)" /><path d="M-284 0Q-290 -20 -270 -26H270Q290 -20 284 0Z" fill="#e8c4a0" /><path d="M-258 -24Q-262 -44 -244 -48H244Q262 -44 258 -24Z" fill="#f7dcc0" />
          <path d="M-230 -46V-420Q-228 -432 -216 -432H216Q228 -432 230 -420V-46Z" fill="url(#wl)" />
          <path d="M-74 -46V-262Q-72 -300 0 -302Q72 -300 74 -262V-46Z" fill="url(#dr)" /><path d="M0 -300V-46" stroke="#a34d3b" strokeWidth={7} /><circle cx={-18} cy={-160} r={9} fill="#ffe08f" /><circle cx={18} cy={-160} r={9} fill="#ffe08f" />
          <g transform={`translate(0 -196) rotate(${wave(t, 2) * 3})`}><rect x={-58} y={-30} width={116} height={62} rx={16} fill="#7a3d52" /><rect x={-36} y={-7} width={72} height={15} rx={7} fill="#ffb3bf" /></g>
          {[-198, -124, 92, 166].map((x) => <g key={x}><rect x={x} y={-420} width={34} height={374} rx={15} fill="#fffaf0" /><rect x={x + 22} y={-414} width={11} height={362} rx={5} fill="#dfc2a2" opacity={0.7} /></g>)}
          <rect x={-256} y={-468} width={512} height={46} rx={18} fill="#fffaf0" /><rect x={-250} y={-440} width={500} height={16} rx={8} fill="#dfc2a2" opacity={0.7} />
          <path d="M-262 -472Q-270 -486 -250 -494L-16 -606Q0 -612 16 -606L250 -494Q270 -486 262 -472Z" fill="#f0987d" /><path d="M-170 -488L0 -568L170 -488Z" fill="#ffc2a6" /><circle cy={-516} r={24} fill="#ffe08f" /><circle cy={-516} r={13} fill="#e2b95a" />
        </g>
        {seq(11).map((i) => { const j = i - 2; return <g key={i} transform={`translate(${j * 262 + q * 524} 950)`}><Pig t={t} ph={i % 2 ? 0.3 : 0.75} c={PC[i % 2 ? 0 : 3][0]} d={PC[i % 2 ? 0 : 3][1]} walk={walk} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
