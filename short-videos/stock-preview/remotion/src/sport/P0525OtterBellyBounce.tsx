import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';
import {mod, ss, arr, F, Shuttle, Svg} from './bm';

export const P0525OtterBellyBounce: React.FC = () => {
  const t = useT(), n = 5, u = mod(t * n + 0.5), y = 420 - 330 * (1 - (2 * u - 1) ** 2) + 190, hit = pulse(mod(t * n + 0.5), 0, 0.08), bob = 9 * wave(t, 2) + 13 * hit, fl = ss(0.08, 0.34, u);
  const wv = (y0: number, a: number, k: number, p: number) => `M0 ${H}` + arr(33, (i) => `L${i * 60} ${F(y0 + a * wave(t, k, -i / 10 + p))}`).join('') + `V${H}Z`;
  return (
    <AbsoluteFill><Svg bg="#bdeaf4">
      <rect width={W} height={H} fill="#c8eff7" /><circle cx={1500} cy={230} r={105} fill="#ffb26b" /><circle cx={1500} cy={230} r={142 + 6 * wave(t, 1)} fill="#ffb26b" opacity={0.25} />{[[200, 170, 1], [900, 110, 0.7], [1250, 330, 0.55]].map(([x, yy, s], i) => <path key={i} d="M-110 30C-150 30 -150 -14 -108 -16C-100 -60 -40 -68 -16 -38C14 -74 76 -58 82 -18C124 -22 134 30 96 30Z" fill="#fff" opacity={0.9} transform={`translate(${x + 30 * wave(t, 1, i / 3)} ${yy}) scale(${s})`} />)}
      <path d="M0 560L220 400L380 500L560 360L820 560ZM1300 560L1560 420L1700 500L1920 380V560Z" fill="#8fcfe0" /><path d="M500 406L560 360L640 420L596 412L566 430Z" fill="#fff" /><rect y={550} width={W} height={530} fill="#4fb0d0" /><path d={wv(600, 10, 1, 0.2)} fill="#5fbedb" />
      {arr(4, (i) => { const k = mod(t * n + 0.5 + i) / 1, r = 300 + (i === 0 ? k : 0) * 420; return i === 0 ? <ellipse key={i} cx={980} cy={830} rx={r + 120} ry={(r + 120) * 0.17} fill="none" stroke="#fff" strokeWidth={9} opacity={(1 - k) * 0.7} /> : null; })}
      <g transform={`translate(980 ${F(760 + bob)}) rotate(${1.6 * wave(t, 2, 0.2)})`}>
        <path d={`M330 30C430 20 500 ${F(-10 + 20 * wave(t, 4))} 560 ${F(-46 + 34 * wave(t, 4, -0.15))}C540 ${F(20 + 20 * wave(t, 4))} 450 84 330 90Z`} fill="#7a4a2c" /><path d="M-300 40C-260 -40 -100 -84 90 -76C250 -70 350 -20 360 44C360 100 200 130 20 130C-160 130 -290 110 -300 40Z" fill="#9a6238" /><path d="M-240 20C-180 -40 -60 -70 90 -64C220 -58 300 -20 306 20C240 46 60 60 -60 56C-160 54 -220 44 -240 20Z" fill="#e8c9a0" />
        <path d={`M250 -30C280 ${-70 + 10 * wave(t, 4)} 330 ${-90 + 10 * wave(t, 4)} 352 ${-70 + 10 * wave(t, 4)}C356 -40 320 -10 280 0ZM300 -4C340 -40 392 -50 404 -24C400 6 350 24 312 22Z`} fill="#7a4a2c" />
        {[-1, 1].map((d) => <path key={d} d={`M${-70 + d * 60} ${-40}C${-70 + d * 110} ${-96 - 26 * hit} ${-50 + d * 120} ${-130 - 36 * hit} ${-40 + d * 96} ${-136 - 36 * hit}`} stroke="#7a4a2c" strokeWidth={38} strokeLinecap="round" fill="none" />)}
        <g transform={`rotate(${-8 + 6 * wave(t, 2)} -300 0)`}><circle cx={-330} cy={-4} r={98} fill="#9a6238" /><circle cx={-392} cy={-78} r={25} fill="#7a4a2c" /><circle cx={-270} cy={-88} r={25} fill="#7a4a2c" /><ellipse cx={-336} cy={26} rx={66} ry={50} fill="#e8c9a0" /><ellipse cx={-340} cy={4} rx={20} ry={14} fill="#2b1a14" /><path d="M-340 18V34M-340 34Q-360 52 -380 38M-340 34Q-320 52 -300 38" stroke="#2b1a14" strokeWidth={6} fill="none" strokeLinecap="round" /><path d={u > 0.3 && u < 0.7 ? 'M-392 -24a12 15 0 1 0 1 0ZM-292 -28a12 15 0 1 0 1 0Z' : 'M-392 -26a12 13 0 1 0 1 0ZM-292 -30a12 13 0 1 0 1 0Z'} fill="#2b1a14" /><path d="M-396 30L-470 18M-394 42L-466 54M-282 28L-214 14M-284 40L-216 52" stroke="#2b1a14" strokeWidth={4} strokeLinecap="round" /></g></g>
      <Shuttle x={980 + 20 * wave(t, 1)} y={y + 20} s={2.3} rot={-90 + 180 * fl} tilt={0.3} spin={TAU * t * 2} pal={{band: '#ff7a3c', v2: '#c0dbe6', ln: '#94b9c8'}} />
      <path d={wv(850, 12, 2, 0)} fill="#3a9bc0" opacity={0.92} /><path d={wv(930, 14, 1, 0.5)} fill="#2b84ab" />{arr(9, (i) => <path key={i} d={`M${F(mod(i / 9 + t) * 2100 - 120)} ${890 + (i % 3) * 56}q22 -18 44 0t44 0`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />)}
    </Svg></AbsoluteFill>
  );
};
