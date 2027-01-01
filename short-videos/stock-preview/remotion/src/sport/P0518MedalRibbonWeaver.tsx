import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';
import {mod, lerp, ss, mix, arr, F, Shuttle, Grain, Svg, LG, RG} from './bm';

export const P0518MedalRibbonWeaver: React.FC = () => {
  const t = useT(), N = 12, k = Math.floor(t * N), u = mod(t * N), ev = k % 2 === 0, sh = Math.sin(Math.PI * ss(0, 1, u)) * 46, x0 = 620, adv = t * 680, C = ['#c8242f', '#f4c244', '#fff6e0', '#f4c244', '#c8242f'];
  const sx = (u < 0.5 ? ss(0.1, 0.45, u) : 1), sy = ev ? lerp(330, 790, sx) : lerp(790, 330, sx);
  return (
    <AbsoluteFill><Svg bg="#23272f">
      <defs><LG id="bg" x2={1} y2={1} s={[[0, '#39404c'], [1, '#14171c']]} /><LG id="m" x2={1} y2={0} s={[[0, '#59626f'], [0.4, '#cfd6de'], [1, '#4a525e']]} /><LG id="rb" s={[[0, '#000', 0.35], [0.2, '#000', 0], [0.8, '#000', 0], [1, '#000', 0.4]]} /><RG id="dr" cx={0.4} cy={0.35} s={[[0, '#aab3bf'], [1, '#3a424d']]} /></defs><rect width={W} height={H} fill="url(#bg)" />
      <circle cx={1700} cy={560} r={250} fill="url(#dr)" /><g transform={`rotate(${-t * 360 * 2} 1700 560)`}>{arr(8, (i) => <circle key={i} cx={1700 + Math.cos((i / 8) * TAU) * 190} cy={560 + Math.sin((i / 8) * TAU) * 190} r={22} fill="#23272f" />)}</g>
      {arr(40, (i) => { const s = i / 39, y = 400 + s * 320, up = (i % 2 === 0) === ev ? -1 : 1, hy = y * 0 + lerp(360, 760, s), c = C[Math.min(4, Math.floor(s * 5))]; return <g key={i}><path d={`M${x0} ${y}L1010 ${hy + up * sh}L1230 ${hy + up * sh}L1560 ${lerp(330, 790, s)}`} stroke={mix(c, '#000000', 0.14 + (0.14 * up * sh) / 46)} strokeWidth={5} fill="none" /><path d={`M${F(1560 - mod(adv / 400 + i * 0.137) * 540)} ${0}`} /></g>; })}
      <path d="M-20 400H620V720H-20Z" fill="#c8242f" />{C.map((c, i) => <rect key={i} x={-20} y={400 + i * 64} width={640} height={64} fill={c} />)}{arr(34, (i) => { const x = mod(i * 20 + adv, 680) - 30; return <path key={i} d={`M${F(x)} 400V720`} stroke={i % 2 ? '#000' : '#fff'} strokeWidth={6} opacity={0.11} />; })}<path d={arr(40, (i) => `M-20 ${404 + i * 8}H620`).join('')} stroke="#000" strokeWidth={1.6} opacity={0.18} /><rect x={-20} y={400} width={640} height={320} fill="url(#rb)" />
      <g transform={`translate(${-64 * Math.sin(Math.PI * ss(0.5, 1, u))} 0)`}><rect x={700} y={300} width={22} height={520} fill="url(#m)" />{arr(28, (i) => <rect key={i} x={722} y={318 + i * 17.6} width={30} height={6} fill="#aab3bf" />)}<rect x={752} y={300} width={22} height={520} fill="url(#m)" /></g>
      {[1010, 1120, 1230].map((x, i) => { const dy = (i % 2 === 0) === ev ? -sh * 0.5 : sh * 0.5; return <g key={i} transform={`translate(0 ${F(dy)})`}><rect x={x - 22} y={210} width={44} height={40} rx={8} fill="#f4c244" /><rect x={x - 22} y={870} width={44} height={40} rx={8} fill="#f4c244" />{arr(14, (j) => <path key={j} d={`M${x - 16 + j * 2.4} 250V870`} stroke="#cfd6de" strokeWidth={1.1} opacity={0.5} />)}<path d={`M${x} 210V${60}`} stroke="url(#m)" strokeWidth={18} /></g>; })}
      <rect x={940} y={30} width={370} height={62} rx={16} fill="url(#m)" /><g transform={`translate(860 ${F(sy)})`}><path d="M0 -74C30 -50 34 -20 34 0C34 20 30 50 0 74C-30 50 -34 20 -34 0C-34 -20 -30 -50 0 -74Z" fill="#e0913a" stroke="#7a4210" strokeWidth={5} /><rect x={-15} y={-34} width={30} height={68} rx={12} fill="#fff6e0" /><path d={arr(6, (i) => `M-15 ${-26 + i * 11}H15`).join('')} stroke="#c8242f" strokeWidth={3} /></g><path d={`M640 ${ev ? 400 : 720}L860 ${F(sy)}`} stroke="#fff6e0" strokeWidth={4} />
      <g transform="translate(230 905)"><circle r={104} fill="#a86d12" /><circle cy={-4} r={100} fill="#f4c244" /><circle r={80} fill="none" stroke="#a86d12" strokeWidth={5} /><Shuttle x={-4} y={10} s={1.35} rot={70} tilt={0.3} spin={0.2} line={1.3} pal={{v: '#fff3bd', v2: '#d99f2a', ln: '#a86d12', cork: '#fff3bd', cork2: '#a86d12', band: '#a86d12', th: '#a86d12'}} /></g><path d="M196 720L214 806H246L264 720Z" fill="#c8242f" /><path d="M222 720L226 806H234L238 720Z" fill="#fff6e0" />
    </Svg><Grain a={0.05} /></AbsoluteFill>
  );
};
