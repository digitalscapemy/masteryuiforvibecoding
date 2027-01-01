import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {mod, rnd, arr, F, Shuttle, Svg, LG, netFront, Cup} from './bm';

export const P0421SchoolHallSunbeam: React.FC = () => {
  const t = useT(), sh = 46 * wave(t, 1);
  return (
    <AbsoluteFill><Svg bg="#d99a4e">
      <defs><LG id="w" s={[[0, '#b06a34'], [1, '#e0a055']]} /><LG id="f" s={[[0, '#c98240'], [1, '#8f5426']]} /><LG id="b" x1={1} y1={0} x2={0} y2={1} s={[[0, '#fff6c8', 0.85], [1, '#ffe08a', 0]]} /><LG id="sky" s={[[0, '#9ce4ff'], [1, '#fff3c4']]} /><LG id="cu" x2={1} y2={0} s={[[0, '#1f5a46'], [0.5, '#37916c'], [1, '#1f5a46']]} /></defs>
      <rect width={W} height={700} fill="url(#w)" />{arr(33, (i) => <path key={i} d={`M${i * 60} 0V700`} stroke="#8f5426" strokeWidth={3} opacity={0.5} />)}
      <path d="M0 0H1920V90H0Z" fill="#7a451f" />{arr(7, (i) => <path key={i} d={`M${i * 300 - 20} 0H${i * 300 + 20}V120L${i * 300} 150L${i * 300 - 20} 120Z`} fill="#6b3a18" />)}
      <path d="M150 210H930V700H150Z" fill="#6b3a18" /><path d="M180 240H900V620H180Z" fill="#4a2410" />
      {arr(4, (i) => <path key={i} d={`M${180 + i * 50} 240H${232 + i * 50}C${F(226 + i * 50 + 6 * wave(t, 1, i / 4))} 400 ${236 + i * 50} 520 ${230 + i * 50} 620H${180 + i * 50}ZM${900 - i * 50} 240H${848 - i * 50}C${F(854 - i * 50 - 6 * wave(t, 1, i / 4))} 400 ${844 - i * 50} 520 ${850 - i * 50} 620H${900 - i * 50}Z`} fill="url(#cu)" />)}
      <path d={arr(13, (i) => `M${180 + i * 60} 240a30 34 0 0 0 60 0Z`).slice(0, 12).join('')} fill="#2d7a5a" /><rect x={130} y={610} width={820} height={34} fill="#e8b06a" /><rect x={150} y={644} width={780} height={62} fill="#9a5c2a" />
      <g transform="translate(540 612)"><rect x={-120} y={-64} width={240} height={64} rx={4} fill="#a5622c" /><rect x={-120} y={-64} width={240} height={10} fill="#d99a52" /><Cup x={0} y={-62} s={0.5} /></g>
      {[1060, 1340, 1620].map((x, i) => <g key={i}><rect x={x - 14} y={150} width={248} height={420} fill="#6b3a18" /><rect x={x} y={164} width={220} height={392} fill="url(#sky)" /><g opacity={0.9}><ellipse cx={x + 60 + 10 * wave(t, 1, i / 3)} cy={470} rx={90} ry={60} fill="#63b55e" /><ellipse cx={x + 170 + 8 * wave(t, 1, i / 3 + 0.2)} cy={510} rx={80} ry={64} fill="#4a9c54" /></g><path d={`M${x + 220} 540h-220v16h220ZM${x + 110} 164V556M${x} 290H${x + 220}M${x} 424H${x + 220}`} stroke="#8a4f22" strokeWidth={12} fill="#8a4f22" /></g>)}
      <path d="M0 700H1920V1080H0Z" fill="url(#f)" />{arr(15, (i) => <path key={i} d={`M960 420L${-1300 + i * 320} 1080`} stroke="#7a451f" strokeWidth={3} opacity={0.35} clipPath="inset(0)" />).slice(0, 0)}<path d={arr(12, (i) => `M0 ${706 + i * i * 3.1}H${W}`).join('')} stroke="#6b3a18" strokeWidth={2} opacity={0.35} />
      <path d="M330 760H1590L1870 1080H50ZM410 760L170 1080M1510 760L1750 1080M960 760V800M960 905V1080M290 800H1632M196 905H1724" fill="none" stroke="#fffbe8" strokeWidth={9} />
      <path d={netFront(210, 1710, 650, 150, t, 5, 84, 8, 9).mesh} stroke="#fff6dc" strokeWidth={1.6} opacity={0.6} fill="none" /><path d={netFront(210, 1710, 650, 150, t, 5, 84, 8, 9).tape} fill="#fffdf4" /><path d="M210 640V880M1710 640V880" stroke="#2f7a5c" strokeWidth={15} strokeLinecap="round" />
      {[1060, 1340, 1620].map((x, i) => <path key={i} d={`M${x} 164H${x + 220}L${x - 560 + sh} 1040H${x - 960 + sh}Z`} fill="url(#b)" opacity={0.62 + 0.14 * wave(t, 1, i / 3)} />)}
      {arr(60, (i) => { const q = rnd(i + 2), u = mod(q() + t * (1 + (i % 2))), x = 300 + q() * 1400 + 40 * wave(t, 1, q()), y = 950 - u * 750; return <circle key={i} cx={x} cy={y} r={2 + q() * 3.5} fill="#fffbe0" opacity={Math.sin(Math.PI * u) * 0.9} />; })}
      <g><ellipse cx={1180} cy={1000} rx={110} ry={13} fill="#4a2410" opacity={0.4} /><Shuttle x={1225} y={955} s={2.1} rot={158} tilt={0.35} spin={0.3} line={1.6} pal={{ln: '#6b4a2a', th: '#8a6a44', v2: '#e0c9a0', band: '#2f8a62'}} /></g>
    </Svg></AbsoluteFill>
  );
};
