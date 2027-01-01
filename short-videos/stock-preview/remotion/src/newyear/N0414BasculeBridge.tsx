import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {ez, fr, hold, LG, lerp, RG, Svg} from './N0401Kit';

/** Jambatan angkat dua daun: kiri langit malam, kanan fajar; kapal layar lalu di tengah semasa terbuka. */
const ST = (() => { const r = mulberry32(8); return Array.from({length: 90}, () => [r() * 900, r() * 480, 0.8 + r() * 2.4, r()]); })();
const CITY = (() => { const r = mulberry32(31), o: number[][] = []; for (let x = -10; x < 1930;) { const w = 46 + r() * 70; o.push([x, w, 60 + r() * 170, r()]); x += w; } return o; })();
export const N0414BasculeBridge: React.FC = () => {
  const t = useT(), o = hold(fr(t + 0.3), 0.04, 0.3, 0.72, 0.96), a = o * 62, u = fr(t + 0.3), p = Math.max(0, Math.min(1, (u - 0.16) / 0.72)), bs = 0.26 * (1.5 / 0.26) ** p;
  const leaf = (d: number) => <g transform={`translate(${960 - d * 330} 640) scale(${d} 1) rotate(${-a})`}><path d="M-60 0H330V26L40 56H-60Z" fill="url(#st)" /><path d="M-60 0H330V9H-60Z" fill="#e8b06a" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${20 + i * 34} 9L${37 + i * 34} 30L${54 + i * 34} 9`} stroke="#8d7fb5" strokeWidth={4} fill="none" />)}{[40, 130, 220, 310].map((x) => <g key={x}><path d={`M${x} 0V-52`} stroke="#241b45" strokeWidth={6} /><circle cx={x} cy={-58} r={9} fill="#ffe3a0" /><circle cx={x} cy={-58} r={26} fill="url(#lp)" /></g>)}<path d="M-50 -22H330" stroke="#241b45" strokeWidth={5} /><rect x={-170} y={-6} width={120} height={70} rx={10} fill="#3a2d66" /></g>;
  const tower = (x: number, k: number) => <g key={x} transform={`translate(${x} 0)`}><path d="M-80 1000V600H80V1000Z" fill="url(#tw)" /><path d="M-62 600V330H62V600Z" fill="url(#tw)" /><path d="M-76 340L0 210L76 340Z" fill={k ? '#a8456b' : '#33265e'} /><path d="M0 214V160" stroke="#241b45" strokeWidth={7} /><path d={`M0 162L${46 + 6 * wave(t, 3)} ${174 + 4 * wave(t, 3, 0.2)}L0 190Z`} fill="#ffb86b" />{[390, 470].map((y) => <path key={y} d={`M-22 ${y + 44}V${y}Q-22 ${y - 24} 0 ${y - 24}T22 ${y}V${y + 44}Z`} fill="#ffdf9a" />)}<rect x={-88} y={590} width={176} height={22} fill="#f0c9a8" opacity={0.6} /></g>;
  const boat = <g transform={`translate(960 ${lerp(690, 950, (bs - 0.26) / 1.24) + 5 * wave(t, 3)}) rotate(${1.5 * wave(t, 2)}) scale(${bs})`} opacity={Math.min(1, ez(u, 0.16, 0.22), 1 - ez(u, 0.8, 0.88))}><path d="M-6 -20V-390" stroke="#3b2340" strokeWidth={9} /><path d="M6 -380Q150 -250 130 -60H6Z" fill="#fff6e6" /><path d="M-14 -350Q-110 -200 -116 -60H-14Z" fill="#ffd1a6" /><path d="M-150 -40H170Q150 34 100 40H-100Q-140 30 -150 -40Z" fill="#a8324f" /><path d="M-146 -20H164" stroke="#ffd1a6" strokeWidth={7} /><path d="M-110 44H110L80 130H-70Z" fill="#a8324f" opacity={0.2} /></g>;
  return (
    <Svg bg="#2a1f5c">
      <defs><LG i="sk" s={['#120f38', '#2f2468@0.38', '#b0567f@0.6', '#ffb27a@0.82', '#ffdcae']} v={[0, 0, 1, 0.15]} /><LG i="wa" s={['#1b1650', '#40307a@0.4', '#c9698a@0.64', '#ffc08a']} v={[0, 0, 1, 0]} /><LG i="st" s={['#5b4b8c', '#33265e']} /><LG i="tw" s={['#6a5796', '#45366f@0.5', '#d99a93']} v={[0, 0, 1, 0]} /><RG i="lp" s={['#ffe3a0/0.7', '#ffe3a0/0']} /><RG i="su" s={['#fff3cf', '#ffd896/0.7@0.3', '#ffd896/0']} /><LG i="dk" s={['#0d0a2c/0', '#0d0a2c/0.5']} /></defs>
      <rect width={1920} height={760} fill="url(#sk)" />
      {ST.map(([x, y, s, p], i) => <circle key={i} cx={x} cy={y} r={s} fill="#fff" opacity={(1 - x / 950) * (0.55 + 0.45 * wave(t, 2, p))} />)}
      <circle cx={300} cy={220} r={64} fill="#f4ecd8" /><circle cx={328} cy={204} r={56} fill="#1c174a" /><circle cx={1660} cy={560} r={360} fill="url(#su)" /><circle cx={1660} cy={560} r={84} fill="#fff3cf" />
      {CITY.map(([x, w, h, c], i) => <g key={i}><rect x={x} y={690 - h} width={w + 1} height={h + 10} fill={x < 960 ? '#251c52' : '#b3607c'} opacity={x < 960 ? 1 : 0.75} />{x < 1000 && [0, 1, 2].map((k) => <rect key={k} x={x + 12 + k * 15} y={706 - h + ((k * 31 + c * 60) % 70)} width={8} height={11} fill="#ffdf9a" opacity={0.5 + 0.4 * wave(t, 1, c + k * 0.3)} />)}</g>)}
      <rect y={690} width={1920} height={390} fill="url(#wa)" /><path d="M1560 700H1760L1900 1080H1420Z" fill="#fff0cf" opacity={0.35} />
      {bs < 0.72 && boat}
      {leaf(1)}{leaf(-1)}{tower(600, 0)}{tower(1320, 1)}
      <path d="M0 640H520V700H0Z" fill="url(#st)" /><path d="M1400 640H1920V700H1400Z" fill="#8a5a86" /><path d="M0 640H520V650H0ZM1400 640H1920V650H1400Z" fill="#e8b06a" />{[60, 250, 440, 1480, 1670, 1860].map((x) => <g key={x}><path d={`M${x - 90} 1000V760Q${x} 660 ${x + 90} 760V1000Z`} fill="none" stroke={x < 900 ? '#3a2d66' : '#9c6488'} strokeWidth={34} /></g>)}
      <rect y={800} width={1920} height={280} fill="url(#wa)" /><path d="M1500 800H1800L1920 1080H1380Z" fill="#fff0cf" opacity={0.3} />
      {bs >= 0.72 && boat}
      {Array.from({length: 34}, (_, i) => { const y = 815 + ((i * 47) % 255), l = 50 + ((i * 29) % 90), x = ((i * 211) % 1920) + 40 * Math.sin(TAU * (t + i * 0.13)); return <path key={i} d={`M${x} ${y}h${l}`} stroke={x > 1000 ? '#fff0cf' : '#8d7fd0'} strokeWidth={5} strokeLinecap="round" opacity={0.5} />; })}
      <rect y={900} width={1920} height={180} fill="url(#dk)" />
    </Svg>
  );
};
