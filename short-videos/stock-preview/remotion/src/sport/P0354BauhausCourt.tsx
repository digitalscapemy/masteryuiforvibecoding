import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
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
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };

export const P0354BauhausCourt = () => {
  const t = useT(), R_ = '#d9372b', B_ = '#1f4fa3', Y_ = '#f4b91f', K = '#1a1a1c', C_ = '#f3ead6', st = (k: number, n = 4) => { const q = t * n + k; return (Math.floor(q) + ease((q % 1) / 0.55)); }, hc = (x: number, y: number, r: number, c: string, a: number, k: A) => <path key={k} d={`M${-r} 0A${r} ${r} 0 0 1 ${r} 0Z`} fill={c} transform={`translate(${x} ${y}) rotate(${a})`} />;
  return <S bg={C_}><path d={speckD(354, 2200, 1, 2.6)} fill="#a8946a" opacity={0.25} /><rect x={760} y={0} width={270} height={1080} fill={K} /><rect x={1030} y={0} width={890} height={540} fill={B_} /><rect x={1030} y={540} width={445} height={540} fill={R_} /><rect x={1475} y={540} width={445} height={540} fill={Y_} />
    <path d="M760 0V1080M1030 0V1080" stroke={C_} strokeWidth={13} /><path d="M1030 540H1920" stroke={C_} strokeWidth={13} /><path d="M1475 540V1080" stroke={C_} strokeWidth={0} />
    {arr(14, (i: number) => <path key={i} d={`M760 ${40 + i * 77 + 0}H1030`} stroke={C_} strokeWidth={3} opacity={0.5} />)}{arr(4, (i: number) => <path key={i} d={`M${814 + i * 54} 0V1080`} stroke={C_} strokeWidth={3} opacity={0.5} />)}
    <circle cx={1475} cy={270} r={210} fill={C_} opacity={0.14} />{hc(1475, 270, 210, Y_, st(0) * 90, 'a')}{hc(1475, 270, 140, R_, -st(0.4) * 90 + 180, 'b')}<circle cx={1475} cy={270} r={60} fill={C_} />
    {hc(1252, 810, 180, K, st(0.5) * 90, 'c')}<circle cx={1252} cy={810} r={74} fill={C_} /><circle cx={1252} cy={810} r={30} fill={R_} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={1540 + i * 84} y={640 + 40 * Math.sin(TAU * (t + i * 0.14))} width={50} height={330} fill={i % 2 ? K : B_} />)}
    {hc(330, 1080, 260, R_, 0, 'd')}{hc(330, 1080, 170, C_, 0, 'e')}{hc(330, 1080, 90, B_, 0, 'f')}<rect x={90} y={100} width={360} height={46} fill={K} /><rect x={90} y={176} width={230} height={46} fill={R_} /><path d={arr(4, (i: number) => ell(112 + i * 62, 290, 17, 17)).join('')} fill={K} />
    <g transform={`translate(560 690) rotate(${28 + 9 * wave(t, 2)})`}><rect x={-17} y={110} width={34} height={200} fill={K} /><path d={PADS[0]} transform="scale(1.3)" fill={B_} /><path d="M-100 0A100 100 0 0 1 100 0Z" fill={Y_} transform="translate(0 20)" clipPath="url(#bb)" /><clipPath id="bb"><path d={PADS[0]} transform="translate(0 -20) scale(1.3)" /></clipPath></g>
    {(() => { const [s, u] = rally(t, 4), x = 895 + s * 330, y = 480 - 4 * 210 * u * (1 - u); return <><circle cx={x} cy={y} r={72} fill={Y_} stroke={K} strokeWidth={9} /><path d={holesD(x, y, 68, t * TAU * 2, 0.4, 22, 0.15)} fill={K} /></>; })()}</S>;
};
