// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';


const CAR = 'M-360 60Q-372 10 -330 -4L-236 -26L-150 -112Q-130 -130 -100 -130H92Q124 -130 148 -108L232 -24L330 -2Q366 10 362 60L330 66A66 66 0 0 0 198 66H-178A66 66 0 0 0 -310 66Z';
const Gl = ({d, c, w = 5}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={c} strokeWidth={w * 5} opacity={0.1} /><path d={d} stroke={c} strokeWidth={w * 2.6} opacity={0.22} /><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={w * 0.36} opacity={0.9} /></g>;
/** Empat lengan neon mengimpal rangka kereta yang bergerak dalam terowong kilang. */
export const Z0231WeldingTunnel: React.FC = () => {
  const t = (useT() + 0.17) % 1;
  const N = 2, T = t * N, k = Math.floor(T), u = T - k, e = (q) => { q = Math.min(1, Math.max(0, q)); return q * q * (3 - 2 * q); }, mv = e((u - 0.7) / 0.3), wk = e(u / 0.1) * (1 - e((u - 0.6) / 0.1)), off = mv * 1100;
  const SPT = [[-240, -30, 0], [-96, -128, 1], [110, -130, 2], [240, -26, 3]];
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><radialGradient id="bg" cx="0.5" cy="0.6" r="0.8"><stop offset="0" stopColor="#1b0b3a" /><stop offset="1" stopColor="#06030f" /></radialGradient><radialGradient id="f"><stop offset="0" stopColor="#fff" /><stop offset="0.2" stopColor="#bff6ff" stopOpacity="0.8" /><stop offset="1" stopColor="#1fd8ff" stopOpacity="0" /></radialGradient></defs><rect width={W} height={H} fill="url(#bg)" />
{Array.from({length: 7}, (_, i) => { const v = ((i + mv) % 7) / 7, s = 0.32 + v * v * 1.5, x = 960, y = 560; return <g key={i} opacity={0.15 + v * 0.35}><path d={`M${x - 900 * s} ${y + 360 * s}V${y - 260 * s}L${x - 700 * s} ${y - 420 * s}H${x + 700 * s}L${x + 900 * s} ${y - 260 * s}V${y + 360 * s}`} stroke="#7a3cff" strokeWidth={2 + v * 4} fill="none" /></g>; })}
<g opacity={0.5}>{Array.from({length: 9}, (_, i) => <path key={i} d={`M${960 + (i - 4) * 90} 700L${960 + (i - 4) * 420} 1080`} stroke="#7a3cff" strokeWidth={2.5} />)}</g>
<Gl d="M-20 860H1940" c="#ff2fb0" w={6} /><Gl d="M-20 890H1940" c="#ff2fb0" w={3} />{Array.from({length: 30}, (_, i) => <path key={i} d={`M${((i * 110 + off) % 2200) - 80} 866l-22 18`} stroke="#ff9add" strokeWidth={5} />)}
{[-2, -1, 0, 1].map((i) => <g key={i} transform={`translate(${960 + i * 1100 + off} 770)`}><Gl d={CAR} c="#1fd8ff" w={6} /><Gl d="M-214 -26L-136 -100H-20V-26ZM6 -100H84Q104 -100 120 -86L190 -26H6ZM-20 -26V60M6 -26V60" c="#1fd8ff" w={3} /><Gl d="M-310 20H-190M200 20H330M-150 30H170" c="#8f6bff" w={3} /><path d="M-240 74V86M240 74V86" stroke="#ff2fb0" strokeWidth={10} /></g>)}
{SPT.map(([sx, sy, j]) => { const bx = 960 + [-560, -200, 200, 560][j], by = 120, tx = 960 + sx + (1 - wk) * [-70, -30, 30, 70][j], ty = 770 + sy - (1 - wk) * 170 - 26, mx = (bx + tx) / 2 + [-120, -130, 130, 120][j], my = (by + ty) / 2 - 20, fl = wk > 0.96 ? 0.65 + 0.35 * Math.sin(TAU * t * (70 + j * 8)) : 0; return <g key={j}><Gl d={`M${bx - 60} ${by - 46}H${bx + 60}V${by}H${bx - 60}Z`} c="#ffb52f" w={4} /><Gl d={`M${bx} ${by + 6}L${mx} ${my}L${tx} ${ty - 54}`} c="#ffb52f" w={9} /><circle cx={mx} cy={my} r={24} fill="#0d0620" stroke="#ffb52f" strokeWidth={5} /><circle cx={mx} cy={my} r={9} fill="#ff2fb0" /><Gl d={`M${tx - 16} ${ty - 54}H${tx + 16}L${tx} ${ty}Z`} c="#ffb52f" w={4} />{fl > 0 && <g><circle cx={tx} cy={ty + 22} r={130 * fl} fill="url(#f)" />{Array.from({length: 12}, (_, q) => { const v = (t * 24 + q / 12 + j * 0.3) % 1, a = -Math.PI * (q + 0.5) / 12, d = v * (110 + (q % 3) * 46); return <circle key={q} cx={tx + Math.cos(a) * d} cy={ty + 22 + Math.sin(a) * d + 150 * v * v} r={4.5 * (1 - v) + 1} fill={q % 2 ? '#fff' : '#ffd36b'} />; })}</g>}</g>; })}
    </svg></AbsoluteFill>
  );
};
