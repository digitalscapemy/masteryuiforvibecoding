import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
const YR = [2, 0, 2, 8];
const SG: Record<number, number[][]> = {2: [[0, 0, 200, 0], [200, 0, 200, 230], [200, 230, 0, 230], [0, 230, 0, 460], [0, 460, 200, 460]], 0: [[0, 0, 200, 0], [200, 0, 200, 460], [200, 460, 0, 460], [0, 460, 0, 0]], 8: [[0, 0, 200, 0], [200, 0, 200, 460], [200, 460, 0, 460], [0, 460, 0, 0], [0, 230, 200, 230]]};
const S = YR.flatMap((d, n) => SG[d].map((s, k) => ({s, n, k}))).map((q, i) => ({...q, i})), N = S.length;
/** Jalur pita washi bercorak terbentang di muka planner membentuk 2028. */
export const N0707WashiPlanner: React.FC = () => {
  const t = useT();
  const T = md(t + 0.52);
  return (
    <AbsoluteFill style={{background: '#c9b28f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="w0" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="40" height="40" fill="#f78fa7" /><rect width="18" height="40" fill="#ffd3dc" /></pattern><pattern id="w1" width="36" height="36" patternUnits="userSpaceOnUse"><rect width="36" height="36" fill="#58b8b0" /><circle cx={9} cy={9} r={6} fill="#e6fbf6" /><circle cx={27} cy={27} r={6} fill="#e6fbf6" /></pattern><pattern id="w2" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#f6c652" /><path d="M0 22H44M22 0V44" stroke="#fff3c9" strokeWidth="9" /></pattern><pattern id="w3" width="40" height="34" patternUnits="userSpaceOnUse"><rect width="40" height="34" fill="#8a7bd0" /><path d="M0 17L10 4L20 17L30 4L40 17M0 34L10 21L20 34L30 21L40 34" stroke="#e5dfff" strokeWidth="5" fill="none" /></pattern><pattern id="k" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="#c9a777" /><path d="M0 10H30M0 24H30" stroke="#bb9865" strokeWidth="3" /></pattern></defs>
<rect width={W} height={H} fill="url(#k)" /><g transform="translate(960 540) rotate(-1.5)"><rect x={-850} y={-470} width={1700} height={940} rx={20} fill="#5d4424" opacity={0.35} transform="translate(14 20)" /><rect x={-850} y={-470} width={1700} height={940} rx={20} fill="#fffdf6" />{Array.from({length: 42}, (_, i) => Array.from({length: 23}, (_, j) => <circle key={i + '-' + j} cx={-820 + i * 40} cy={-440 + j * 40} r={2} fill="#c9c2b2" />))}<path d="M0 -470V470" stroke="#e6dfce" strokeWidth={16} />{Array.from({length: 12}, (_, i) => <g key={i}><rect x={-26} y={-420 + i * 74} width={52} height={15} rx={7} fill="#8d8a84" /><circle cx={-32} cy={-412 + i * 74} r={9} fill="#3c3a36" /><circle cx={32} cy={-412 + i * 74} r={9} fill="#3c3a36" /></g>)}
  {S.map(({s, n, i}) => { const a0 = 0.02 + (i / N) * 0.46, g = ss(a0, a0 + 0.035, T), o = ss(0.84 + (i / N) * 0.1, 0.87 + (i / N) * 0.1, T), ox = [-720, -370, 110, 470][n], dx = s[2] - s[0], dy = s[3] - s[1], L = Math.hypot(dx, dy) + 76, an = (Math.atan2(dy, dx) * 180) / Math.PI, l = L * g; return g > 0.01 && o < 0.99 && <g key={i} transform={`translate(${ox + s[0]} ${-230 + s[1] - o * 90}) rotate(${an + ((i * 7) % 5) - 2 + o * 20})`} opacity={1 - o}><path d={`M-38 -30H${l - 38}V36H-38Z`} fill="#6b5a3a" opacity={0.18} transform="translate(3 5)" /><path d={`M-38 -33l6 8l-6 8l6 8l-6 8l6 9l-6 9l6 8l-6 8H${l - 38}l-6 -8l6 -8l-6 -9l6 -9l-6 -8l6 -8l-6 -8l6 -8Z`} fill={`url(#w${n})`} opacity={0.93} />{g < 0.99 && <g transform={`translate(${l - 38} 0)`}><circle r={54} fill={['#f78fa7', '#58b8b0', '#f6c652', '#8a7bd0'][n]} /><circle r={54} fill="none" stroke="#fff" strokeWidth={5} opacity={0.5} /><circle r={31} fill="#e6d3ae" /><circle r={23} fill="#fffdf6" /><path d="M0 -40V-50" stroke="#fff" strokeWidth={7} transform={`rotate(${l * 1.3})`} /></g>}</g>; })}
  <g transform={`translate(640 372) rotate(${-9 + wave(t, 1) * 2})`}><rect x={-170} y={-13} width={300} height={26} rx={6} fill="#3f8fae" /><path d="M130 -13L176 0L130 13Z" fill="#f0d5a8" /><path d="M162 -4L176 0L162 4Z" fill="#2c2a28" /><rect x={-196} y={-13} width={28} height={26} fill="#f78fa7" /></g></g>
      </svg>
    </AbsoluteFill>
  );
};
