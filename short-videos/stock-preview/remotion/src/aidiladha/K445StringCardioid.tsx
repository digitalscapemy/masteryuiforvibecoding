import React from 'react';
import {f1, H, Lg, mix, mulberry32, pol, Rg, Svg, TAU, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Seni benang: paku i disambung ke paku i×m; m berayun 2 -> 4 supaya kardioid bertukar jadi nefroid dan bunga tiga kelopak. */
const N = 200, CX = 650, CY = 540, R = 430;
export const K445StringCardioid: React.FC = () => {
  const t = useT(), m = 3 + 1.0 * Math.sin(TAU * (t - 0.25)) , r = mulberry32(3), seg = 20;
  const at = (k: number): [number, number] => pol(R, (k / N) * TAU + Math.PI, CX, CY);
  const L = times(seg, (s) => times(N / seg, (q) => { const i = s * (N / seg) + q, a = at(i), b = at(i * m); return `M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`; }).join(''));
  return (
    <Svg bg="#2f1c12">
      <defs><Lg id="wl" x2={1} s={[[0, '#d9c7ae'], [1, '#a98f70']]} /><Rg id="bd" cx={0.4} cy={0.35} r={0.75} s={[[0, '#5e3a22'], [0.7, '#3f2414'], [1, '#26140a']]} /><Rg id="sh" s={[[0.8, '#2a1608', 0.5], [1, '#2a1608', 0]]} /><clipPath id="cb"><circle cx={CX} cy={CY} r={486} /></clipPath><Lg id="lt" x2={1} s={[[0, '#fff2d8', 0.45], [0.6, '#fff2d8', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#wl)" /><path d={times(900, () => `M${f1(r() * W)} ${f1(r() * H)}h.1`).join('')} stroke="#7a6245" strokeOpacity={0.3} strokeWidth={3} strokeLinecap="round" />
      <circle cx={CX + 26} cy={CY + 36} r={540} fill="url(#sh)" />
      <circle cx={CX} cy={CY} r={486} fill="url(#bd)" />
      <g clipPath="url(#cb)"><path d={times(44, (i) => { const y = 40 + i * 24 + r() * 14, a = r() * 36; return `M120 ${f1(y)}C400 ${f1(y - a)} 800 ${f1(y + a)} 1180 ${f1(y - a * 0.4)}`; }).join('')} stroke="#1c0e06" strokeOpacity={0.4} strokeWidth={3} fill="none" /><path d={times(24, (i) => { const y = 52 + i * 44 + r() * 14, a = r() * 30; return `M120 ${f1(y)}C400 ${f1(y - a)} 800 ${f1(y + a)} 1180 ${f1(y - a * 0.4)}`; }).join('')} stroke="#8a5a34" strokeOpacity={0.3} strokeWidth={2.4} fill="none" /></g>
      <circle cx={CX} cy={CY} r={486} fill="none" stroke="#8a5a34" strokeWidth={5} opacity={0.7} />
      <path d={L.join('')} transform="translate(5 8)" stroke="#0d0502" strokeOpacity={0.4} strokeWidth={2.4} />
      {L.map((d, s) => <path key={s} d={d} stroke={mix("#fff6e4", "#e2482f", 0.5 + 0.5 * Math.sin((s / seg) * TAU + 1.2))} strokeWidth={2.2} strokeOpacity={0.88} />)}
      {times(N, (i) => { const [x, y] = at(i); return <g key={i}><circle cx={f1(x + 2)} cy={f1(y + 3)} r={4.6} fill="#0d0502" opacity={0.5} /><circle cx={f1(x)} cy={f1(y)} r={4.4} fill="#c9a468" /><circle cx={f1(x - 1.2)} cy={f1(y - 1.4)} r={1.7} fill="#fff4d8" /></g>; })}
      {/* gelendong benang */}
      {[[1380, 900, '#e2482f', 0], [1530, 930, '#fff6e4', 0.4]].map(([x, y, c, p], i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse cx={10} cy={62} rx={64} ry={16} fill="#2a1608" opacity={0.35} /><rect x={-50} y={-66} width={100} height={18} rx={6} fill="#b98a52" /><rect x={-50} y={44} width={100} height={18} rx={6} fill="#9a6d38" /><rect x={-38} y={-48} width={76} height={92} fill={c as string} />{times(11, (k) => <path key={k} d={`M-38 ${f1(-44 + k * 8.2)}Q0 ${f1(-38 + k * 8.2 + 2 * wave(t, 2, k * 0.1 + (p as number)))} 38 ${f1(-46 + k * 8.2)}`} stroke="#000" strokeOpacity={0.18} strokeWidth={2} fill="none" />)}</g>)}
      <path d={`M1342 ${f1(890)}C1240 ${f1(930 + 16 * wave(t, 1))} 1180 ${f1(800 + 10 * wave(t, 2))} 1078 560`} stroke="#e2482f" strokeWidth={3} fill="none" />
      <rect width={W} height={H} fill="url(#lt)" /><Vig c="#1c0e05" o={0.4} />
    </Svg>
  );
};
