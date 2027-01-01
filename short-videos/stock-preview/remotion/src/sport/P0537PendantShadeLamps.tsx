import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {mod, mix, arr, Shuttle, Racket, Grain, Svg, LG, RG} from './bm';

export const P0537PendantShadeLamps: React.FC = () => {
  const t = useT(), L = [{x: 420, y: 430, s: 3.7, p: 0, k: 1}, {x: 960, y: 330, s: 3.1, p: 0.3, k: 1}, {x: 1470, y: 480, s: 4.1, p: 0.62, k: 1}];
  return (
    <AbsoluteFill><Svg bg="#16362c">
      <defs><LG id="w" s={[[0, '#173d31'], [1, '#0d241c']]} /><RG id="g" s={[[0, '#ffd88a', 0.8], [0.35, '#ffb95a', 0.28], [1, '#ffb95a', 0]]} /><LG id="c" s={[[0, '#ffdf9a', 0.5], [1, '#ffdf9a', 0]]} /><LG id="t" s={[[0, '#a5683a'], [1, '#5f361a']]} /></defs><rect width={W} height={H} fill="url(#w)" />{arr(17, (i) => <rect key={i} x={i * 120 + 8} y={0} width={104} height={820} rx={3} fill={i % 2 ? '#1c4738' : '#193f32'} />)}<rect y={800} width={W} height={20} fill="#0d241c" />
      <path d="M0 880H1920V1080H0Z" fill="url(#t)" /><rect y={872} width={W} height={18} fill="#c98a50" />
      {L.map((l, i) => { const b = 0.8 + 0.2 * wave(t, 1, l.p), a = 3.6 * wave(t, 1, l.p + 0.1), top = 66 * l.s; return <g key={i}><ellipse cx={l.x + a * -8} cy={930} rx={330} ry={44} fill="url(#g)" opacity={b} /><g transform={`rotate(${a} ${l.x} -40)`}><path d={`M${l.x} -60V${l.y - 20 * l.s}`} stroke="#0a1a14" strokeWidth={7} /><path d={`M${l.x - 31 * l.s} ${l.y + 64 * l.s}L${l.x - 300} 930H${l.x + 300}L${l.x + 31 * l.s} ${l.y + 64 * l.s}Z`} fill="url(#c)" opacity={b * 0.7} /><circle cx={l.x} cy={l.y + 44 * l.s} r={300} fill="url(#g)" opacity={b} /><Shuttle x={l.x} y={l.y} s={l.s} rot={-90} tilt={-0.2} spin={0.2} pal={{v: mix('#ffe2a5', '#fffbe8', b), v2: '#e0a04a', ln: '#a5682a', cork: '#c98a50', cork2: '#7a4a20', band: '#e8c070', th: '#a5682a'}} /><ellipse cx={l.x} cy={l.y + 58 * l.s} rx={20 * l.s} ry={5 * l.s} fill="#fffbe0" opacity={0.85 * b} /></g>{void top}</g>; })}
      <g transform="translate(260 880)"><path d="M-70 0V-70H50V0Q50 20 30 20H-50Q-70 20 -70 0Z" fill="#fff3df" transform="translate(0 -20)" /><path d="M50 -74C90 -74 90 -26 50 -26" stroke="#fff3df" strokeWidth={13} fill="none" /><ellipse cx={-10} cy={-90} rx={60} ry={10} fill="#7a4420" />{[0, 1, 2].map((i) => { const k = mod(t * 2 + i / 3); return <path key={i} d={`M${-40 + i * 30} ${-106 - k * 90}q12 -18 0 -36t0 -36`} stroke="#fff3df" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.4 * Math.sin(Math.PI * k)} />; })}</g>
      <g transform="translate(1240 872) rotate(-90) translate(0 120)"><g transform="scale(.36 1)"><Racket x={0} y={0} s={0.86} n={12} pal={{fr: '#e8c070', gr: '#2f1a0c', sh: '#fff3df'}} /></g></g>
    </Svg><Grain a={0.06} /></AbsoluteFill>
  );
};
