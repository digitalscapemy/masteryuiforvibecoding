// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
/** Bayang sentuh lembut. */
const Sh: any = ({x, y, rx, ry, o = 0.35, c = '#000'}: any) => { const id = `s${Math.round(x)}_${Math.round(y)}_${Math.round(rx)}`; return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.55} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>; };

/** projektor atas kepala dengan lapisan lutsinar | lapisan rekaan bergelongsor bertindih pada dinding | bilik | sisi | poster 70an | jingga, coklat | kanan */
export const U0435TransparencyStack: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const e = (i) => hump(t, 0.05 + i * 0.1, 0.2 + i * 0.1, 0.76 + i * 0.04, 0.88 + i * 0.03), L = [['#e0562f', -520, 0], ['#2f7f78', 0, -420], ['#f0a21e', 520, 0], ['#5a2f1d', 0, 420]];
  const sh4 = [<rect key={0} x={-240} y={-170} width={480} height={150} />, <g key={1}><rect x={-240} y={4} width={146} height={100} /><rect x={-73} y={4} width={146} height={100} /><rect x={94} y={4} width={146} height={100} /></g>, <g key={2}><circle cx={150} cy={-96} r={56} /><rect x={-240} y={124} width={480} height={46} /></g>, <g key={3}>{[0, 1, 2].map((i) => <rect key={i} x={-210} y={-136 + i * 30} width={200 - i * 44} height={14} />)}{[0, 1, 2].map((i) => <rect key={i} x={-222 + i * 167} y={76} width={90} height={10} />)}</g>];
  const W0 = 720, CY = 380;
  return (
    <AbsoluteFill style={{background: '#f0c98b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="wl" c="#f6d9a3,#e9b974" /><LG id="bm" h c="#fff3cf55,#fff3cf11" /><clipPath id="sc"><rect x={W0 - 320} y={CY - 240} width={640} height={480} /></clipPath><clipPath id="gl"><path d="M1395 700L1610 700L1640 760L1365 760Z" /></clipPath></defs>
        <rect width={W} height={H} fill="url(#wl)" />{A(5, (i) => <path key={i} d={`M-20 ${830 + i * 24}H1940`} stroke={['#e0562f', '#f0a21e', '#2f7f78', '#5a2f1d', '#e0562f'][i]} strokeWidth={24} />)}<rect y={940} width={W} height={140} fill="#7a3f22" />
        <path d={`M1480 300L${W0 - 320} ${CY - 240}V${CY + 240}L1480 360Z`} fill="url(#bm)" />
        <rect x={W0 - 320} y={CY - 240} width={640} height={480} fill="#fffaf0" />
        <g clipPath="url(#sc)">{L.map(([c, dx, dy], i) => <g key={i} fill={c} opacity={0.86} transform={`translate(${W0 + dx * 1.15 * (1 - e(i))} ${CY + dy * 1.15 * (1 - e(i))})`}>{sh4[i]}</g>)}</g>
        <Sh x={1500} y={962} rx={330} ry={28} o={0.5} c="#2b1208" /><path d="M1290 770H1710V930Q1710 950 1690 950H1310Q1290 950 1290 930Z" fill="#c9482a" /><path d="M1290 770H1710V800H1290Z" fill="#8f2f1a" /><circle cx={1350} cy={880} r={26} fill="#f6d9a3" /><path d="M1350 880v-22" stroke="#5a2f1d" strokeWidth={8} transform={`rotate(${30 * wave(t, 1)} 1350 880)`} />{A(7, (i) => <rect key={i} x={1540 + i * 20} y={850} width={9} height={64} rx={4} fill="#8f2f1a" />)}
        <path d="M1375 690L1628 690L1672 770L1328 770Z" fill="#5a2f1d" /><path d="M1395 700L1610 700L1640 760L1365 760Z" fill="#fff8df" /><g clipPath="url(#gl)">{L.map(([c, dx, dy], i) => <g key={i} fill={c} opacity={0.75} transform={`matrix(.42 0 .0 .15 ${1502 + dx * 0.4 * (1 - e(i))} ${730 + dy * 0.14 * (1 - e(i))})`}>{sh4[i]}</g>)}</g>
        <path d="M1660 790V350" stroke="#5a2f1d" strokeWidth={22} /><path d="M1660 350H1540" stroke="#5a2f1d" strokeWidth={22} strokeLinecap="round" /><path d="M1470 290H1560V370H1470L1440 330Z" fill="#c9482a" /><path d="M1470 290L1440 330L1470 370Z" fill="#fff8df" /><path d="M1470 380L1400 700H1606L1540 380Z" fill="#fff3cf" opacity={0.28 + 0.05 * wave(t, 6)} />
      </svg>
    </AbsoluteFill>
  );
};
