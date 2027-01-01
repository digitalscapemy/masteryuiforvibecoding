// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** skrin belakang kerusi kapal terbang | pesawat kecil ikut lengkung laluan, awan di tingkap | kabin | depan | flat vektor | biru, kelabu | atas */
export const U0409SeatbackRoute: React.FC = () => {
  const t = useT();
  const q = (k) => { const a = [560, 560], b = [960, 330], c = [1330, 500]; return [0, 1].map((i) => (1 - k) ** 2 * a[i] + 2 * k * (1 - k) * b[i] + k * k * c[i]); };
  const k = 0.04 + 0.92 * ss(0.05, 0.85, t), fade = 1 - ss(0.9, 0.97, t) + ss(0.985, 1, t) * 0, o = Math.min(ss(0, 0.04, t), fade), [px, py] = q(k), [nx, ny] = q(k + 0.01), an = Math.atan2(ny - py, nx - px) * 360 / TAU;
  return (
    <AbsoluteFill style={{background: '#dfe6ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="wl" c="#eef3f8,#cfd9e4" /><LG id="st" h c="#30507c,#3f67a0,#2a4870" /><LG id="sk" c="#3f8fe0,#9fd3f7" /><LG id="sc" c="#0f2747,#174070" /><clipPath id="wi"><rect x={1590} y={250} width={230} height={350} rx={110} /></clipPath><clipPath id="sl"><rect x={500} y={270} width={880} height={430} rx={18} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#wl)" /><path d="M0 120H1920" stroke="#b7c4d2" strokeWidth={6} />{[0, 1].map((j) => <g key={j} transform={`translate(${j * -1560} 0)`}><rect x={1560} y={220} width={290} height={410} rx={140} fill="#f8fbfe" stroke="#b7c4d2" strokeWidth={5} /><g clipPath="url(#wi)"><rect x={1590} y={250} width={230} height={350} fill="url(#sk)" />{A(5, (i) => { const u = fr(i / 5 + t * (i % 2 ? 2 : 1) + j * 0.3); return <g key={i} transform={`translate(${1940 - u * 480} ${480 + (i % 3) * 45})`} fill="#fff" opacity={0.85}><ellipse rx={90} ry={30} /><circle cx={-25} cy={-22} r={34} /><circle cx={25} cy={-16} r={26} /></g>; })}<path d="M1580 620L1700 520L1720 540L1660 620Z" fill="#c8d4e0" /></g><path d="M1600 300Q1705 190 1810 300" stroke="#fff" strokeWidth={14} fill="none" opacity={0.6} /></g>)}
        <path d="M360 1090V330Q360 170 540 160H1340Q1520 170 1520 330V1090Z" fill="url(#st)" /><path d="M560 160Q560 90 660 90H1220Q1320 90 1320 160Z" fill="#f4f7fb" /><path d="M420 1090V340Q420 230 540 220H1340Q1460 230 1460 340V1090" stroke="#254168" strokeWidth={5} strokeDasharray="18 12" fill="none" />
        <rect x={470} y={240} width={940} height={490} rx={36} fill="#10141d" /><rect x={500} y={270} width={880} height={430} rx={18} fill="url(#sc)" />
        <g clipPath="url(#sl)">{A(9, (i) => <path key={i} d={`M500 ${300 + i * 50}H1380M${520 + i * 105} 270V700`} stroke="#2b5a92" strokeWidth={2} opacity={0.5} />)}
          <path d="M500 470Q600 420 690 480Q740 560 660 620Q600 700 500 660ZM1010 400Q1120 330 1260 370Q1390 400 1400 520Q1330 600 1220 560Q1160 640 1090 570Q1000 500 1010 400ZM800 590Q860 560 890 620Q860 670 810 640Z" fill="#3d7a5e" />
          <path d={'M' + A(41, (i) => q(i / 40).join(' ')).join('L')} fill="none" stroke="#a7c8ee" strokeWidth={5} strokeDasharray="4 16" strokeLinecap="round" /><path d={'M' + A(41, (i) => q(k * i / 40).join(' ')).join('L')} fill="none" stroke="#ffc857" strokeWidth={8} strokeLinecap="round" opacity={o} />
          {[q(0), q(1)].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={14 + 22 * fr(t * 3 + i / 2)} fill="none" stroke="#ffc857" strokeWidth={4} opacity={1 - fr(t * 3 + i / 2)} /><circle cx={x} cy={y} r={13} fill="#fff" stroke="#ffc857" strokeWidth={6} /></g>)}
          <g transform={`translate(${px} ${py}) rotate(${an}) scale(1.25)`} opacity={o}><path d="M40 0Q34 -8 18 -8L-4 -44H-16L-6 -8H-26L-36 -22H-44L-38 0L-44 22H-36L-26 8H-6L-16 44H-4L18 8Q34 8 40 0Z" fill="#fff" stroke="#0f2747" strokeWidth={3} /></g>
          <rect x={530} y={650} width={820} height={14} rx={7} fill="#2b5a92" /><rect x={530} y={650} width={820 * k * o + 14} height={14} rx={7} fill="#ffc857" /></g>
        <path d="M530 300L760 690M600 290L800 620" stroke="#fff" strokeWidth={22} opacity={0.05} />
        <circle cx={940} cy={755} r={12} fill="#1b2f4d" /><rect x={470} y={800} width={940} height={60} rx={16} fill="#dbe4ee" /><rect x={880} y={790} width={120} height={22} rx={11} fill="#aebccb" /><path d="M500 1090V900H1380V1090" fill="#29476f" /><path d="M500 900H1380" stroke="#1d3656" strokeWidth={10} />
      </svg>
    </AbsoluteFill>
  );
};
