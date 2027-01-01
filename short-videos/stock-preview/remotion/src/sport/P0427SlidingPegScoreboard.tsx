import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';
import {mod, lerp, ss, mix, arr, Shuttle, Racket, Grain, Svg, LG, RG} from './bm';

const ROW = arr(4, (r) => ({y: 250 + r * 128, c: ['#e5533d', '#f2b632', '#2f8f7a', '#3f6fb5'][r], p: r / 4}));
export const P0427SlidingPegScoreboard: React.FC = () => {
  const t = useT();
  const pos = (r: number) => { const q = mod(t + r / 4) * 12, i = Math.floor(q), u = ss(0.25, 0.7, q - i), s = (k: number) => 11 - Math.abs(mod(k, 12) * 2 - 12) * 11 / 12; return lerp(s(i), s(i + 1), u); };
  return (
    <AbsoluteFill><Svg bg="#e7dcc6">
      <defs><LG id="w" s={[[0, '#f0e6d2'], [1, '#cdbd9f']]} /><LG id="b" s={[[0, '#b9783f'], [0.5, '#a5652f'], [1, '#7d4820']]} /><LG id="g" s={[[0, '#3a1f0c'], [1, '#6b3d1a']]} />{ROW.map((r, i) => <RG key={i} id={`p${i}`} cx={0.36} cy={0.3} r={0.75} s={[[0, mix(r.c, '#ffffff', 0.65)], [0.35, r.c], [1, mix(r.c, '#000000', 0.45)]]} />)}<LG id="t" s={[[0, '#d9a066'], [1, '#a86a34']]} /></defs>
      <rect width={W} height={H} fill="url(#w)" /><path d="M0 880H1920V1080H0Z" fill="url(#t)" /><path d={arr(7, (i) => `M0 ${890 + i * 30}C500 ${880 + i * 30} 1300 ${902 + i * 30} 1920 ${888 + i * 30}`).join('')} stroke="#7d4820" strokeWidth={2} opacity={0.3} fill="none" />
      <path d="M230 160L260 900H1720L1690 160Z" fill="#4a2a10" opacity={0.2} transform="translate(24 26)" />
      <path d="M330 850L270 930H350L410 850M1510 850L1570 930H1650L1590 850" fill="#6b3d1a" />
      <rect x={220} y={130} width={1480} height={730} rx={34} fill="url(#b)" /><rect x={220} y={130} width={1480} height={730} rx={34} fill="none" stroke="#e0a868" strokeWidth={5} opacity={0.6} />
      <path d={arr(15, (i) => { const y = 160 + i * 48; return `M240 ${y}C600 ${y + 14 * Math.sin(i)} 1100 ${y - 16 * Math.cos(i * 2)} 1680 ${y + 6}`; }).join('')} stroke="#5f3615" strokeWidth={3} opacity={0.28} fill="none" />
      <g transform="translate(960 190)"><Racket x={-60} y={0} s={0.0001} /></g>
      {ROW.map((r, i) => { const x = 330 + pos(i) * 112; return <g key={i}>
        <rect x={296} y={r.y - 20} width={1330} height={40} rx={20} fill="url(#g)" /><rect x={296} y={r.y + 16} width={1330} height={5} rx={2} fill="#e0a868" opacity={0.5} />
        {arr(12, (k) => <circle key={k} cx={330 + k * 112} cy={r.y + 44} r={k % 5 === 0 ? 10 : 6} fill={k <= pos(i) + 0.3 ? '#fff0cf' : '#5f3615'} />)}
        <rect x={312} y={r.y - 9} width={Math.max(0, x - 312)} height={18} rx={9} fill={r.c} opacity={0.9} /><ellipse cx={x + 10} cy={r.y + 22} rx={48} ry={26} fill="#2a1406" opacity={0.4} /><circle cx={x} cy={r.y} r={42} fill={`url(#p${i})`} /><ellipse cx={x - 12} cy={r.y - 18} rx={15} ry={8} fill="#fff" opacity={0.7} /></g>; })}
      <rect x={300} y={744} width={1320} height={70} rx={14} fill="#8a5226" /><path d={arr(9, (i) => `M${420 + i * 135} 779h60`).join('')} stroke="#e0a868" strokeWidth={6} strokeLinecap="round" opacity={0.5} />
      <Shuttle x={1560} y={970} s={2.4} rot={162} tilt={0.35} spin={0.3} pal={{v2: '#c9bda6', band: '#e5533d'}} /><ellipse cx={1530} cy={1034} rx={170} ry={12} fill="#3a1f0c" opacity={0.3} /><rect x={300} y={968} width={330} height={24} rx={6} fill="#f2b632" /><path d="M630 968l52 12l-52 12Z" fill="#f5e0bd" /><path d="M664 975l18 5l-18 5Z" fill="#3a1f0c" /><rect x={280} y={968} width={26} height={24} rx={6} fill="#e58a8a" />
    </Svg><Grain a={0.07} /></AbsoluteFill>
  );
};
