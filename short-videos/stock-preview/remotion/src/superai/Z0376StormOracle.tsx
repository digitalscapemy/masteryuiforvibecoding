// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';


const DT = Array.from({length: 37 * 64}, (_, i) => { const y = Math.floor(i / 64), x = i % 64; return [x * 31 + (y % 2) * 15.5 - 8, y * 27 - 4]; }).filter(([x, y]) => y < 1000), BL = [[500, 330, 190], [740, 240, 230], [1020, 210, 250], [1290, 270, 220], [1480, 360, 170], [380, 420, 130], [1600, 430, 120], [900, 380, 260], [1200, 400, 230]];
/** Awan ribut dengan kon ramalan; kilat, kon berayun dan hujan, pop art halftone. */
export const Z0376StormOracle: React.FC = () => {
  const t = useT();
  const fa = Math.max(pulse(t, 0.2, 0.035), pulse(t, 0.27, 0.03) * 0.8, pulse(t, 0.68, 0.035), pulse(t, 0.74, 0.025) * 0.7), b1 = Math.max(pulse(t, 0.2, 0.05), pulse(t, 0.27, 0.04)), b2 = Math.max(pulse(t, 0.68, 0.05), pulse(t, 0.74, 0.04)), sw = 9 * wave(t, 1), inC = (x, y, g) => BL.some(([a, b, q]) => Math.hypot(x - a, y - b) < q + g);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect width={W} height={H} fill="#1f6fe0" />{DT.map(([x, y], i) => { const c = inC(x, y, 26); return c ? null : <circle key={i} cx={x} cy={y} r={3 + 8.5 * Math.max(0, 1 - y / 900) + 1.2 * wave(t, 1, x / 800)} fill="#0e3fa8" />; })}<path d="M0 900H1920V1080H0Z" fill="#ffd92e" /><path d="M0 900H1920" stroke="#101a3c" strokeWidth={12} /><g fill="#ff9a1f">{Array.from({length: 130}, (_, i) => <circle key={i} cx={(i % 65) * 30 + (i > 64 ? 15 : 0)} cy={1060 - Math.floor(i / 65) * 28} r={11 - Math.floor(i / 65) * 4} />)}</g>
<g transform={`rotate(${sw} 960 470)`}><path d="M960 480L520 900H1400Z" fill="#fff" opacity={0.3} />{[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1, y = 480 + u * 420; return <path key={i} d={`M${960 - u * 440} ${y}H${960 + u * 440}`} stroke="#fff" strokeWidth={10} strokeDasharray="26 18" opacity={Math.sin(Math.PI * u)} />; })}<path d="M520 900L960 480L1400 900M960 480V900" stroke="#101a3c" strokeWidth={9} strokeDasharray="30 18" fill="none" /></g>{(() => { const x = 960 - Math.tan((sw * Math.PI) / 180) * 430; return <g><ellipse cx={x} cy={925} rx={200} ry={30} fill="#ff4a5a" stroke="#101a3c" strokeWidth={9} /><ellipse cx={x} cy={925} rx={100} ry={14} fill="#fff" stroke="#101a3c" strokeWidth={7} /></g>; })()}
<g stroke="#fff" strokeWidth={10} strokeLinecap="round">{Array.from({length: 46}, (_, i) => { const u = (t * 4 + i * 0.618) % 1, x = 430 + ((i * 211) % 1120), y = 480 + u * 430; return <path key={i} d={`M${x} ${y}l-16 52`} opacity={Math.sin(Math.PI * u) * 0.95} />; })}</g>
{[[b1, 700, 0], [b2, 1270, 1]].map(([b, x, k]) => b > 0.02 && <path key={k} d={k ? `M${x} 480L${x + 90} 480L${x + 40} 640H${x + 120}L${x - 60} 905L${x - 4} 700H${x - 80}Z` : `M${x} 480L${x + 90} 480L${x + 30} 620H${x + 110}L${x - 70} 905L${x - 20} 690H${x - 90}Z`} fill="#ffe83a" stroke="#101a3c" strokeWidth={12} strokeLinejoin="round" opacity={Math.min(1, b * 3)} />)}
<g fill="#101a3c">{BL.map(([x, y, q], i) => <circle key={i} cx={x + 6 * wave(t, 1, i * 0.13)} cy={y + 5 * wave(t, 1, i * 0.21)} r={q + 12} />)}<rect x={300} y={430} width={1390} height={122} rx={60} /></g><g fill={fa > 0.3 ? '#fff' : '#f4f6ff'}>{BL.map(([x, y, q], i) => <circle key={i} cx={x + 6 * wave(t, 1, i * 0.13)} cy={y + 5 * wave(t, 1, i * 0.21)} r={q} />)}<rect x={312} y={430} width={1366} height={110} rx={55} /></g>{DT.map(([x, y], i) => inC(x, y, -26) || (y > 400 && y < 515 && x > 350 && x < 1640) ? <circle key={i} cx={x} cy={y} r={Math.max(0, Math.min(13, (y - 130) / 30 - 3 * fa + 0.8 * wave(t, 1, x / 700)))} fill={fa > 0.25 ? '#ffd92e' : '#5a8ff0'} /> : null)}
<g stroke="#101a3c" strokeWidth={9} fill="none" strokeLinecap="round"><path d="M560 250Q610 180 690 190M900 130Q980 80 1070 110M1300 190Q1380 190 1410 260" /></g><g transform="translate(960 330)"><circle r={82} fill="#ffd92e" stroke="#101a3c" strokeWidth={12} /><circle r={48} fill="#fff" stroke="#101a3c" strokeWidth={9} /><circle cx={-Math.sin((sw * Math.PI) / 180) * 90} cy={12} r={22} fill="#101a3c" /><circle cx={-Math.sin((sw * Math.PI) / 180) * 90 + 7} cy={5} r={7} fill="#fff" /></g>
    </svg></AbsoluteFill>
  );
};
