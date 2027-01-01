import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];

/** Kunci gergasi dengan gigi 2028 masuk ke lubang kunci dan cahaya terpancar. */
export const N0733KeyBits: React.FC = () => {
  const t = useT();
  const T = md(t + 0.12), inn = ss(0.3, 0.44, T) * (1 - ss(0.76, 0.92, T)), tr = ss(0.46, 0.54, T) * (1 - ss(0.64, 0.72, T)), x = -60 + inn * 250;
  return (
    <AbsoluteFill style={{background: '#0f4f55'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0b0" /><stop offset="0.45" stopColor="#f2b93c" /><stop offset="1" stopColor="#a8680f" /></linearGradient><radialGradient id="l"><stop offset="0" stopColor="#fff6c8" /><stop offset="0.3" stopColor="#ffd86a" stopOpacity="0.8" /><stop offset="1" stopColor="#ffd86a" stopOpacity="0" /></radialGradient><pattern id="p" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="120" height="120" fill="#12606a" /><path d="M60 8L112 60L60 112L8 60Z" fill="none" stroke="#1b7680" strokeWidth="6" /><circle cx={60} cy={60} r={9} fill="#1b7680" /></pattern></defs>
<rect width={W} height={H} fill="url(#p)" /><rect x={1420} y={0} width={500} height={H} fill="#7a3a1f" /><rect x={1420} y={0} width={30} height={H} fill="#a85a30" />{[70, 560].map((y) => <rect key={y} x={1530} y={y} width={340} height={450} rx={10} fill="#8f4a28" stroke="#5c2812" strokeWidth={11} />)}
<circle cx={1460} cy={520} r={300 + tr * 560} fill="url(#l)" opacity={0.25 + tr * 0.75} />{Array.from({length: 16}, (_, i) => <path key={i} d="M0 0L-30 -1100H30Z" fill="#ffe9a0" opacity={tr * 0.35} transform={`translate(1460 520) rotate(${i * 22.5 + t * 45})`} />)}
<g transform="translate(1460 520)"><rect x={-20} y={-230} width={230} height={460} rx={50} fill="#5c2812" opacity={0.5} transform="translate(10 14)" /><rect x={-20} y={-230} width={230} height={460} rx={50} fill="url(#k)" stroke="#7a4a0c" strokeWidth={9} /><circle cx={95} cy={-180} r={15} fill="#a8680f" /><circle cx={95} cy={180} r={15} fill="#a8680f" /><circle cx={95} cy={-20} r={50} fill="#2c1408" /><path d="M70 10L56 120H134L120 10Z" fill="#2c1408" /></g>
<clipPath id="kc"><rect width={1556} height={H} /></clipPath><g clipPath="url(#kc)"><g transform={`translate(${x} ${44 + wave(t, 2) * 8 * (1 - inn)})`}><g transform="translate(20 26)" opacity={0.3}><circle cx={330} cy={460} r={190} fill="#04262a" /><rect x={480} y={430} width={900} height={70} fill="#04262a" /></g><path d="M330 250A210 210 0 1 0 331 250ZM330 340A120 120 0 1 1 329 340Z" fillRule="evenodd" fill="url(#k)" stroke="#7a4a0c" strokeWidth={8} /><g transform={`rotate(${tr * 90} 330 460)`}>{[0, 60, 120, 180, 240, 300].map((q) => <circle key={q} cx={330 + Math.cos(q / 57.3) * 165} cy={460 + Math.sin(q / 57.3) * 165} r={15} fill="#a8680f" />)}</g><path d="M530 425H1370Q1390 425 1390 445V475Q1390 495 1370 495H530Z" fill="url(#k)" stroke="#7a4a0c" strokeWidth={8} /><path d="M560 390H610V530H560ZM640 400H670V520H640Z" fill="url(#k)" stroke="#7a4a0c" strokeWidth={8} /><path d="M700 440H1360" stroke="#fff8d8" strokeWidth={9} strokeLinecap="round" opacity={0.7} />
  <g transform={`translate(0 487) scale(1 ${Math.cos(tr * Math.PI * 0.0)})`}>{YR.map((d, n) => <g key={n} transform={`translate(${716 + n * 164} 0) scale(1.4 1.62)`}><path d={BF[d]} fillRule="evenodd" fill="#04262a" opacity={0.3} transform="translate(8 10)" /><path d={BF[d]} fillRule="evenodd" fill="url(#k)" stroke="#7a4a0c" strokeWidth={5} /><path d={d === 2 ? 'M12 40V34Q12 12 32 12H66' : 'M12 60V34Q12 12 32 12H60'} stroke="#fff8d8" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} /></g>)}</g></g></g>
{Array.from({length: 26}, (_, i) => { const u = md(i * 0.137 + t * 3), a = i * 2.4; return <path key={i} transform={`translate(${1460 + Math.cos(a) * u * 700} ${520 + Math.sin(a) * u * 480}) scale(${(1 - u) * 1.3})`} d="M0 -24Q3 -3 24 0Q3 3 0 24Q-3 3 -24 0Q-3 -3 0 -24Z" fill="#fff6c8" opacity={tr} />; })}
      </svg>
    </AbsoluteFill>
  );
};
