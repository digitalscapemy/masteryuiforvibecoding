// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** cermin bilik air pintar dengan widget | wap mengembang dan jernih | bilik air | depan | cat air gradien | biru, putih | kiri */
export const U0414SteamMirror: React.FC = () => {
  const t = useT();
  const f = 0.5 + 0.5 * Math.cos(TAU * t), X = 1310, Y = 430;
  const pf = A(26, (i) => { const r = mulberry32(i + 2), k = fr(r() + t * (1 + (i % 2))); return {x: X - 330 + r() * 660 + 30 * wave(t, 1, r()), y: 900 - k * 620, r: 70 + 150 * k, o: Math.sin(Math.PI * k) * 0.34}; });
  return (
    <AbsoluteFill style={{background: '#dcebf2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="wl" c="#eaf4f8,#bcd7e4" /><LG id="mi" d c="#8fbdd3,#4f8cac,#7fb3cb" /><RG id="st" c="#ffffff,#ffffff99,#ffffff00" /><LG id="fg" c="#f6fbfd,#e4f0f5" /><LG id="cr" h c="#8ea3ad,#f7fbfd,#7d929c" /><clipPath id="mc"><circle cx={X} cy={Y} r={330} /></clipPath><pattern id="wc" width="300" height="300" patternUnits="userSpaceOnUse"><circle cx="80" cy="90" r="90" fill="#fff" opacity=".12" /><circle cx="220" cy="210" r="110" fill="#5d9cbb" opacity=".06" /></pattern></defs>
        <rect width={W} height={H} fill="url(#wl)" />{A(13, (i) => A(7, (j) => <rect key={`${i}${j}`} x={i * 150 + 4} y={j * 150 + 4} width={142} height={142} rx={6} fill={(i * 3 + j * 5) % 7 ? '#d5e7ef' : '#c4dce8'} opacity={0.75} />))}<rect width={W} height={H} fill="url(#wc)" />
        <circle cx={X} cy={Y} r={372} fill="#fffbe9" opacity={0.55 + 0.15 * wave(t, 1)} /><circle cx={X} cy={Y} r={346} fill="#fff" /><circle cx={X} cy={Y} r={330} fill="url(#mi)" />
        <g clipPath="url(#mc)"><path d="M1000 560L1380 90H1480L1060 640ZM1160 760L1640 180L1660 230L1210 790Z" fill="#fff" opacity={0.12} />
          <g fill="#fff"><circle cx={X - 130} cy={Y - 120} r={46} fill="#ffe08a" />{A(8, (i) => <rect key={i} x={X - 134} y={Y - 196} width={8} height={22} rx={4} fill="#ffe08a" transform={`rotate(${i * 45 + 45 * t} ${X - 130} ${Y - 120})`} />)}<path d={`M${X - 150} ${Y - 60}a30 30 0 0 1 10 -58a44 44 0 0 1 82 8a26 26 0 0 1 0 50Z`} />
            <g transform={`translate(${X + 110} ${Y - 110})`}><circle r={60} fill="none" stroke="#ffffff44" strokeWidth={14} /><circle r={60} fill="none" stroke="#a8ffd6" strokeWidth={14} strokeLinecap="round" strokeDasharray={`${200 + 80 * wave(t, 1)} 400`} transform="rotate(-90)" /><path d="M0 22C-34 -2 -18 -28 0 -10C18 -28 34 -2 0 22Z" fill="#ffb3b8" transform={`scale(${1 + 0.12 * pulse(t * 6 % 1, 0.5, 0.15)})`} /></g>
            {A(7, (i) => <rect key={i} x={X - 180 + i * 54} y={Y + 110 - 30 - 50 * (0.5 + 0.5 * wave(t, 1, i * 0.15))} width={28} height={30 + 50 * (0.5 + 0.5 * wave(t, 1, i * 0.15))} rx={10} opacity={0.9} />)}<rect x={X - 180} y={Y + 140} width={352} height={10} rx={5} opacity={0.5} /></g>
          <circle cx={X} cy={Y} r={332} fill="url(#fg)" opacity={0.88 * f} />{A(9, (i) => { const r = mulberry32(i + 40), x = X - 260 + r() * 520, l = 60 + r() * 160, y = Y - 200 + r() * 200; return <g key={i} opacity={f}><path d={`M${x} ${y}v${l * (1.2 - f)}`} stroke="#6fa3bd" strokeWidth={9} strokeLinecap="round" opacity={0.7} /><circle cx={x} cy={y + l * (1.2 - f)} r={8} fill="#cfe5ef" /></g>; })}</g>
        <path d={`M0 870H1920V1080H0Z`} fill="#f9fcfd" /><path d="M0 870H1920V892H0Z" fill="#c7dae3" /><path d={`M${X - 260} 860H${X + 260}Q${X + 250} 1020 ${X + 110} 1040H${X - 110}Q${X - 250} 1020 ${X - 260} 860Z`} fill="#fff" stroke="#b5cbd6" strokeWidth={4} />
        <path d={`M${X - 14} 870V770Q${X} 730 ${X + 60} 742L${X + 66} 800`} fill="none" stroke="url(#cr)" strokeWidth={26} strokeLinecap="round" /><path d={`M${X + 66} 812V880`} stroke="#8fd0ee" strokeWidth={14} strokeDasharray="30 6" strokeDashoffset={-36 * 20 * t} opacity={0.8} />
        <g><rect x={860} y={720} width={90} height={150} rx={20} fill="#7fb3cb" /><rect x={886} y={680} width={38} height={44} rx={8} fill="#5a7f92" /><path d="M1690 870V770H1790V870Z" fill="#e7b8a4" /><path d="M1715 770Q1700 650 1730 600M1745 770V580M1765 770Q1790 660 1770 620" stroke="#5fa07f" strokeWidth={14} fill="none" strokeLinecap="round" /></g>
        {pf.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.r} fill="url(#st)" opacity={p.o} />)}
      </svg>
    </AbsoluteFill>
  );
};
