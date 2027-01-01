import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {mod, hold, rnd, arr, Grain, Svg, LG} from './bm';

const GRN = (() => { const q = rnd(4); return arr(620, () => ({x: -200 + q() * 620, y: (q() - 0.5) * 520, r: 4 + q() * 15, c: q(), a: q() * 3})); })();
export const P0502CorkCrossSection: React.FC = () => {
  const t = useT(), o = hold(mod(t + 0.5), 0.1, 0.4, 0.62, 0.92), dx = 190 * o, Cp = 'M640 300H960C1130 300 1250 420 1250 560C1250 700 1130 820 960 820H640Z';
  return (
    <AbsoluteFill><Svg bg="#e9f2ea">
      <defs><LG id="bg" x2={1} y2={1} s={[[0, '#eef7ee'], [1, '#bcdcc6']]} /><clipPath id="c"><path d={Cp} /></clipPath><LG id="k" s={[[0, '#fff7e6'], [0.5, '#f0e2c6'], [1, '#c2a676']]} /><LG id="f" s={[[0, '#ffffff'], [1, '#b9cad0']]} /><LG id="in" s={[[0, '#d9a763'], [0.5, '#c98f4a'], [1, '#a56d30']]} /></defs>
      <rect width={W} height={H} fill="url(#bg)" /><g transform="translate(330 0)"><ellipse cx={860} cy={910} rx={620} ry={34} fill="#3a6a4c" opacity={0.22} />
      {arr(7, (i) => { const y = 340 + i * 73, k = (i - 3) / 3; return <g key={i}><path d={`M${700 - dx * 0} ${y}L${-60} ${560 + (y - 560) * 1.75}`} stroke="#dfe8ea" strokeWidth={19} /><path d={`M700 ${y}L-60 ${560 + (y - 560) * 1.75}`} stroke="#9fb3b8" strokeWidth={4} transform="translate(0 7)" /><path d={`M${330} ${560 + (y - 560) * 1.36 - 12}C${200} ${560 + (y - 560) * 1.5 - 52} ${20} ${560 + (y - 560) * 1.75 - 60} ${-420} ${560 + (y - 560) * 2.1 - 40}V${560 + (y - 560) * 2.1 + 40}C${20} ${560 + (y - 560) * 1.75 + 56} ${200} ${560 + (y - 560) * 1.5 + 44} 330 ${560 + (y - 560) * 1.36 + 12}Z`} fill="url(#f)" stroke="#a5b9bd" strokeWidth={3} opacity={0.95} />{void k}</g>; })}
      {[430, 540].map((x, i) => <path key={i} d={`M${x} ${560 - 262 - (640 - x) * 0.32}Q${x - 30} 560 ${x} ${560 + 262 + (640 - x) * 0.32}`} stroke="#1f8f5c" strokeWidth={15} fill="none" strokeLinecap="round" />)}
      <path d={Cp} fill="url(#in)" /><g clipPath="url(#c)">{GRN.map((g, i) => <ellipse key={i} cx={840 + g.x} cy={560 + g.y} rx={g.r} ry={g.r * 0.7} fill={g.c > 0.5 ? '#e6bd80' : '#8f5c28'} opacity={0.35 + 0.15 * wave(t, 1, g.a)} transform={`rotate(${g.a * 60} ${840 + g.x} ${560 + g.y})`} />)}<path d="M640 300H1250V820H640Z" fill="none" /><path d="M980 300V820" stroke="#7a4a1e" strokeWidth={4} strokeDasharray="14 10" opacity={0.6} /></g>
      {arr(7, (i) => <g key={i}><rect x={640} y={327 + i * 73} width={170} height={27} fill="#6b3f18" opacity={0.55} /><rect x={636} y={331 + i * 73} width={166} height={19} rx={9} fill="#f6fafa" /><path d={`M640 ${346 + i * 73}H796`} stroke="#9fb3b8" strokeWidth={4} /><circle cx={800} cy={340.5 + i * 73} r={17 + 4 * wave(t, 2, i / 7)} fill="#ffdf7a" opacity={0.35 * o + 0.1} /></g>)}
      <path d={Cp} fill="none" stroke="#fff3dc" strokeWidth={9} />
      <g transform={`translate(${dx * 1.5} ${-dx * 0.5}) rotate(${10 * o} 1000 560)`} opacity={1}><path d={Cp} fill="#3a2410" opacity={0.18 * o} transform="translate(26 34)" /><path d={Cp} fill="url(#k)" opacity={1 - 0.0} style={{display: o < 0.001 ? undefined : undefined}} /><path d="M640 300H712V820H640Z" fill="#1f8f5c" /><path d="M640 300H712V340H640Z" fill="#5fc492" opacity={0.7} /><path d="M760 348H960C1060 348 1130 394 1168 452" stroke="#fff" strokeWidth={26} strokeLinecap="round" fill="none" opacity={0.75} /><path d={arr(16, (i) => `M${760 + ((i * 83) % 330)} ${430 + ((i * 131) % 330)}h${10 + (i % 4) * 7}`).join('')} stroke="#c2a676" strokeWidth={5} strokeLinecap="round" /></g></g>
    </Svg><Grain a={0.05} /></AbsoluteFill>
  );
};
