import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
const pt = (a: number[][]) => a.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
const r = mulberry32(775); const ST = Array.from({length: 120}, () => [r() * W, r() * H, 1 + r() * 2.6, r()]);
/** Kapal layar suria lipatan emas membuka dan menyenget dekat matahari, origami. */
export const N0775SolarSail: React.FC = () => {
  const t = useT();
  const op = 0.56 + 0.44 * ss(-1, 0.6, wave(t, 1, 0.1)), tl = wave(t, 1) * 7, sq = 0.84 + 0.1 * wave(t, 1, 0.4), S = 335;
  const C = ['#ffd970', '#e8a72c', '#ffeaa8', '#c9801c'];
  const tri = [0, 1, 2, 3].map((q) => { const o: React.ReactNode[] = []; const M = 7; for (let i = 0; i < M; i++) { const a0 = i / M, a1 = (i + 1) / M, zz = (i % 2 ? 1 : -1) * (1 - op) * 50; const r0 = a0 * S * (0.3 + 0.7 * op), r1 = a1 * S * (0.3 + 0.7 * op); o.push(<path key={i} d={`M${-r0} ${-r0}L${r0} ${-r0}L${r1} ${-r1}L${zz * 0.2} ${-r1 + zz}L${-r1} ${-r1}Z`} fill={C[(i + q) % 4]} />); o.push(<path key={'h' + i} d={`M0 ${-r0}L${r1} ${-r1}L${zz * 0.2} ${-r1 + zz}Z`} fill="#6a3a08" opacity={0.16 + 0.12 * (i % 2)} />); } return <g key={q} transform={`rotate(${q * 90})`}>{o}<path d={`M0 0L${S * (0.3 + 0.7 * op) * 1.04} ${-S * (0.3 + 0.7 * op) * 1.04}`} stroke="#fff3cf" strokeWidth={6} /></g>; });
  return (
    <AbsoluteFill style={{background: '#0b0a14'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="1" cy="0.5" r="1"><stop offset="0" stopColor="#7a3a10" /><stop offset="0.35" stopColor="#2c1420" /><stop offset="1" stopColor="#07070f" /></radialGradient></defs><rect width={W} height={H} fill="url(#g)" />{ST.map(([x, y, R, p], i) => <path key={i} d={`M${x} ${y - R * 2.6}L${x + R} ${y}L${x} ${y + R * 2.6}L${x - R} ${y}Z`} fill="#ffe9b8" opacity={0.35 + 0.35 * wave(t, 3, p)} />)}
<g transform="translate(1990 540)">{[4, 3, 2, 1, 0].map((k) => <path key={k} d={'M' + pt(Array.from({length: 24}, (_, i) => { const R = (300 + k * 74) * (1 + 0.03 * wave(t, 2, i * 0.37 + k * 0.1)) * (i % 2 ? 0.92 : 1); return [Math.cos((i * TAU) / 24) * R, Math.sin((i * TAU) / 24) * R]; })) + 'Z'} fill={['#fff0b0', '#ffc94a', '#ff9a2c', '#d8561c', '#7a2c14'][k]} opacity={k > 2 ? 0.55 : 1} />)}{Array.from({length: 24}, (_, i) => <path key={i} d={`M0 0L${Math.cos((i * TAU) / 24) * 290} ${Math.sin((i * TAU) / 24) * 290}L${Math.cos(((i + 1) * TAU) / 24) * 274} ${Math.sin(((i + 1) * TAU) / 24) * 274}Z`} fill={i % 2 ? '#fff8d8' : '#ffdf80'} />)}</g>
{Array.from({length: 16}, (_, i) => { const u = md(t * 2 + i * 0.0625 * 3), y = 170 + i * 48; return <path key={i} d={`M${1640 - u * 900} ${y}h-70`} stroke="#ffd970" strokeWidth={5} strokeLinecap="round" opacity={Math.sin(Math.PI * u) * 0.55} />; })}
<g transform={`translate(${1010 + wave(t, 1, 0.25) * 30} ${540 + wave(t, 2) * 14}) rotate(${tl}) skewY(${-5 + 3 * wave(t, 1)}) scale(${sq} 1)`}><g transform="rotate(45)">{tri}</g><path d="M0 -66L60 -30V34L0 70L-60 34V-30Z" fill="#c9d0e0" /><path d="M0 -66L60 -30L0 4L-60 -30Z" fill="#f4f6fb" /><path d="M0 4L60 -30V34L0 70Z" fill="#8a93aa" /><circle cy={-30} r={13} fill="#3fc8ff" /><path d="M-60 0L-150 26" stroke="#dfe5f0" strokeWidth={8} /><ellipse cx={-162} cy={30} rx={15} ry={40} fill="#e8edf6" transform="rotate(16 -162 30)" /></g>
      </svg>
    </AbsoluteFill>
  );
};
