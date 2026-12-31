import React from 'react';
import {f1, H, Lg, mix, Rg, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Kipas art deco bersisik: jaluran emas berpusat + tangkai gandum; kilau emas menyapu pepenjuru, gandum mengembang sedikit. */
const R = 200, DX = 400, DY = 122;
const arc = (r: number) => `M${-r} 0A${r} ${r} 0 0 1 ${r} 0`;
export const K440DecoFanWheat: React.FC = () => {
  const t = useT(), F: [number, number, number][] = [];
  for (let j = 0; j < 12; j++) for (let i = 0; i < 6; i++) F.push([i * DX - 40 + (j % 2 ? DX / 2 : 0), -10 + j * DY, j]);
  return (
    <Svg bg="#06281f">
      <defs><Rg id="fg" cx={0.5} cy={1} r={1} s={[[0, '#0f5a45'], [0.6, '#0a4133'], [1, '#062a21']]} /><Rg id="pn" s={[[0, '#0b4a39'], [1, '#04201a']]} /><Lg id="gd" x2={1} s={[[0, '#fff0b8'], [0.4, '#d8a93c'], [0.6, '#9a6d1c'], [1, '#f1d47e']]} /></defs>
      <rect width={W} height={H} fill="#06281f" />
      {F.map(([x, y], n) => {
        const g = Math.max(0, wave(t, 1, -(x + y * 0.9) / 2700)) ** 5, c = mix('#a97c28', '#fff3c4', 0.12 + 0.88 * g), c2 = mix('#7d5a1c', '#f3d583', 0.1 + 0.9 * g), sp = 1 + 0.12 * g;
        return (
          <g key={n} transform={`translate(${x} ${y})`}>
            <path d={arc(R) + 'Z'} fill="url(#fg)" /><path d={arc(R - 4)} fill="none" stroke={c} strokeWidth={6} /><path d={arc(R - 17)} fill="none" stroke={c2} strokeWidth={2.4} /><path d={arc(R - 27)} fill="none" stroke={c2} strokeWidth={2} strokeDasharray="2 10" strokeLinecap="round" />
            {times(7, (k) => {
              const a = -90 + (k - 3) * 22 * sp, L = 150 - Math.abs(k - 3) * 6;
              return <g key={k} transform={`rotate(${f1(a + 90)})`}><path d={`M0 -26V${-L}`} stroke={c2} strokeWidth={2.6} />{times(6, (m) => <g key={m}><ellipse cx={-6.5} cy={-70 - m * 13} rx={4.2} ry={9.4} transform={`rotate(-24 -6.5 ${-70 - m * 13})`} fill={m % 2 ? c : c2} /><ellipse cx={6.5} cy={-70 - m * 13} rx={4.2} ry={9.4} transform={`rotate(24 6.5 ${-70 - m * 13})`} fill={m % 2 ? c2 : c} /></g>)}<path d={`M0 ${-L}l-8 -20M0 ${-L}v-24M0 ${-L}l8 -20`} stroke={c} strokeWidth={1.8} /></g>;
            })}
            <path d={arc(34) + 'Z'} fill="#06281f" stroke={c} strokeWidth={4} /><path d={arc(17) + 'Z'} fill={c} />
          </g>
        );
      })}
      {/* plat tengah kosong */}
      <g transform="translate(960 540)"><path d="M-500 -170H500L560 -110V110L500 170H-500L-560 110V-110Z" fill="#020d0a" opacity={0.5} transform="translate(10 16)" /><path d="M-500 -170H500L560 -110V110L500 170H-500L-560 110V-110Z" fill="url(#pn)" stroke="url(#gd)" strokeWidth={8} /><path d="M-490 -148H490L538 -100V100L490 148H-490L-538 100V-100Z" fill="none" stroke="url(#gd)" strokeWidth={2.6} />
        {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}>{times(3, (k) => <path key={k} d={`M${520 - k * 16} ${-60 + k * 14}V${60 - k * 14}`} stroke="url(#gd)" strokeWidth={5} opacity={0.6 + 0.4 * wave(t, 2, k / 6)} />)}</g>)}</g>
      <Vig c="#010806" o={0.5} />
    </Svg>
  );
};
