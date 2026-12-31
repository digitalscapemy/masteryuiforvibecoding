import React from 'react';
import {f1, H, Lg, mix, Rg, Svg, TAU, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Guilloche ala ukiran sijil: 3 keluarga lengkung harmonik berputar bertentangan; bilangan kelopak menentukan simetri loop. */
const CX = 640, CY = 540;
const curve = (R: number, A: number, n: number, ph: number, B: number, m: number, ph2: number, P = 260) => 'M' + times(P, (i) => { const a = (i / P) * TAU, r = R + A * Math.sin(n * a + ph) + B * Math.sin(m * a + ph2); return `${f1(CX + r * Math.cos(a))} ${f1(CY + r * Math.sin(a))}`; }).join('L') + 'Z';
export const K425GuillocheRosette: React.FC = () => {
  const t = useT(), br = wave(t, 1);
  return (
    <Svg bg="#f6f1e1">
      <defs>
        <Lg id="bg" x2={1} s={[[0, '#fbf8ec'], [1, '#e9e3c9']]} /><Rg id="gl" s={[[0, '#ffffff', 0.9], [1, '#ffffff', 0]]} />
        <Lg id="g1" u x1={200} y1={100} x2={1080} y2={980} s={[[0, '#0d5b4a'], [0.5, '#3b8f5f'], [1, '#0b4a55']]} /><Lg id="g2" u x1={300} y1={900} x2={1000} y2={200} s={[[0, '#7b3f86'], [0.5, '#b8862e'], [1, '#7b3f86']]} />
        <pattern id="mic" width={26} height={14} patternUnits="userSpaceOnUse"><path d="M0 7Q6.5 0 13 7T26 7" fill="none" stroke="#0d5b4a" strokeOpacity={0.14} strokeWidth={1.2} /></pattern>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#mic)" />
      <circle cx={CX} cy={CY} r={560} fill="url(#gl)" />
      <g fill="none" stroke="url(#g1)" strokeWidth={1.7}>{times(16, (k) => <path key={k} d={curve(382, 66 + 10 * br, 24, (k / 16) * TAU + t * TAU, 20, 12, -t * TAU)} />)}</g>
      <g fill="none" stroke="url(#g2)" strokeWidth={1.6}>{times(14, (k) => <path key={k} d={curve(256 - 4 * br, 58, 16, (k / 14) * TAU - t * TAU, 16 + 8 * br, 8, t * TAU + k * 0.12)} />)}</g>
      <g fill="none" strokeWidth={1.5}>{times(14, (k) => <path key={k} stroke={mix('#0d5b4a', '#b8862e', k / 13)} d={curve(136 + k * 1.6, 44 + 8 * br, 8, (k / 14) * TAU + t * TAU, 10, 16, -t * TAU, 190)} />)}</g>
      <g fill="none" stroke="#0d5b4a" strokeWidth={1.5}>{times(9, (k) => <path key={k} d={curve(56 + k * 2, 22, 8, (k / 9) * Math.PI - t * TAU, 0, 1, 0, 120)} />)}</g>
      <circle cx={CX} cy={CY} r={30} fill="#f6f1e1" stroke="#0d5b4a" strokeWidth={3} /><path transform={`translate(${CX} ${CY}) rotate(${f1(t * 90)})`} d="M-14 -14h28v28h-28zM0 -20L20 0L0 20L-20 0Z" fill="none" stroke="#b8862e" strokeWidth={3} />
      {[474, 486].map((r) => <circle key={r} cx={CX} cy={CY} r={r} fill="none" stroke="#0d5b4a" strokeWidth={r === 474 ? 2 : 5} />)}
      {/* jalur sempadan kanan: gelombang bertindih */}
      <g fill="none" stroke="url(#g1)" strokeWidth={1.7}>{times(8, (k) => <path key={k} d={'M' + times(109, (i) => { const y = i * 10; return `${f1(1836 + 30 * Math.sin((y / 180) * TAU + (k / 8) * TAU + t * TAU * 2))} ${y}`; }).join('L')} />)}</g>
      <path d={`M1790 0V${H}M1882 0V${H}`} stroke="#0d5b4a" strokeWidth={3} />
      <Vig c="#4b4422" o={0.22} />
    </Svg>
  );
};
