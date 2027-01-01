import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** payung plaza adaptif buka tutup beralun | buka tutup */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const S0: React.FC = () => {
  const t = useT();
const G = 240, cells = N(7).flatMap((j) => N(10).map((i) => [i * G - 120 + (j % 2) * 0, j * G * 0.9 - 110 + 0, i, j]));
return <>
  <rect width={W} height={H} fill="#f2e3c6" />{N(9).map((i) => <path key={i} d={`M${i * G} 0V1080`} stroke="#e2cfa8" strokeWidth={6} />)}{N(7).map((i) => <path key={i} d={`M0 ${i * G * 0.9 - 2}H1920`} stroke="#e2cfa8" strokeWidth={6} />)}{cells.map(([x, y], i) => <g key={i}><path d={pl(N(8).map((q) => [x + G / 2 + Math.cos(q * TAU / 8) * 34, y + G * 0.45 + Math.sin(q * TAU / 8) * 34]))} fill="#8fc7bd" /><path d={pl(N(8).map((q) => [x + G / 2 + Math.cos(q * TAU / 8) * 20, y + G * 0.45 + Math.sin(q * TAU / 8) * 20]))} fill="#2f8f8a" /></g>)}
  {cells.map(([x, y, i, j], n) => { const d = Math.hypot(x - 960, (y - 540) * 1.1), o = 0.5 + 0.5 * Math.cos(TAU * (t * 2 - d / 900)), e = ss(0.05, 0.95, o), R0 = mix(48, 116, e), C = [['#d9473f', '#fff4e2'], ['#2f8f8a', '#fff4e2']][(i + j) % 2], in_ = mix(0.55, 0.94, e); return <g key={n} transform={`translate(${x} ${y}) rotate(${22.5 + 24 * (1 - e)})`}><path d={pl(N(16).map((q) => { const r = R0 * (q % 2 ? in_ : 1.0); return [Math.cos(q * TAU / 16) * r, Math.sin(q * TAU / 16) * r]; }))} fill="#5a4326" opacity={0.25} transform={`translate(${6 + 12 * e} ${8 + 14 * e})`} />{N(16).map((q) => { const r0 = R0 * (q % 2 ? in_ : 1), r1 = R0 * (q % 2 ? 1 : in_), a = q * TAU / 16, b = (q + 1) * TAU / 16; return <path key={q} d={`M0 0L${Math.cos(a) * r0} ${Math.sin(a) * r0}L${Math.cos(b) * r1} ${Math.sin(b) * r1}Z`} fill={sh(C[Math.floor(((q + 1) % 16) / 2) % 2], (q + 1) % 2 ? 0 : -0.13)} />; })}<path d={pl(N(8).map((q) => [Math.cos(q * TAU / 8) * R0 * 0.3, Math.sin(q * TAU / 8) * R0 * 0.3]))} fill={C[0]} opacity={0.9} /><circle r={9} fill="#f2c14e" /></g>; })}
  <Gr c="#5a4326" o={0.07} n={500} />
</>;
};

export const Z0687PlazaParasols: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
