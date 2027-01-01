import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const FL = [[330, 560, 0.95], [800, 640, 1.2], [1290, 590, 1.05], [1690, 660, 0.9], [90, 740, 0.7], [1040, 820, 0.72], [560, 850, 0.78], [1500, 860, 0.72]];
/** Bunga panel suria membuka kelopak mengikut matahari, origami. */
export const N0784HelioFlowers: React.FC = () => {
  const t = useT();
  const a = TAU * t - Math.PI / 2 , day = 0.5 + 0.5 * Math.cos(TAU * t), sx = 960 + Math.sin(TAU * t) * 620, sy = 330 - Math.cos(TAU * t) * 110;
  const C = ['#2a63c4', '#3f83e0', '#1d4a9c', '#5fa4f2'];
  return (
    <AbsoluteFill style={{background: '#cfe8ff'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8cc8f6" /><stop offset="1" stopColor="#fdf0c8" /></linearGradient></defs><rect width={W} height={H} fill="url(#g)" />
<g transform={`translate(${sx} ${sy})`}>{Array.from({length: 16}, (_, i) => <path key={i} d={`M-26 -110L0 ${-178 - 16 * wave(t, 3, i * 0.125)}L26 -110Z`} fill={i % 2 ? '#ffd75a' : '#ffb52c'} transform={`rotate(${i * 22.5 + t * 90})`} />)}{Array.from({length: 12}, (_, i) => <path key={i} d={`M0 0L${Math.cos(i * TAU / 12) * 118} ${Math.sin(i * TAU / 12) * 118}L${Math.cos((i + 1) * TAU / 12) * 118} ${Math.sin((i + 1) * TAU / 12) * 118}Z`} fill={['#ffe68a', '#ffd052', '#ffc22e'][i % 3]} />)}</g>
{[[0, 620, '#a9d68c', '#8cc470'], [1, 720, '#7cbc62', '#64a64c']].map(([i, y, c, d]: any) => <g key={i}><path d={`M0 ${y + 90}L300 ${y - 30}L640 ${y + 70}L980 ${y - 20}L1340 ${y + 80}L1660 ${y - 30}L1920 ${y + 60}V1080H0Z`} fill={c} /><path d={`M300 ${y - 30}L640 ${y + 70}L520 1080H240ZM980 ${y - 20}L1340 ${y + 80}L1240 1080H900ZM1660 ${y - 30}L1920 ${y + 60}V1080H1620Z`} fill={d} /></g>)}
{FL.map(([x, y, s], n) => { const o = 0.5 + 0.5 * ss(-0.7, 0.7, Math.cos(TAU * (t - n * 0.02))), dx = (sx - x) / 960, q = cl(1 - Math.abs(dx) * 0.34, 0.45, 1), rt = Math.atan2(sy - y, sx - x) * 57.3 + 90; return <g key={n}><path d={`M${x - 11 * s} ${y}L${x - 18 * s} 1090H${x + 18 * s}L${x + 11 * s} ${y}Z`} fill="#3f8f4a" /><path d={`M${x} ${y}L${x} 1090H${x + 18 * s}L${x + 11 * s} ${y}Z`} fill="#2c7038" /><path d={`M${x} ${y + 190 * s}L${x - 100 * s} ${y + 130 * s + wave(t, 2, n * 0.2) * 8}L${x - 60 * s} ${y + 200 * s}ZM${x} ${y + 220 * s}L${x + 100 * s} ${y + 160 * s + wave(t, 2, n * 0.2 + 0.3) * 8}L${x + 60 * s} ${y + 230 * s}Z`} fill="#57ac5c" /><g transform={`translate(${x} ${y}) rotate(${cl(rt, -60, 60) * 0.5}) scale(${s} ${s * (0.78 + 0.1 * q)})`}>{Array.from({length: 10}, (_, i) => <g key={i} transform={`rotate(${i * 36})`}><g transform={`scale(${0.35 + 0.65 * o} ${0.5 + 0.5 * o})`}><path d="M0 -34L-50 -110L-34 -176L0 -192Z" fill={C[i % 4]} /><path d="M0 -34L50 -110L34 -176L0 -192Z" fill={C[(i + 1) % 4]} /><path d="M-44 -100H44M-42 -140H42M-22 -66H22M-26 -66V-180M26 -66V-180M0 -34V-192" stroke="#dcefff" strokeWidth={4} opacity={0.75} /><path d="M-36 -150L-8 -184V-150Z" fill="#fff" opacity={0.25 + 0.25 * wave(t, 3, i * 0.1 + n * 0.2)} /></g></g>)}{Array.from({length: 8}, (_, i) => <path key={i} d={`M0 0L${Math.cos(i * TAU / 8) * 50} ${Math.sin(i * TAU / 8) * 50}L${Math.cos((i + 1) * TAU / 8) * 50} ${Math.sin((i + 1) * TAU / 8) * 50}Z`} fill={i % 2 ? '#ffcf3a' : '#ffb01f'} />)}</g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
