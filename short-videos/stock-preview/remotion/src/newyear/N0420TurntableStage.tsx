import React from 'react';
import {TAU, useT, wave} from '../lib';
import {ez, fr, LG, RG, row, Svg} from './N0401Kit';

/** Pentas berputar 180°: set depan dan belakang pada dinding pemisah; lebar ikut cos sudut. Dua pusingan separuh = 360°. */
export const N0420TurntableStage: React.FC = () => {
  const t = fr(useT() + 0.5), a = Math.PI * (ez(t, 0.06, 0.34) + ez(t, 0.76, 0.99)), c = Math.cos(a), s = Math.sin(a), turning = Math.abs(s);
  const set = (k: number) => <g>
    <rect x={-470} y={-430} width={940} height={430} fill={k ? 'url(#nw)' : 'url(#od)'} /><rect x={-470} y={-430} width={940} height={430} fill="none" stroke={k ? '#ffe08a' : '#6a7288'} strokeWidth={12} />
    {k ? <>{Array.from({length: 12}, (_, i) => <path key={i} d="M0 -60L-52 -560H52Z" fill="#fff" opacity={0.13} transform={`rotate(${-82 + i * 15})`} clipPath="url(#sc)" />)}{[[-380, -330, 1], [370, -350, 1.3], [-300, -120, 0.7], [400, -150, 0.8]].map(([x, y, z], i) => <path key={i} d="M0 -34L9 -11L34 -10L15 6L21 30L0 17L-21 30L-15 6L-34 -10L-9 -11Z" transform={`translate(${x} ${y}) scale(${z}) rotate(${12 * wave(t, 2, i * 0.2)})`} fill="#ffe08a" />)}</> : <>{[[-360, 1], [-130, 1.3], [210, 1.1], [380, 0.9]].map(([x, z], i) => <g key={i} transform={`translate(${x} -360) scale(${z})`} fill="#8a92a8"><ellipse rx={70} ry={22} /><ellipse cx={-22} cy={-16} rx={34} ry={22} /><ellipse cx={22} cy={-20} rx={38} ry={26} /></g>)}{[-410, 400].map((x) => <path key={x} d={`M${x} 0V-210M${x} -120L${x - 42} -176M${x} -90L${x + 44} -150M${x} -180L${x + 24} -226`} stroke="#3a3f52" strokeWidth={13} strokeLinecap="round" />)}</>}
    {row('R', k ? '2028' : '2027', 0, -330, 132, 250, 62).map((g) => <g key={g.i} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={g.d} stroke={k ? '#8f2a10' : '#2b3042'} strokeWidth={54} transform="translate(8 9)" /><path d={g.d} stroke={k ? '#fff6d6' : '#aab2c6'} strokeWidth={46} />{k && <path d={g.d} stroke="#f2552c" strokeWidth={12} />}</g>)}
  </g>;
  const front = c >= 0 ? 0 : 1, w = Math.max(0.03, Math.abs(c));
  const wall = (k: number, sgn: number) => <g transform={`translate(960 ${800 + (sgn > 0 ? 0 : 0)}) skewY(${(sgn * s * 7).toFixed(2)}) scale(${w.toFixed(4)} 1)`}>{set(k)}<rect x={-476} y={-436} width={952} height={436} fill="#170411" opacity={0.5 * turning} /></g>;
  const curtain = (d: number) => <g transform={d > 0 ? undefined : 'translate(1920 0) scale(-1 1)'}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${i * 62 - 20} 0H${i * 62 + 62}Q${i * 62 + 70 + 5 * wave(t, 1, i * 0.1)} 500 ${i * 50 + 52} 960H${i * 50 - 20}Q${i * 62 - 14 + 5 * wave(t, 1, i * 0.1 - 0.1)} 500 ${i * 62 - 20} 0Z`} fill="url(#cu)" />)}<path d="M-10 620Q180 660 300 590V626Q180 700 -10 656Z" fill="#f0b93c" /></g>;
  return (
    <Svg bg="#2a0616">
      <defs><LG i="cu" s={['#5e0a1c', '#c01f38@0.45', '#8a1228@0.75', '#4a0614']} v={[0, 0, 1, 0]} /><LG i="nw" s={['#ff9a3c', '#ff5e62@0.6', '#c2318a']} /><LG i="od" s={['#59617a', '#8f98b0']} /><LG i="fl" s={['#8a4a24', '#4a2210']} /><LG i="sp" s={['#fff3cf/0.5', '#fff3cf/0']} /><RG i="bk" s={['#5a1838', '#2a0616@0.7', '#16030c']} /><clipPath id="sc"><rect x={-464} y={-424} width={928} height={418} /></clipPath><RG i="ds" s={['#d99256', '#a5602e@0.8', '#6e3a18']} /></defs>
      <rect width={1920} height={1080} fill="url(#bk)" />
      <rect y={740} width={1920} height={340} fill="url(#fl)" />{Array.from({length: 17}, (_, i) => <path key={i} d={`M${960 + (i - 8) * 70} 740L${960 + (i - 8) * 260} 1080`} stroke="#2e1408" strokeOpacity={0.5} strokeWidth={4} />)}
      <ellipse cx={960} cy={846} rx={640} ry={126} fill="#1c0a05" opacity={0.6} /><path d="M330 806A630 120 0 0 0 1590 806V832A630 120 0 0 1 330 832Z" fill="#6e3a18" /><ellipse cx={960} cy={806} rx={630} ry={120} fill="url(#ds)" />
      {Array.from({length: 24}, (_, i) => { const b = (i / 24) * TAU + a; return <circle key={i} cx={960 + 596 * Math.cos(b)} cy={806 + 112 * Math.sin(b)} r={8 + 3 * Math.sin(b)} fill={i % 2 ? '#ffe08a' : '#fff6d6'} />; })}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M960 806L${960 + 590 * Math.cos(a + (i * TAU) / 8)} ${806 + 110 * Math.sin(a + (i * TAU) / 8)}L${960 - 590 * Math.cos(a + (i * TAU) / 8)} ${806 - 110 * Math.sin(a + (i * TAU) / 8)}Z`} stroke="#8a4a24" strokeWidth={4} />)}
      {wall(front, c >= 0 ? 1 : -1)}
      {[[420, 300], [1500, 1620]].map(([x1, x2], i) => <path key={i} d={`M${x2 - 24} 60L${960 + (i ? 120 : -120) + 60 * wave(t, 1, i * 0.5) - 260} 880H${960 + (i ? 120 : -120) + 60 * wave(t, 1, i * 0.5) + 260}L${x2 + 24} 60Z`} fill="url(#sp)" opacity={0.45 + x1 * 0} />)}
      {curtain(1)}{curtain(-1)}
      <path d={`M0 0H1920V110${Array.from({length: 12}, (_, i) => `Q${1920 - i * 160 - 80} ${226 + 8 * wave(t, 1, i * 0.08)} ${1920 - (i + 1) * 160} 110`).join('')}Z`} fill="url(#cu)" /><path d={`M1920 118${Array.from({length: 12}, (_, i) => `Q${1920 - i * 160 - 80} ${236 + 8 * wave(t, 1, i * 0.08)} ${1920 - (i + 1) * 160} 118`).join('')}`} stroke="#f0b93c" strokeWidth={10} fill="none" />
      {Array.from({length: 15}, (_, i) => <path key={i} d={`M${100 + i * 123 - 34} 1080A34 40 0 0 1 ${100 + i * 123 + 34} 1080Z`} fill={fr(i / 3 - t * 5) < 0.34 ? '#fff3b8' : '#c98a2c'} />)}
    </Svg>
  );
};
