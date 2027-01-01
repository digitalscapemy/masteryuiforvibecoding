import React from 'react';
import {AbsoluteFill} from 'remotion';
import {pulse, TAU, useT, W, wave} from '../lib';
import {mod, ss, arr, Shuttle, Racket, Grain, Svg} from './bm';

export const P0475KeepUpBounce: React.FC = () => {
  const t = useT(), n = 5, u = mod(t * n + 0.45), y = 690 - 430 * (1 - (2 * u - 1) ** 2), hit = pulse(mod(t * n + 0.45), 0, 0.06), k = Math.floor(t * n + 0.45), dx = 26 * wave(t, 1), tl = -4 + 6 * wave(t, 1, 0.3), fl = ss(0.1, 0.35, u), rot = -90 + 180 * fl; void k;
  return (
    <AbsoluteFill><Svg bg="#ffd9c4">
      <rect width={W} height={760} fill="#ffdcca" /><circle cx={1180} cy={430} r={330} fill="#ffc6a8" /><circle cx={1180} cy={430} r={240 + 16 * hit} fill="#ffe9dc" />
      <path d="M0 760H1920V1080H0Z" fill="#6fc2ae" /><path d="M0 860H1920M1480 760L1760 1080" stroke="#fff" strokeWidth={14} /><rect y={744} width={W} height={18} fill="#fff" opacity={0.7} />
      <g transform="translate(260 0)"><rect x={-130} y={430} width={34} height={330} fill="#4f9f8c" /><rect x={1360} y={430} width={34} height={330} fill="#4f9f8c" opacity={0} /></g>
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${170 + i * 130} 744)`}><rect x={-46} y={-250 + i * 30} width={92} height={250 - i * 30} rx={18} fill={['#ff9f8a', '#fff3ea', '#7fd0c0'][i]} /><rect x={-46} y={-250 + i * 30} width={92} height={40} rx={16} fill="#fff" opacity={0.6} /></g>)}
      {arr(5, (i) => { const v = mod(t * n + 0.45 + 0.0), r = v * 260; return <ellipse key={i} cx={1180 + dx} cy={730} rx={150 + r} ry={(150 + r) * 0.2} fill="none" stroke="#fff" strokeWidth={8} opacity={i ? 0 : (1 - v) * 0.8} />; })}
      <ellipse cx={1180} cy={985} rx={250} ry={22} fill="#3f8a78" opacity={0.4} />
      <g transform={`translate(${1180 + dx} ${742 + 16 * hit}) rotate(${tl}) scale(1 .3) rotate(-96)`}><Racket x={0} y={0} s={1.5} n={15} sw={2} fw={13} pal={{fr: '#ff6f5e', fr2: '#fff', gr: '#2f6f62', gr2: '#3f8a78', sh: '#fff3ea', st: '#ffffff'}} /></g>
      {arr(4, (i) => <path key={i} d={`M${1180 + dx - 60 + i * 40} ${y + (u < 0.5 ? 130 : -150)}v${(u < 0.5 ? 1 : -1) * 60 * Math.abs(1 - 2 * u)}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.9 * Math.abs(1 - 2 * u)} />)}
      <Shuttle x={1180 + dx} y={y - 20 + 0} s={2.5} rot={rot} tilt={0.3} spin={TAU * t * 2} pal={{band: '#ff6f5e', v2: '#dfd2d6', ln: '#b9a4a8'}} />
    </Svg><Grain a={0.06} /></AbsoluteFill>
  );
};
