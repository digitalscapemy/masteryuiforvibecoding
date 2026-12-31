import React from 'react';
import {f1, H, Lg, mod, Rg, sm, Svg, times, upDown, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Ghat sungai dari udara: feri bertingkat rapat haluan ke jeti; satu feri undur dan kembali; kiambang dan sampan hanyut. */
const Launch: React.FC<{c: string; c2: string; n: number}> = ({c, c2, n}) => (
  <g>
    <path d="M0 -300C54 -250 62 -190 62 -120V240Q62 300 0 304Q-62 300 -62 240V-120C-62 -190 -54 -250 0 -300Z" fill="#2b3a3a" opacity={0.35} transform="translate(26 22)" />
    <path d="M0 -300C54 -250 62 -190 62 -120V240Q62 300 0 304Q-62 300 -62 240V-120C-62 -190 -54 -250 0 -300Z" fill={c2} stroke="#fff8e8" strokeWidth={5} />
    <path d="M0 -272C40 -230 48 -184 48 -120V236Q48 284 0 286Q-48 284 -48 236V-120C-48 -184 -40 -230 0 -272Z" fill="#f6f0e0" />
    <rect x={-40} y={-150} width={80} height={400} rx={8} fill={c} /><rect x={-40} y={-150} width={80} height={400} rx={8} fill="none" stroke="#fff8e8" strokeWidth={4} /><rect x={-28} y={-120} width={56} height={330} rx={5} fill="#fbf6ea" />
    {times(9, (i) => <path key={i} d={`M-28 ${-104 + i * 36}H28`} stroke="#c9c0aa" strokeWidth={3} />)}
    <rect x={-22} y={-196} width={44} height={40} rx={6} fill={c} stroke="#fff8e8" strokeWidth={4} /><rect x={-17} y={-192} width={34} height={12} fill="#24404a" />
    <circle cx={0} cy={150} r={17} fill="#3a2a22" /><circle cx={0} cy={150} r={10} fill="#191110" />{[-34, 34].map((x) => times(6, (i) => <circle key={`${x}${i}`} cx={x} cy={-90 + i * 54} r={5.4} fill={n % 2 ? '#e8593a' : '#f2a33a'} stroke="#fff" strokeWidth={2} />))}
    <path d="M0 -262V-214M-14 -232H14" stroke="#8a8372" strokeWidth={5} />
  </g>
);
const Boat: React.FC<{c: string}> = ({c}) => <g><path d="M0 -62C18 -30 18 30 0 62C-18 30 -18 -30 0 -62Z" fill="#1f2c28" opacity={0.35} transform="translate(9 8)" /><path d="M0 -62C18 -30 18 30 0 62C-18 30 -18 -30 0 -62Z" fill="#7a5232" stroke="#4d3018" strokeWidth={3} /><path d="M-10 -14Q0 -22 10 -14V26Q0 34 -10 26Z" fill={c} /><path d="M-10 -4H10M-10 8H10M-10 20H10" stroke="#fff" strokeOpacity={0.6} strokeWidth={2.4} /></g>;
export const K454DhakaLaunchGhat: React.FC = () => {
  const t = useT(), PAL = [['#d94b3a', '#2f7a8a'], ['#3f8f6a', '#c4553f'], ['#2f6fb0', '#e0a63a'], ['#e08a2f', '#2f6b57'], ['#8a4f9a', '#d9c25a'], ['#d94b3a', '#3a5f8f'], ['#2f8a86', '#b8493a']];
  const out = upDown(t, 0.06, 0.4, 0.58, 0.94);
  return (
    <Svg bg="#5f8a72">
      <defs><Lg id="wt" x2={1} s={[[0, '#7fa486'], [0.5, '#5c8a74'], [1, '#3f6b60']]} /><Lg id="qy" s={[[0, '#cdbb96'], [1, '#b49f78']]} /><Rg id="lt" s={[[0, '#fff0c4', 0.4], [1, '#fff0c4', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#wt)" />
      {times(60, (i) => { const y = (i * 137) % H , o = 0.12 + 0.1 * wave(t, 1, i * 0.13); return <path key={i} d={`M${f1(((i * 211) % 1900) + 26 * wave(t, 1, i * 0.09))} ${y}q${40 + (i % 4) * 12} ${-10 + (i % 5) * 3} ${90 + (i % 4) * 26} 0`} stroke="#dff0dc" strokeWidth={4} strokeOpacity={f1(o * 100) / 100} fill="none" strokeLinecap="round" />; })}
      {/* jeti */}
      <rect width={W} height={186} fill="url(#qy)" /><rect y={178} width={W} height={16} fill="#8c7650" /><path d={times(33, (i) => `M${i * 60} 0V178`).join('') + times(3, (i) => `M0 ${60 * i + 20}H${W}`).join('')} stroke="#9c8659" strokeWidth={2.4} strokeOpacity={0.5} />
      {times(8, (i) => <g key={i} transform={`translate(${110 + i * 240} 66)`}><rect x={-66} y={-46} width={132} height={92} fill="#5a4628" opacity={0.3} transform="translate(8 10)" /><rect x={-66} y={-46} width={132} height={92} fill={['#e8593a', '#f4ead2', '#2f8a86', '#f2b33a'][i % 4]} />{times(5, (k) => <rect key={k} x={-66 + k * 26.4 + 13} y={-46} width={13} height={92} fill="#fff8e8" opacity={0.7} />)}</g>)}
      {/* feri: indeks 3 undur */}
      {PAL.map((c, i) => { const x = 150 + i * 160 + (i > 3 ? 520 : i === 3 ? 60 : 0) - (i > 3 ? 60 : 0), mv = i === 3, y = 500 + 6 * wave(t, 1, i * 0.17) + (mv ? out * 150 : 0), rot = (mv ? out * -18 : 0) + 0.7 * wave(t, 1, i * 0.23); return <g key={i} transform={`translate(${f1(x + (mv ? out * 70 : 0))} ${f1(y)}) rotate(${f1(rot)})`}>{mv && <g opacity={sm(out * (1 - out) * 4)}>{[-1, 1].map((z) => <path key={z} d={`M${z * 40} 296C${z * 70} 360 ${z * 90} 420 ${z * 150} 480M${z * 16} 304C${z * 26} 370 ${z * 34} 420 ${z * 60} 490`} stroke="#eff8ea" strokeWidth={9} strokeLinecap="round" fill="none" strokeDasharray="34 18" strokeDashoffset={f1(-t * 520)} />)}</g>}{!mv && <path d="M-14 -300h28v-26h-28z" fill="#8a6a40" />}<Launch c={c[0]} c2={c[1]} n={i} />{times(3, (k) => { const u = mod(k / 3 + t * 3 + i * 0.13); return <circle key={k} cx={f1(u * 34)} cy={f1(150 - u * 46)} r={f1(9 + u * 26)} fill="#5a5a52" opacity={f1(0.3 * (1 - u) * Math.min(1, u * 6) * 100) / 100} />; })}</g>; })}
      {/* sampan + kiambang hanyut merentas (period penuh lebar) */}
      {times(6, (i) => { const x = mod(i * 370 + (i % 2 ? 1 : -1) * t * 2220, 2220) - 150, y = 985 + ((i * 61) % 70); return <g key={i} transform={`translate(${f1(x)} ${f1(y + 5 * wave(t, 2, i * 0.2))}) rotate(${i % 2 ? 90 : -90}) scale(0.9)`}><path d="M-8 60L-22 130M8 60L22 130" stroke="#eff8ea" strokeWidth={4} strokeOpacity={0.6} strokeLinecap="round" /><Boat c={['#e8593a', '#f2b33a', '#2f8a86'][i % 3]} /></g>; })}
      {times(34, (i) => { const x = mod(i * 163 + t * 2100, 2100) - 90, y = 852 + ((i * 97) % 90), s = 0.6 + ((i * 7) % 5) * 0.16; return <g key={i} transform={`translate(${f1(x)} ${f1(y + 6 * wave(t, 1, i * 0.11))}) rotate(${i * 40}) scale(${s})`}>{times(7, (k) => <ellipse key={k} cx={17} rx={13} ry={9} transform={`rotate(${k * 51})`} fill={k % 2 ? '#3f7a3a' : '#5c9a48'} />)}{i % 3 === 0 && <circle r={7} fill="#c79ae0" />}</g>; })}
      <circle cx={520} cy={260} r={900} fill="url(#lt)" /><Vig c="#14281f" o={0.45} />
    </Svg>
  );
};
