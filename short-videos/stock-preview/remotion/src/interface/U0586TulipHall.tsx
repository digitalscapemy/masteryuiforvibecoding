// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** dewan data di ladang tulip | kincir berputar, tulip beralun | Belanda | depan | riso | merah, kuning, hijau | atas */
export const U0586TulipHall: React.FC = () => {
  const t = useT();
  const mill = (x, y, s, p, k) => <g key={k} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-52 0L-30 -210H30L52 0Z" fill="#e8472e" /><path d="M8 0L6 -210H30L52 0Z" fill="#1f5f4a" opacity={0.45} /><path d="M-38 -208Q0 -262 38 -208Z" fill="#1f5f4a" /><rect x={-14} y={-50} width={28} height={50} fill="#1f5f4a" /><rect x={-10} y={-140} width={20} height={26} fill="#ffd23a" /><g transform={`translate(0 -206) rotate(${360 * t * 2 + p})`}>{[0, 1, 2, 3].map((i) => <g key={i} transform={`rotate(${i * 90})`}><path d="M-3 0H3V-170H-3Z" fill="#1f5f4a" /><path d="M4 -36H36V-166H4Z" fill="#f7efd9" stroke="#1f5f4a" strokeWidth={4} /><path d="M4 -62H36M4 -88H36M4 -114H36M4 -140H36M20 -36V-166" stroke="#1f5f4a" strokeWidth={3} /></g>)}</g><circle cy={-206} r={8} fill="#ffd23a" /></g>;
  const tul = (x, y, s, c, p, k) => { const b = 9 * Math.sin(TAU * (t * 2 - x / 960) + p), h = 88 * s; return <g key={k} transform={`translate(${x} ${y})`}><path d={`M0 0Q${b * 0.2} ${-h * 0.5} ${b * s} ${-h}`} stroke="#1f5f4a" strokeWidth={7 * s} fill="none" /><path d={`M0 -4Q${-26 * s} ${-h * 0.34} ${-20 * s + b * 0.5} ${-h * 0.66}Q${-4 * s} ${-h * 0.3} 0 -4ZM0 -4Q${26 * s} ${-h * 0.3} ${23 * s + b * 0.5} ${-h * 0.56}Q${5 * s} ${-h * 0.26} 0 -4Z`} fill="#3f9a5c" /><g transform={`translate(${b * s} ${-h}) rotate(${b}) scale(${s})`}><path d="M-21 2C-26 -22 -24 -38 -18 -48L-8 -34L0 -52L8 -34L18 -48C24 -38 26 -22 21 2Q0 18 -21 2Z" fill={c} /><path d="M0 -52L8 -34L18 -48C24 -38 26 -22 21 2Q12 10 2 10Q12 -20 0 -52Z" fill="#1f5f4a" opacity={0.2} /></g></g>; };
  const row = (y, s, n, cs, k) => A(n, (i) => { const r = mulberry32(k * 90 + i); return tul((i + 0.2 + r() * 0.6) / n * 1980 - 30, y + r() * 16 * s, s * (0.85 + r() * 0.3), cs[i % cs.length], r() * 0.8, `${k}-${i}`); });
  return (
    <AbsoluteFill style={{background: '#f7efd9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="gr" width="160" height="160" patternUnits="userSpaceOnUse">{A(90, (i) => { const r = mulberry32(i + 3); return <circle key={i} cx={r() * 160} cy={r() * 160} r={0.9 + r() * 1.3} fill={i % 3 ? '#f7efd9' : '#1f5f4a'} opacity={i % 3 ? 0.5 : 0.2} />; })}</pattern><pattern id="ht" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="7" cy="7" r="3.3" fill="#ffd23a" /></pattern></defs>
        <rect width={W} height={H} fill="#f7efd9" /><rect width={W} height={560} fill="url(#ht)" opacity={0.45} /><circle cx={1480} cy={210} r={110} fill="#ffd23a" /><circle cx={1488} cy={216} r={110} fill="none" stroke="#e8472e" strokeWidth={6} />{[0, 1, 2].map((i) => { const u = fr(i / 3 + t); return <path key={i} d="M-130 24a32 32 0 0 1 8 -62a60 60 0 0 1 110 -14a46 46 0 0 1 74 36a24 24 0 0 1 -4 40Z" fill="#fffaf0" stroke="#3f9a5c" strokeWidth={4} transform={`translate(${-200 + u * 2320} ${130 + i * 74})`} />; })}
        <path d="M0 560H1920V700H0Z" fill="#8fc46a" /><path d="M0 556Q300 530 620 556T1280 552T1920 556V580H0Z" fill="#1f5f4a" opacity={0.75} />{mill(210, 600, 1.05, 0, 1)}{mill(1690, 610, 1.2, 40, 2)}{mill(1420, 580, 0.6, 20, 3)}
        <g><path d="M500 420H1240V610H500Z" fill="#fffaf0" /><path d="M1240 420L1310 448V610H1240Z" fill="#1f5f4a" opacity={0.6} /><path d="M484 396H1256V426H484Z" fill="#e8472e" />{A(12, (i) => <g key={i}><rect x={522 + i * 59} y={452} width={42} height={112} fill="#1f5f4a" />{[0, 1, 2, 3].map((j) => <rect key={j} x={528 + i * 59} y={460 + j * 26} width={30} height={16} fill={(i + j) % 3 ? '#3f9a5c' : '#ffd23a'} opacity={0.5 + 0.5 * wave(t, 2, (i * 3 + j) * 0.17)} />)}</g>)}{[560, 720, 880, 1040, 1160].map((x) => <rect key={x} x={x} y={368} width={70} height={30} fill="#1f5f4a" />)}</g>
        <path d="M0 620H1920V690H0Z" fill="#ffd23a" /><path d="M0 680H1920V770H0Z" fill="#e8472e" /><path d="M0 760H1920V1080H0Z" fill="#3f9a5c" /><path d="M0 850H1920V1080H0Z" fill="#1f5f4a" opacity={0.5} />{row(700, 0.42, 62, ['#ffd23a', '#f7a81e'], 1)}{row(786, 0.62, 48, ['#e8472e', '#f2694e'], 2)}{row(892, 0.9, 36, ['#ffd23a', '#fffaf0', '#f7a81e'], 3)}{row(1040, 1.35, 26, ['#e8472e', '#ffd23a', '#f2694e'], 4)}<rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
