import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
/** Garis luar muka paddle (unit 1/10 inci, pusat muka = 0,0): standard, panjang, lebar. Pemegang ke bawah. */
const PADS = ['M-14 118C-20 104 -62 100 -74 78C-82 62 -80 -62 -76 -84C-70 -112 -46 -118 0 -118C46 -118 70 -112 76 -84C80 -62 82 62 74 78C62 100 20 104 14 118Z', 'M-14 128C-18 112 -52 108 -66 84C-74 68 -74 -84 -70 -106C-64 -128 -42 -132 0 -132C42 -132 64 -128 70 -106C74 -84 74 68 66 84C52 108 18 112 14 128Z', 'M-14 112C-22 98 -58 92 -76 62C-88 40 -88 -40 -76 -72C-64 -100 -40 -110 0 -110C40 -110 64 -100 76 -72C88 -40 88 40 76 62C58 92 22 98 14 112Z'];

export const P0375AzulejoTiles = () => {
  const t = useT(), Q = 240, B = '#1f4fa0', L = '#6f9fd8', P2 = '#e8b93a';
  return <S bg="#0f2c5e"><defs><LG id="gz" s={[[0, '#ffffff', 0.55], [0.35, '#ffffff', 0.05], [1, '#1f3f7a', 0.14]]} x={1} y={1} /><g id="ta"><rect x={-117} y={-117} width={234} height={234} rx={7} fill="#f6f7f4" />{[0, 90, 180, 270].map((r) => <g key={r} transform={`rotate(${r})`}><path d="M-117 -117H-40Q-46 -46 -117 -40Z" fill={B} /><path d="M-117 -117H-68Q-72 -72 -117 -68Z" fill={P2} /><path d="M-117 -26Q-34 -34 -26 -117" stroke={L} strokeWidth={7} fill="none" /><path d="M0 -112Q20 -92 0 -72Q-20 -92 0 -112Z" fill={L} /></g>)}{[45, 135, 225, 315].map((r) => <g key={r} transform={`rotate(${r}) translate(0 -46) scale(.3)`}><path d={PADS[0]} fill={B} /><path d="M-15 104H15V196H-15Z" fill={B} /><path d="M0 -76L40 -12L0 58L-40 -12Z" fill="#f6f7f4" /></g>)}<circle r={25} fill={P2} stroke={B} strokeWidth={5} /><path d={holesD(0, 0, 21, 0.4, 0.3, 12, 0.18)} fill={B} /></g>
      <g id="tb"><rect x={-117} y={-117} width={234} height={234} rx={7} fill="#eef3f8" /><path d="M-117 0A117 117 0 0 0 0 -117H30A147 147 0 0 1 -117 30Z" fill={B} /><path d="M117 0A117 117 0 0 0 0 117H-30A147 147 0 0 1 117 -30Z" fill={B} /><path d="M-117 -117H-52A65 65 0 0 1 -117 -52ZM117 117H52A65 65 0 0 1 117 52Z" fill={L} /><circle cx={-84} cy={-84} r={16} fill={P2} /><circle cx={84} cy={84} r={16} fill={P2} /><g transform="translate(4 -4) rotate(45)"><circle r={46} fill="#f6f7f4" stroke={B} strokeWidth={7} /><path d={holesD(0, 0, 40, 0.5, 0.4, 20, 0.15)} fill={B} /></g><path d="M62 -96q34 0 34 34q-34 0 -34 -34ZM-62 96q-34 0 -34 -34q34 0 34 34Z" fill={L} /></g></defs>
    {arr(5, (j: number) => arr(8, (i: number) => { const x = i * Q + 120, y = j * Q + 60, d = (i * 0.9 + j) / 11, k1 = ease(cl((fr(t - d * 0.4 + 0.5) - 0.1) / 0.16)), k2 = ease(cl((fr(t - d * 0.4 + 0.5) - 0.6) / 0.16)), a = (k1 + k2) * ((i + j) % 2 ? 180 : 90) * ((i + j) % 2 ? 1 : 1), mv = Math.sin(Math.PI * fr(k1 === 1 || k1 === 0 ? k2 : k1)), ev = (i + j) % 2 === 0; return <g key={`${i}${j}`} transform={`translate(${x} ${y})`}><rect x={-120} y={-120} width={240} height={240} fill="#0f2c5e" /><g transform={`rotate(${a}) scale(${1 - 0.27 * mv})`}><use href={ev ? '#ta' : '#tb'} /></g><g transform={`scale(${1 - 0.27 * mv}) rotate(${a})`} opacity={1 - mv}><rect x={-117} y={-117} width={234} height={234} rx={7} fill="url(#gz)" transform={`rotate(${-a})`} /></g></g>; }))}
    <path d={`M${-500 + fr(t) * 3200} -50l300 0l-500 1180l-300 0Z`} fill="#fff" opacity={0.1} /></S>;
};
