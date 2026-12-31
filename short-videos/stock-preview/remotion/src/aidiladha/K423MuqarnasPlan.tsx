import React from 'react';
import {f1, H, lerp, pol, poly, Rg, sm, Svg, TAU, times, upDown, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Pelan muqarnas (pandangan bawah kubah): tingkat layang-layang dan lengkok dilukis dari luar ke dalam, kemudian dipadam semula. */
const CX = 1310, CY = 540, R = [470, 410, 344, 276, 208, 140, 78], N = 16;
const tier = (k: number) => {
  const o = (k % 2) * 0.5, a = (i: number) => ((i + o) / N) * TAU, m = (i: number) => ((i + 0.5 + o) / N) * TAU; let kite = '', arc = '', rad = '';
  for (let i = 0; i < N; i++) {
    const p = pol(R[k], a(i), CX, CY), q = pol(R[k + 1], m(i), CX, CY), p2 = pol(R[k], a(i + 1), CX, CY), c = pol(lerp(R[k], R[k + 1], 0.42), m(i), CX, CY);
    kite += `M${f1(p[0])} ${f1(p[1])}L${f1(q[0])} ${f1(q[1])}L${f1(p2[0])} ${f1(p2[1])}`; arc += `M${f1(p[0])} ${f1(p[1])}Q${f1(c[0])} ${f1(c[1])} ${f1(p2[0])} ${f1(p2[1])}`; rad += `M${f1(q[0])} ${f1(q[1])}L${f1(c[0])} ${f1(c[1])}`;
  }
  return {kite, arc, rad};
};
const T = times(6, tier);
const Dr: React.FC<{d: string; u: number; c?: string; w?: number}> = ({d, u, c = '#e8f3ff', w = 3}) => (u <= 0.001 ? null : <g fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">{d.split('M').filter(Boolean).map((s, i) => <path key={i} d={'M' + s} pathLength={1} strokeDasharray="1 1" strokeDashoffset={(1 - u).toFixed(4)} />)}</g>);
export const K423MuqarnasPlan: React.FC = () => {
  const t = useT();
  return (
    <Svg bg="#12407c">
      <defs><Rg id="bg" cx={0.65} cy={0.5} r={0.8} s={[[0, '#1d5ba6'], [0.6, '#134684'], [1, '#0b2c58']]} /><Rg id="gl" s={[[0, '#bfe0ff', 0.5], [1, '#bfe0ff', 0]]} />
        <pattern id="g1" width={30} height={30} patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#fff" strokeOpacity={0.09} /></pattern><pattern id="g2" width={150} height={150} patternUnits="userSpaceOnUse"><path d="M150 0H0V150" fill="none" stroke="#fff" strokeOpacity={0.17} strokeWidth={1.6} /></pattern></defs>
      <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" />
      <g stroke="#9cc7f2" strokeWidth={1.6} strokeDasharray="22 7 4 7" opacity={0.6}><path d={`M${CX - 580} ${CY}H${W}M${CX} 0V${H}`} strokeDashoffset={-t * 80} /></g>
      <rect x={CX - 490} y={CY - 490} width={980} height={980} fill="none" stroke="#e8f3ff" strokeWidth={5} /><rect x={CX - 476} y={CY - 476} width={952} height={952} fill="none" stroke="#e8f3ff" strokeWidth={1.6} />
      <g transform={`rotate(${f1(t * 360 / N)} ${CX} ${CY})`} opacity={0.5}><circle cx={CX} cy={CY} r={470} fill="none" stroke="#9cc7f2" strokeWidth={2} strokeDasharray={`${(TAU * 470) / 128} ${(TAU * 470) / 128}`} /></g>
      {T.map((q, k) => {
        const d = k * 0.055, u = upDown(t, 0.02 + d, 0.16 + d, 0.6 + (5 - k) * 0.045, 0.74 + (5 - k) * 0.045), fl = sm((u - 0.8) / 0.2);
        return (
          <g key={k}>
            {fl > 0 && <g opacity={fl}>{times(N, (i) => { const o = (k % 2) * 0.5, p = pol(R[k], ((i + o) / N) * TAU, CX, CY), m = pol(R[k + 1], ((i + 0.5 + o) / N) * TAU, CX, CY), n = pol(R[k], ((i + 1 + o) / N) * TAU, CX, CY); return <path key={i} d={poly([p, m, n])} fill="#d8ecff" opacity={0.07 + 0.09 * (0.5 + 0.5 * wave(t, 2, i / N + k * 0.12))} />; })}</g>}
            <Dr d={q.kite} u={u} w={3.6 - k * 0.2} /><Dr d={q.arc} u={sm((u - 0.3) / 0.7)} c="#9ed0ff" w={2.4} /><Dr d={q.rad} u={sm((u - 0.5) / 0.5)} c="#9ed0ff" w={2} />
          </g>
        );
      })}
      <circle cx={CX} cy={CY} r={150} fill="url(#gl)" opacity={0.5 + 0.35 * wave(t, 1, -0.2)} /><circle cx={CX} cy={CY} r={78} fill="none" stroke="#e8f3ff" strokeWidth={4} />
      <g transform={`rotate(${f1((t * 360) / 8)} ${CX} ${CY})`}><path d={poly(times(16, (i) => pol(i % 2 ? 36 : 66, (i / 16) * TAU, CX, CY)))} fill="none" stroke="#e8f3ff" strokeWidth={3.4} /></g>
      {/* keratan sisi kecil kiri bawah: profil tingkat */}
      <g transform="translate(120 950)" fill="none" stroke="#e8f3ff" strokeWidth={3} strokeLinejoin="round"><path d="M0 0H470" /><path d={'M0 0V-24' + times(6, (k) => `Q${18 + k * 34} ${-26 - k * 26} ${34 + k * 34} ${-50 - k * 26}`).join('') + 'L235 -210L266 -180' + times(6, (k) => `Q${232 + 34 + k * 34 - 16 + 18} ${-178 + k * 26 + 2} ${266 + (k + 1) * 34} ${-180 + (k + 1) * 26}`).join('') + 'V0'} /><g stroke="#9ed0ff" strokeWidth={1.8}>{times(6, (k) => <path key={k} d={`M${34 + k * 34} ${-50 - k * 26}H${436 - k * 34}`} opacity={0.3 + 0.6 * Math.max(0, wave(t, 1, -k / 6))} />)}</g></g>
      <Vig c="#04162f" o={0.45} />
    </Svg>
  );
};
