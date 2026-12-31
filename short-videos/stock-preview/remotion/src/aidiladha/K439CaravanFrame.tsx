import React from 'react';
import {Camel, f1, H, Lg, mod, mulberry32, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Bingkai karavan: baris unta bermuatan di atas (ke kanan) dan bawah (ke kiri); tiang sisi berhias wajik mengalir; tengah kosong. */
const PAL: [string, string, string][] = [['#a4502f', '#2f6b4f', '#f6e6c2'], ['#7b3a24', '#d99a2b', '#8e2f22'], ['#b8693c', '#8e2f22', '#f6e6c2'], ['#8a4528', '#2c5f7a', '#f2c14e']];
const Palm: React.FC<{x: number; s: number; t: number; ph: number}> = ({x, s, t, ph}) => (
  <g transform={`translate(${x} 0) scale(${s})`}><path d="M-7 0C-4 -50 4 -90 14 -150L24 -148C16 -90 10 -50 9 0Z" fill="#8a5a34" /><g transform="translate(19 -150)">{[-165, -135, -105, -75, -40, -10, 20].map((a, i) => <path key={i} transform={`rotate(${f1(a + 4 * wave(t, 1, ph + i * 0.07))})`} d="M0 0C24 -20 62 -18 88 8C58 -2 28 4 0 6Z" fill={i % 2 ? '#2f6b4f' : '#3f8560'} />)}<circle cx={-5} cy={8} r={7} fill="#d99a2b" /><circle cx={7} cy={9} r={7} fill="#c27a22" /></g></g>
);
export const K439CaravanFrame: React.FC = () => {
  const t = useT(), r = mulberry32(9), SP = 330;
  const row = (y: number, d: number) => times(8, (i) => { const x = mod(i * SP + d * t * SP * 4, 8 * SP) - SP, c = PAL[i % 2 ? 1 + (i % 4 === 3 ? 2 : 0) : (i % 4 === 2 ? 2 : 0)]; return <g key={i} transform={`translate(${f1(x)} ${y}) scale(${d * 0.58} 0.58)`}><Camel c={c[0]} ph={t * 9 + i * 0.25} st={210} load={c[1]} load2={c[2]} /></g>; });
  return (
    <Svg bg="#f7ead0">
      <defs><Lg id="bg" x2={1} s={[[0, '#fcf3df'], [1, '#efdcb6']]} /><Lg id="sky" s={[[0, '#f3b98a'], [1, '#fae0b4']]} /><clipPath id="tp"><rect x={92} y={34} width={W - 184} height={190} /></clipPath><clipPath id="bt"><rect x={92} y={H - 224} width={W - 184} height={190} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {[['tp', 34, 1], ['bt', H - 224, -1]].map(([id, y, d]) => (
        <g key={id as string} clipPath={`url(#${id})`}><rect x={92} y={y as number} width={W} height={190} fill="url(#sky)" />
          <path d={`M60 ${(y as number) + 150}` + times(8, (i) => `q125 ${-50 - (i % 3) * 14} 250 0`).join('') + `V${(y as number) + 200}H60Z`} fill="#e9b877" />
          {times(6, (i) => <g key={i} transform={`translate(0 ${(y as number) + 158})`}><Palm x={190 + i * 310} s={0.62 + (i % 2) * 0.14} t={t} ph={i * 0.21} /></g>)}
          <rect x={60} y={(y as number) + 166} width={W} height={40} fill="#c98a4b" />{row((y as number) + 170, d as number)}
        </g>
      ))}
      {[[92, 34, W - 184, 190], [92, H - 224, W - 184, 190]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="none" stroke="#7b3a24" strokeWidth={7} />)}
      {[34, W - 150].map((x, s) => (
        <g key={x}><rect x={x} y={34} width={116} height={H - 68} fill="#2f6b4f" stroke="#7b3a24" strokeWidth={7} /><clipPath id={`s${s}`}><rect x={x + 6} y={40} width={104} height={H - 80} /></clipPath>
          <g clipPath={`url(#s${s})`}>{times(11, (i) => { const y = mod(i * 112 + (s ? 1 : -1) * t * 224, 11 * 112) - 60, X = x + 58; return <g key={i} transform={`translate(${X} ${f1(y)})`}><path d="M0 -50L42 0L0 50L-42 0Z" fill="#d99a2b" /><path d="M0 -32L27 0L0 32L-27 0Z" fill="#8e2f22" /><path d="M0 -15L13 0L0 15L-13 0Z" fill="#f6e6c2" /><path d="M-52 -56L-34 -56L-52 -34ZM52 -56L34 -56L52 -34Z" fill="#f6e6c2" /></g>; })}</g></g>
      ))}
      {[[92, 129], [W - 92, 129], [92, H - 129], [W - 92, H - 129]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-76} y={-104} width={152} height={208} rx={8} fill="#8e2f22" stroke="#f6e6c2" strokeWidth={6} /><g transform={`rotate(${f1((i % 2 ? -1 : 1) * t * 90)})`}><path d="M-38 -38h76v76h-76zM0 -54L54 0L0 54L-54 0Z" fill="#d99a2b" /><circle r={24} fill="#f6e6c2" /><circle r={11} fill="#2f6b4f" /></g></g>)}
      <rect x={196} y={262} width={W - 392} height={H - 524} rx={10} fill="none" stroke="#c98a4b" strokeWidth={5} /><rect x={210} y={276} width={W - 420} height={H - 552} rx={6} fill="none" stroke="#c98a4b" strokeWidth={3} strokeDasharray="4 16" strokeLinecap="round" strokeDashoffset={f1(-t * 100)} />
      <path d={times(260, () => `M${f1(200 + r() * 1520)} ${f1(270 + r() * 540)}h.1`).join('')} stroke="#b98a50" strokeOpacity={0.3} strokeWidth={3} strokeLinecap="round" /><Vig c="#5a2f12" o={0.25} />
    </Svg>
  );
};
