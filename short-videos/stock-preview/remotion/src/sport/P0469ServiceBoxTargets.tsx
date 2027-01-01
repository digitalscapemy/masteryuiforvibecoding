import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {mod, lerp, ss, mix, Shuttle, LINES, Svg, RG} from './bm';

export const P0469ServiceBoxTargets: React.FC = () => {
  const t = useT(), S = 104, X = 120, Y = 223, px = (x: number) => X + (x + 6.7) * S, py = (y: number) => Y + (y + 3.05) * S, N = 4, k = Math.floor(mod(t) * N), u = mod(mod(t) * N);
  const T = [[2.9, -1.5], [5.4, 2.2], [3.1, 0.5], [5.2, -2.5]], BX = [[1.98, -3.05, 5.94, 0], [1.98, 0, 5.94, 3.05], [1.98, 0, 5.94, 3.05], [1.98, -3.05, 5.94, 0]], FR = [[-2.6, 0.8], [-2.6, -0.8], [-2.6, -0.8], [-2.6, 0.8]];
  const tx = px(T[k][0]), ty = py(T[k][1]), fx = px(FR[k][0]), fy = py(FR[k][1]), e = ss(0.12, 0.62, u), sx = lerp(fx, tx, e), sy = lerp(fy, ty, e), hh = Math.sin(Math.PI * e), on = ss(0, 0.1, u) * (1 - ss(0.9, 1, u));
  return (
    <AbsoluteFill><Svg bg="#170d33">
      <defs><RG id="g" r={0.8} s={[[0, '#2c1a63'], [1, '#100826']]} />{['h0', 'h1'].map((i, n) => <RG key={i} id={i} s={n ? [[0, '#fff6a8', 1], [0.25, '#ffc93d', 0.9], [0.55, '#ff6a4a', 0.55], [1, '#c02fd0', 0]] : [[0, '#ffd84a', 0.9], [0.5, '#ff5f6d', 0.45], [1, '#8a3fff', 0]]} />)}</defs><rect width={W} height={H} fill="url(#g)" />
      <rect x={X - 40} y={Y - 40} width={13.4 * S + 80} height={6.1 * S + 80} rx={16} fill="#24154f" />
      {BX.map((b, i) => <rect key={i} x={px(b[0])} y={py(b[1])} width={(b[2] - b[0]) * S} height={(b[3] - b[1]) * S} fill="#ffc93d" opacity={i === k ? 0.24 * on + 0.08 * on * wave(t, 12) : 0} />)}
      <clipPath id="ct"><rect x={X} y={Y} width={13.4 * S} height={6.1 * S} /></clipPath><g clipPath="url(#ct)">{T.map((q, i) => { const age = mod(mod(t) - (i + 0.62) / N), a = age < 0.9 ? Math.exp(-age * 1.3) * ss(0, 0.02, age) : Math.exp(-age * 1.3) * (1 - ss(0.94, 1, age)); return <circle key={i} cx={px(q[0])} cy={py(q[1])} r={170 * (0.7 + 0.3 * Math.min(1, age * 6))} fill="url(#h1)" opacity={a} />; })}</g>
      {LINES.map((l, i) => <rect key={i} x={px(l[0]) - 2} y={py(l[1]) - 2} width={(l[2] - l[0]) * S + 4} height={(l[3] - l[1]) * S + 4} fill="#e9e0ff" />)}<path d={`M${px(0)} ${Y - 26}V${Y + 6.1 * S + 26}`} stroke="#fff" strokeWidth={9} strokeDasharray="10 7" /><circle cx={px(0)} cy={Y - 26} r={10} fill="#fff" /><circle cx={px(0)} cy={Y + 6.1 * S + 26} r={10} fill="#fff" />
      <g opacity={on}><circle cx={fx} cy={fy} r={20 + 6 * wave(t, 8)} fill="none" stroke="#7ff0ff" strokeWidth={5} /><path d={`M${fx} ${fy}L${tx} ${ty}`} stroke="#7ff0ff" strokeWidth={5} strokeDasharray="4 18" strokeLinecap="round" opacity={0.7} />
        {[0, 1, 2].map((r) => <circle key={r} cx={tx} cy={ty} r={24 + r * 26} fill="none" stroke="#fff" strokeWidth={r ? 3 : 6} opacity={0.9 - r * 0.25} />)}<path d={`M${tx - 96} ${ty}h40M${tx + 56} ${ty}h40M${tx} ${ty - 96}v40M${tx} ${ty + 56}v40`} stroke="#fff" strokeWidth={4} transform={`rotate(${t * 360} ${tx} ${ty})`} />
        {u > 0.62 && <circle cx={tx} cy={ty} r={24 + (u - 0.62) * 420} fill="none" stroke="#fff6a8" strokeWidth={8} opacity={1 - (u - 0.62) / 0.38} />}
        <ellipse cx={sx + hh * 40} cy={sy + hh * 60} rx={26} ry={16} fill="#000" opacity={0.3} /><Shuttle x={sx} y={sy - hh * 26} s={0.95 + hh * 0.75} rot={(Math.atan2(ty - fy, tx - fx) * 360) / TAU} tilt={0.3 + 0.5 * (e - 0.5)} spin={TAU * t * 2} pal={{band: '#ff5f6d', v2: '#b9aee0'}} /></g>
      <g transform="translate(1640 250)">{T.map((_, i) => <g key={i} transform={`translate(0 ${i * 150})`}><rect width={160} height={104} rx={16} fill={mix('#24154f', '#4a2fa0', i === k ? on : 0)} stroke={mix('#4a3a80', '#ffc93d', i === k ? on : 0)} strokeWidth={5} /><rect x={20} y={24} width={88 - i * 12} height={13} rx={6} fill="#b9aee0" /><rect x={20} y={60} width={120} height={16} rx={8} fill="#120a2b" /><rect x={20} y={60} width={120 * (i < k ? 1 : i === k ? e : 0) * (k === 3 && u > 0.9 ? 1 - ss(0.9, 1, u) : 1)} height={16} rx={8} fill="#ffc93d" /></g>)}</g>
    </Svg></AbsoluteFill>
  );
};
