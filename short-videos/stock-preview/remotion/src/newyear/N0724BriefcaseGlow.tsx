import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];

/** Beg bimbit terbuka memancarkan cahaya keemasan dan angka 2028 terapung naik. */
export const N0724BriefcaseGlow: React.FC = () => {
  const t = useT();
  const T = md(t + 0.5), o = ss(0.06, 0.28, T) * (1 - ss(0.8, 0.96, T)), a = -84 * o;
  const lid = (x: number, y: number) => { const q = (a * Math.PI) / 180, z = y * Math.cos(q), d = -y * Math.sin(q), s = 1 + d * 0.0006; return [960 + x * s, 640 - z * 1 - d * 0.34]; };
  const LP = (p: number[][]) => `M${p.map(([x, y]) => lid(x, y).map((v) => v.toFixed(1)).join(' ')).join('L')}Z`;
  return (
    <AbsoluteFill style={{background: '#241019'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.5" cy="0.5" r="0.75"><stop offset="0" stopColor="#7a3a1f" /><stop offset="0.5" stopColor="#45201c" /><stop offset="1" stopColor="#1c0c14" /></radialGradient><linearGradient id="r" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ffe08a" stopOpacity="0.85" /><stop offset="1" stopColor="#ffb52e" stopOpacity="0" /></linearGradient><linearGradient id="d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff8d8" /><stop offset="0.5" stopColor="#ffd15a" /><stop offset="1" stopColor="#e08a1e" /></linearGradient><linearGradient id="l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a85a2e" /><stop offset="1" stopColor="#6b3018" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><g opacity={0.25 + 0.75 * o} transform="translate(960 640)">{Array.from({length: 18}, (_, i) => <path key={i} d="M0 0L-60 -1300H60Z" fill="#ffb52e" opacity={0.1 + 0.08 * wave(t, 2, i * 0.2)} transform={`rotate(${-85 + i * 10 + wave(t, 1) * 5})`} />)}</g><path d="M0 900Q960 860 1920 900V1080H0Z" fill="#150810" /><ellipse cx={960} cy={958} rx={640} ry={40} fill="#000" opacity={0.5} />
{a < -45 && <path d={LP([[-470, 0], [470, 0], [470, 400], [-470, 400]])} fill="#c98a3c" stroke="#3a180c" strokeWidth={12} strokeLinejoin="round" />}{a < -45 && <path d={LP([[-430, 30], [430, 30], [430, 370], [-430, 370]])} fill="#ffd98a" opacity={0.5} />}
<path d={`M${500} 650L${260} -100H${1660}L1420 650Z`} fill="url(#r)" opacity={0.75 * o} />
{YR.map((d, n) => { const k = ss(0.16 + n * 0.035, 0.36 + n * 0.035, T) * (1 - ss(0.72 + n * 0.02, 0.86 + n * 0.02, T)), y = 660 - k * 520 + wave(t, 2, n * 0.2) * 14 * k, s = 0.3 + 0.7 * k; return k > 0.01 && <g key={n} transform={`translate(${960 + (n - 1.5) * 310 * (0.35 + 0.65 * k)} ${y}) rotate(${wave(t, 1, n * 0.25) * 5}) scale(${s})`} opacity={cl(k * 4)}><g transform="translate(-122 0) scale(2.44 2.5)"><path d={BF[d]} fillRule="evenodd" fill="#7a3a0c" transform="translate(3 4)" /><path d={BF[d]} fillRule="evenodd" fill="url(#d)" /><path d={BF[d]} fillRule="evenodd" fill="none" stroke="#fffbe8" strokeWidth={2} /></g></g>; })}
<path d="M470 640H1450V660H470Z" fill="#fff2c0" opacity={o} /><path d="M480 644H1440Q1466 644 1466 672V900Q1466 944 1422 944H498Q454 944 454 900V672Q454 644 480 644Z" fill="url(#l)" stroke="#3a180c" strokeWidth={12} /><path d="M478 690H1442V890Q1442 920 1412 920H508Q478 920 478 890Z" fill="none" stroke="#e0a45a" strokeWidth={5} strokeDasharray="20 11" opacity={0.8} />{[640, 1280].map((x) => <g key={x}><rect x={x - 46} y={640} width={92} height={74} rx={12} fill="#ffd15a" stroke="#3a180c" strokeWidth={9} /><rect x={x - 13} y={664} width={26} height={30} rx={6} fill="#8a4a14" /></g>)}<path d="M454 860Q454 944 540 944H454ZM1466 860Q1466 944 1380 944H1466Z" fill="#ffd15a" stroke="#3a180c" strokeWidth={7} />
{a >= -45 && <><path d={LP([[-490, 0], [490, 0], [490, 260], [-490, 260]])} fill="url(#l)" stroke="#3a180c" strokeWidth={12} strokeLinejoin="round" /><path d={LP([[-462, 26], [462, 26], [462, 234], [-462, 234]])} fill="none" stroke="#e0a45a" strokeWidth={5} strokeDasharray="20 11" /><path d={`M${lid(-110, 262)}L${lid(-90, 330)}L${lid(90, 330)}L${lid(110, 262)}`} stroke="#3a180c" strokeWidth={34} fill="none" strokeLinejoin="round" /><path d={`M${lid(-110, 262)}L${lid(-90, 330)}L${lid(90, 330)}L${lid(110, 262)}`} stroke="#c9782e" strokeWidth={17} fill="none" strokeLinejoin="round" /></>}
{Array.from({length: 40}, (_, i) => { const u = md(t * 2 + i * 0.137), x = 960 + (((i * 37) % 41) / 20 - 1) * (300 + u * 420); return <path key={i} transform={`translate(${x} ${640 - u * 640}) scale(${0.4 + (i % 4) * 0.25}) rotate(${u * 180})`} d="M0 -20Q2 -2 20 0Q2 2 0 20Q-2 2 -20 0Q-2 -2 0 -20Z" fill="#fff2b8" opacity={Math.sin(Math.PI * u) * o} />; })}
      </svg>
    </AbsoluteFill>
  );
};
