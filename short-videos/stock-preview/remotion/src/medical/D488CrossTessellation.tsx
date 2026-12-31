import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Teselasi palang saling kunci zamrud dan krim: setiap palang berputar suku pusingan mengikut gelombang dari tengah, rajah dan latar bertukar. Tengah dipudarkan. */
const A = 58, P = `M${-A / 2} ${-1.5 * A}H${A / 2}V${-A / 2}H${1.5 * A}V${A / 2}H${A / 2}V${1.5 * A}H${-A / 2}V${A / 2}H${-1.5 * A}V${-A / 2}H${-A / 2}Z`, CT = (() => { const o: [number, number, number][] = []; for (let i = -26; i <= 26; i++) for (let j = -26; j <= 26; j++) { const x = 960 + (2 * i + j) * A, y = 540 + (-i + 2 * j) * A; if (x > -120 && x < W + 120 && y > -120 && y < H + 120) o.push([x, y, (((i + j * 3) % 5) + 5) % 5]); } return o; })();
const C = ['#0f7a53', '#f4ead0', '#1aa06d', '#e6d6ae', '#0a5239'];
const ez = (u: number) => { const v = Math.max(0, Math.min(1, u)); return v * v * v * (v * (v * 6 - 15) + 10); };
export const D488CrossTessellation: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#063826'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="fd"><stop offset="0" stopColor="#fbf5e3" /><stop offset="0.5" stopColor="#fbf5e3" stopOpacity="0.93" /><stop offset="1" stopColor="#fbf5e3" stopOpacity="0" /></radialGradient></defs>
      {CT.map(([x, y, c], n) => { const q = Math.hypot(x - 960, (y - 540) * 1.1) / 1250; let a = 0, s = 1; for (const o of [0, 0.5]) { const u = ((t - o - q * 0.42 + 2) % 1); const v = ez(u / 0.2); a += v * 90; s -= 0.3 * Math.sin(Math.PI * Math.max(0, Math.min(1, u / 0.2))); } const L = C[c]; return <g key={n} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d={P} fill={L} stroke="#063826" strokeWidth={4} strokeLinejoin="round" /><path d={P} transform="scale(.7)" fill="none" stroke={c === 1 || c === 3 ? '#c9b47c' : '#7fd6ae'} strokeWidth={3.6} opacity={0.75} /><circle r={9} fill={c === 1 || c === 3 ? '#0f7a53' : '#f4ead0'} /></g>; })}
      <ellipse cx={960} cy={540} rx={760} ry={440} fill="url(#fd)" />
      <path d={`M0 ${0 * Math.sin(TAU * t)}`} />
    </svg></AbsoluteFill>
  );
};
