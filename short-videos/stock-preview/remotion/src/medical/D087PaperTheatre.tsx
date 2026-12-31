import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Teater kertas bilik bedah: enam lapisan dalam, lampu berayun menyuluh meja, pancaran berubah. */
export const D087PaperTheatre: React.FC = () => {
  const t = useT(), T = ['#d9f7ee', '#a6e3d4', '#6fc7b8', '#3fa39a', '#23797a', '#12525a', '#0a363f'], sw = 7 * wave(t, 1), px = (k: number) => 16 * k * wave(t, 1, 0.25);
  const fr = (i: number) => { const x = 120 + i * 118, y = 60 + i * 74, w = W - 2 * x, h = 900 - i * 74; let d = `M-60 -60H1980V1140H-60ZM${x} ${H + 40}V${y + 70}`; const n = 9 - i; for (let k = 0; k < n; k++) { const s = w / n; d += `Q${x + k * s + s / 2} ${y - 36 + (k % 2) * 34 + 20} ${x + (k + 1) * s} ${y + 70}`; } return d + `V${H + 40}Z`; };
  const Ly: React.FC<{i: number; children?: React.ReactNode}> = ({i, children}) => <g transform={`translate(${px((5 - i) * 0.3)} 0)`}><path d={fr(i)} fillRule="evenodd" fill="#04262c" opacity={0.2} transform="translate(0 16)" /><path d={fr(i)} fillRule="evenodd" fill="#04262c" opacity={0.16} transform="translate(0 8)" /><path d={fr(i)} fillRule="evenodd" fill={T[i <= 5 ? 6 - i : 0]} />{children}</g>;
  const Sh: React.FC<{d: string; c: string; o?: number}> = ({d, c, o = 9}) => <g><path d={d} fill="#04262c" opacity={0.22} transform={`translate(${o * 0.6} ${o})`} /><path d={d} fill={c} /></g>;
  return (
    <Sv bg="#e6fbf4">
      <defs><R id="gw" cx={0.5} cy={0.42} r={0.6} s="0 #fffdf0, .4 #e9fcf3, 1 #b9ead9" /><G id="bm" v s="0 #fff6c4 .95, 1 #fff6c4 .1" /></defs>
      <rect width={W} height={H} fill="url(#gw)" />{[360, 280, 200].map((r, i) => <circle key={r} cx={960} cy={560} r={r + 10 * wave(t, 2, i / 4)} fill="#fff8d5" opacity={0.35} />)}
      <Ly i={5} /><Ly i={4}><Sh c="#3fa39a" d="M640 1000V640H760V1000ZM660 660V740H740V660Z" /><Sh c="#a6e3d4" d="M1190 1000V600H1300V1000Z" /><rect x={1206} y={620} width={78} height={62} fill="#12525a" /><path d={`M1210 654h16l8 -20l12 36l8 -22l8 6h20`} pathLength={1} stroke="#fff6c4" strokeWidth={5} fill="none" strokeDasharray=".5 .5" strokeDashoffset={-t * 6} />{N(4).map((i) => <circle key={i} cx={1225 + (i % 2) * 40} cy={724 + Math.floor(i / 2) * 40} r={11} fill={['#ff9f7a', '#fff6c4', '#23797a', '#fff'][i]} />)}</Ly>
      <Ly i={3} />
      <g transform={`translate(0 74) rotate(${sw} 960 -80)`}><path d="M948 -180H972V210H948Z" fill="#12525a" /><path d={`M830 330L590 830H1330L1090 330Z`} fill="url(#bm)" opacity={0.75 + 0.12 * wave(t, 2)} /><Sh c="#fffdf2" o={13} d="M780 330Q790 210 960 204Q1130 210 1140 330Q960 366 780 330Z" /><path d="M780 330Q960 366 1140 330Q1130 352 960 372Q790 352 780 330Z" fill="#ffe08a" />{N(5).map((i) => <circle key={i} cx={850 + i * 55} cy={300 - Math.abs(i - 2) * -6} r={17} fill="#ffe9a8" stroke="#6fc7b8" strokeWidth={5} />)}</g>
      <g transform={`translate(${px(0.5)} 0)`}><Sh c="#0a363f" o={14} d="M910 1000V860H1010V1000ZM830 1000H1090V1040H830Z" /><Sh c="#fff" o={12} d="M610 850Q610 800 660 800H1260Q1310 800 1310 850V868H610Z" /><Sh c="#3fa39a" d="M760 806Q880 730 1010 760Q1140 740 1250 806Z" /><Sh c="#a6e3d4" d="M790 808Q900 760 1010 782Q1120 768 1210 808Z" /><Sh c="#d9f7ee" d="M640 802Q640 752 700 752Q756 752 756 802Z" /><path d={plus(1010, 834, 19)} fill="#23797a" /></g>
      <Ly i={2}><g transform={`translate(${470} 0)`}><Sh c="#0f5f66" d="M-6 1100V430H6V1100ZM-44 424H44V438H-44Z" /><g transform={`translate(-30 436) rotate(${3 * wave(t, 2)})`}><Sh c="#d9f7ee" d="M-24 0H24V80Q0 112 -24 80Z" /><path d="M-22 42H22V80Q0 108 -22 80Z" fill="#6fc7b8" /></g></g></Ly>
      <Ly i={1}><Sh c="#1c6a70" d="M1390 1100V760H1570V1100ZM1376 740H1584V766H1376Z" />{[0, 1, 2].map((i) => <Sh key={i} o={5} c={['#ff9f7a', '#fff6c4', '#d9f7ee'][i]} d={`M${1406 + i * 54} 740V${690 - (i % 2) * 24}H${1440 + i * 54}V740Z`} />)}</Ly>
      <Ly i={0} />{L(18, 5, (r, i) => { const p = mod(r() + t * (1 + (i % 2))), x = 620 + r() * 700; return <path key={i} transform={`translate(${x + 40 * wave(t, 1, r())} ${860 - p * 560}) rotate(${p * 360})`} d={plus(0, 0, 8 + r() * 9)} fill={i % 3 ? '#fff' : '#ff9f7a'} opacity={0.85 * Math.sin(Math.PI * p)} />; })}
    </Sv>
  );
};
