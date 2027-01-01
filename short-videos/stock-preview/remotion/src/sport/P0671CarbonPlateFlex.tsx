import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {cam, clamp, fr, G, lerp, pl, seq, Sv} from './P0601StartCorral';

const C = cam({x: -2.2, y: 3.6, z: -8.4, yaw: 0.24, pitch: 0.33, f: 1420, cy: 560}), NU = 26, NV = 7;
/** Plat karbon dan busa wireframe melentur dan memantul. */
export const P0671CarbonPlateFlex: React.FC = () => {
  const t = useT(), b = Math.sin(TAU * 3 * t), fl = 0.5 + 0.5 * b, hw = (u: number) => 1.05 * (0.72 + 0.34 * Math.sin(Math.PI * (u * 0.9 + 0.1)) - (u > 0.3 && u < 0.6 ? 0.16 * Math.sin(((u - 0.3) / 0.3) * Math.PI) : 0)) * Math.min(1, 7 * u + 0.35, 6 * (1 - u) + 0.3);
  const X = (u: number) => lerp(-3.6, 3.6, u), bend = (u: number) => 1.5 * fl * Math.max(0, u - 0.52) ** 1.7 * 2.2 + 0.28 * fl * Math.sin(Math.PI * u), sq = 1 - 0.3 * (1 - fl);
  const top = (u: number) => 1.5 * sq + 0.16 * Math.sin(u * 5) + bend(u), mid = (u: number) => 0.82 * sq + 0.34 * Math.sin((u - 0.2) * 4.3) * (1 - 0.3 * fl) + bend(u), bot = (u: number) => 0.06 + bend(u) * 0.96 + 0.1 * (1 - Math.sin(Math.PI * clamp(u * 1.1)));
  const Gd = ({f, c, w, o, k = 1, e}: {f: (u: number) => number; c: string; w: number; o: number; k?: number; e?: boolean}) => { const P = (i: number, j: number) => C(X(i / NU), f(i / NU), (j / NV - 0.5) * 2 * hw(i / NU) * k); return <g stroke={c} fill="none" strokeLinejoin="round">{seq(NV + 1, (j) => <path key={`a${j}`} d={pl(seq(NU + 1, (i) => P(i, j)), false)} strokeWidth={j % NV ? w : w * 1.9} opacity={o} />)}{seq(NU + 1, (i) => { const en = e ? Math.exp(-(((fr(i / NU - 2 * 1.5 * t) - 0.5) / 0.1) ** 2)) : 0; return <path key={`b${i}`} d={pl(seq(NV + 1, (j) => P(i, j)), false)} strokeWidth={w * (1 + en * 2.4)} opacity={Math.min(1, o + en)} stroke={en > 0.3 ? '#eaffff' : c} />; })}</g>; };
  return (
    <Sv bg="#04080f">
      <defs><G id="b" r a={[0.5, 0.52, 0.65]} s={[[0, '#0d2b3c'], [1, '#03060b']]} /><G id="g" r s={[[0, '#35e7ff', 0.38], [1, '#35e7ff', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {seq(25, (i) => { const a = C(-14 + i * 1.3, 0, -3), c = C(-14 + i * 1.3, 0, 26); return <path key={i} d={`M${a[0]} ${a[1]}L${c[0]} ${c[1]}`} stroke="#1f6f8a" strokeWidth={1.6} opacity={0.35} />; })}{seq(15, (i) => { const z = -3 + i * 2, a = C(-16, 0, z), c = C(18, 0, z); return <path key={i} d={`M${a[0]} ${a[1]}L${c[0]} ${c[1]}`} stroke="#1f6f8a" strokeWidth={1.6} opacity={0.35} />; })}
      <ellipse cx={C(0, 0, 0)[0]} cy={C(0, 0, 0)[1]} rx={780} ry={180} fill="url(#g)" opacity={0.5 + 0.5 * (1 - fl)} />
      {seq(3, (i) => { const u = fr(3 * t + 0.25 - i * 0.1), R = 1 + u * 7; return <path key={i} d={pl(seq(50, (k) => C(0.3 + Math.cos((k / 50) * TAU) * R * 1.3, 0, Math.sin((k / 50) * TAU) * R)))} fill="none" stroke="#35e7ff" strokeWidth={6 * (1 - u)} opacity={(1 - u) * 0.6} />; })}
      <Gd f={bot} c="#2c8fb0" w={2} o={0.55} />
      {/* tiang busa antara lapisan */}
      {seq(NU + 1, (i) => [-1, 1].map((d) => { const u = i / NU, z = d * hw(u), a = C(X(u), bot(u), z), m = C(X(u), mid(u), z * 0.9), q = C(X(u), top(u), z); return <path key={`${i}${d}`} d={pl([a, m, q], false)} stroke="#2c8fb0" strokeWidth={1.8} fill="none" opacity={0.5} />; }))}
      <Gd f={mid} c="#35e7ff" w={3} o={0.85} k={0.9} e />
      <Gd f={top} c="#5fb6d0" w={2} o={0.5} />
      {/* anak panah daya */}
      {seq(5, (i) => { const u = 0.1 + i * 0.2, a = C(X(u), top(u) + 0.5 + 0.9 * fl, 0), h = 90 * (0.3 + 0.7 * Math.abs(Math.cos(TAU * 3 * t))), up = Math.cos(TAU * 3 * t) > 0; return <path key={i} d={up ? `M${a[0]} ${a[1]}v${-h}m-15 20l15 -20l15 20` : `M${a[0]} ${a[1] - h}v${h}m-15 -20l15 20l15 -20`} stroke="#c9ff5a" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.25 + 0.7 * Math.abs(Math.cos(TAU * 3 * t))} />; })}
      {seq(40, (i) => { const u = fr(t * 2 + i * 0.381), a = C(-6 + ((i * 1.7) % 12), u * 6, -1 + ((i * 2.3) % 6)); return <circle key={i} cx={a[0]} cy={a[1]} r={2.5} fill="#8ff3ff" opacity={0.6 * Math.sin(Math.PI * u)} />; })}
      <path d={`M0 0H${W}`} opacity={wave(t, 1) * 0} />
    </Sv>
  );
};
