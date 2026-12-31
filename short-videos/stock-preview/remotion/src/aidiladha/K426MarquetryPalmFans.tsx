import React from 'react';
import {f1, H, Lg, lit, mulberry32, pol, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Marquetry: kipas daun palma daripada bilah venir kayu berlainan; bilah keluar dari soket dan masuk semula mengikut gelombang. */
const WOOD = ['#7a4524', '#c98f52', '#e6bd84', '#5a2f1c', '#a8552f', '#d9a566', '#8f5a30'];
const R0 = 34, R1 = 232, NB = 9;
const grain = (sd: number, c: string) => { const r = mulberry32(sd); return times(7, (i) => <path key={i} d={`M${-46 + i * 15} 10Q${f1(-46 + i * 13 + r() * 14)} -120 ${f1(-46 + i * 15 + r() * 10)} -250`} stroke={i % 2 ? lit(c, -0.22) : lit(c, 0.2)} strokeOpacity={0.55} strokeWidth={1.3 + r() * 1.6} fill="none" />); };
const HALF = Math.PI / NB / 2;
const blade = (() => { const a = pol(R0, -Math.PI / 2 - HALF * 0.93), b = pol(R1 - 30, -Math.PI / 2 - HALF * 0.95), c = pol(R1 + 6, -Math.PI / 2), d = pol(R1 - 30, -Math.PI / 2 + HALF * 0.95), e = pol(R0, -Math.PI / 2 + HALF * 0.93); return `M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}Q${f1(b[0] * 0.8)} ${f1(c[1] + 6)} ${f1(c[0])} ${f1(c[1])}Q${f1(d[0] * 0.8)} ${f1(c[1] + 6)} ${f1(d[0])} ${f1(d[1])}L${f1(e[0])} ${f1(e[1])}Z`; })();
export const K426MarquetryPalmFans: React.FC = () => {
  const t = useT(), rr = mulberry32(8), fans: [number, number, number][] = [];
  for (let j = 0; j < 6; j++) for (let i = 0; i < 4; i++) fans.push([820 + i * 470 + (j % 2 ? 235 : 0), 250 + j * 236, i + j * 4]);
  return (
    <Svg bg="#3b2114">
      <defs>
        <Lg id="wn" x2={1} s={[[0, '#6e4024'], [0.5, '#55301a'], [1, '#3e2112']]} /><Lg id="var" x2={1} y2={1} s={[[0, '#fff2d6', 0.4], [0.35, '#fff2d6', 0.05], [0.7, '#000000', 0], [1, '#000000', 0.3]]} />
        <clipPath id="bl"><path d={blade} /></clipPath><Lg id="gloss" x2={1} y2={0} s={[[0, '#ffe9c4', 0], [0.5, '#ffe9c4', 0.26], [1, '#ffe9c4', 0]]} />
      </defs>
      <rect width={W} height={H} fill="url(#wn)" />
      <path d={times(34, (i) => { const y = i * 34 + rr() * 20, a = 10 + rr() * 40; return `M0 ${f1(y)}C200 ${f1(y - a)} 380 ${f1(y + a)} 760 ${f1(y + rr() * 20)}`; }).join('')} stroke="#2c1509" strokeOpacity={0.5} strokeWidth={2.4} fill="none" /><path d={times(20, (i) => { const y = i * 58 + rr() * 30, a = 10 + rr() * 30; return `M0 ${f1(y)}C240 ${f1(y - a)} 420 ${f1(y + a)} 760 ${f1(y)}`; }).join('')} stroke="#a8703f" strokeOpacity={0.35} strokeWidth={2} fill="none" />
      <clipPath id="pn"><rect x={700} width={W} height={H} /></clipPath>
      <g clipPath="url(#pn)"><rect x={700} width={W} height={H} fill="#2c170c" />
        {fans.map(([x, y, n]) => (
          <g key={n} transform={`translate(${x} ${y})`}>
            <path d={`M-246 0A246 246 0 0 1 246 0Z`} fill="#1d0d06" /><path d={`M-240 0A240 240 0 0 1 240 0Z`} fill={n % 2 ? '#3d2212' : '#4b2a16'} />
            {times(NB, (b) => {
              const c = WOOD[(b * 2 + n * 3) % WOOD.length], a = -90 + ((b + 0.5) * 180) / NB, o = Math.max(0, wave(t, 1, -(b / NB) * 0.55 - (x + y) / 2400)) ** 2 * 46;
              return <g key={b} transform={`rotate(${f1(a)})`}><path d={blade} fill="#140803" opacity={0.7} /><g transform={`translate(${f1(o * 0.16)} ${f1(-o)}) scale(${f1((1 + o * 0.0009) * 1000) / 1000})`}><path d={blade} transform={`translate(${f1(3 + o * 0.12)} ${f1(4 + o * 0.34)})`} fill="#0d0502" opacity={0.45} /><path d={blade} fill={c} /><g clipPath="url(#bl)">{grain(b + n * 13, c)}</g><path d={blade} fill="none" stroke={lit(c, 0.4)} strokeOpacity={0.55} strokeWidth={1.6} /></g></g>;
            })}
            <path d="M-40 0A40 40 0 0 1 40 0Z" fill="#efcf9b" stroke="#2c170c" strokeWidth={4} /><path d="M-20 0A20 20 0 0 1 20 0Z" fill="#7a4524" />
          </g>
        ))}
      </g>
      <rect x={684} width={30} height={H} fill="#e6bd84" /><rect x={692} width={14} height={H} fill="#5a2f1c" />{times(24, (k) => <path key={k} d={`M699 ${f1(((k + t * 3) % 24) * 48 - 40)}l7 12l-7 12l-7 -12z`} fill="#f3dcb2" />)}
      <g transform={`translate(${f1(-1300 + t * 4400)} 0) skewX(-22)`}><rect width={620} height={H} fill="url(#gloss)" /></g>
      <rect width={W} height={H} fill="url(#var)" /><Vig c="#120602" o={0.5} />
    </Svg>
  );
};
