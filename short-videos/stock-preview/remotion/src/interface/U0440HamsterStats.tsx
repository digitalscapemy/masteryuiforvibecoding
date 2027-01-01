// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;
/** Bayang sentuh lembut. */
const Sh: any = ({x, y, rx, ry, o = 0.35, c = '#000'}: any) => { const id = `s${Math.round(x)}_${Math.round(y)}_${Math.round(rx)}`; return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.55} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>; };

/** roda hamster dengan skrin statistik | hamster berlari, graf naik | sangkar | sisi | kartun rata | kuning, kelabu | kiri */
export const U0440HamsterStats: React.FC = () => {
  const t = useT();
  const X = 1180, Y = 540, R = 320, r1 = -360 * t * 2, ph = t * 20, b = 9 * Math.abs(Math.sin(Math.PI * ph));
  const leg = (x, p, c) => <path d={`M${x} 60L${x + 26 * Math.sin(TAU * (ph / 2 + p))} ${98 - 12 * Math.max(0, Math.cos(TAU * (ph / 2 + p)))}`} stroke={c} strokeWidth={22} strokeLinecap="round" />;
  return (
    <AbsoluteFill style={{background: '#ffd766'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="bg" c="#ffe392,#ffcd4d" /><RG id="fu" cx="0.5" cy="0.3" r="0.8" c="#e9a862,#cf8640" /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect y={930} width={W} height={150} fill="#f0a93a" />{A(40, (i) => { const r = mulberry32(i + 3); return <path key={i} d={`M${r() * W} ${945 + r() * 120}l${20 + r() * 30} ${-8 + r() * 16}`} stroke={i % 2 ? '#fff0c0' : '#d68a22'} strokeWidth={8} strokeLinecap="round" />; })}
        <Sh x={X} y={940} rx={420} ry={34} o={0.35} c="#7a4300" /><path d={`M${X} ${Y}L${X - 220} 940H${X - 160}L${X} ${Y + 80}L${X + 160} 940H${X + 220}Z`} fill="#8f96a8" />
        <circle cx={X} cy={Y} r={R + 18} fill="#fff" opacity={0.35} /><circle cx={X} cy={Y} r={R} fill="none" stroke="#5d6579" strokeWidth={30} /><circle cx={X} cy={Y} r={R + 2} fill="none" stroke="#aab2c6" strokeWidth={10} /><g transform={`rotate(${r1} ${X} ${Y})`}>{A(36, (i) => <rect key={i} x={X - 5} y={Y - R - 14} width={10} height={28} fill="#e7ebf5" transform={`rotate(${i * 10} ${X} ${Y})`} />)}{A(6, (i) => <path key={i} d={`M${X} ${Y}V${Y - R + 14}`} stroke="#aab2c6" strokeWidth={10} opacity={0.75} transform={`rotate(${i * 60} ${X} ${Y})`} />)}</g><circle cx={X} cy={Y} r={34} fill="#ff7b6b" /><circle cx={X} cy={Y} r={14} fill="#fff" />
        <g transform={`translate(${X - 20} ${Y + 196 - b}) rotate(${-4 + 4 * Math.sin(TAU * ph)})`}>{leg(-62, 0, '#b06d2d')}{leg(66, 0.5, '#b06d2d')}<circle cx={-128} cy={10} r={15} fill="#f7c9a0" /><ellipse rx={126} ry={84} fill="url(#fu)" /><ellipse cx={14} cy={34} rx={92} ry={46} fill="#fff3df" /><ellipse cx={92} cy={-30} rx={72} ry={64} fill="#e09a50" /><ellipse cx={112} cy={-8} rx={48} ry={38} fill="#fff3df" /><circle cx={56} cy={-88} r={25} fill="#cf8640" /><circle cx={56} cy={-86} r={14} fill="#ffb7a6" /><circle cx={112} cy={-92} r={23} fill="#cf8640" /><circle cx={112} cy={-90} r={12} fill="#ffb7a6" /><circle cx={108} cy={-38} r={11} fill="#2b1a10" /><circle cx={111} cy={-42} r={4} fill="#fff" /><circle cx={160} cy={-20} r={9} fill="#ff8f8f" /><circle cx={104} cy={-4} r={13} fill="#ffb7a6" opacity={0.8} /><path d="M40 -62Q70 -98 126 -90" stroke="#ff5b4d" strokeWidth={15} fill="none" strokeLinecap="round" />{leg(-40, 0.5, '#e09a50')}{leg(44, 0, '#e09a50')}</g>
        <path d={`M${X + 34} ${Y}C1400 540 1420 700 1520 700`} stroke="#5d6579" strokeWidth={9} fill="none" /><path d={`M${X + 34} ${Y}C1400 540 1420 700 1520 700`} stroke="#fff" strokeWidth={9} fill="none" strokeDasharray="14 46" strokeDashoffset={-60 * 10 * t} strokeLinecap="round" />
        <path d="M1660 840V940M1590 940H1730" stroke="#5d6579" strokeWidth={22} strokeLinecap="round" /><rect x={1510} y={540} width={310} height={310} rx={34} fill="#3b4257" /><rect x={1530} y={560} width={270} height={270} rx={20} fill="#262b3d" />{A(6, (i) => { const k = ss(0.05 + i * 0.1, 0.17 + i * 0.1, t) * (1 - ss(0.9, 0.98, t)), h = (40 + i * 22) * k + 8; return <rect key={i} x={1552 + i * 39} y={740 - h} width={26} height={h} rx={9} fill={['#ffd766', '#ffb35c', '#ff7b6b', '#ff8fc0', '#9f8fff', '#6fd6c0'][i]} />; })}<rect x={1552} y={764} width={226} height={10} rx={5} fill="#4a5270" /><path d="M1572 812C1552 796 1560 782 1572 792C1584 782 1592 796 1572 812Z" fill="#ff7b6b" transform={`translate(1572 798) scale(${1 + 0.2 * pulse(fr(t * 10), 0.5, 0.15)}) translate(-1572 -798)`} /><rect x={1604} y={794} width={120} height={12} rx={6} fill="#4a5270" /><rect x={1604} y={794} width={60 + 50 * wave(t, 1)} height={12} rx={6} fill="#6fd6c0" />
      </svg>
    </AbsoluteFill>
  );
};
