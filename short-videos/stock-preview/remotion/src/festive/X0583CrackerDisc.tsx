import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;

export const X0583CrackerDisc: React.FC = () => {
  const t = useT(), X = 620, Y = 540, A = t * 360;
  return (
    <Svg bg="#ffd98a">
      <defs><pattern id="tl" width={180} height={180} patternUnits="userSpaceOnUse"><rect width={180} height={180} fill="#ffdf9a" /><path d="M90 0L180 90L90 180L0 90Z" fill="#ffd07a" /><path d="M90 44L136 90L90 136L44 90Z" fill="#ffe7b4" /><circle cx={90} cy={90} r={15} fill="#f2a84c" /><circle r={28} fill="#f2a84c" /><circle cx={180} r={28} fill="#f2a84c" /><circle cy={180} r={28} fill="#f2a84c" /><circle cx={180} cy={180} r={28} fill="#f2a84c" /><path d="M0 0H180V180H0Z" fill="none" stroke="#f6bc64" strokeWidth={5} /></pattern></defs><Full f="url(#tl)" /><circle cx={X + 24} cy={Y + 34} r={452} fill="#b8641c" opacity={0.35} />
      <g transform={`rotate(${f1(A)} ${X} ${Y})`}><circle cx={X} cy={Y} r={452} fill="#8f141c" />{[408, 316, 224, 132].map((R, j) => { const n = [64, 50, 36, 22][j]; return <g key={R}>{ar(n, (i) => { const w = (TAU * R) / n * 0.84, h = 84, k = 0.5 + 0.5 * wave(t, 2, i / n * 2 + j * 0.25); return <g key={i} transform={`rotate(${f1((i / n) * 360 + j * 7)} ${X} ${Y}) translate(${X} ${Y - R})`}><rect x={f1(-w / 2)} y={-h / 2} width={f1(w)} height={h} rx={7} fill={mix(i % 2 ? '#e8352f' : '#d4242a', '#ff8a6a', k * 0.5)} /><rect x={f1(-w / 2 + 4)} y={-h / 2 + 6} width={f1(w * 0.2)} height={h - 12} rx={4} fill="#ffb0a0" opacity={0.45} /><rect x={f1(-w / 2)} y={-h / 2 + 10} width={f1(w)} height={8} fill="#ffc84c" /><rect x={f1(-w / 2)} y={h / 2 - 18} width={f1(w)} height={8} fill="#ffc84c" /></g>; })}<circle cx={X} cy={Y} r={R - 46} fill="none" stroke="#f6e0b0" strokeWidth={6} /></g>; })}<circle cx={X} cy={Y} r={84} fill="#ffc84c" /><circle cx={X} cy={Y} r={68} fill="#d4242a" />{ar(8, (i) => <path key={i} d="M0 -12C-16 -28 -14 -48 0 -58C14 -48 16 -28 0 -12Z" fill="#ffc84c" transform={`translate(${X} ${Y}) rotate(${i * 45})`} />)}<circle cx={X} cy={Y} r={11} fill="#ffe9b0" />
        <path d={`M${X} ${Y - 452}C${X + 60} ${Y - 490} ${X + 110} ${Y - 470} ${X + 150} ${Y - 450}`} stroke="#f6e0b0" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
      {[[1330, 240, 20, 0], [1700, 420, -24, 0.3], [1420, 800, 60, 0.6], [1760, 880, -50, 0.8]].map(([x, y, r, p], i) => <g key={i} transform={`translate(${x} ${f1(y + wave(t, 1, p) * 8)}) rotate(${f1(r + wave(t, 1, p + 0.2) * 7)})`}><rect x={-68} y={-16} width={150} height={48} rx={9} fill="#b8641c" opacity={0.3} /><rect x={-76} y={-25} width={150} height={48} rx={9} fill="#e8352f" /><rect x={-76} y={-19} width={150} height={11} fill="#ff9a84" opacity={0.6} /><rect x={-60} y={-25} width={13} height={48} fill="#ffc84c" /><rect x={45} y={-25} width={13} height={48} fill="#ffc84c" /><path d="M74 0q24 -18 44 0t40 -6" stroke="#8a5a2c" strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
      {rng(4, 26, (r, i) => <rect key={i} x={-11} y={-7} width={22} height={14} fill={i % 3 ? '#e8352f' : '#fff3d4'} transform={`translate(${f1(1160 + r() * 740)} ${f1(40 + r() * 1000)}) rotate(${f1(r() * 180 + wave(t, 1, r()) * 20)})`} />)}
    </Svg>
  );
};
