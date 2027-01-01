import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W} from '../lib';
import {mod, clamp, mix, arr, pts, Shuttle, headPath, stringsD, Svg, RG} from './bm';

export const P0457TurnoverDiagram: React.FC = () => {
  const t = useT(), B = '#d4e8ff', pal = {v: '#1a56a8', v2: '#144a94', ln: B, th: B, cork: '#2a6cc4', cork2: '#1a56a8', band: B}, N = 6, hi = mod(t) * (N + 2) - 1.5;
  const A = (k: number) => 180 + [0, 62, 128, 196, 172, 180][k];
  return (
    <AbsoluteFill><Svg bg="#11458f">
      <defs><RG id="g" r={0.8} s={[[0, '#1f62b8'], [1, '#0b3270']]} /></defs><rect width={W} height={H} fill="url(#g)" /><path d={arr(65, (i) => `M${i * 30} 0V${H}`).join('') + arr(37, (i) => `M0 ${i * 30}H${W}`).join('')} stroke="#fff" strokeWidth={1} opacity={0.07} /><path d={arr(14, (i) => `M${i * 150} 0V${H}`).join('') + arr(8, (i) => `M0 ${i * 150}H${W}`).join('')} stroke="#fff" strokeWidth={1.5} opacity={0.12} /><rect x={40} y={40} width={W - 80} height={H - 80} fill="none" stroke={B} strokeWidth={3} opacity={0.6} />
      <path d={`M90 420H1830`} stroke={B} strokeWidth={2.5} strokeDasharray="30 10 6 10" opacity={0.7} strokeDashoffset={-t * 56 * 6} />
      {arr(N, (k) => { const x = 420 + k * 262, on = Math.exp(-((hi - k) ** 2) / 0.35), rot = A(k); return <g key={k}><circle cx={x} cy={420} r={128} fill="none" stroke={B} strokeWidth={2} strokeDasharray="8 9" opacity={0.4 + 0.6 * on} /><path d={`M${x} 262V578M${x - 148} 420H${x + 148}`} stroke={B} strokeWidth={1.5} opacity={0.4} /><Shuttle x={x + Math.cos((rot * TAU) / 360) * 30} y={420 + Math.sin((rot * TAU) / 360) * 30} s={1.85 + 0.12 * on} rot={rot} tilt={0.3} spin={0.3 + TAU * t / 16 * 2} line={1.3} pal={{...pal, v: mix('#1a56a8', '#5fa0ee', on)}} />
        {k < N - 1 && <g opacity={0.4 + 0.6 * Math.exp(-((hi - k - 0.5) ** 2) / 0.3)}><path d={`M${x + 96} 300Q${x + 131} 262 ${x + 166} 300`} stroke="#ffd86b" strokeWidth={5} fill="none" /><path d={`M${x + 170} 306l-20 -6l13 -13Z`} fill="#ffd86b" /></g>}
        <path d={`M${x} 620v24M${x - 131} 632h262`} stroke={B} strokeWidth={2.5} opacity={0.8} /></g>; })}
      <g transform={`translate(150 440) rotate(${6 + 9 * pulse(mod(t), 0.05, 0.06)})`}><path d={headPath(0.98)} fill="none" stroke={B} strokeWidth={9} transform="scale(.32 1)" /><path d={stringsD(14)} stroke={B} strokeWidth={1.4} opacity={0.7} transform="scale(.32 1)" /><path d="M0 120V300M-9 300H9V470H-9Z" stroke={B} strokeWidth={4} fill="none" /></g>
      <path d="M240 420H286" stroke="#ffd86b" strokeWidth={7} /><path d="M308 420l-26 -14v28Z" fill="#ffd86b" />
      <path d={`M290 900H1730M290 900V720`} stroke={B} strokeWidth={3} /><path d={pts(arr(90, (i) => { const u = i / 89; return [290 + u * 1400, 810 - 80 * Math.cos(u * 15) * Math.exp(-u * 3.4)]; }), false)} fill="none" stroke="#ffd86b" strokeWidth={5} /><path d="M290 810H1730" stroke={B} strokeWidth={1.5} strokeDasharray="10 10" opacity={0.6} />
      {(() => { const u = clamp((hi + 0.2) / 5.4), x = 290 + u * 1400, y = 810 - 80 * Math.cos(u * 15) * Math.exp(-u * 3.4), f = Math.min(1, mod(t) * 20, (1 - mod(t)) * 20); return <g opacity={f}><circle cx={x} cy={y} r={14} fill="#ffd86b" /><path d={`M${x} ${y}V900`} stroke="#ffd86b" strokeWidth={2} strokeDasharray="6 6" /></g>; })()}
    </Svg></AbsoluteFill>
  );
};
