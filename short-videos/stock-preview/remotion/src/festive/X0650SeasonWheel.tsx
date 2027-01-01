import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {f1, Grain, LG, ring, ss, Svg, TAU} from './k13';
/** gulungan quilling: lingkaran jalur kertas nipis */
const coil = (R: number, n: number, sx = 1, pt = 0) => `M0 0${ring(n * 14).map((i) => { const a = (i / 14) * TAU, q = (i / (n * 14)) * R, k = pt ? 1 + pt * Math.max(0, -Math.sin(a)) ** 5 * (i / (n * 14)) : 1; return `L${f1(Math.cos(a) * q * sx)} ${f1(Math.sin(a) * q * k)}`; }).join('')}`;
const PT = coil(50, 6, 0.62, 0.55), RD = coil(34, 6), TR = coil(44, 6, 0.55, 0.9), LF = coil(44, 5, 0.42, 1);
const Q: React.FC<{d: string; c: string; x?: number; y?: number; a?: number; s?: number}> = ({d, c, x = 0, y = 0, a = 0, s = 1}) => <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${s})`}><path d={d} stroke="#5a3a20" strokeWidth={5} fill="none" opacity={0.25} transform="translate(5 7)" /><path d={d} stroke={c} strokeWidth={4.6} fill="none" /><path d={d} stroke="#fff" strokeWidth={1.1} fill="none" opacity={0.5} transform="translate(-1 -1)" /></g>;
const fl = (n: number, d: string, R: number, c: string[], s: number, rot = 0) => ring(n).map((i) => { const a = (i / n) * 360 + rot, q = (a - 90) * Math.PI / 180; return <Q key={`${n}${R}${i}`} d={d} c={c[i % c.length]} x={Math.cos(q) * R} y={Math.sin(q) * R} a={a} s={s} />; });
const SEA = [
  <g key="m">{fl(8, TR, 88, ['#f6b8c8', '#fbd6de'], 1.35)}{fl(5, PT, 38, ['#f08aa8'], 0.8)}<Q d={RD} c="#d9a03a" s={0.5} /></g>,
  <g key="l">{fl(10, TR, 102, ['#e85f92', '#f48fb0'], 1.25)}{fl(7, TR, 58, ['#fbc0d0'], 1.05)}<Q d={RD} c="#e8c23a" s={0.8} /></g>,
  <g key="c">{fl(18, TR, 108, ['#f2a51e', '#f7c544'], 1.05)}{fl(12, TR, 68, ['#e8801a', '#f2a51e'], 0.9, 12)}{fl(7, PT, 34, ['#f9d56a'], 0.6)}<Q d={RD} c="#b8501c" s={0.45} /></g>,
  <g key="p">{fl(5, PT, 74, ['#d8263a', '#e8485a'], 1.5)}{fl(9, RD, 36, ['#f7d06a'], 0.26)}<Q d={RD} c="#f2b02a" s={0.5} /></g>];
const BGC = ['#dff0d8', '#d4ecf2', '#fbe6c4', '#e6e8f4'], LC = ['#7fb85a', '#3f9a78', '#b8862a', '#8a9ab8'];
export const X0650SeasonWheel: React.FC = () => { const t = useT(); const k = Math.floor(t * 4), q = t * 4 - k, a = -(k + ss(0.45, 1, q)) * 90; return (
  <AbsoluteFill style={{background: '#f7efe0'}}><Svg><defs><LG id="b" a={30} s={['#fbf5ea', '#f0e4cf']} /></defs><rect width={W} height={H} fill="url(#b)" />
    <g transform="translate(640 560)"><circle r={470} cx={12} cy={18} fill="#8a6a4a" opacity={0.18} /><circle r={470} fill="#fffaf0" />
      <g transform={`rotate(${f1(a)})`}>{ring(4).map((i) => <g key={i} transform={`rotate(${i * 90})`}><path d="M0 0L-325 -325A460 460 0 0 1 325 -325Z" fill={BGC[i]} stroke="#fffaf0" strokeWidth={14} /><g transform="translate(0 -272)">{ring(4).map((j) => <Q key={j} d={LF} c={LC[i]} x={(j - 1.5) * 92} y={(j % 3 ? 130 : 96)} a={(j - 1.5) * 44} s={1.05} />)}<g transform={`scale(${(0.86 + 0.06 * wave(t, 2, i * 0.25) + 0.14 * Math.max(0, 1 - Math.abs(((((-a / 90 - i) % 4) + 6) % 4) - 2))).toFixed(3)}) rotate(${f1(-a * 0 + 360 * t)})`}>{SEA[i]}</g></g></g>)}</g>
      {ring(40).map((i) => <Q key={i} d={RD} c={i % 2 ? '#d8263a' : '#e0a83a'} x={Math.cos(i * TAU / 40) * 470} y={Math.sin(i * TAU / 40) * 470} s={0.62} a={360 * t} />)}<Q d={RD} c="#c41a2c" s={1.5} a={a * 2} /><Q d={RD} c="#e0a83a" s={0.7} />
      <path d="M-34 -548H34L0 -486Z" fill="#c41a2c" stroke="#e0a83a" strokeWidth={6} strokeLinejoin="round" /></g>
  </Svg><Grain o={0.06} dark /></AbsoluteFill>); };
