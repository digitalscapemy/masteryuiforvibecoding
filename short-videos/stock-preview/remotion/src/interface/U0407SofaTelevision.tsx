// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** TV ruang tamu dengan jalur poster menatal | poster meluncur, fokus membesar | ruang tamu | depan | flat vektor | teal, mustard | dinding atas */
export const U0407SofaTelevision: React.FC = () => {
  const t = useT();
  const q = t * 6, n = Math.floor(q + 1e-6), f = n + ss(0.45, 0.85, q - n);
  const C = ['#f4b63f', '#e8604c', '#6a5acd', '#39a98f', '#f58ba8', '#3f7fd6'];
  const art = (i) => [<path key="a" d="M0 190L60 110L100 150L150 80V200H0Z" fill="#fff" opacity={0.85} />, <circle key="a" cx={75} cy={95} r={44} fill="#fff" opacity={0.9} />, <path key="a" d="M75 30L92 80H145L102 112L118 164L75 132L32 164L48 112L5 80H58Z" fill="#fff" opacity={0.9} />, <g key="a" fill="none" stroke="#fff" strokeWidth={12} opacity={0.9}><path d="M0 70Q38 40 75 70T150 70M0 110Q38 80 75 110T150 110M0 150Q38 120 75 150T150 150" /></g>, <path key="a" d="M75 170C-10 100 30 40 75 80C120 40 160 100 75 170Z" fill="#fff" opacity={0.9} />, <g key="a" fill="#fff" opacity={0.9}><rect x={24} y={60} width={40} height={110} /><rect x={76} y={90} width={50} height={80} /></g>][i];
  return (
    <AbsoluteFill style={{background: '#1f6b6f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="wl" c="#2b8286,#1b5d63" /><LG id="sc" c="#151a33,#242b52" /><RG id="gl" c="#8fb7ff55,#8fb7ff00" /><clipPath id="tv"><rect x={500} y={300} width={920} height={430} rx={10} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#wl)" /><rect y={930} width={W} height={150} fill="#c98b3c" /><path d="M0 930H1920" stroke="#134449" strokeWidth={14} />
        <ellipse cx={960} cy={540} rx={860} ry={430} fill="url(#gl)" opacity={0.8 + 0.15 * wave(t, 2)} />
        <rect x={484} y={284} width={952} height={462} rx={20} fill="#0a0c16" /><rect x={500} y={300} width={920} height={430} rx={10} fill="url(#sc)" />
        <g clipPath="url(#tv)"><circle cx={548} cy={342} r={16} fill="#f4b63f" />{A(4, (i) => <rect key={i} x={590 + i * 110} y={334} width={80} height={15} rx={7} fill="#fff" opacity={i === 1 ? 0.95 : 0.35} />)}
          {A(6, (i) => { const k = fr(f / 6), c0 = col(C[n % 6], C[(n + 1) % 6], f - n); return i ? null : <g key={i}><rect x={530} y={380} width={860} height={96} rx={16} fill={c0} opacity={0.5} /><rect x={560} y={404} width={250} height={16} rx={8} fill="#fff" /><rect x={560} y={434} width={170} height={12} rx={6} fill="#fff" opacity={0.6} /><path d="M1310 404L1350 428L1310 452Z" fill="#fff" /></g>; })}
          {A(10, (j) => { const i = n - 3 + j, x = 885 + (i - f) * 176, d = Math.max(0, 1 - Math.abs(i - f)), s = 1 + 0.2 * d, c = ((i % 6) + 6) % 6; return <g key={i} transform={`translate(${x + 75} 610) scale(${s}) translate(-75 -100)`}>{d > 0.5 && <rect x={-9} y={-9} width={168} height={218} rx={18} fill="none" stroke="#fff" strokeWidth={6} />}<rect width={150} height={200} rx={12} fill={C[c]} /><clipPath id={`p${j}`}><rect width={150} height={200} rx={12} /></clipPath><g clipPath={`url(#p${j})`}>{art(c)}</g></g>; }).sort((a, b) => (a.props.transform.includes('scale(1)') ? -1 : 1))}
        </g>
        <rect x={440} y={800} width={1040} height={110} rx={10} fill="#8a5428" /><path d="M960 800V910M440 856H1480" stroke="#6b3e1b" strokeWidth={5} /><path d="M500 910V940M1420 910V940" stroke="#6b3e1b" strokeWidth={16} />
        <rect x={740} y={772} width={440} height={28} rx={12} fill="#1a1d2c" />{A(12, (i) => <rect key={i} x={770 + i * 33} y={782} width={18} height={8} rx={4} fill="#3c4264" />)}
        <g><path d="M250 940V620" stroke="#e7c27a" strokeWidth={10} /><path d="M180 620L210 500H290L320 620Z" fill="#ffe7ad" /><ellipse cx={250} cy={940} rx={56} ry={12} fill="#a9762c" /></g>
        <g transform={`rotate(${wave(t, 1) * 1.5} 1670 940)`}>{A(7, (i) => <path key={i} d="M1670 860Q1650 760 1670 640Q1700 760 1670 860Z" fill={i % 2 ? '#3f9c6b' : '#2c7d57'} transform={`rotate(${-54 + i * 18} 1670 860)`} />)}</g><path d="M1615 850H1725L1708 945H1632Z" fill="#e8604c" />
        <path d="M430 1090V1010Q430 950 500 950Q560 950 566 1000H1354Q1360 950 1420 950Q1490 950 1490 1010V1090Z" fill="#e0a02c" /><path d="M566 1040V985Q566 960 600 960H946V1090H566ZM974 1090V960H1320Q1354 960 1354 985V1090Z" fill="#f0b845" />
      </svg>
    </AbsoluteFill>
  );
};
