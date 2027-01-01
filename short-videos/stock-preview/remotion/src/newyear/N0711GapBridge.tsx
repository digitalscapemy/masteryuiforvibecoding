import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
const N = 11;
const Sh = ({d, c, x = 9, y = 13}: any) => <><path d={d} fill="#3a2030" opacity={0.22} transform={`translate(${x} ${y})`} /><path d={d} fill={c} /></>;
/** Papan jambatan menyambung satu demi satu merentas jurang antara dua tebing. */
export const N0711GapBridge: React.FC = () => {
  const t = useT();
  const T = md(t + 0.55), sag = (u: number) => 90 * Math.sin(Math.PI * u), sun = wave(t, 1) * 10;
  return (
    <AbsoluteFill style={{background: '#ffd9b0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb56b" /><stop offset="1" stopColor="#ffe9c9" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><Sh d={`M960 ${150 + sun}a190 190 0 1 0 1 0Z`} c="#fff3d6" />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${md(i * 780 + t * 2340, 2340) - 330} ${130 + i * 90})`}><Sh d="M0 60Q-14 6 46 12Q70 -44 132 -24Q196 -46 216 12Q276 10 274 60Z" c="#fff" /></g>)}
<Sh d="M0 620L220 470L420 560L640 420L880 560L1120 450L1340 560L1560 430L1920 600V1090H0Z" c="#f2a07a" /><Sh d="M0 760L260 640L520 730L800 640L1100 740L1420 650L1700 730L1920 680V1090H0Z" c="#d97a66" />
{[0, 1, 2, 3].map((i) => <path key={i} d={`M${540 + i * 40} ${960 + i * 30}${'q40 -18 80 0t80 0'.repeat(5)}`} transform={`translate(${wave(t, 1, i * 0.2) * 30} 0)`} stroke="#ffe0c0" strokeWidth={9} fill="none" opacity={0.7} />)}
<Sh d="M-20 590H430Q470 600 460 640L440 700Q480 760 450 840L470 960L430 1100H-20Z" c="#1f6f72" x={16} /><Sh d="M-20 690H400L420 800L390 1100H-20Z" c="#185a5e" /><Sh d="M1940 590H1490Q1450 600 1460 640L1480 700Q1440 760 1470 840L1450 960L1490 1100H1940Z" c="#1f6f72" x={-10} /><Sh d="M1940 690H1520L1500 800L1530 1100H1940Z" c="#185a5e" /><path d="M-20 590H430Q462 598 460 622Q200 640 -20 626ZM1940 590H1490Q1458 598 1460 622Q1700 640 1940 626Z" fill="#3fa48a" />
{[[120, 590, 1.1], [250, 592, 0.75], [1690, 590, 1.2], [1830, 592, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 2, i * 0.2) * 1.6})`}><path d="M-9 0V-60H9V0Z" fill="#7a4a30" /><Sh d="M0 -250L70 -130H40L90 -50H-90L-40 -130H-70Z" c={i % 2 ? '#3fa48a' : '#2f8a78'} x={6} y={8} /></g>)}
{[[430, 1], [1490, -1]].map(([x]) => <Sh key={x} d={`M${x - 16} 600V420H${x + 16}V600Z`} c="#8a4f30" />)}<path d={`M430 436Q960 ${640} 1490 436`} stroke="#8a4f30" strokeWidth={11} fill="none" />
{Array.from({length: N}, (_, i) => { const u = (i + 0.5) / N, o = Math.min(i, N - 1 - i) / 6, a = 0.03 + o * 0.45, g = ss(a, a + 0.09, T), e = ss(0.84 + (1 - o) * 0.06, 0.92 + (1 - o) * 0.06, T), v = g * (1 - e), x = 446 + u * 1028, y = 596 + sag(u) + (1 - g) * -260 + e * 420, r = (u - 0.5) * -32 + (1 - g) * 70 + e * 60; return v > 0.01 && <g key={i}>{g > 0.98 && e < 0.02 && <path d={`M${x} ${596 + sag(u)}V${436 + 102 * 4 * u * (1 - u)}`} stroke="#8a4f30" strokeWidth={6} />}<g transform={`translate(${x} ${y}) rotate(${r * (g > 0.98 && e < 0.02 ? 1 : 1)}) scale(${0.6 + 0.4 * g})`} opacity={Math.min(1, v * 4)}><Sh d="M-44 -14H44V16H-44Z" c={i % 2 ? '#f08a3c' : '#ffb35c'} /><path d="M-34 -4H30M-34 7H10" stroke="#a85a1c" strokeWidth={3} opacity={0.5} /></g></g>; })}
{(() => { const go = ss(0.5, 0.8, T), x = 250 + go * 1420, u = cl((x - 446) / 1028), y = 590 + (x > 446 && x < 1474 ? sag(u) - 10 : 0), vis = T > 0.48 ? 1 - ss(0.84, 0.9, T) : 0; return <g opacity={vis * ss(0.48, 0.5, T)} transform={`translate(${x} ${y - 46})`}><circle r={46} fill="#3a2030" opacity={0.25} cx={6} cy={10} /><g transform={`rotate(${go * 1420 * 1.25})`}><circle r={46} fill="#e0485a" /><path d="M-46 0A46 46 0 0 1 46 0Z" fill="#fff3d6" /><circle r={14} fill="#ffcf5c" /></g></g>; })()}
      </svg>
    </AbsoluteFill>
  );
};
