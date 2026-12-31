import React from 'react';
import {f1, H, Lg, mod, mulberry32, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Kilim kocboynuzu: motif tanduk berundak; barisan menggelongsor berlawanan arah, jumbai hujung beralun di atas lantai batu. */
const U = 14, M = ['.######.....######.', '.#....#.....#....#.', '.#.##.#.....#.##.#.', '.#..#.#..#..#.#..#.', '.####.#.###.#.####.', '......#######......', '.......#####.......', '......#######......', '.....###.#.###.....', '....###..#..###....', '.........#.........', '.......#####.......'];
const RC = [['#a3241f', '#f0e2c4', '#e3a43a'], ['#1f6d6b', '#f0e2c4', '#d9542f'], ['#d99a2b', '#3a1a17', '#a3241f'], ['#7c1a1c', '#7fc0b2', '#f0e2c4']];
const cells = (f: (c: number, r: number) => boolean, w: number, h: number) => { let d = ''; for (let r = 0; r < h; r++) for (let c = 0; c < w;) { if (!f(c, r)) { c++; continue; } let e = c; while (e < w && f(e, r)) e++; d += `M${c * U} ${r * U}h${(e - c) * U}v${U + 0.4}h${-(e - c) * U}z`; c = e; } return d; };
const horn = cells((c, r) => M[r]?.[c] === '#', 19, 12), PW = 24;
const step = cells((c, r) => Math.abs((c % 12) - 5.5) - 0.5 < r * 1.2, PW, 4), step2 = cells((c, r) => Math.abs((c % 12) - 5.5) - 0.5 < (3 - r) * 1.2, PW, 4);
const eye = cells((c, r) => Math.abs(c - 2) + Math.abs(r - 2) < 3 && !(c === 2 && r === 2), 5, 5);
export const K411KilimRamHorn: React.FC = () => {
  const t = useT(), r = mulberry32(12), X0 = 0, L = PW * U, RH = 18 * U;
  return (
    <Svg bg="#8b8379">
      <defs>
        <Lg id="st" s={[[0, '#a59c90'], [1, '#6f675d']]} />
        <pattern id="wf" width={9} height={U} patternUnits="userSpaceOnUse"><path d={`M0 ${U - 1}H9`} stroke="#000" strokeOpacity={0.3} strokeWidth={1.6} /><path d="M0 4H9M0 9H9" stroke="#fff" strokeOpacity={0.1} strokeWidth={1.6} /><path d="M0.6 0V14" stroke="#000" strokeOpacity={0.16} /></pattern>
        <clipPath id="rug"><rect x={X0} y={282} width={W} height={H} /></clipPath>
        <Lg id="lg" x2={1} y2={0.3} s={[[0, '#fff0cf', 0.28], [0.5, '#fff0cf', 0], [1, '#000000', 0.25]]} />
      </defs>
      <rect width={W} height={H} fill="url(#st)" />
      {times(3, (j) => times(6, (i) => <rect key={`${i}${j}`} x={i * 360 - (j % 2) * 180 + 4} y={j * 110 - 30} width={352} height={102} rx={6} fill={['#a79e92', '#968d80', '#b1a99c', '#8f8679'][(i * 3 + j) % 4]} />))}
      <path d={times(120, () => { const x = r() * W, y = r() * 280; return `M${f1(x)} ${f1(y)}l${f1(r() * 9)} ${f1(r() * 5)}`; }).join('')} stroke="#5f574c" strokeWidth={2} opacity={0.5} />
      <rect y={262} width={W} height={36} fill="#000" opacity={0.28} />
      {/* jumbai atas */}
      {times(80, (i) => { const x = i * 24 + 12, s = 7 * wave(t, 2, -i * 0.045) + 4 * wave(t, 1, i * 0.11); return <g key={i} stroke="#efe3c8" strokeLinecap="round" fill="none"><path d={`M${x} 286Q${f1(x + s * 0.3)} 252 ${f1(x + s)} 216M${x} 286Q${f1(x + s * 0.4 - 5)} 254 ${f1(x + s - 8)} 220M${x} 286Q${f1(x + s * 0.4 + 5)} 254 ${f1(x + s + 8)} 221`} strokeWidth={3.4} /><circle cx={f1(x + s * 0.12)} cy={266} r={5} fill="#d8c8a4" stroke="none" /></g>; })}
      <g clipPath="url(#rug)">
        {times(4, (j) => {
          const [bg, a, b] = RC[j], y = 282 + j * RH, off = mod((j % 2 ? -1 : 1) * t * 2) * L;
          return (
            <g key={j}><rect y={y} width={W} height={RH} fill={bg} /><rect y={y} width={W} height={U * 0.9} fill="#1c100e" />
              {times(8, (i) => <g key={i} transform={`translate(${f1((i - 1) * L + off)} ${y})`}>
                <path transform={`translate(0 ${U})`} d={step2} fill={b} /><path transform={`translate(0 ${RH - 4 * U})`} d={step} fill={b} />
                <path transform={`translate(${2.5 * U} ${3.5 * U})`} d={horn} fill={a} /><path transform={`translate(${21 * U - 2} ${6.5 * U})`} d={eye} fill={a} />
              </g>)}
            </g>
          );
        })}
        <rect y={282} width={W} height={H} fill="url(#wf)" />
      </g>
      <rect y={262} width={W} height={H} fill="url(#lg)" /><Vig c="#1a0d08" o={0.42} />
    </Svg>
  );
};
