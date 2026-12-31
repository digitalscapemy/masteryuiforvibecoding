import React from 'react';
import {f1, H, Lg, lit, mix, mulberry32, Rg, sm, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Tingkap kapis: panel kayu berpetak kulit kerang lutsinar menggelongsor; bayang daun dan cahaya pagi di belakangnya. */
const NX = 7, NY = 9, S = 84, G = 8, PX = NX * S + 44, PY = NY * S + 60;
const tone = (() => { const r = mulberry32(31); return times(4 * NX * NY, () => [r(), r(), r()]); })();
const Panel: React.FC<{x: number; n: number; t: number}> = ({x, n, t}) => (
  <g transform={`translate(${f1(x)} 150)`}>
    <rect x={10} y={14} width={PX} height={PY} fill="#1d0f08" opacity={0.35} />
    <rect width={PX} height={PY} fill="url(#wd)" /><rect x={3} y={3} width={PX - 6} height={PY - 6} fill="none" stroke="#a8703f" strokeWidth={2.4} />
    {times(NX * NY, (k) => {
      const i = k % NX, j = Math.floor(k / NX), q = tone[n * NX * NY + k], X = 22 + i * S, Y = 30 + j * S, wx = x + X, L = 0.5 + 0.5 * wave(t, 1, -(wx + (Y * 0.6)) / 1500);
      const c = mix(mix('#cdb891', '#fff3d6', 0.25 + 0.7 * L), q[0] > 0.6 ? '#f3c7b4' : '#bcd3c8', 0.22 * q[1] + 0.08);
      return <g key={k}><rect x={X + G / 2} y={Y + G / 2} width={S - G} height={S - G} fill={c} /><path d={`M${X + 8} ${f1(Y + 20 + q[2] * 30)}Q${X + 40} ${f1(Y + 4 + q[0] * 40)} ${X + S - 8} ${f1(Y + 24 + q[1] * 30)}M${X + 8} ${f1(Y + 40 + q[1] * 26)}Q${X + 44} ${f1(Y + 26 + q[2] * 40)} ${X + S - 8} ${f1(Y + 48 + q[0] * 20)}`} stroke={lit(c, 0.55)} strokeOpacity={0.7} strokeWidth={2.4} fill="none" /><path d={`M${X + 5} ${Y + S - 5}V${Y + 5}H${X + S - 5}`} stroke="#fff" strokeOpacity={0.5} strokeWidth={2} fill="none" /></g>;
    })}
  </g>
);
const Leaf: React.FC<{x: number; y: number; s: number; a: number; t: number; ph: number}> = ({x, y, s, a, t, ph}) => (
  <g transform={`translate(${x} ${y}) rotate(${f1(a + 5 * wave(t, 1, ph) + 2 * wave(t, 3, ph))}) scale(${s})`} fill="#5d5327"><path d="M0 0Q120 -34 260 10" stroke="#5d5327" strokeWidth={7} fill="none" />{times(12, (i) => { const X = 24 + i * 20, Y = -8 - Math.sin(i / 4) * 10; return <g key={i}><path d={`M${X} ${Y}q22 -38 10 -86q-22 30 -20 84z`} /><path d={`M${X} ${Y}q26 28 24 78q-26 -24 -34 -74z`} /></g>; })}</g>
);
export const K409CapizShellWindow: React.FC = () => {
  const t = useT(), o = sm(0.5 - 0.5 * Math.cos(6.28318 * t)), A = 700, a = A - 470 * (1 - o) * 0, b = A + PX - 8 - o * 0;
  const p2 = b + 0 - o * 430;
  return (
    <Svg bg="#3a2114">
      <defs>
        <Lg id="wd" x2={1} s={[[0, '#7a4a28'], [0.5, '#5f3519'], [1, '#4a2712']]} /><Lg id="wl" x2={1} s={[[0, '#d9b98b'], [0.35, '#c7a171'], [1, '#8a623c']]} />
        <Lg id="sk" s={[[0, '#fff0c9'], [0.6, '#ffd596'], [1, '#f1b36c']]} /><Rg id="sun" s={[[0, '#ffffff'], [0.25, '#fff6d6', 0.8], [1, '#ffe2a0', 0]]} />
        <Lg id="ray" x1={1} x2={0} y2={0.6} s={[[0, '#fff0c4', 0.4], [1, '#fff0c4', 0]]} />
        <clipPath id="op"><rect x={A} y={130} width={W - A} height={H - 260} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#wl)" />
      <path d={times(9, (i) => `M0 ${i * 120}H${A - 40}`).join('')} stroke="#8a623c" strokeOpacity={0.22} strokeWidth={3} />
      <g clipPath="url(#op)">
        <rect x={A} y={130} width={W - A} height={H - 260} fill="url(#sk)" />
        <circle cx={1560} cy={330} r={420} fill="url(#sun)" opacity={0.9 + 0.1 * wave(t, 2)} />
        <path d="M700 820Q900 740 1130 790T1500 770T1920 800V960H700Z" fill="#a9a55c" /><path d="M700 870Q1000 800 1300 860T1920 850V960H700Z" fill="#7d8040" />
        <Leaf x={1920} y={260} s={1.7} a={168} t={t} ph={0} /><Leaf x={1900} y={560} s={1.5} a={190} t={t} ph={0.3} /><Leaf x={1240} y={960} s={1.6} a={-78} t={t} ph={0.6} />
        <Panel x={a} n={0} t={t} /><Panel x={p2} n={1} t={t} />
      </g>
      <rect x={A - 40} y={90} width={W - A + 60} height={50} fill="url(#wd)" /><rect x={A - 40} y={930} width={W - A + 60} height={64} fill="url(#wd)" /><rect x={A - 40} y={90} width={44} height={900} fill="url(#wd)" />
      <path d={`M${A - 40} 140H${W}M${A - 40} 930H${W}`} stroke="#b57f4d" strokeWidth={4} />
      <path d={`M${A} 140L0 ${f1(420 + 30 * wave(t, 1))}V${H}H${A - 200}L${A} 930Z`} fill="url(#ray)" />
      {times(18, (i) => { const y = (i * 137) % 700 + 260, x = 60 + ((i * 233) % 620); return <circle key={i} cx={f1(x + 26 * wave(t, 1, i * 0.21))} cy={f1(y + 18 * wave(t, 1 + (i % 2), i * 0.37))} r={2 + (i % 3)} fill="#fff6dc" opacity={0.3 + 0.3 * wave(t, 2, i * 0.29)} />; })}
      <Vig c="#1c0c04" o={0.5} cx={0.55} />
    </Svg>
  );
};
