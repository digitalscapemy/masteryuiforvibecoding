import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {Svg, hold, mod, sm} from './kit0104';
/** Poster pertengahan abad: ubi amaryllis di ambang tingkap, batang naik dan empat kuntum mekar. */
export const N0084AmaryllisBulb: React.FC = () => {
  const t = useT(), k = 1 - hold(t, 0.3, 0.5, 0.54, 0.9), h = 120 + 330 * sm(0, 0.75, k), o = sm(0.6, 1, k), by = 800, sx = 1330, sw = 1.4 * wave(t, 1), ty = by - h;
  const petal = 'M0 0C-46 -50 -58 -130 0 -196C58 -130 46 -50 0 0Z';
  return (
    <AbsoluteFill style={{background: '#1f6f78'}}>
      <Svg>
        <rect x={120} y={70} width={1680} height={760} fill="#123f52" />
        {Array.from({length: 60}, (_, i) => { const q = mod(t * (1 + (i % 2)) + i * 0.171); return <circle key={i} cx={130 + ((i * 331) % 1660)} cy={70 + q * 760} r={4 + (i % 4) * 3} fill="#f3ead8" />; })}
        {[[230, 0.9], [420, 1.25], [640, 0.8], [1640, 1.15]].map(([x, s], i) => <g key={i} transform={`translate(${x} 830) scale(${s})`}><path d="M0 -330L70 -200H40L100 -90H56L130 0H-130L-56 -90H-100L-40 -200H-70Z" fill={i % 2 ? '#2c8a80' : '#1a5d66'} /><path d="M0 -330L70 -200H40Q10 -220 -12 -260ZM100 -90H56Q20 -110 -20 -180L40 -200Z" fill="#f3ead8" opacity={0.85} /></g>)}
        <path d="M120 830Q500 770 900 812T1800 790V830Z" fill="#f3ead8" /><path d="M120 70H1800V830H120ZM960 70V830M120 440H1800" fill="none" stroke="#f0c9a0" strokeWidth={34} /><path d="M120 70H1800V830H120Z" fill="none" stroke="#c98a5a" strokeWidth={8} />
        {[[0, 1], [1920, -1]].map(([x, s], i) => <path key={i} d={`M${x} 0H${x + s * 330}C${x + s * (300 + 9 * wave(t, 1))} 260 ${x + s * 230} 470 ${x + s * 70} 620L${x} 640Z`} fill="#e2603c" />)}{[[0, 1], [1920, -1]].map(([x, s], i) => [90, 180, 260].map((q) => <path key={`${i}${q}`} d={`M${x + s * q} 0C${x + s * q * 0.95} 240 ${x + s * q * 0.7} 440 ${x + s * q * 0.25} 620`} stroke="#b5412a" strokeWidth={9} fill="none" />))}
        <rect y={830} width={W} height={46} fill="#f0c9a0" /><rect y={876} width={W} height={210} fill="#c98a5a" /><rect y={876} width={W} height={12} fill="#9c6238" />
        <ellipse cx={sx + 20} cy={846} rx={190} ry={15} fill="#9c6238" opacity={0.7} />
        <g transform={`rotate(${sw} ${sx} ${by})`}>
          {[[-1, 300, 0.9], [1, 260, 1], [-1, 180, 1.2], [1, 330, 0.7]].map(([s, l, b], i) => <path key={i} d={`M${sx + s * 12} ${by}C${sx + s * 50 * b} ${by - l * 0.7} ${sx + s * 130 * b} ${by - l} ${sx + s * 200 * b} ${by - l * 0.66}C${sx + s * 140 * b} ${by - l * 0.78} ${sx + s * 90 * b} ${by - l * 0.5} ${sx + s * 44} ${by}Z`} fill={i % 2 ? '#3fa37c' : '#2c8a68'} />)}
          <path d={`M${sx - 21} ${by}L${sx - 16} ${ty}H${sx + 16}L${sx + 21} ${by}Z`} fill="#5cbf86" /><path d={`M${sx - 12} ${by}L${sx - 9} ${ty}h7L${sx} ${by}Z`} fill="#9be0a8" />
          {[[-62, -36, 1], [62, -36, 1], [0, 0, 1.12]].map(([a, dy, s], i) => <g key={i} transform={`translate(${sx} ${ty + 6}) rotate(${a * (0.3 + 0.7 * o)}) translate(0 ${-36 - 40 * o + dy * 0}) scale(${s * (0.34 + 0.66 * o)})`}><path d="M-15 40Q0 10 15 40L9 76H-9Z" fill="#3fa37c" />{[-76, 76, -40, 40, 0].map((b, j) => <g key={j} transform={`rotate(${b * (0.16 + 0.84 * o)})`}><path d={petal} fill={j < 2 ? '#c42d33' : j < 4 ? '#e2413c' : '#f0564a'} /><path d="M0 -14C-12 -60 -10 -120 0 -164C10 -120 12 -60 0 -14Z" fill="#f9d9c4" opacity={0.85} /></g>)}{[-16, -6, 6, 16].map((b, j) => <g key={j} transform={`rotate(${b * o})`}><path d={`M0 0V${-50 - 66 * o}`} stroke="#f3ead8" strokeWidth={5} /><ellipse cy={-54 - 66 * o} rx={9} ry={5} fill="#f6b83c" /></g>)}</g>)}
        </g>
        <path d={`M${sx - 100} 806C${sx - 116} 750 ${sx - 44} 734 ${sx - 20} 700H${sx + 20}C${sx + 44} 734 ${sx + 116} 750 ${sx + 100} 806Z`} fill="#8a4f32" /><path d={`M${sx - 60} 800C${sx - 64} 760 ${sx - 26} 744 ${sx - 10} 706M${sx + 4} 800V706M${sx + 60} 800C${sx + 60} 762 ${sx + 30} 742 ${sx + 16} 706`} stroke="#c98a5a" strokeWidth={6} fill="none" />
        <path d={`M${sx - 150} 766H${sx + 150}L${sx + 118} 850H${sx - 118}Z`} fill="#f6b83c" /><path d={`M${sx - 142} 788L${sx - 100} 824L${sx - 58} 788L${sx - 16} 824L${sx + 26} 788L${sx + 68} 824L${sx + 110} 788L${sx + 134} 808`} stroke="#123f52" strokeWidth={9} fill="none" strokeLinejoin="round" />
      </Svg>
    </AbsoluteFill>
  );
};
