import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const speckD = (seed: number, n: number, r0 = 0.6, r1 = 2, b = [0, 0, W, H]) => { const r = mulberry32(seed); return arr(n, () => { const x = b[0] + r() * b[2], y = b[1] + r() * b[3], s = r0 + r() * (r1 - r0); return `M${x.toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`; }).join(''); };
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
/** Garis luar muka paddle (unit 1/10 inci, pusat muka = 0,0): standard, panjang, lebar. Pemegang ke bawah. */
const PADS = ['M-14 118C-20 104 -62 100 -74 78C-82 62 -80 -62 -76 -84C-70 -112 -46 -118 0 -118C46 -118 70 -112 76 -84C80 -62 82 62 74 78C62 100 20 104 14 118Z', 'M-14 128C-18 112 -52 108 -66 84C-74 68 -74 -84 -70 -106C-64 -128 -42 -132 0 -132C42 -132 64 -128 70 -106C74 -84 74 68 66 84C52 108 18 112 14 128Z', 'M-14 112C-22 98 -58 92 -76 62C-88 40 -88 -40 -76 -72C-64 -100 -40 -110 0 -110C40 -110 64 -100 76 -72C88 -40 88 40 76 62C58 92 22 98 14 112Z'];

const GN = [speckD(1, 9000, 1, 2.8), speckD(2, 9000, 1, 2.6), speckD(3, 5000, 1, 3)];
export const P0351RisoPoster = () => {
  const t = useT(), j = (k: number, p: number) => 9 * wave(t, k, p), PK = '#ff4f9a', BL = '#2b5bd8', YL = '#ffd84a', MX = '#7a2a9a', A1 = -24 + 10 * wave(t, 1), A2 = 26 - 10 * wave(t, 1, 0.1), T1 = `translate(${840 + j(1, 0)} ${430 + j(1, 0.25)}) rotate(${A1}) scale(2.5)`, T2 = `translate(${1080 + j(1, 0.5)} ${430 + j(1, 0.7)}) rotate(${A2}) scale(2.5)`, HD = 'M-15 100H15V226H-15Z';
  return <S bg="#f5efe2"><defs><clipPath id="c1"><path d={PADS[0]} transform={T1} /><path d={HD} transform={T1} /></clipPath><clipPath id="c2"><circle cx={960} cy={330 + 30 * wave(t, 1, 0.2)} r={290} /></clipPath><pattern id="ht" width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx={9} cy={9} r={5.4} fill={BL} /></pattern><pattern id="hp" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(62)"><circle cx={8} cy={8} r={4} fill={PK} /></pattern></defs>
    <circle cx={960 + j(1, 0.3)} cy={330 + 30 * wave(t, 1, 0.2)} r={290} fill={YL} /><path d={arr(9, (i: number) => `M${-60 + i * 250} ${1080}L${180 + i * 250} 780H${240 + i * 250}L${0 + i * 250} 1080Z`).join('')} fill="url(#hp)" /><rect x={0} y={780} width={W} height={300} fill={PK} opacity={0.16} />
    <g transform={T1}><path d={PADS[0]} fill={PK} /><path d={HD} fill={PK} /><path d="M-70 24L70 -34V-8L-70 50Z" fill="#f5efe2" /></g><g clipPath="url(#c2)"><g transform={T1}><path d={PADS[0]} fill="#f0562f" /><path d="M-70 24L70 -34V-8L-70 50Z" fill={YL} /></g></g>
    <g transform={T2}><path d={PADS[0]} fill="url(#ht)" /><path d={PADS[0]} fill={BL} opacity={0.72} /><path d={HD} fill={BL} /></g><g clipPath="url(#c2)"><g transform={T2}><path d={PADS[0]} fill="#2f8a5a" opacity={0.85} /></g></g><g clipPath="url(#c1)"><g transform={T2}><path d={PADS[0]} fill={MX} /><path d={HD} fill={MX} /></g></g><g transform={T2}><circle cy={-12} r={46} fill="none" stroke="#f5efe2" strokeWidth={13} /></g>
    {(() => { const u = fr(t * 2), x = 960 + 300 * Math.sin(TAU * t), y = 210 - 90 * Math.sin(Math.PI * u); return <><circle cx={x + 7} cy={y + 5} r={74} fill={PK} /><circle cx={x} cy={y} r={74} fill={YL} opacity={0.92} /><path d={holesD(x - 4, y - 2, 72, t * TAU * 2, 0.4, 26, 0.14)} fill={BL} /></>; })()}
    <g fill={BL}><rect x={110} y={840} width={420} height={40} /><rect x={110} y={904} width={280} height={22} opacity={0.6} /></g><path d={arr(5, (i: number) => ell(1560 + i * 62, 872, 20, 20)).join('')} fill={BL} /><path d={GN[0]} fill="#f5efe2" opacity={0.5} /><path d={GN[1]} fill="#f5efe2" opacity={0.35} transform={`translate(${Math.floor(t * 30) % 3 * 2 - 2} ${Math.floor(t * 30) % 2 * 2})`} /><path d={GN[2]} fill="#2b2a4a" opacity={0.1} /></S>;
};
