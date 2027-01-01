import React from 'react';
import {TAU, useT} from '../lib';
import {aff, dig, ez, fr, pg, Svg} from './N0401Kit';

/** Mesin platen: katil menegak kiri dengan huruf 2028 (songsang), platen condong buka-tutup 3 kitar; penggelek dakwat naik turun, helaian siap bertimbun. */
const INK = '#1e1a17', RED = '#c9301f', PAP = '#f3ead6';
export const N0421LetterpressPlaten: React.FC = () => {
  const t = useT(), C = 2, q = fr(t * C + 0.62), a = 0.5 - 0.5 * Math.cos(TAU * q), op = a, fly = TAU * C * 2 * t;
  const hx = 640, hy = 830, ang = op * 56, r = (ang * Math.PI) / 180, L = 470, dx = Math.sin(r), dy = -Math.cos(r);
  const O = [hx + L * dx, hy + L * dy], A = [O[0] + 150, O[1] - 74], B = [hx, hy];
  const roll = Math.sin(Math.PI * Math.min(1, op * 1.02)), ry = 800 - 560 * (q < 0.5 ? roll : roll);
  const hatch = (x: number, y: number, w: number, h: number, g = 9) => Array.from({length: Math.floor(h / g)}, (_, i) => `M${x} ${y + i * g}h${w}`).join('');
  const sheet = (o: number[], ax: number[], b: number[], k: string, im = true) => <g key={k}><polygon points={pg([o, ax, [ax[0] + b[0] - o[0], ax[1] + b[1] - o[1]], b])} fill="#fffaf0" stroke={INK} strokeWidth={3.5} />{im && <g transform={aff(o, ax, b, 400, 260)}>{[0, 1, 2, 3].map((i) => <path key={i} d={dig('F', '2028'[i], 44 + i * 82, 76, 66, 110)} fill={RED} fillRule="evenodd" />)}<path d="M30 40H370M30 222H370" stroke={INK} strokeWidth={5} /></g>}</g>;
  const d = fr(t * C + 0.16), fx = ez(d, 0.1, 0.62);
  return (
    <Svg bg={PAP}>
      <defs><pattern id="h1" width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 4.5H9" stroke={INK} strokeWidth={2.4} /></pattern><pattern id="h2" width={7} height={7} patternUnits="userSpaceOnUse" patternTransform="rotate(-40)"><path d="M0 3.5H7" stroke={INK} strokeWidth={3.2} /></pattern><pattern id="h3" width={12} height={12} patternUnits="userSpaceOnUse"><path d="M0 6H12" stroke={INK} strokeWidth={1.5} /></pattern></defs>
      <rect x={40} y={40} width={1840} height={1000} fill="none" stroke={INK} strokeWidth={4} /><rect x={54} y={54} width={1812} height={972} fill="none" stroke={INK} strokeWidth={1.5} />
      <rect x={56} y={900} width={1808} height={124} fill="url(#h3)" /><path d="M56 900H1864" stroke={INK} strokeWidth={5} />
      {/* roda tenaga */}
      <g transform={`translate(330 640) rotate(${(fly * 180) / Math.PI})`}><circle r={250} fill="none" stroke={INK} strokeWidth={34} /><circle r={250} fill="none" stroke={PAP} strokeWidth={10} strokeDasharray="60 22" /><circle r={236} fill="none" stroke={INK} strokeWidth={4} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d="M-9 0Q-22 -120 -12 -236H12Q-2 -120 9 0Z" fill={INK} transform={`rotate(${i * 60})`} />)}<circle r={46} fill={INK} /><circle r={18} fill={PAP} /></g>
      <path d={`M330 640L${hx + 30} 720`} stroke={INK} strokeWidth={16} />
      {/* rangka */}
      <path d="M430 1000L470 300Q470 260 510 260H600V900H760V1000Z" fill={PAP} stroke={INK} strokeWidth={6} /><path d="M430 1000L470 300Q470 260 510 260H540V1000Z" fill="url(#h1)" /><path d="M560 1000H1000L960 900H600Z" fill={INK} />
      <rect x={566} y={330} width={44} height={500} fill={INK} />{[0, 1, 2, 3].map((i) => <rect key={i} x={606} y={400 + i * 92} width={20} height={66} fill={RED} stroke={INK} strokeWidth={3} />)}
      {/* cakera dakwat */}
      <g transform="translate(570 214) rotate(-18)"><ellipse rx={150} ry={42} fill={INK} /><ellipse rx={138} ry={34} cy={-8} fill={RED} stroke={INK} strokeWidth={4} /><path d={hatch(-90, -24, 120, 30, 8)} stroke={INK} strokeWidth={2} opacity={0.5} transform={`rotate(${8 * Math.sin(fly / 2)})`} /></g>
      <path d={`M700 ${ry}L560 ${ry + 90}`} stroke={INK} strokeWidth={13} opacity={op > 0.12 ? 1 : 0.001} />{op > 0.12 && [0, 62].map((k) => <g key={k} transform={`translate(${664 + (1 - roll) * 0} ${ry + k})`}><circle r={30} fill={RED} stroke={INK} strokeWidth={6} /><path d="M-20 0H20M0 -20V20" stroke={INK} strokeWidth={5} transform={`rotate(${ry * 1.9})`} /></g>)}
      {/* platen */}
      <polygon points={pg([O, A, [A[0] + B[0] - O[0], A[1] + B[1] - O[1]], B])} fill={INK} stroke={INK} strokeWidth={26} strokeLinejoin="round" />
      {(q > 0.5 && q < 0.98) || q < 0.1 || (q > 0.1 && q < 0.42) ? sheet([O[0] + 10 + 8, O[1] + 16], [A[0] - 2, A[1] + 20], [B[0] + 24, B[1] - 46], 'p', q > 0.02 && q < 0.42) : null}
      <circle cx={hx} cy={hy} r={34} fill={PAP} stroke={INK} strokeWidth={9} /><circle cx={hx} cy={hy} r={10} fill={INK} />
      {/* helaian siap */}
      <path d="M1120 900L1180 760H1800L1840 900Z" fill={PAP} stroke={INK} strokeWidth={6} /><path d="M1120 900L1180 760H1230L1180 900Z" fill="url(#h2)" />
      {[5, 4, 3, 2, 1].map((i) => <path key={i} d={`M1236 ${752 - i * -5}L1280 ${560 + i * 5}H1744L1776 ${752 + i * 5}Z`} fill="#fffaf0" stroke={INK} strokeWidth={2} />)}{sheet([1284, 560], [1748, 560], [1236, 752], 'top')}
      {d > 0.06 && d < 0.66 && (() => { const x = (1 - fx) * 840 + fx * 1284, y = 330 + 230 * fx - 230 * Math.sin(Math.PI * fx), k = 1 - fx; return sheet([x, y], [x + 464 - 130 * k, y - 50 * k], [x - 48 * fx - 30 * k, y + 192 + 60 * k], 'fly'); })()}
      <path d={`M1290 200h460M1290 232h460`} stroke={INK} strokeWidth={3} opacity={0} />
    </Svg>
  );
};
