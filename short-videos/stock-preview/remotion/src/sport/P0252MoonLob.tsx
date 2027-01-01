import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const speckD = (seed: number, n: number, r0 = 0.6, r1 = 2, b = [0, 0, W, H]) => { const r = mulberry32(seed); return arr(n, () => { const x = b[0] + r() * b[2], y = b[1] + r() * b[3], s = r0 + r() * (r1 - r0); return `M${x.toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`; }).join(''); };
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');

export const P0252MoonLob = () => {
  const t = useT(), u = fr(t * 2 + 0.25), g = Math.floor(fr(t + 0.125) * 2) ? -1 : 1, x = 1240 + g * lerp(-690, 690, u), y = 990 - 4 * 800 * u * (1 - u), MX = 1240, MY = 440;
  return <S bg="#0b1738"><defs><LG id="bg" s={['#060d26', '#14275a', '#3a4f8f', '#8a86b5']} /><RG id="mn" s={['#fffdf0', '#fdf2cf', '#ead9a8']} c={[0.42, 0.38, 0.65]} /><RG id="hl" s={[[0.5, '#fff4cf', 0.5], [1, '#fff4cf', 0]]} /></defs><R f="url(#bg)" /><path d={speckD(2, 170, 1.5, 3.6, [0, 0, W, 760])} fill="#dfe8ff" opacity={0.55 + 0.25 * wave(t, 2)} /><path d={speckD(5, 170, 1.5, 3.2, [0, 0, W, 760])} fill="#dfe8ff" opacity={0.55 - 0.25 * wave(t, 2)} />
    <circle cx={MX} cy={MY} r={620} fill="url(#hl)" opacity={0.7} /><circle cx={MX} cy={MY} r={312} fill="url(#mn)" />{[[-110, -90, 62], [60, -150, 38], [120, 20, 74], [-40, 90, 46], [-180, 60, 30], [40, 190, 40], [170, -90, 24], [-70, -210, 22]].map(([a, b, r], i) => <g key={i}><circle cx={MX + a} cy={MY + b} r={r} fill="#dfcc9a" opacity={0.55} /><path d={`M${MX + a - r} ${MY + b}A${r} ${r} 0 0 0 ${MX + a + r} ${MY + b}A${r} ${r * 0.8} 0 0 1 ${MX + a - r} ${MY + b}Z`} fill="#fffbe6" opacity={0.6} /></g>)}
    {[[0, 620, 0.5, '#5a6aa5'], [1, 720, 0.62, '#39508c'], [2, 560, 0.34, '#7f86b8']].map(([i, y0, o, c]: A) => <path key={i} d={arr(3, (k: number) => { const X = fr(t * (i % 2 ? 1 : -1) + k / 3 + i * 0.13) * 3000 - 560; return `M${X - 300} ${y0}q60 -50 150 -30q70 -60 170 -16q110 -26 150 30q90 4 110 22H${X - 320}Z`; }).join('')} fill={c} opacity={o} />)}
    <path d={`M0 1080V880` + arr(40, (i: number) => `q${10 + (i % 3) * 5} ${-46 - ((i * 37) % 60)} 48 ${-8 + (i % 2) * 16}`).join('') + 'V1080Z'} fill="#0c1a3c" />
    {[[250, 470], [470, 560], [1790, 500]].map(([x0, y0], i) => <g key={i} fill="#060e24"><path d={`M${x0 - 7} 1080L${x0 - 4} ${y0}H${x0 + 4}L${x0 + 7} 1080Z`} /><path d={`M${x0 - 64} ${y0 - 54}H${x0 + 64}V${y0 + 14}H${x0 - 64}Z`} />{arr(8, (k: number) => <circle key={k} cx={x0 - 45 + (k % 4) * 30} cy={y0 - 36 + Math.floor(k / 4) * 32} r={10} fill="#fff3c0" opacity={0.85 + 0.12 * wave(t, 4, k * 0.13 + i * 0.3)} />)}</g>)}
    <path d="M0 1000H1920V1080H0Z" fill="#060e24" /><path d="M560 1000V905H566V1000ZM1914 1000V905H1920V1000ZM560 905Q1240 925 1920 905V917Q1240 937 560 917Z" fill="#060e24" /><path d={arr(66, (i: number) => `M${566 + i * 20.6} 912V1000`).join('') + arr(5, (i: number) => `M560 ${926 + i * 16}H1920`).join('')} stroke="#060e24" strokeWidth={2.5} />
    {arr(24, (j: number) => { const v = u - (j + 1) * 0.011; return v > 0 ? <circle key={j} cx={1240 + g * lerp(-690, 690, v)} cy={990 - 3200 * v * (1 - v)} r={30 * (1 - j / 24)} fill={Math.hypot(1240 + g * lerp(-690, 690, v) - MX, 990 - 3200 * v * (1 - v) - MY) < 312 ? '#8a7a52' : '#dfe8ff'} opacity={0.16 * (1 - j / 24)} /> : null; })}
    <circle cx={x} cy={y} r={38} fill="#0a1532" /><path d={holesD(x, y, 38, t * TAU * 2, t * TAU, 26, 0.15)} fill={Math.hypot(x - MX, y - MY) < 320 ? '#fdf2cf' : '#5a6aa5'} /></S>;
};
