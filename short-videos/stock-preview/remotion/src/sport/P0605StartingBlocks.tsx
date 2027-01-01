import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, pl, seq, Sv} from './P0601StartCorral';

const r = mulberry32(8), D = seq(70, () => ({x: r() * W, y: r() * 900, s: 1 + r() * 3.5, p: r(), k: 1 + Math.floor(r() * 2)})), GR = seq(650, () => [r() * W, 610 + 470 * r() ** 0.7, r()]);
const Pedal: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={20} cy={126} rx={190} ry={20} fill="#000" opacity={0.5} />
    <path d="M120 118L26 -92L46 -102L150 112Z" fill="#3a3f48" /><path d="M120 118L46 -102L54 -104L162 110Z" fill="#8b929d" />
    <path d="M-150 96L-44 -118Q-34 -136 -14 -130L62 -104Q78 -96 70 -78L-26 124Q-36 138 -56 132L-138 116Q-156 110 -150 96Z" fill="url(#pad)" />
    <path d="M-150 96L-44 -118Q-38 -130 -26 -131L-130 104Q-134 114 -138 116Q-156 110 -150 96Z" fill="#7a2b0c" />
    {seq(9, (i) => <path key={i} d={`M${-118 + i * 11} ${86 - i * 23.5}L${-34 + i * 11} ${112 - i * 23.5}`} stroke="#6b260b" strokeWidth={6} strokeLinecap="round" />)}
    {seq(9, (i) => <path key={i} d={`M${-118 + i * 11} ${82 - i * 23.5}L${-34 + i * 11} ${108 - i * 23.5}`} stroke="#ffb27b" strokeWidth={2} opacity={0.7} strokeLinecap="round" />)}
    <circle cx={6} cy={100} r={15} fill="#c9ced6" /><circle cx={6} cy={100} r={6} fill="#3a3f48" />
  </g>
);
/** Blok permulaan pecut di bawah lampu sorot tunggal. */
export const P0605StartingBlocks: React.FC = () => {
  const t = useT(), g = 0.82 + 0.14 * wave(t, 1), sw = 40 * wave(t, 1, 0.2);
  return (
    <Sv bg="#0a0a0e">
      <defs>
        <G id="fl" s={[[0, '#2a0f0a'], [1, '#8f3319']]} /><G id="sp" r s={[[0, '#ffd9a8', 0.85], [0.5, '#ff9a55', 0.35], [1, '#ff7a30', 0]]} /><G id="cone" s={[[0, '#ffe7c4', 0.5], [1, '#ffb877', 0.02]]} />
        <G id="pad" a={[0, 0, 1, 1]} s={[[0, '#ff9a4d'], [0.5, '#e85f1c'], [1, '#96330c']]} /><G id="rail" s={[[0, '#eef1f5'], [0.4, '#a4abb6'], [1, '#484e58']]} /><G id="dk" a={[0, 0, 1, 0]} s={[[0, '#050507', 0], [0.55, '#050507', 0.2], [1, '#050507', 0.85]]} />
      </defs>
      <path d="M0 610H1920V1080H0Z" fill="url(#fl)" />
      {GR.map(([x, y, a], i) => <circle key={i} cx={x} cy={y} r={0.8 + (y - 600) / 260} fill={a > 0.5 ? '#c9603a' : '#3b140b'} opacity={0.5} />)}
      {[[-560, -1900], [-180, -620], [190, 640], [560, 1900], [930, 3100]].map(([a, b], i) => <path key={i} d={pl([[700 + a, 610], [700 + a + 8, 610], [700 + b + 46, 1080], [700 + b, 1080]])} fill="#f4e9df" opacity={0.75} />)}
      <path d={pl([[0, 1006], [1920, 1006], [1920, 1048], [0, 1048]])} fill="#f4e9df" opacity={0.9} />
      <ellipse cx={700 + sw * 0.4} cy={880} rx={760} ry={230} fill="url(#sp)" opacity={g} />
      <path d={pl([[560 + sw, -40], [700 + sw, -40], [1340, 940], [60, 940]])} fill="url(#cone)" opacity={g * 0.5} />
      {/* rel tengah */}
      <ellipse cx={700} cy={960} rx={600} ry={26} fill="#000" opacity={0.45} />
      <path d="M190 918L1230 918L1250 954L170 954Z" fill="url(#rail)" /><path d="M170 954H1250V968H170Z" fill="#2c3038" />
      {seq(27, (i) => <ellipse key={i} cx={222 + i * 38} cy={935} rx={8} ry={5} fill="#30353e" />)}
      {[[210, 972], [1210, 972]].map(([x, y], i) => <path key={i} d={`M${x - 10} ${y - 6}l20 0l-10 34Z`} fill="#b7bec8" />)}
      <Pedal x={470} y={820} s={0.95} /><Pedal x={890} y={846} s={1.16} />
      {D.map((d, i) => { const y = fr(d.y / 900 - t * d.k) * 960 - 30; return <circle key={i} cx={d.x + 22 * Math.sin(TAU * (t * d.k + d.p))} cy={y} r={d.s} fill="#ffe2bd" opacity={Math.max(0, Math.sin((Math.PI * (y + 30)) / 960)) * 0.6 * Math.exp(-(((d.x - 690) / 560) ** 2))} />; })}
      <rect width={W} height={H} fill="url(#dk)" />
    </Sv>
  );
};
