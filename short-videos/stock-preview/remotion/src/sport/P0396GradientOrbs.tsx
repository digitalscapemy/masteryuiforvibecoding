import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const speckD = (seed: number, n: number, r0 = 0.6, r1 = 2, b = [0, 0, W, H]) => { const r = mulberry32(seed); return arr(n, () => { const x = b[0] + r() * b[2], y = b[1] + r() * b[3], s = r0 + r() * (r1 - r0); return `M${x.toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`; }).join(''); };
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');

export const P0396GradientOrbs = () => {
  const t = useT(), O: A = [[420, 300, 620, '#ff9a6a', 0, 1], [1500, 260, 700, '#7fb8ff', 0.3, -1], [1120, 900, 760, '#ff8ac4', 0.6, 1], [240, 940, 560, '#ffd07a', 0.15, -1], [1760, 820, 520, '#b8a0ff', 0.8, 1], [800, 520, 420, '#fff0d8', 0.45, -1]];
  return <S bg="#ffd9cc"><defs>{O.map((o: A, i: number) => <RG key={i} id={`o${i}`} s={[[0, o[3], 0.95], [0.45, o[3], 0.6], [1, o[3], 0]]} />)}<RG id="bl" s={[[0, '#ffffff', 0.25], [0.6, '#ffffff', 0.12], [0.88, '#ff9ac0', 0.35], [1, '#ffffff', 0.85]]} /><RG id="hi" s={['#ffffff', '#ffffff']} o={[0.9, 0]} /><pattern id="gr" width={512} height={512} patternUnits="userSpaceOnUse"><path d={speckD(7, 2600, 0.8, 1.9, [0, 0, 512, 512])} fill="#7a3050" opacity={0.2} /><path d={speckD(8, 2600, 0.8, 1.9, [0, 0, 512, 512])} fill="#ffffff" opacity={0.34} /></pattern></defs>{O.map(([x, y, r, , p, g]: A, i: number) => <circle key={i} cx={x + 210 * wave(t, 1, p)} cy={y + g * 150 * wave(t, 1, p + 0.25)} r={r * (1 + 0.1 * wave(t, 1, p * 2))} fill={`url(#o${i})`} />)}
    <g transform={`translate(${1290 + 20 * wave(t, 1)} ${540 + 26 * wave(t, 1, 0.3)})`}><ellipse cx={30} cy={60} rx={350} ry={340} fill="#c9507a" opacity={0.08} /><path d={holesD(0, 0, 318, -t * TAU + 0.6, -0.4, 28, 0.13)} fill="#ffffff" opacity={0.3} transform="scale(-1 1)" /><circle r={330} fill="url(#bl)" />{[0, 1].map((m) => <path key={m} d={holesD(0, 0, 320, t * TAU, 0.4, 28, 0.14 - m * 0.02)} fill={m ? '#f2608f' : '#ffffff'} opacity={m ? 0.3 : 0.55} />)}<circle r={328} fill="none" stroke="#fff" strokeWidth={5} opacity={0.85} /><ellipse cx={-120} cy={-170} rx={120} ry={74} fill="url(#hi)" transform="rotate(-34 -120 -170)" /></g>
    {arr(3, (i: number) => { const a = TAU * (t + i / 3); return <g key={i} transform={`translate(${1290 + Math.cos(a) * 500} ${540 + Math.sin(a) * 330})`}><circle r={38 - i * 6} fill={['#ffd07a', '#9ac8ff', '#ffb0d8'][i]} opacity={0.75} /><circle r={38 - i * 6} fill="none" stroke="#fff" strokeWidth={3} opacity={0.8} /><circle cx={-10} cy={-12} r={8} fill="#fff" opacity={0.8} /></g>; })}<R f="url(#gr)" /></S>;
};
