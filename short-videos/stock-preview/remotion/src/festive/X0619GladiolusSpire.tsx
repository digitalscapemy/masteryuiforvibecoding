import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {f1, LG, RG, ring, rnd, ss, Svg, Vig} from './k13';
const Fl: React.FC<{o: number}> = ({o}) => <g>{[-78, 78, -40, 40, 0].map((a, i) => <g key={i} transform={`rotate(${f1(a * (0.12 + 0.88 * o))})`}><path d={`M0 0C${f1(-16 - 44 * o)} ${-46} ${f1(-10 - 42 * o)} ${-112} 0 ${-150}C${f1(10 + 42 * o)} ${-112} ${f1(16 + 44 * o)} ${-46} 0 0Z`} fill="#7c0b16" stroke="url(#g)" strokeWidth={4.5} strokeLinejoin="round" /><path d={`M0 -12V-124M0 -40Q${f1(-26 * o)} -74 ${f1(-20 * o)} -108M0 -40Q${f1(26 * o)} -74 ${f1(20 * o)} -108`} stroke="url(#g)" strokeWidth={2} fill="none" opacity={0.75} /></g>)}{[-10, 0, 10].map((a, i) => <g key={i} transform={`rotate(${a * o})`} opacity={o}><path d="M0 -10V-86" stroke="#ffe7a8" strokeWidth={2.4} /><ellipse cy={-92} rx={4} ry={9} fill="#ffe7a8" /></g>)}</g>;
const N = 11, Spire: React.FC<{x: number; s: number; t: number; ph: number}> = ({x, s, t, ph}) => { const P = (q: number): [number, number] => [26 * q * q * wave(t, 1, ph) + 30 * Math.sin(q * 2.2), -q * 1010]; return <g transform={`translate(${x} ${H + 40}) scale(${s})`}>
  {[-1, 1, -1].map((k, i) => <path key={i} d={`M${k * 12} 0C${k * (70 + i * 30)} -260 ${k * (120 + i * 50)} -520 ${f1(k * (210 + i * 70) + 14 * wave(t, 1, ph + i * 0.3))} ${-760 + i * 130}C${k * (80 + i * 40)} -480 ${k * 20} -240 ${-k * 12} 0Z`} fill="#6a0912" stroke="url(#g)" strokeWidth={4} />)}
  <path d={`M0 0${ring(21).map((i) => { const [a, b] = P(i / 20); return `L${f1(a)} ${f1(b)}`; }).join('')}`} stroke="url(#g)" strokeWidth={10} fill="none" />
  {ring(N).reverse().map((i) => { const q = 0.36 + (i / N) * 0.62, [a, b] = P(q), side = i % 2 ? 1 : -1, d = 0.06 * i; const o = ss(0.03 + d * 0.62, 0.22 + d * 0.62, t) * (1 - ss(0.84, 0.99, t)), z = 1 - 0.52 * (i / N); return <g key={i} transform={`translate(${f1(a)} ${f1(b)}) rotate(${f1(side * (24 + 30 * o) + 2 * wave(t, 2, i * 0.1))}) scale(${z.toFixed(3)})`}><path d="M-15 6C-24 -30 -16 -66 0 -88C16 -66 24 -30 15 6Z" fill="#6a0912" stroke="url(#g)" strokeWidth={4} /><g transform={`translate(0 -18) scale(${(0.5 + 0.62 * o).toFixed(3)})`}><Fl o={o} /></g></g>; })}</g>; };
const r = rnd(8), SP = ring(70).map(() => [r(W), r(H), r(1.5, 4), r()]);
export const X0619GladiolusSpire: React.FC = () => { const t = useT(); return (
  <AbsoluteFill style={{background: '#a50f1d'}}><Svg><defs><LG id="g" u v={[0, -1000, 300, 200]} s={['#fff2c2', '#e8b04a', '#fbe09a', '#c98a2b', '#ffe9b0']} /><RG id="b" s={['#c41a28', '#9a0c1a', '#6a0610']} r={0.75} /></defs><rect width={W} height={H} fill="url(#b)" />
    {SP.map(([x, y, s, p], i) => <circle key={i} cx={f1(x)} cy={f1(y)} r={s} fill="#ffdf94" opacity={f1(0.15 + 0.75 * Math.max(0, wave(t, 2, p)) ** 3)} />)}
    <Spire x={690} s={0.76} t={t} ph={0.3} /><Spire x={1235} s={0.8} t={t} ph={0.6} /><Spire x={960} s={1.0} t={t} ph={0} />
  </Svg><Vig o={0.4} c="50,0,6" /></AbsoluteFill>); };
