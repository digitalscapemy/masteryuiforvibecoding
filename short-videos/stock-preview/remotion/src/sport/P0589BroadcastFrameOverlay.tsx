import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {mod, hold, arr, F, Shuttle, Svg, LG, RG} from './bm';

export const P0589BroadcastFrameOverlay: React.FC = () => {
  const t = useT(), P = 2 * (1760 + 920), C = '#27e0ff', d = mod(t + 0.5), k = hold(d, 0.04, 0.2, 0.84, 0.97), k2 = hold(d, 0.12, 0.27, 0.78, 0.92), k3 = hold(d, 0.2, 0.34, 0.74, 0.87);
  const fr = 'M110 80H1810L1840 110V970L1810 1000H110L80 970V110Z';
  return (
    <AbsoluteFill><Svg bg="#071330">
      <defs><RG id="g" r={0.75} s={[[0, '#17408f'], [0.6, '#0c2258'], [1, '#050d26']]} /><LG id="b" x2={1} y2={0} s={[[0, '#0a1c4a'], [0.5, '#1a4aa8'], [1, '#0a1c4a']]} /><LG id="sw" x2={1} y2={0} s={[[0, '#ffffff', 0], [0.5, '#ffffff', 0.35], [1, '#ffffff', 0]]} /><clipPath id="bar"><path d="M420 880H1500L1470 960H390Z" /></clipPath></defs><rect width={W} height={H} fill="url(#g)" />
      {arr(9, (i) => { const x = mod(i / 9 + t) * 2700 - 500; return <path key={i} d={`M${x} 0H${x + 130}L${x - 270} ${H}H${x - 400}Z`} fill="#3a7ae8" opacity={0.07} />; })}<g opacity={0.16} stroke={C} strokeWidth={4} fill="none"><path d="M500 760L740 380H1180L1420 760ZM960 380V760M620 570H1300M690 460H1230M560 665H1360" /></g>
      <path d={fr} fill="none" stroke="#1f4a9a" strokeWidth={16} /><path d={fr} fill="none" stroke="#071330" strokeWidth={5} />{[0, 0.5].map((o) => <g key={o}><path d={fr} pathLength={P} fill="none" stroke={C} strokeWidth={22} opacity={0.22} strokeDasharray={`700 ${P - 700}`} strokeDashoffset={F(-(t + o) * P)} /><path d={fr} pathLength={P} fill="none" stroke={C} strokeWidth={8} strokeDasharray={`700 ${P - 700}`} strokeDashoffset={F(-(t + o) * P)} /><path d={fr} pathLength={P} fill="none" stroke="#fff" strokeWidth={8} strokeDasharray={`120 ${P - 120}`} strokeDashoffset={F(-(t + o) * P - 580)} /></g>)}
      {[[80, 80, 0], [1840, 80, 90], [1840, 1000, 180], [80, 1000, 270]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-22 150V-22H150L120 8H8V120Z" fill={C} /><path d="M26 92V26H92" stroke="#fff" strokeWidth={6} fill="none" opacity={0.5 + 0.5 * wave(t, 2, i / 4)} /></g>)}
      <g transform={`translate(0 ${F((1 - k) * 260)})`} opacity={k}><path d="M420 880H1500L1470 960H390Z" fill="url(#b)" stroke={C} strokeWidth={4} /><path d="M330 850H470L426 980H286Z" fill={C} /><Shuttle x={376} y={918} s={0.92} rot={55} tilt={0.3} spin={t * TAU} pal={{band: '#0c2258', ln: '#4a6aa8'}} /><path d={`M${F(-300 + mod(t * 3) * 2200)} 870h170l-40 100h-170Z`} fill="url(#sw)" clipPath="url(#bar)" /></g>
      <g transform={`translate(${F((1 - k2) * -700)} 0)`} opacity={k2}><path d="M150 150H560L536 206H150Z" fill="url(#b)" stroke={C} strokeWidth={3} /><path d="M150 212H470L450 256H150Z" fill="#071330" opacity={0.9} stroke="#2a6ac8" strokeWidth={3} /><rect x={150} y={150} width={14} height={106} fill={C} /></g><g transform={`translate(${F((1 - k3) * 700)} 0)`} opacity={k3}><path d="M1770 150H1420L1444 206H1770Z" fill="url(#b)" stroke={C} strokeWidth={3} />{arr(5, (i) => <circle key={i} cx={1500 + i * 50} cy={178} r={11} fill={i < 3 ? C : '#24508f'} />)}<circle cx={1744} cy={178} r={9} fill="#ff4a5a" opacity={0.5 + 0.5 * wave(t, 5)} /></g>
    </Svg></AbsoluteFill>
  );
};
