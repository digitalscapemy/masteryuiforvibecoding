import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {mod, ss, rnd, arr, F, Shuttle, Svg, RG} from './bm';

export const P0566WristbandRoll: React.FC = () => {
  const t = useT(), C = ['#c8f03c', '#ff6f5c', '#3fc8e0', '#ffd23c', '#b58cff'], N = 5, q = mod(t) * N, k = Math.floor(q), u = q - k, LN = 400, sh = (k + ss(0.05, 0.55, u)) * LN, pull = ss(0.6, 0.95, u);
  const band = (x: number, i: number, key: number, dx = 0, dy = 0, r = 0) => { const c = C[mod(i, 5)]; return <g key={key} transform={`translate(${F(x + dx)} ${740 + dy}) rotate(${r})`}><rect x={6} y={10} width={LN} height={104} fill="#05102a" opacity={0.25} /><path d={`M0 0${arr(10, (j) => `q-9 5.2 0 10.4`).join('')}H${LN}${arr(10, () => 'q9 -5.2 0 -10.4').join('')}Z`} fill={c} /><rect y={12} width={LN} height={7} fill="#16234d" opacity={0.85} /><rect y={85} width={LN} height={7} fill="#16234d" opacity={0.85} /><Shuttle x={78} y={52} s={0.66} rot={-20} tilt={0.3} spin={0.2} line={2.4} pal={{ln: '#16234d', th: '#16234d', v2: '#eef2fb', band: '#16234d'}} /><rect x={140} y={32} width={170} height={40} rx={8} fill="#fff" opacity={0.9} /><circle cx={352} cy={52} r={19} fill="#16234d" /><circle cx={352} cy={52} r={9} fill={c} /></g>; };
  return (
    <AbsoluteFill><Svg bg="#16234d">
      <defs><RG id="g" r={0.8} s={[[0, '#2a3f85'], [1, '#101a3d']]} /></defs><rect width={W} height={H} fill="url(#g)" />{arr(26, (i) => { const r = rnd(i + 3); return <circle key={i} cx={r() * W} cy={r() * 620} r={5 + r() * 13} fill={C[i % 5]} opacity={0.35 + 0.25 * wave(t, 1 + (i % 2), r())} />; })}
      <rect y={844} width={W} height={236} fill="#c8f03c" /><rect y={844} width={W} height={20} fill="#e6ff8f" /><path d={arr(24, (i) => `M${i * 90 - 40} 1080l120 -200`).join('')} stroke="#a8d020" strokeWidth={13} opacity={0.6} />
      <g transform="translate(480 560)"><ellipse cx={20} cy={292} rx={320} ry={22} fill="#05102a" opacity={0.3} /><circle r={284} fill="#0c1738" />{arr(13, (i) => <circle key={i} r={280 - i * 13} fill={C[mod(i + 2, 5)]} stroke="#16234d" strokeWidth={2.5} />)}<g transform={`rotate(${(sh / (TAU * 284)) * 360})`}>{arr(5, (i) => <path key={i} d={`M0 0L${Math.cos((i / 5) * TAU) * 282} ${Math.sin((i / 5) * TAU) * 282}`} stroke="#16234d" strokeWidth={4} opacity={0.5} />)}<circle r={112} fill="#f2e3c6" /><circle r={112} fill="none" stroke="#c9ab78" strokeWidth={9} /><circle r={82} fill="#16234d" /><path d="M-96 0a96 96 0 0 1 40 -78" stroke="#c9ab78" strokeWidth={6} fill="none" /></g></g>
      {arr(6, (i) => { const x = 480 + i * LN - LN * 0 + (sh % LN) - LN, last = false; void last; if (x > W + 20) return null; return band(x, i - Math.floor(sh / LN) + 100, i); })}
      {(() => { const i = 3, x = 480 + i * LN - LN + (sh % LN); void x; return null; })()}<path d="M480 740H760V844H480Z" fill="none" />
      <g opacity={pull > 0 && pull < 1 ? 1 : 0}>{band(1480, 2 - k + 103, 99, pull * 120, -pull * 560, -14 * pull)}</g>{pull > 0 && arr(5, (i) => <path key={i} d={`M${1470 + i * 12} ${730 - i * 20}l${-24 - i * 8} ${-30}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={(1 - pull) * 0.9} />)}
    </Svg></AbsoluteFill>
  );
};
