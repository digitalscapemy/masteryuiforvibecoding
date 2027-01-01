import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {rnd, arr, F, Shuttle, Grain, Svg, LG} from './bm';

export const P0522AntTeamCarry: React.FC = () => {
  const t = useT(), K = '#1c0d10', N = 14, gait = 16, adv = t * 2;
  const Ant: React.FC<{x: number; y: number; s: number; p: number; up?: boolean}> = ({x, y, s, p, up}) => { const L = (d: number, k: number) => 15 * wave(t, gait, p + k) * d; const b = 3 * wave(t, gait * 2, p); return <g transform={`translate(${F(x)} ${F(y + b)}) scale(${s})`}><g stroke={K} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M-10 0L${-36 + L(1, 0)} 18L${-50 + L(1, 0)} 62M4 2L${-2 + L(1, 0.5)} 30L${-6 + L(1, 0.5)} 62M18 0L${42 + L(1, 0)} 16L${52 + L(1, 0)} 62`} /><path d={up ? 'M70 -26Q66 -60 44 -84M76 -28Q80 -62 66 -92' : `M78 -26Q100 -50 ${112 + 4 * wave(t, 4, p)} -44M74 -30Q88 -58 ${104 + 4 * wave(t, 4, p)} -64`} strokeWidth={5} /></g><ellipse cx={-52} cy={-8} rx={42} ry={27} fill={K} transform="rotate(-14 -52 -8)" /><ellipse cx={6} cy={-4} rx={26} ry={17} fill={K} /><circle cx={56} cy={-14} r={24} fill={K} /></g>; };
  return (
    <AbsoluteFill><Svg bg="#ff9a4a">
      <defs><LG id="s" s={[[0, '#ffe0a0'], [0.55, '#ff9f4f'], [1, '#e8582f']]} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={1260} cy={520} r={290} fill="#fff1c4" /><circle cx={1260} cy={520} r={360 + 10 * wave(t, 1)} fill="#fff1c4" opacity={0.25} />
      {[0, 1].map((k) => <g key={k} transform={`translate(${(-(adv % 1) + k) * 1920} 0)`}>{arr(10, (i) => { const q = rnd(i + 4), x = i * 192 + q() * 60, h = 180 + q() * 260, b = (q() - 0.5) * 120 + 10 * wave(t, 1, q()); return <path key={i} d={`M${x - 13} 860Q${x + b * 0.3} ${860 - h * 0.6} ${x + b} ${860 - h}Q${x + b * 0.5 + 14} ${860 - h * 0.5} ${x + 15} 860Z`} fill="#b5402a" opacity={0.65} />; })}<g transform="translate(1500 860)"><path d="M0 0C6 -120 -8 -220 10 -330" stroke="#b5402a" strokeWidth={10} fill="none" opacity={0.65} />{arr(18, (i) => <path key={i} d="M0 0V-84" stroke="#b5402a" strokeWidth={3} opacity={0.65} transform={`translate(10 -330) rotate(${i * 20})`} />)}</g></g>)}
      <path d="M0 850C400 836 900 862 1300 846C1560 836 1760 856 1920 850V1080H0Z" fill={K} />{[0, 1].map((k) => <g key={k} transform={`translate(${(-((adv * 1) % 1) + k) * 1920} 0)`}>{arr(12, (i) => { const q = rnd(i + 60), x = i * 160 + q() * 90; return i % 3 ? <path key={i} d={`M${x} 868Q${x + 8} 820 ${x + 30 + 6 * wave(t, 2, q())} 800Q${x + 18} 834 ${x + 20} 868Z`} fill={K} /> : <ellipse key={i} cx={x} cy={852} rx={34} ry={18} fill={K} />; })}</g>)}
      <g transform={`translate(0 ${6 * wave(t, 4)}) rotate(${1.6 * wave(t, 2)} 900 640)`}><Shuttle x={990} y={622} s={6.2} rot={-4} tilt={0.22} spin={0.3} pal={{v: '#fff6e0', v2: '#f0b57a', ln: '#a5482a', cork: '#fffaf0', cork2: '#e59a5c', band: '#c8331f', th: '#a5482a'}} /></g>
      {[610, 760, 910, 1060].map((x, i) => <Ant key={i} x={x} y={788} s={1.05} p={i * 0.27} up />)}<Ant x={1420} y={786} s={1.1} p={0.4} /><Ant x={1620} y={790} s={0.95} p={0.7} /><Ant x={330} y={790} s={0.95} p={0.15} /><Ant x={140} y={792} s={0.9} p={0.55} />
      <g transform="translate(1420 786) scale(1.1)"><path d="M70 -20V-190" stroke={K} strokeWidth={6} /><path d={`M70 -190C${100} ${-200 + 8 * wave(t, 3)} 130 ${-176 + 8 * wave(t, 3, -0.2)} 168 ${-186 + 8 * wave(t, 3, -0.3)}V-130C130 ${-122 + 8 * wave(t, 3, -0.2)} 100 ${-144 + 8 * wave(t, 3)} 70 -134Z`} fill="#c8331f" /></g>{void N}
    </Svg><Grain a={0.07} /></AbsoluteFill>
  );
};
