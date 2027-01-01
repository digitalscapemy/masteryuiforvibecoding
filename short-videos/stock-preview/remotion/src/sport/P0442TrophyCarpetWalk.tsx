import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';
import {mod, lerp, ss, rnd, arr, F, Svg, LG, RG, Cup} from './bm';

export const P0442TrophyCarpetWalk: React.FC = () => {
  const t = useT(), fl = arr(12, (i) => { const q = rnd(i + 8); return {x: i % 2 ? 120 + q() * 420 : 1380 + q() * 420, y: 350 + q() * 330, p: q()}; });
  return (
    <AbsoluteFill><Svg>
      <defs><LG id="w" s={[[0, '#0b1338'], [0.7, '#1c2d74'], [1, '#0f1a4a']]} /><LG id="c" s={[[0, '#16308f'], [0.5, '#2b55dd'], [1, '#15319a']]} x2={1} y2={0} /><LG id="f" s={[[0, '#23346f'], [1, '#090f2b']]} /><RG id="h" s={[[0, '#ffe2a0', 0.75], [1, '#ffc85a', 0]]} /><LG id="g" x2={1} y2={0} s={[[0, '#8a5a12'], [0.3, '#ffe9a8'], [0.55, '#d9982f'], [1, '#7a4c0c']]} /><LG id="b" s={[[0, '#fff0c8', 0.55], [1, '#fff0c8', 0]]} /><RG id="fs" s={[[0, '#fff', 1], [0.15, '#fff', 0.7], [1, '#bcd4ff', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#w)" />
      {arr(13, (i) => <path key={i} d={`M${i * 160 - 20} 0C${i * 160 + 10 + 6 * wave(t, 1, i / 13)} 250 ${i * 160 - 30} 420 ${i * 160 - 10} 690H${i * 160 + 90}C${i * 160 + 70} 420 ${i * 160 + 110 + 6 * wave(t, 1, i / 13)} 250 ${i * 160 + 80} 0Z`} fill="#2b418f" opacity={0.42} />)}
      <circle cx={960} cy={430} r={520} fill="url(#h)" /><path d="M900 -20L640 720H1280L1020 -20Z" fill="url(#b)" opacity={0.85 + 0.12 * wave(t, 1)} /><path d="M300 -20L760 700H1000L380 -20ZM1620 -20L1160 700H920L1540 -20Z" fill="url(#b)" opacity={0.45 + 0.15 * wave(t, 1, 0.4)} />
      <rect y={690} width={W} height={390} fill="url(#f)" />
      <path d={`M840 700H1080L1620 1090H300Z`} fill="url(#c)" /><path d="M840 700L300 1090H346L852 700ZM1080 700L1620 1090H1574L1068 700Z" fill="#f2c65a" />{arr(7, (i) => { const u = mod(i / 7 + t), k = u * u; return <path key={i} d={`M${lerp(848, 346, k)} ${lerp(700, 1090, k)}H${lerp(1072, 1574, k)}`} stroke="#8fb0ff" strokeWidth={1 + k * 9} opacity={0.3 * Math.sin(Math.PI * u)} />; })}
      <path d="M790 690H1130V720H790ZM830 640H1090V692H830Z" fill="#101b4d" /><path d="M830 640H1090V650H830ZM790 690H1130V699H790Z" fill="#f2c65a" /><rect x={880} y={500} width={160} height={142} fill="#1b2a6b" /><rect x={868} y={490} width={184} height={18} rx={4} fill="url(#g)" />
      <Cup x={960} y={492} s={1.02} c="#f2bd4a" d="#a56a14" l="#fff4c4" base="#0d153d" />
      {(() => { const u = ss(0.2, 0.75, mod(t * 2)); return <path d={`M${F(880 + u * 170)} 200l26 -8l-60 190l-26 8Z`} fill="#fff" opacity={0.55 * Math.sin(Math.PI * u)} />; })()}{[[1052, 214, 0], [872, 250, 0.4], [1000, 176, 0.7]].map(([x, y, p], i) => { const s = pulse(mod(t * 2), p, 0.09) + 0.001; return <path key={i} d="M0 -44L7 -7L44 0L7 7L0 44L-7 7L-44 0L-7 -7Z" fill="#fff" transform={`translate(${x} ${y}) scale(${s.toFixed(3)}) rotate(${t * 90})`} />; })}
      {[0, 1, 2, 3].map((i) => { const k = [0.02, 0.17, 0.44, 0.92][i], s = 0.34 + k * 1.15; return [-1, 1].map((d) => { const x = 960 + d * (170 + k * 560), y = 716 + k * 346, n = i < 3 ? [0.17, 0.44, 0.92][i] : 0, x2 = 960 + d * (170 + n * 560), y2 = 716 + n * 346, s2 = 0.34 + n * 1.15; return <g key={`${i}${d}`}>{i < 3 && <path d={`M${x} ${y - 190 * s}Q${(x + x2) / 2} ${(y - 190 * s + y2 - 190 * s2) / 2 + 76 * s2 + 4 * wave(t, 1, i / 3)} ${x2} ${y2 - 190 * s2}`} stroke="#c0304a" strokeWidth={17 * s2} fill="none" strokeLinecap="round" />}<g transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={54} ry={15} fill="url(#g)" /><rect x={-9} y={-210} width={18} height={208} fill="url(#g)" /><circle cy={-222} r={22} fill="#ffe08a" /><circle cx={-6} cy={-229} r={7} fill="#fff" /></g></g>; }); })}
      {fl.map((f, i) => <circle key={i} cx={f.x} cy={f.y} r={110} fill="url(#fs)" opacity={pulse(mod(t * 2), f.p, 0.022)} />)}
    </Svg></AbsoluteFill>
  );
};
