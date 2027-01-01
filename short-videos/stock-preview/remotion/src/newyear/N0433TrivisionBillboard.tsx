import React from 'react';
import {useT, wave} from '../lib';
import {cl, ez, fr, LG, row, Svg} from './N0401Kit';

/** Papan prisma segi tiga: 28 prisma menegak berputar 120° bergelombang; tiga muka: 2027, 2028, corak matahari. */
const N = 28, X = 330, W0 = 1260, Y = 130, HH = 520, w = W0 / N;
export const N0433TrivisionBillboard: React.FC = () => {
  const t = fr(useT() + 0.5);
  const face = [
    <g key={0}><rect x={X} y={Y} width={W0} height={HH} fill="#1f8f95" /><circle cx={X + 140} cy={Y + 400} r={230} fill="#2aa9ad" />{row('O', '2027', 960, 240, 180, 300, 74).map((g) => <path key={g.i} d={g.d} fill="none" stroke="#f7ecd0" strokeWidth={54} />)}</g>,
    <g key={1}><rect x={X} y={Y} width={W0} height={HH} fill="#f2652a" />{Array.from({length: 20}, (_, i) => <path key={i} d={`M960 660L${960 + 1400 * Math.cos((i * Math.PI) / 10)} ${660 + 1400 * Math.sin((i * Math.PI) / 10)}L${960 + 1400 * Math.cos(((i + 0.5) * Math.PI) / 10)} ${660 + 1400 * Math.sin(((i + 0.5) * Math.PI) / 10)}Z`} fill="#ffc13b" />)}{row('O', '2028', 960, 240, 180, 300, 74).map((g) => <g key={g.i} fill="none"><path d={g.d} stroke="#7a1f0e" strokeWidth={62} transform="translate(8 9)" /><path d={g.d} stroke="#fffbea" strokeWidth={56} /></g>)}</g>,
    <g key={2}><rect x={X} y={Y} width={W0} height={HH} fill="#f7ecd0" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i}>{[0, 1, 2].map((j) => <path key={j} d={`M${X + 90 + i * 180} ${Y + 30 + j * 170}l46 70l-46 70l-46 -70Z`} fill={['#f2652a', '#1f8f95', '#ffc13b'][(i + j) % 3]} />)}</g>)}</g>];
  return (
    <Svg bg="#8fd3cf">
      <defs><LG i="sk" s={['#4fb6b8', '#bfe6d4@0.6', '#ffe3b0']} /><LG i="sd" s={['#f0b06a', '#d9823f']} /><LG i="ps" s={['#5b3320', '#9c6238@0.4', '#4a2817']} v={[0, 0, 1, 0]} />{[0, 1, 2].map((f) => <clipPath key={f} id={`f${f}`}>{Array.from({length: N}, (_, i) => { const k = i * 0.006, a = ez(t, 0.05 + k, 0.17 + k) + ez(t, 0.62 + k, 0.72 + k) + ez(t, 0.76 + k, 0.86 + k); let d = (((f - a) % 3) + 3) % 3; if (d > 1.5) d -= 3; if (Math.abs(d) >= 0.75) return null; const th = (d * 2 * Math.PI) / 3, c = Math.cos(th); if (c <= 0.02) return null; const mid = X + (i + 0.5) * w + (Math.sin(th) * w) / (2 * Math.sqrt(3)); return <rect key={i} x={mid - (c * w) / 2} y={Y} width={c * w + 0.3} height={HH} />; })}</clipPath>)}</defs>
      <rect width={1920} height={1080} fill="url(#sk)" /><circle cx={330} cy={640} r={130} fill="#fff3cf" />
      {[0, 1, 2].map((i) => <path key={i} d="M0 0q40 -46 90 -20q50 -50 110 0q60 -14 70 20Z" transform={`translate(${fr(t + i * 0.36) * 2300 - 320} ${90 + i * 34}) scale(${0.9 - i * 0.15})`} fill="#fff8e6" opacity={0.85} />)}
      <path d="M0 830L180 700H360L420 790L560 800L620 740H760L830 830L1180 800L1260 700H1500L1580 790L1920 760V1080H0Z" fill="#c9683a" /><path d="M0 830L180 700H360L380 730L190 760ZM1260 700H1500L1530 740L1280 750Z" fill="#e88a55" />
      <path d="M0 870Q500 820 960 860T1920 850V1080H0Z" fill="url(#sd)" /><path d="M0 1080L700 900H860L640 1080Z" fill="#5b5260" /><path d="M330 1080L742 906" stroke="#ffe3b0" strokeWidth={9} strokeDasharray="50 30" strokeDashoffset={-80 * 10 * t} />
      {[[470, 1], [960, 0], [1450, 1]].map(([x]) => <rect key={x} x={x - 20} y={640} width={40} height={280} fill="url(#ps)" />)}<path d="M470 700L960 890M1450 700L960 890" stroke="#4a2817" strokeWidth={13} />
      <rect x={X - 34} y={Y - 34} width={W0 + 68} height={HH + 68} fill="#3a2015" /><rect x={X - 22} y={Y - 22} width={W0 + 44} height={HH + 44} fill="#f7ecd0" /><rect x={X} y={Y} width={W0} height={HH} fill="#1b110c" />
      {[0, 1, 2].map((f) => <g key={f} clipPath={`url(#f${f})`}>{face[f]}</g>)}
      {Array.from({length: N + 1}, (_, i) => <path key={i} d={`M${X + i * w} ${Y}V${Y + HH}`} stroke="#1b110c" strokeOpacity={0.4} strokeWidth={3} />)}{Array.from({length: N}, (_, i) => { const k = i * 0.006, a = ez(t, 0.05 + k, 0.17 + k) + ez(t, 0.62 + k, 0.72 + k) + ez(t, 0.76 + k, 0.86 + k), m = Math.abs(Math.sin(Math.PI * a)); return m > 0.02 && <rect key={i} x={X + i * w} y={Y} width={w} height={HH} fill={i % 2 ? '#1b110c' : '#3a2015'} opacity={0.45 * cl(m)} />; })}
      <rect x={X - 60} y={Y + HH + 34} width={W0 + 120} height={16} fill="#3a2015" />{[500, 800, 1120, 1420].map((x) => <g key={x}><path d={`M${x} ${Y + HH + 40}V${Y + HH + 84}q0 14 20 14`} stroke="#3a2015" strokeWidth={9} fill="none" /><path d={`M${x + 6} ${Y + HH + 70}h44l10 30h-64Z`} fill="#f2652a" /></g>)}
      {[[130, 1.2], [1740, 1.45], [1620, 0.7]].map(([x, s], i) => <g key={i} transform={`translate(${x} ${980 - i * 20}) scale(${s})`} stroke="#2f7d5a" strokeWidth={34} strokeLinecap="round" fill="none"><path d="M0 0V-190M0 -70Q-62 -70 -60 -136M0 -96Q58 -96 56 -156" /><path d="M-6 -10V-180" stroke="#58a87c" strokeWidth={5} /></g>)}
      <g transform={`translate(${260 + 1400 * fr(t * 1)} ${470 + 30 * wave(t, 2)})`} opacity={0}><circle r={2} /></g>
    </Svg>
  );
};
