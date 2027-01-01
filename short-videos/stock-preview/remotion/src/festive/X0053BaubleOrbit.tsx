import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 960, CY = 545;
const OB = [[190, 66, 4, 24, 'a'], [300, 104, -3, 34, 'b'], [420, 146, 2, 46, 'c'], [550, 192, -2, 38, 'd'], [700, 244, 1, 60, 'e'], [850, 296, -1, 44, 'f']] as [number, number, number, number, string][];
const CO = [['#ffb0a0', '#d6353a', '#6b0f1c'], ['#bff0e0', '#2fa58a', '#0c4a42'], ['#fff2c4', '#e0aa3a', '#7a5010'], ['#cfe0ff', '#5a82d6', '#1c2f6a'], ['#ffc4d8', '#c93f6e', '#5a1030'], ['#fdf6e4', '#d9cba6', '#7d6c48']];
const Ball: React.FC<{x: number; y: number; r: number; i: number; rot: number}> = ({x, y, r, i, rot}) => <g transform={`translate(${x} ${y})`}><circle r={r} fill={`url(#o${i})`} /><g clipPath={`url(#k${i})`} transform={`scale(${r / 50})`}>{i % 3 === 0 ? seq(7).map((k) => { const q = ((k + rot) % 7) / 7 * 2 - 1; return <path key={k} d={`M${q * 50} -50Q${q * 84} 0 ${q * 50} 50`} stroke="#ffe3a0" strokeWidth={5} fill="none" opacity={0.75} />; }) : i % 3 === 1 ? <><path d="M-50 -12Q0 6 50 -12V12Q0 30 -50 12Z" fill="#ffe3a0" opacity={0.85} />{seq(6).map((k) => { const q = ((k + rot) % 6) / 6 * 2 - 1; return <path key={k} d={`M${q * 50} ${-4 + (1 - q * q) * 9}l7 9l-7 9l-7 -9Z`} fill={CO[i][2]} />; })}</> : seq(3).map((k) => <path key={k} d={`M-50 ${-26 + k * 22}Q0 ${-10 + k * 22} 50 ${-26 + k * 22}`} stroke="#fff6dc" strokeWidth={4} fill="none" strokeDasharray="7 6" strokeDashoffset={-rot * 13} opacity={0.8} />)}</g><ellipse cx={-r * 0.36} cy={-r * 0.42} rx={r * 0.24} ry={r * 0.14} fill="#fff" opacity={0.85} transform={`rotate(-38 ${-r * 0.36} ${-r * 0.42})`} /><rect x={-r * 0.18} y={-r * 1.15} width={r * 0.36} height={r * 0.2} rx={2} fill="#e8c068" /><circle cy={-r * 1.24} r={r * 0.11} fill="none" stroke="#e8c068" strokeWidth={r * 0.06} /></g>;
export const X0053BaubleOrbit: React.FC = () => {
  const t = useT();

  const P = OB.map(([a, b, k, r], i) => { const q = TAU * (k * t + i * 0.37), z = Math.sin(q); return {x: CX + Math.cos(q) * a, y: CY + z * b, z, r: r * 1.4 * (1 + z * 0.24), i, q}; });
  const ring = (f: boolean) => OB.map(([a, b], i) => <path key={i} d={`M${CX - a} ${CY}A${a} ${b} 0 0 ${f ? 0 : 1} ${CX + a} ${CY}`} fill="none" stroke={f ? '#f0cb7a' : '#9a7a3c'} strokeWidth={f ? 3.4 : 2} />);
  return (
    <Svg bg="#0b1533">
      <defs><RG id="b" c={['#24407e', '#122252 .5', '#080f28']} r={0.7} /><RG id="g" c={['#fff6cf 0 1', '#ffd163 .2 .6', '#ffb83a 1 0']} />{CO.map((c, i) => <RG key={i} id={`o${i}`} c={[c[0], c[1] + ' .5', c[2]]} x={0.36} y={0.32} r={0.75} />)}{CO.map((_, i) => <clipPath key={i} id={`k${i}`}><circle r={49.5} /></clipPath>)}</defs>
      <rect width={W} height={H} fill="url(#b)" />
      {seq(48).map((i) => <path key={i} transform={`rotate(${i * 7.5 + t * 15} ${CX} ${CY})`} d={`M${CX} ${CY - 380}L${CX - (i % 2 ? 2 : 6)} ${CY - 1250}H${CX + (i % 2 ? 2 : 6)}Z`} fill="#c9a24a" opacity={0.13} />)}
      {rg(4, 90, (r, i) => <path key={i} d={star(r() * W, r() * H, 3 + r() * 7, 1.4, 4)} fill="#ffe9b8" opacity={0.25 + 0.65 * (0.5 + 0.5 * wave(t, 2 + (i % 3), r()))} />)}
      {ring(false)}{P.filter((p) => p.z <= 0).sort((a, b) => a.z - b.z).map((p) => <Ball key={p.i} x={p.x} y={p.y} r={p.r} i={p.i} rot={mod(t * 2 * (p.i % 3 === 0 ? 7 : p.i % 3 === 1 ? 6 : 6), p.i % 3 === 0 ? 7 : 6)} />)}
      <circle cx={CX} cy={CY} r={300} fill="url(#g)" opacity={0.75 + 0.15 * wave(t, 2)} /><g transform={`translate(${CX} ${CY})`}>{seq(16).map((i) => <path key={i} transform={`rotate(${i * 22.5 + t * 45})`} d={`M0 0L-10 -36L0 ${i % 2 ? -84 : -142}L10 -36Z`} fill={i % 2 ? '#e0a93c' : '#fff0b8'} />)}<circle r={36} fill="#fff9e0" stroke="#c98f2a" strokeWidth={5} /></g>
      {ring(true)}{P.filter((p) => p.z > 0).sort((a, b) => a.z - b.z).map((p) => <Ball key={p.i} x={p.x} y={p.y} r={p.r} i={p.i} rot={mod(t * 2 * (p.i % 3 === 0 ? 7 : 6), p.i % 3 === 0 ? 7 : 6)} />)}
      {[[40, 40, 1, 1], [W - 40, 40, -1, 1], [40, H - 40, 1, -1], [W - 40, H - 40, -1, -1]].map(([x, y, a, b], i) => <g key={i} transform={`translate(${x} ${y}) scale(${a} ${b})`} stroke="#d9ae55" strokeWidth={4} fill="none"><path d="M0 190V0H190M18 150V18H150M36 110V36H110" /><path d="M36 36L74 74" /></g>)}
    </Svg>
  );
};
