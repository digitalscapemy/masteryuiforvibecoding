import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const Vig = ({c = '#000', o = 0.5}: A) => <><RG id="vig" s={[[0.45, c, 0], [1, c, 1]]} c={[0.5, 0.5, 0.75]} /><R f="url(#vig)" o={o} /></>;

export const P0315CarbonLoom = () => {
  const t = useT(), S0 = 74, nW = 27, ped = 4, sc = t * ped * 4 * S0 / 2, FX = 1180;
  return <S bg="#0b0d11"><defs><LG id="wp" s={['#14171d', '#3b424f', '#14171d']} x={1} y={0} /><LG id="wf" s={['#0e1115', '#2c323d', '#0e1115']} /><LG id="lm" s={['#6f9a10', '#d8ff4a', '#6f9a10']} /><LG id="lv" s={['#6f9a10', '#d8ff4a', '#6f9a10']} x={1} y={0} /><LG id="fd" s={['#0b0d11', '#0b0d11']} o={[0, 0.92]} x={1} y={0} /></defs><g transform="rotate(-18 960 540) scale(1.22) translate(-60 -60)">
      {arr(nW, (j: number) => { const y = j * S0 - 220, lime = j === 11; return <rect key={j} x={-400} y={y + 3} width={FX + 400 + 900} height={S0 - 6} fill={lime ? 'url(#lv)' : 'url(#wp)'} transform={`rotate(0)`} opacity={lime ? 1 : 1} />; })}
      {arr(nW, (j: number) => <path key={j} d={arr(7, (k: number) => `M-400 ${j * S0 - 208 + k * 9}H2200`).join('')} stroke={j === 11 ? '#8fbf1c' : '#4b5462'} strokeWidth={1.3} opacity={0.45} />)}
      {arr(30, (i: number) => { const x = i * S0 - (sc % (S0 * 4)) - 120, id = i + Math.floor(sc / (S0 * 4)) * 4, near = (x - FX) / 260, lim = ((id % 8) + 8) % 8 === 5; if (x > FX + 330) return null; const open = cl(near + 0.15), sh = open * 46; return <g key={i}>{arr(nW, (j: number) => { const up = (((id + j) % 4) + 4) % 4 < 2; if (!up) return null; const y = j * S0 - 220; return <g key={j} transform={`translate(0 ${-sh * 0.4})`}><rect x={x + 3 + sh * 0.5} y={y - 1 + sh * 0.6} width={S0 - 6} height={S0 + 2} fill="#000" opacity={0.3} /><rect x={x + 3} y={y - 1} width={S0 - 6} height={S0 + 2} fill={lim ? 'url(#lm)' : 'url(#wf)'} /><path d={arr(6, (k: number) => `M${x + 9 + k * 11} ${y}v${S0}`).join('')} stroke={lim ? '#b9e83a' : '#56606f'} strokeWidth={1.3} opacity={0.4} /></g>; })}</g>; })}
    </g><rect x={900} width={1020} height={1080} fill="url(#fd)" />
    {(() => { const q = fr(t * ped), y = lerp(-160, 1240, 0.5 - 0.5 * Math.cos(TAU * t * 2)); return <g transform={`rotate(-18 960 540) translate(1330 ${y})`}><path d="M0 -120Q44 -60 44 0T0 120Q-44 60 -44 0T0 -120Z" fill="#c9ced8" /><path d="M0 -84Q26 -44 26 0T0 84Q-26 44 -26 0T0 -84Z" fill="#14171d" /><rect x={-16} y={-48} width={32} height={96} rx={10} fill="#d8ff4a" /><path d={arr(8, (k: number) => `M-16 ${-40 + k * 11}h32`).join('')} stroke="#6f9a10" strokeWidth={3} /><path d={`M0 ${y > 540 ? -120 : 120}V${540 - y}`} stroke="#d8ff4a" strokeWidth={5} opacity={0.9} /></g>; })()}
    {(() => { const k = fr(t * 2) * 2.4 - 0.7; return <path d={`M${k * 1300 - 200} -50h170L${k * 1300 - 330} 1130h-170Z`} fill="#fff" opacity={0.06} />; })()}<Vig c="#000" o={0.5} /></S>;
};
