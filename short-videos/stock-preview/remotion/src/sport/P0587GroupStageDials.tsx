import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W} from '../lib';
import {mod, lerp, ss, arr, F, Shuttle, Svg, RG} from './bm';

export const P0587GroupStageDials: React.FC = () => {
  const t = useT(), C = ['#b8f03c', '#3fd0ff', '#ffb43a', '#ff6fa4'], q = mod(t) * 4;
  return (
    <AbsoluteFill><Svg bg="#0c1a3a">
      <defs><RG id="g" cy={0.7} r={0.8} s={[[0, '#1c3a78'], [1, '#081230']]} /></defs><rect width={W} height={H} fill="url(#g)" /><path d={arr(33, (i) => `M${i * 60} 0V${H}`).join('') + arr(19, (i) => `M0 ${i * 60}H${W}`).join('')} stroke="#2a4a8f" strokeWidth={1.3} opacity={0.35} />
      {arr(4, (g) => { const x = 270 + g * 460, y = 690, u = mod(q - g), act = mod(Math.floor(q) - g, 4) === 0, up = mod(q - g, 4), e = ss(0.15, 0.7, up) * (1 - ss(3.3, 3.85, up)); void u; return <g key={g} transform={`translate(${x} ${y})`}>
        <circle r={205} fill="#0a1634" stroke="#2a4a8f" strokeWidth={4} /><circle r={205} fill="none" stroke={C[g]} strokeWidth={9} strokeDasharray={`${(TAU * 205) / 48 * 0.55} ${(TAU * 205) / 48 * 0.45}`} transform={`rotate(${t * 90 * (g % 2 ? -1 : 1)})`} opacity={0.9} /><circle r={150} fill="none" stroke="#3a5aa8" strokeWidth={3} strokeDasharray="5 11" /><g transform={`rotate(${F(t * 360 * (g % 2 ? -1 : 1))})`}>{arr(8, (i) => { const a = (i / 8) * TAU, w = i === 2 || i === 5, r = w ? lerp(150, 62, e) : 150; return <g key={i}><path d={`M${Math.cos(a) * 92} ${Math.sin(a) * 92}L${Math.cos(a) * 188} ${Math.sin(a) * 188}`} stroke="#2a4a8f" strokeWidth={3} />{w && <path d={`M${Math.cos(a) * r} ${Math.sin(a) * r}L${Math.cos(a) * 150} ${Math.sin(a) * 150}`} stroke={C[g]} strokeWidth={9} strokeLinecap="round" />}<circle cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={w ? 23 : 17} fill={w ? C[g] : '#8fa4d4'} stroke="#0a1634" strokeWidth={5} /></g>; })}</g><circle r={88} fill="none" stroke={C[g]} strokeWidth={4} opacity={0.4 + 0.6 * e} /><circle r={32} fill="#0a1634" /><Shuttle x={0} y={0} s={0.62 + 0.12 * (act ? pulse(mod(q), 0.6, 0.16) : 0)} rot={60} tilt={0.3} spin={t * TAU} line={1.2} pal={{band: C[g], ln: '#5a6a9a'}} /></g>; })}
      {arr(4, (g) => { const x = 270 + g * 460, up = mod(q - g, 4), e = ss(0.6, 1.1, up) * (1 - ss(3.3, 3.85, up)); return <g key={g}><path d={`M${x} 480V400H960`} stroke="#2a4a8f" strokeWidth={5} fill="none" /><path d={`M${x} 480V400H960`} stroke={C[g]} strokeWidth={8} fill="none" pathLength={100} strokeDasharray="100 200" strokeDashoffset={F(100 - 100 * e)} opacity={e > 0.01 ? 1 : 0} /></g>; })}<path d="M960 400V360" stroke="#ffffff" strokeWidth={8} /><circle cx={960} cy={350} r={20} fill="#fff" /><circle cx={960} cy={350} r={20 + 46 * mod(t * 4)} fill="none" stroke="#fff" strokeWidth={4} opacity={1 - mod(t * 4)} /><path d="M0 972H1920" stroke="#2a4a8f" strokeWidth={4} />{arr(32, (i) => <circle key={i} cx={30 + i * 60} cy={1012} r={7} fill={C[i % 4]} opacity={0.3 + 0.7 * pulse(mod(t * 2 - i / 32), 0.5, 0.1)} />)}
    </Svg></AbsoluteFill>
  );
};
