import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Garis luar muka paddle (unit 1/10 inci, pusat muka = 0,0): standard, panjang, lebar. Pemegang ke bawah. */
const PADS = ['M-14 118C-20 104 -62 100 -74 78C-82 62 -80 -62 -76 -84C-70 -112 -46 -118 0 -118C46 -118 70 -112 76 -84C80 -62 82 62 74 78C62 100 20 104 14 118Z', 'M-14 128C-18 112 -52 108 -66 84C-74 68 -74 -84 -70 -106C-64 -128 -42 -132 0 -132C42 -132 64 -128 70 -106C74 -84 74 68 66 84C52 108 18 112 14 128Z', 'M-14 112C-22 98 -58 92 -76 62C-88 40 -88 -40 -76 -72C-64 -100 -40 -110 0 -110C40 -110 64 -100 76 -72C88 -40 88 40 76 62C58 92 22 98 14 112Z'];
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };
/** Loceng Gauss: 1 di x = 0, lebar w. */
const gs = (x: number, w: number) => Math.exp(-((x / w) ** 2));

export const P0294ShadowTheatre = () => {
  const t = useT(), [s, u, d] = rally(t, 4), bx = 960 + s * 430, by = 760 - flight(u, 2.6, 5.6) * 62, fl = 0.94 + 0.04 * wave(t, 7) + 0.03 * wave(t, 11, 0.3), K = '#3a1206';
  const orn = (n: number, r: number, q: number) => arr(n, (i: number) => { const a = (i / n) * TAU; return ell(Math.cos(a) * r, Math.sin(a) * r, q, q * 0.55, a); }).join('');
  return <S bg="#2a0d05"><defs><RG id="sc" s={['#fff2c0', '#ffc457', '#e0832a', '#8f3c12']} c={[0.5, 0.46, 0.68]} /><pattern id="wv" width={6} height={6} patternUnits="userSpaceOnUse"><path d="M0 0H6M0 3H6" stroke="#8a4a14" strokeWidth={0.8} opacity={0.35} /><path d="M0 0V6M3 0V6" stroke="#fff6d0" strokeWidth={0.7} opacity={0.3} /></pattern></defs><R f="url(#sc)" o={fl} /><R f="url(#wv)" />
    <path d={`M0 ${880}Q480 ${850} 960 880T1920 870V1080H0Z`} fill={K} opacity={0.9} /><path d={arr(60, (i: number) => `M${i * 33} 884q6 ${-26 - ((i * 7) % 5) * 6} 14 ${-30 - ((i * 7) % 5) * 7}q-2 20 4 ${34 + ((i * 7) % 5) * 7}Z`).join('')} fill={K} opacity={0.85} />
    {[[260, 1], [1660, -1]].map(([x, g], i) => <g key={i} transform={`translate(${x} 880) scale(${g} 1) rotate(${wave(t, 1, i * 0.4) * 1.5})`} fill={K} opacity={0.72}><path d="M-10 0C-4 -160 -30 -300 -14 -460L8 -460C10 -300 14 -160 16 0Z" />{[-170, -128, -90, -52, -14].map((a, k) => <path key={k} d="M0 0C60 -60 150 -50 210 10C190 10 176 2 166 14C150 -2 136 2 126 12C110 -6 92 0 82 8C60 -6 30 2 0 0Z" transform={`translate(-3 -458) rotate(${a + wave(t, 2, k * 0.15 + i * 0.4) * 4})`} />)}</g>)}
    <path d="M950 880V700Q960 680 970 700V880Z" fill={K} /><path d="M900 880Q960 820 1020 880Z" fill={K} /><path d="M940 704a20 14 0 0 1 40 0Z" fill={K} /><path d={arr(6, (i: number) => ell(960, 728 + i * 22, 4, 7)).join('')} fill="#ffc457" />
    {[-1, 1].map((g) => { const ph = d === -g ? u : u - 1, a = g * (24 - 44 * gs(ph, 0.2) + 22 * gs(ph + 0.34, 0.18)), x = 960 + g * 560 - g * 50 * gs(ph, 0.16), y = 590 + 6 * wave(t, 3, g * 0.2); return <g key={g}><path d={`M${x + Math.sin((-a * Math.PI) / 180) * 250} ${y + 240}L${x + g * 60} 1090`} stroke={K} strokeWidth={7} opacity={0.75} /><g transform={`translate(${x} ${y}) rotate(${a}) scale(1.22)`}><path d={PADS[0]} fill={K} /><path d="M-15 104H15V222H-15Z" fill={K} /><path d="M-22 118H22V130H-22ZM-20 212H20V228H-20Z" fill={K} /><path d={orn(12, 52, 11) + orn(8, 28, 8) + ell(0, 0, 9, 9) + [[-52, -86], [52, -86], [-52, 70], [52, 70]].map(([q, w]) => ell(q, w, 9, 9)).join('') + arr(5, (i: number) => ell(0, 142 + i * 16, 8, 3.5)).join('')} fill={g < 0 ? '#ffd06a' : '#ffb04a'} /></g></g>; })}
    <g transform={`translate(${bx} ${by}) rotate(${t * 360 * 4})`}><circle r={44} fill={K} /><path d={arr(26, (i: number) => { const r = 35 * Math.sqrt((i + 0.5) / 26), a = i * 2.4; return ell(Math.cos(a) * r, Math.sin(a) * r, 4.4, 4.4); }).join('')} fill="#ffd06a" /></g>
    <path d="M0 0H1920V96Q1740 150 1600 96Q1440 156 1280 96Q1120 156 960 96Q800 156 640 96Q480 156 320 96Q180 150 0 96Z" fill="#5b150c" /><path d="M0 96Q180 150 320 96Q480 156 640 96Q800 156 960 96Q1120 156 1280 96Q1440 156 1600 96Q1740 150 1920 96" stroke="#e0a53c" strokeWidth={9} fill="none" /><path d="M0 0H64V1080H0ZM1856 0H1920V1080H1856Z" fill="#3a0f08" /><path d="M64 0V1080M1856 0V1080" stroke="#e0a53c" strokeWidth={6} /><path d="M0 1010H1920V1080H0Z" fill="#3a0f08" /><path d="M0 1010H1920" stroke="#e0a53c" strokeWidth={6} /></S>;
};
