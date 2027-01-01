import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {f1, LG, petal, RG, ring, Svg} from './k13';
const L = [{n: 32, l: 420, w: 62, k: 1}, {n: 28, l: 345, w: 60, k: -1}, {n: 24, l: 276, w: 56, k: 1}, {n: 20, l: 208, w: 52, k: -1}, {n: 14, l: 140, w: 46, k: 1}, {n: 9, l: 82, w: 38, k: -1}];
const Mum: React.FC<{x: number; y: number; s: number; t: number; ph?: number}> = ({x, y, s, t, ph = 0}) => <g transform={`translate(${x} ${y}) scale(${s})`}>{L.map((q, k) => <g key={k} transform={`rotate(${f1((360 / q.n) * t * 2 * q.k)}) scale(${(1 + 0.035 * wave(t, 1, ph + k * 0.13)).toFixed(4)})`}>{ring(q.n).map((i) => <g key={i} transform={`rotate(${(i * 360) / q.n})`}><path d={petal(q.l, q.w, 10)} fill={`url(#${i % 2 ? 'g1' : 'g2'})`} stroke="#120c06" strokeWidth={3} /><path d={`M0 ${-q.l * 0.42}V${-q.l * 0.86}`} stroke="#5d3a08" strokeWidth={2.4} /></g>)}</g>)}<circle r={26} fill="url(#g1)" stroke="#120c06" strokeWidth={3} /><circle r={11} fill="#7c1018" /></g>;
const fan = (n: number, R: number) => ring(n).map((i) => `M0 0A${R * (i + 1) / n} ${R * (i + 1) / n} 0 0 1 0 0`).join('');
void fan;
export const X0613MumDeco: React.FC = () => { const t = useT(); return (
  <AbsoluteFill style={{background: '#0c0b0d'}}><Svg>
    <defs><LG id="g1" a={90} s={['#fff0b8', '#e9b441', '#8d5a12']} /><LG id="g2" a={90} s={['#f7cf6c', '#c98b22', '#6e420a']} /><RG id="h" s={[[0, '#7a1a1f', 1], [0.55, '#3c0d12', 0.9], [1, '#0c0b0d', 0]]} /><LG id="bar" a={0} s={['#7a4d10', '#ffe29a', '#a66d18', '#ffe9b0', '#7a4d10']} /></defs>
    <rect width={W} height={H} fill="#0c0b0d" /><circle cx={960} cy={540} r={820} fill="url(#h)" />
    {ring(48).map((i) => <path key={i} d="M0 -470L-9 -1300H9Z" transform={`translate(960 540) rotate(${f1(i * 7.5 + 15 * t)})`} fill="#c6923a" opacity={i % 2 ? 0.34 : 0.14} />)}
    {[486, 502].map((R, i) => <circle key={i} cx={960} cy={540} r={R} fill="none" stroke="url(#bar)" strokeWidth={i ? 3 : 9} />)}
    <g transform={`translate(960 540) rotate(${f1(-20 * t)})`}>{ring(36).map((i) => <circle key={i} cy={-532} r={i % 2 ? 5 : 10} transform={`rotate(${i * 10 + (i % 2) * 0})`} fill="#e9b441" />)}</g>
    <Mum x={960} y={540} s={1.05} t={t} />
    {[[0, 0, 1, 1], [W, 0, -1, 1], [0, H, 1, -1], [W, H, -1, -1]].map(([x, y, a, b], i) => <g key={i} transform={`translate(${x} ${y}) scale(${a} ${b})`}>{ring(6).map((k) => <path key={k} d={`M0 ${90 + k * 46}A${90 + k * 46} ${90 + k * 46} 0 0 0 ${90 + k * 46} 0`} fill="none" stroke="#d9a440" strokeWidth={k % 2 ? 3 : 9} opacity={f1(0.72 + 0.28 * wave(t, 1, -k * 0.16))} />)}{ring(7).map((k) => <path key={k} d={`M0 0L${f1(Math.cos(k * 0.262) * 88)} ${f1(Math.sin(k * 0.262) * 88)}`} stroke="#d9a440" strokeWidth={4} />)}</g>)}
    {[24, 36].map((m, i) => <rect key={i} x={m} y={m} width={W - 2 * m} height={H - 2 * m} fill="none" stroke="url(#bar)" strokeWidth={i ? 2 : 6} />)}
  </Svg></AbsoluteFill>); };
