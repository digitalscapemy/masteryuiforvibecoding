import React from 'react';
import {f1, H, Lg, Rg, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Kedut sarang lebah (smocking): lipatan menegak bertemu berselang-seli di mutiara; bukaan sel bernafas mengikut gelombang. */
const NX = 30, DX = W / (NX - 2), DY = 108, Y0 = 380;
export const K420SmockingPearls: React.FC = () => {
  const t = useT();
  const amp = (x: number, y: number) => (0.36 + 0.13 * wave(t, 1, -(x * 0.6 + y) / 1700)) * Math.min(1, Math.max(0, (y - Y0 + 60) / 60)) + 0.0;
  const px = (k: number, y: number) => { const x = (k - 0.5) * DX, r = (y - Y0) / DY; return x + DX * amp(x, y) * Math.cos(Math.PI * r) * (k % 2 ? 1 : -1); };
  const line = (k: number, o: number) => 'M' + times(57, (n) => { const y = -20 + (n / 56) * (H + 40); return `${f1(px(k, y) + o)} ${f1(y)}`; }).join('L');
  const pearls: [number, number, number][] = [];
  for (let j = 0; j < 7; j++) for (let k = 0; k < NX; k++) { const y = Y0 + j * DY; if ((k + (j % 2 ? 0 : 1)) % 2 === 0) { const a = px(k, y), b = px(k + 1, y); pearls.push([(a + b) / 2, y, k + j * 3]); } }
  return (
    <Svg bg="#a9b79a">
      <defs>
        <Lg id="bg" s={[[0, '#c3cfb2'], [0.4, '#a7b694'], [1, '#7f9170']]} />
        <Rg id="pl" cx={0.35} cy={0.3} r={0.8} s={[[0, '#ffffff'], [0.45, '#f7efe0'], [0.8, '#d9c8ae'], [1, '#a8957a']]} />
        <pattern id="ln" width={6} height={6} patternUnits="userSpaceOnUse"><path d="M0 1H6M1 0V6" stroke="#fff" strokeOpacity={0.1} /><path d="M0 4H6M4 0V6" stroke="#2c3a22" strokeOpacity={0.08} /></pattern>
        <Lg id="top" s={[[0, '#d5dfc6', 0.95], [0.75, '#cdd8bc', 0.75], [1, '#c3cfb2', 0]]} /><Lg id="sh" x2={1} y2={0.4} s={[[0, '#fffbe8', 0.32], [0.5, '#fffbe8', 0], [1, '#22301a', 0.3]]} />
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {times(NX, (k) => <g key={k} fill="none" strokeLinejoin="round"><path d={line(k, 17)} stroke="#4c5f40" strokeOpacity={0.4} strokeWidth={26} /><path d={line(k, 7)} stroke="#6f8460" strokeOpacity={0.75} strokeWidth={24} /></g>)}
      {times(NX, (k) => <g key={k} fill="none" strokeLinejoin="round"><path d={line(k, 0)} stroke="#a9ba94" strokeWidth={24} /><path d={line(k, -4)} stroke="#cbd8b7" strokeWidth={12} /><path d={line(k, -6)} stroke="#eef4dd" strokeWidth={4} strokeOpacity={0.9} /></g>)}
      {pearls.map(([x, y, s], i) => <g key={i} transform={`translate(${f1(x)} ${f1(y)})`}><path d="M-24 -3H24M-24 4H24" stroke="#5d7050" strokeWidth={5} strokeLinecap="round" /><ellipse cx={6} cy={10} rx={16} ry={13} fill="#2c3a22" opacity={0.42} /><circle r={14.5} fill="url(#pl)" /><circle cx={-4.5} cy={-5} r={f1(3 + 1.6 * wave(t, 2, s * 0.09))} fill="#ffffff" /></g>)}
      <rect width={W} height={400} fill="url(#top)" />
      <path d={`M0 330H${W}`} stroke="#f7f1e2" strokeWidth={5} strokeDasharray="16 14" strokeDashoffset={f1(-t * 120)} strokeLinecap="round" /><path d={`M0 300` + times(41, (i) => `q24 ${-24 + 5 * wave(t, 2, i * 0.1)} 48 0`).join('')} stroke="#f7f1e2" strokeWidth={7} fill="none" />
      <rect width={W} height={H} fill="url(#ln)" /><rect width={W} height={H} fill="url(#sh)" /><Vig c="#1c2914" o={0.36} />
    </Svg>
  );
};
