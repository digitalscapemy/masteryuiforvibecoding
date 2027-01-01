import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];
const Dg = ({d, s, o, c}: any) => <g transform={`scale(${s}) translate(-50 -80)`} opacity={o}><path d={BF[d]} fillRule="evenodd" fill="#3c1750" transform="translate(7 9)" /><path d={BF[d]} fillRule="evenodd" fill={c[1]} transform="translate(3 4)" /><path d={BF[d]} fillRule="evenodd" fill={c[0]} /><path d={d === 2 ? 'M12 42V34Q12 12 32 12H62' : 'M12 62V34Q12 12 32 12H58'} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.65} /></g>;
const C = [['#ffd36a', '#d98a24'], ['#ff8fb0', '#c94a78'], ['#8fe8e0', '#38a0a4'], ['#c9a8ff', '#7d55c8']];
/** Digit 2028 mengorbit sebagai gelang mengelilingi planet berjalur. */
export const N0753RingedPlanet: React.FC = () => {
  const t = useT();
  const IT = Array.from({length: 8}, (_, i) => { const a = TAU * (t + Math.floor(i / 4) / 2 + ((i % 4) - 1.5) / 13) + Math.PI / 2, n = 3 - (i % 4); return {a, n, i, x: 960 + Math.cos(a) * 760, y: 560 + Math.sin(a) * 190 - Math.cos(a) * 110, z: Math.sin(a)}; });
  const Row = ({f}: {f: boolean}) => <>{IT.filter((q) => (q.z > 0) === f).sort((a, b) => a.z - b.z).map((q) => <g key={q.i} transform={`translate(${q.x} ${q.y})`}><Dg d={YR[q.n]} s={1.3 + q.z * 0.62} o={1} c={C[q.n]} /></g>)}</>;
  const ring = (f: boolean) => Array.from({length: 90}, (_, i) => { const a = TAU * (i / 90 + t / 90 * 6), z = Math.sin(a); return (z > 0) === f && [620, 690, 840, 910].map((R, k) => <circle key={i + '-' + k} cx={960 + Math.cos(a + k * 0.3) * R} cy={560 + Math.sin(a + k * 0.3) * R * 0.25 - Math.cos(a + k * 0.3) * R * 0.145} r={(3 + ((i * 7 + k) % 4)) * (1 + z * 0.3)} fill={['#ffe3b8', '#e8b0d8', '#c9b8ff'][(i + k) % 3]} opacity={0.65} />); });
  return (
    <AbsoluteFill style={{background: '#2a1640'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stopColor="#6a3a8c" /><stop offset="1" stopColor="#1b0e30" /></radialGradient><linearGradient id="p" x1="0" y1="0" x2="0" y2="1">{['#ffd9b0', '#f7a98a', '#ffcfa0', '#e07f86', '#ffbf98', '#c9607e', '#f2a08c', '#a8487a'].map((c, i) => <stop key={i} offset={i / 7} stopColor={c} />)}</linearGradient><radialGradient id="s" cx="0.3" cy="0.28" r="0.85"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.45" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#1b0428" stopOpacity="0.7" /></radialGradient><clipPath id="c"><circle cx={960} cy={530} r={330} /></clipPath></defs>
<rect width={W} height={H} fill="url(#g)" />{Array.from({length: 130}, (_, i) => <circle key={i} cx={(i * 397) % 1920} cy={(i * 241) % 1080} r={1.2 + (i % 4) * 0.8} fill="#ffe9f4" opacity={0.5 + 0.4 * wave(t, 2, i * 0.17)} />)}
{ring(false)}<Row f={false} /><circle cx={960} cy={530} r={372} fill="#ffb8a0" opacity={0.1} /><g clipPath="url(#c)"><g transform="rotate(-11 960 530)"><rect x={560} y={190} width={800} height={680} fill="url(#p)" />{Array.from({length: 11}, (_, j) => <path key={j} d={`M${560 - md(t * 400 * (1 + (j % 2)), 400)} ${240 + j * 56}${'q50 -16 100 0t100 0t100 0t100 0'.repeat(3)}`} stroke={j % 2 ? '#fff0dc' : '#a8406e'} strokeWidth={9 + (j % 3) * 7} fill="none" opacity={0.3} />)}<ellipse cx={560 + md(t * 1400 + 300, 1400) - 200} cy={640} rx={84} ry={38} fill="#b8446a" opacity={0.75} /><ellipse cx={560 + md(t * 1400 + 300, 1400) - 200} cy={640} rx={54} ry={22} fill="#e88a80" opacity={0.8} /></g></g><circle cx={960} cy={530} r={330} fill="url(#s)" />{ring(true)}<Row f />
      </svg>
    </AbsoluteFill>
  );
};
