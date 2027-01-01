// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

const EZ = [(x) => x, (x) => x * x * x, (x) => 1 - (1 - x) ** 3, (x) => x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2, (x) => x === 0 || x === 1 ? x : 2 ** (-9 * x) * Math.sin((x * 9 - 0.75) * TAU / 3) + 1], CO = ['#ff6b8b', '#ffb454', '#ffe66b', '#6be7b0', '#7aa8ff'];

/** bola mengikut lengkung easing berlainan | lima bola meluncur berlainan rentak | graf | depan | infografik | gelap, warna gula | kanan */
export const U0465EasingBalls: React.FC = () => {
  const t = (useT() + 0.13) % 1;
  const q = fr(t * 2) , fw = q < 0.5, u = cl((fw ? q : q - 0.5) / 0.4), ps = (i) => { const v = EZ[i](u); return fw ? v : 1 - v; };
  const sp = (i) => { const d = 0.02, a = EZ[i](cl(u - d)), b = EZ[i](cl(u + d)); return Math.min(1, Math.abs(b - a) / (d * 2) / 3); };
  return (
    <AbsoluteFill style={{background: '#17172b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#17172b" />{A(20, (i) => <path key={i} d={`M${i * 100} 0V1080M0 ${i * 100}H1920`} stroke="#fff" strokeWidth={1.5} opacity={0.045} />)}
        {CO.map((c, i) => { const y = 180 + i * 180, x0 = 440, L = 860, x = x0 + L * ps(i), s = sp(i) * (u > 0 && u < 1 ? 1 : 0); return <g key={i}>
          <rect x={130} y={y - 66} width={170} height={132} rx={24} fill="#22223d" /><path d={'M' + A(31, (j) => `${154 + j / 30 * 122} ${y + 40 - 76 * EZ[i](j / 30)}`).join('L')} fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /><circle cx={154 + u * 122} cy={y + 40 - 76 * EZ[i](u)} r={11} fill="#fff" stroke={c} strokeWidth={5} />
          <rect x={x0 - 46} y={y - 46} width={L + 92} height={92} rx={46} fill="#1f1f38" /><path d={`M${x0} ${y}H${x0 + L}`} stroke="#3a3a60" strokeWidth={5} strokeDasharray="2 20" strokeLinecap="round" />{[0, 1].map((e) => <circle key={e} cx={x0 + L * e} cy={y} r={38} fill="none" stroke={c} strokeWidth={4} opacity={0.35} />)}
          {A(6, (j) => <circle key={j} cx={x - (fw ? 1 : -1) * s * (j + 1) * 34} cy={y} r={34 - j * 4} fill={c} opacity={0.2 * (1 - j / 6) * (s > 0.02 ? 1 : 0)} />)}<g transform={`translate(${x} ${y}) scale(${1 + 0.28 * s} ${1 - 0.18 * s})`}><circle r={36} fill={c} /><ellipse cx={-11} cy={-14} rx={11} ry={7} fill="#fff" opacity={0.65} /></g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
