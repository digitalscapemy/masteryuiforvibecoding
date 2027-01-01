import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
const pt = (a: number[][]) => a.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];
const SC = [['#ff6f61', '#e25546', '#ff9485'], ['#ffffff', '#dfeaf2', '#f4f9fc'], ['#ffc24a', '#eaa522', '#ffd985'], ['#4a63d0', '#3549ab', '#7088ea']];
const sea = (x: number, y: number, t: number) => Math.sin(TAU * (t * 2 + x / 960)) * 18 * (0.4 + (y - 600) / 500) + Math.sin(TAU * (t - x / 640 + y / 500)) * 12;
const r = mulberry32(659), J = Array.from({length: 9 * 20}, () => [(r() - 0.5) * 50, (r() - 0.5) * 26, r()]);
/** Empat perahu layar low-poly dengan layar bertanda 2028 beralun di laut. */
export const N0659SailRegatta: React.FC = () => {
  const t = useT();
  const G = Array.from({length: 9}, (_, j) => Array.from({length: 20}, (_, i) => { const y = 620 + j * (28 + j * 5), x = i * 108 - 60 + (j % 2) * 54 + J[j * 20 + i][0]; return [x, j ? y + J[j * 20 + i][1] + sea(x, y, t) : 620]; }));
  return (
    <AbsoluteFill style={{background: '#2fa7c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fd0ec" /><stop offset="0.6" stopColor="#eafaf6" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><path d="M1560 90L1640 120L1670 200L1640 280L1560 310L1480 280L1450 200L1480 120Z" fill="#fff0b0" /><path d="M1560 90L1640 120L1560 200ZM1670 200L1640 280L1560 200ZM1480 280L1450 200L1560 200Z" fill="#ffe17a" />
{[0, 1, 2].map((i) => <g key={i} transform={`translate(${md(i * 800 + t * 2400, 2400) - 350} ${120 + i * 80})`}><path d="M0 50L60 0L150 -14L230 10L300 50Z" fill="#fff" /><path d="M0 50L60 0L120 50ZM150 -14L230 10L200 50Z" fill="#e3f1f6" /></g>)}
<path d="M0 620L180 500L300 560L460 470L640 620ZM1300 620L1460 530L1620 580L1780 480L1920 560V620Z" fill="#6fb59a" /><path d="M180 500L300 560L240 620ZM460 470L640 620H480ZM1780 480L1920 560V620H1760Z" fill="#4f977e" />
{G.slice(0, 8).flatMap((row, j) => row.slice(0, 19).flatMap((a, i) => { const b = row[i + 1], c = G[j + 1][i], d = G[j + 1][i + 1]; return [[a, b, c], [b, d, c]].map((p, k) => { const s = (p[1][1] - p[0][1]) * 0.6 + (k ? 3 : 0) + J[j * 20 + i][2] * 7; const f = `hsl(${192 + j * 2} 62% ${Math.max(24, Math.min(66, 52 - j * 3 - s)).toFixed(0)}%)`; return <path key={j + '-' + i + '-' + k} d={`M${pt(p)}Z`} fill={f} stroke={f} strokeWidth={1} />; }); }))}
{YR.map((d, n) => { const x = 330 + n * 420, y = [770, 720, 790, 730][n], h = sea(x, y, t), ti = (sea(x + 60, y, t) - sea(x - 60, y, t)) * 0.28 + wave(t, 1, n * 0.2) * 2, c = SC[n]; return <g key={n} transform={`translate(${x} ${y + h}) rotate(${ti}) scale(${[1.06, 1, 1.08, 1][n]})`}><path d="M-150 40L0 54L160 36L110 70H-110Z" fill="#16607c" opacity={0.5} /><path d="M6 -560V0" stroke="#5a3a28" strokeWidth={11} /><path d="M16 -550L190 -60H16Z" fill={c[0]} /><path d="M16 -550L96 -60H16Z" fill={c[2]} /><path d="M100 -312L190 -60H96Z" fill={c[1]} /><path d="M-6 -520L-140 -70L-6 -50Z" fill={n === 1 ? '#ff6f61' : '#fff'} /><path d="M-6 -520L-70 -60L-6 -50Z" fill={n === 1 ? '#e25546' : '#dfeaf2'} /><g transform="translate(34 -262) scale(0.94 1.06)"><path d={BF[d]} fillRule="evenodd" fill={n === 1 ? '#24436a' : n === 2 ? '#7a3a12' : '#fff'} /></g><path d={`M6 -560L${70 + wave(t, 6, n * 0.2) * 8} ${-576 + wave(t, 6, n * 0.3) * 6}L6 -590Z`} fill={c[0]} stroke={n === 1 ? '#24436a' : 'none'} strokeWidth={3} /><path d="M-170 -30L180 -40L130 40H-120Z" fill="#f7efe2" /><path d="M-170 -30L0 -36L-40 40H-120Z" fill="#fff" /><path d="M60 -38L180 -40L130 40H40Z" fill="#d9c7ae" /><path d="M-160 -12L172 -20L164 -4L-150 4Z" fill={n === 1 ? '#ff6f61' : c[0]} /><path d="M-130 44L-180 52L-90 60ZM120 42L190 50L90 60Z" fill="#fff" opacity={0.8} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
