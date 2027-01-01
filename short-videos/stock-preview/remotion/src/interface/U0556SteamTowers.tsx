// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** menara penyejuk pada subuh | wap mengembang perlahan | loji | depan | cat air gradien | pic, biru | atas */
export const U0556SteamTowers: React.FC = () => {
  const t = useT();
  const puff = (x, y, s, ph, n = 9) => A(n, (i) => { const u = fr(i / n + t + ph), e = Math.pow(u, 0.8); return <circle key={`${x}${i}`} cx={x + (220 * u * u + 26 * Math.sin(u * 7 + i * 1.7)) * s} cy={y - 420 * e * s} r={(40 + 130 * u) * s} fill="url(#st)" opacity={0.95 * Math.sin(Math.PI * Math.pow(u, 0.62))} />; });
  const tower = (x, y, s) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-130 0Q-84 -150 -92 -330H92Q84 -150 130 0Z" fill="url(#tw)" /><path d="M20 0Q44 -160 40 -330H92Q84 -150 130 0Z" fill="#5f7fa8" opacity={0.28} /><ellipse cy={-330} rx={92} ry={17} fill="#8fa6c4" /><ellipse cy={-328} rx={78} ry={12} fill="#5b7398" />{[-60, -160, -260].map((v) => <path key={v} d={`M${-112 + (v + 60) * -0.09} ${v}Q0 ${v + 22} ${112 - (v + 60) * -0.09} ${v}`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.35} />)}{A(9, (i) => <path key={i} d={`M${-112 + i * 28} -4l-6 -34`} stroke="#4c6488" strokeWidth={7} opacity={0.5} />)}</g>;
  return (
    <AbsoluteFill style={{background: '#f7d3bd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="sk" c="#8fb7dc,#c9c9dd,#f7cdb8,#ffe3c4" /><RG id="st" c="#ffffffee,#fff3ea99,#fff3ea00" /><LG id="tw" h c="#f3e3dc,#ffffff,#b9c6da,#8ea4c4" /><LG id="rv" c="#f5cdb9,#a9bfd8,#7f9fc4" /><RG id="sn" c="#fff6dcff,#ffe3b4aa,#ffe3b400" /><pattern id="wc" width="460" height="460" patternUnits="userSpaceOnUse">{A(8, (i) => <circle key={i} cx={(i * 151) % 460} cy={(i * 233) % 460} r={60 + (i % 3) * 30} fill={i % 2 ? '#fff' : '#5f7fa8'} opacity={i % 2 ? '.07' : '.03'} />)}</pattern></defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={420} cy={620} r={260} fill="url(#sn)" /><circle cx={420} cy={620} r={64} fill="#fffaf0" /><path d="M0 690Q200 600 420 660T860 630T1320 660T1920 600V820H0Z" fill="#a9b6d2" opacity={0.7} /><path d="M0 740Q300 680 640 730T1240 720T1920 690V840H0Z" fill="#8a9fc4" opacity={0.8} />
        {puff(1560, 395, 0.8, 0.3)}{tower(1560, 760, 1.08)}{puff(900, 420, 0.82, 0.62)}{tower(900, 770, 1.02)}{puff(1230, 330, 1.05, 0)}{tower(1230, 790, 1.36)}
        <path d="M560 700H820V800H560Z" fill="#dfe6f0" /><path d="M560 700H820V716H560Z" fill="#8fa6c4" />{A(8, (i) => <rect key={i} x={578 + i * 30} y={734} width={18} height={42} rx={3} fill={i % 3 === 1 ? '#ffd9a0' : '#7f97bb'} opacity={i % 3 === 1 ? 0.75 + 0.25 * wave(t, 2, i * 0.2) : 0.8} />)}<path d="M1700 720H1930V806H1700Z" fill="#cfd9e8" />{A(7, (i) => <rect key={i} x={1716 + i * 30} y={744} width={18} height={36} rx={3} fill="#7f97bb" />)}
        <path d="M0 800Q480 770 960 796T1920 786V860H0Z" fill="#6f8f8c" /><path d="M0 846Q480 820 960 842T1920 832V1080H0Z" fill="url(#rv)" />{[[1230, 1.36], [900, 1.02], [1560, 1.08]].map(([x, s]) => <path key={x} d={`M${x - 110 * s} 850Q${x - 70 * s} ${930} ${x - 78 * s} ${1040}H${x + 78 * s}Q${x + 70 * s} 930 ${x + 110 * s} 850Z`} fill="#fff" opacity={0.2} />)}{A(14, (i) => <path key={i} d={`M${((i * 337) % 1900) + 24 * wave(t, 1, i * 0.17) - 60} ${868 + i * 15}h${120 + (i * 53) % 220}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.28 + 0.12 * wave(t, 2, i * 0.3)} />)}
        {A(26, (i) => <path key={i} d={`M${i * 78 - 10} 1090Q${i * 78 - 16 + 8 * wave(t, 1, i * 0.1)} 1030 ${i * 78 - 4 + 16 * wave(t, 1, i * 0.1)} ${980 + (i * 37) % 50}`} stroke="#4f7274" strokeWidth={7} fill="none" strokeLinecap="round" />)}<rect width={W} height={H} fill="url(#wc)" />
      </svg>
    </AbsoluteFill>
  );
};
