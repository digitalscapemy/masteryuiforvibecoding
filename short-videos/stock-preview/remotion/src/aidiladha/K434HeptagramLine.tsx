import React from 'react';
import {f1, H, mix, pol, Rg, Svg, TAU, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Bintang tujuh bucu {7/3} dan {7/2} bersarang dari garis tembaga; denyut cahaya menjelajah setiap laluan. */
const CX = 1230, CY = 545;
const star = (R: number, s: number, o: number) => 'M' + times(7, (i) => { const [x, y] = pol(R, -Math.PI / 2 + (((i * s) % 7) / 7) * TAU + o, CX, CY); return `${x.toFixed(2)} ${y.toFixed(2)}`; }).join('L') + 'Z';
export const K434HeptagramLine: React.FC = () => {
  const t = useT(), L = times(6, (k) => ({R: 450 - k * 68, s: k % 3 === 2 ? 2 : 3, o: (((k % 2 ? -1 : 1) * t + k * 0.0) * TAU) / 7, c: mix('#e79a5b', '#ffd9a0', k / 5)}));
  return (
    <Svg bg="#0f2a22">
      <defs><Rg id="bg" cx={0.64} cy={0.5} r={0.75} s={[[0, '#1d5443'], [0.55, '#12352b'], [1, '#081713']]} /><Rg id="gl" s={[[0, '#ffd9a0', 0.45], [0.5, '#e79a5b', 0.1], [1, '#e79a5b', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {times(26, (i) => <circle key={i} cx={CX} cy={CY} r={40 + i * 48} fill="none" stroke="#7fbfa3" strokeOpacity={0.05 + 0.05 * Math.max(0, wave(t, 1, -i / 26))} strokeWidth={1.6} />)}
      <circle cx={CX} cy={CY} r={520} fill="url(#gl)" opacity={0.6 + 0.2 * wave(t, 1)} />
      {L.map((q, k) => { const d = star(q.R, q.s, q.o); return (
        <g key={k} fill="none" strokeLinejoin="round">
          <path d={d} stroke="#06120e" strokeOpacity={0.5} strokeWidth={8} transform="translate(4 7)" /><path d={d} stroke={mix(q.c, '#5a3216', 0.45)} strokeWidth={5.4} /><path d={d} stroke={q.c} strokeWidth={2.6} />
          <path d={d} pathLength={1} stroke="#ffe9c4" strokeOpacity={0.22} strokeWidth={17} strokeLinecap="round" strokeDasharray={`0.05 ${1 / 7 - 0.05}`} strokeDashoffset={((k % 2 ? 1 : -1) * t * 3) / 7 + k * 0.05} /><path d={d} pathLength={1} stroke="#fffaf0" strokeWidth={4.6} strokeLinecap="round" strokeDasharray={`0.038 ${1 / 7 - 0.038}`} strokeDashoffset={((k % 2 ? 1 : -1) * t * 3) / 7 + k * 0.05 - 0.006} />
        </g>); })}
      {times(7, (i) => { const [x, y] = pol(450, -Math.PI / 2 + ((i + t) / 7) * TAU, CX, CY); return <g key={i}><circle cx={x.toFixed(2)} cy={y.toFixed(2)} r={15} fill="#0f2a22" stroke="#e79a5b" strokeWidth={4} /><circle cx={x.toFixed(2)} cy={y.toFixed(2)} r={6.5} fill="#ffe9c4" /></g>; })}
      <circle cx={CX} cy={CY} r={26} fill="#0f2a22" stroke="#ffd9a0" strokeWidth={4} /><circle cx={CX} cy={CY} r={f1(10 + 3 * wave(t, 2))} fill="#fffaf0" />
      <Vig c="#030a08" o={0.5} />
    </Svg>
  );
};
