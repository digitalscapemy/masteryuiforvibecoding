import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];
const hat = (x: number, y: number, n: number, dx: number, lx: number, ly: number) => Array.from({length: n}, (_, i) => `M${x + i * dx} ${y}l${lx} ${ly}`).join('');
/** Mesin taip antik mengetuk angka 2028 pada kertas dengan tukul bergerak. */
export const N0720TypewriterPage: React.FC = () => {
  const t = useT();
  const T = md(t + 0.5), hits = [0.06, 0.17, 0.28, 0.39], n = hits.filter((h) => T > h).length, ret = ss(0.86, 0.95, T), sl = hits.reduce((a, h) => a + ss(h + 0.01, h + 0.035, T), 0) * (1 - ret), cx = 960 + 296 - sl * 176, ng = hits.findIndex((h) => Math.abs(T - h) < 0.03), sw = ng >= 0 ? Math.max(0, 1 - Math.abs(T - hits[ng]) / 0.03) : 0, fade = 1 - ss(0.82, 0.88, T);
  return (
    <AbsoluteFill style={{background: '#e9dcc0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#f6ecd4" /><stop offset="1" stopColor="#d3bc92" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><path d={hat(0, 1080, 130, 16, 10, -90)} stroke="#6b4c2a" strokeWidth={2.4} opacity={0.5} /><path d="M0 960H1920" stroke="#4a3018" strokeWidth={6} />
<g transform={`translate(${cx} ${-ret * 30})`}><path d="M-420 560V30H420V560Z" fill="#fffaf0" stroke="#4a3018" strokeWidth={6} /><path d="M420 30L440 50V560H420Z" fill="#c9b088" />{n > 0 && <g opacity={fade}>{YR.slice(0, n).map((d, i) => <g key={i} transform={`translate(${-358 + i * 176} 330) scale(1.24 1.26)`}><path d={BF[d]} fillRule="evenodd" fill="#2c1c10" /><path d="M10 14l8 6M70 40l10 5M30 140l12 -5M76 110l8 6" stroke="#fffaf0" strokeWidth={2.6} /></g>)}</g>}{[90, 140, 190, 240].map((y, i) => <path key={y} d={`M-340 ${y}H${[260, 180, 320, 90][i]}`} stroke="#b09468" strokeWidth={9} strokeDasharray={['40 14 70 14', '90 14 30 14', '50 14', '64 14 26 14'][i]} />)}
  <rect x={-620} y={548} width={1240} height={70} rx={35} fill="#3a2818" stroke="#2c1c10" strokeWidth={6} /><path d={hat(-580, 558, 74, 16, 0, 48)} stroke="#8a6a44" strokeWidth={3} />{[-650, 620].map((x) => <rect key={x} x={x} y={540} width={34} height={86} rx={9} fill="#b0873f" stroke="#2c1c10" strokeWidth={6} />)}<path d="M-640 560L-740 500" stroke="#2c1c10" strokeWidth={17} strokeLinecap="round" /><circle cx={-746} cy={496} r={17} fill="#b0873f" stroke="#2c1c10" strokeWidth={6} /></g>
{Array.from({length: 21}, (_, i) => { const a = -60 + i * 6, on = ng >= 0 && i === [6, 13, 8, 15][ng], k = on ? sw : 0; return <g key={i} transform={`translate(960 850) rotate(${a * (1 - k)})`}><path d={`M0 0V${-170 - k * 230}`} stroke="#2c1c10" strokeWidth={9} /><rect x={-13} y={-194 - k * 236} width={26} height={34} fill="#b0873f" stroke="#2c1c10" strokeWidth={5} /></g>; })}{sw > 0.6 && <g transform={`translate(960 420)`}>{Array.from({length: 10}, (_, i) => <path key={i} d="M0 -120V-158" stroke="#a8402a" strokeWidth={9} strokeLinecap="round" transform={`rotate(${i * 36 + 18})`} />)}</g>}
<path d="M430 1090L500 760Q960 700 1420 760L1490 1090Z" fill="#7a5630" stroke="#2c1c10" strokeWidth={9} /><path d={hat(520, 800, 56, 16, -6, 60)} stroke="#4a3018" strokeWidth={4} opacity={0.8} /><path d="M560 860Q960 800 1360 860L1400 1090H520Z" fill="#3a2818" stroke="#2c1c10" strokeWidth={6} />
{[0, 1, 2].map((r) => Array.from({length: 10}, (_, i) => { const on = ng >= 0 && r * 10 + i === [3, 17, 6, 24][ng], x = 610 + i * 76 + (r % 2) * 30 - r * 6, y = 900 + r * 62 + (on ? sw * 12 : 0) - Math.sin((i / 9) * Math.PI) * 12; return <g key={r + '-' + i}><circle cx={x} cy={y + 8} r={27} fill="#1a100a" /><circle cx={x} cy={y} r={27} fill="#f4e6c8" stroke="#b0873f" strokeWidth={7} /><circle cx={x} cy={y} r={6} fill="#4a3018" /></g>; }))}
      </svg>
    </AbsoluteFill>
  );
};
