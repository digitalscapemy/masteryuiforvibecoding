import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
const pt = (a: number[][]) => a.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
const sh = {filter: 'drop-shadow(0 10px 8px rgba(16,70,80,0.28))'};
/** Bandar berkubah di antara rumpai laut gergasi dengan pod bergerak, kertas potong. */
export const N0781KelpCity: React.FC = () => {
  const t = useT();
  const Kp = ({x, h, c, n, w}: any) => { const P = Array.from({length: 13}, (_, i) => [x + Math.sin(i * 0.5 + n) * 16 + wave(t, 1, n * 0.17 - i * 0.05) * i * 5, 1100 - (i / 12) * h]); return <g><path d={'M' + pt(P)} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />{P.slice(1).map(([a, b], i) => <path key={i} d={`M0 0Q${w * 2.6} -${w * 1.6} ${w * 5.5} ${-w * 0.6}Q${w * 2.8} ${w * 0.9} 0 0Z`} fill={c} transform={`translate(${a} ${b}) scale(${i % 2 ? -1 : 1} 1) rotate(${-24 + wave(t, 1, i * 0.1 + n * 0.2) * 9})`} />)}</g>; };
  const Dm = ({x, y, R, n}: any) => <g transform={`translate(${x} ${y})`}><path d={`M${-R} 0A${R} ${R * 0.94} 0 0 1 ${R} 0Z`} fill="#effcf4" /><path d={`M${-R + 18} 0A${R - 18} ${R * 0.94 - 18} 0 0 1 ${R - 18} 0Z`} fill="#7fd6c6" />{[-0.58, -0.3, 0, 0.3, 0.58].map((q, i) => { const h = R * [0.36, 0.56, 0.72, 0.5, 0.34][(i + n) % 5] * (1 - Math.abs(q) * 0.35), w = R * 0.2; return <g key={i}><path d={`M${q * R - w / 2} 0V${-h}Q${q * R} ${-h - w * 0.7} ${q * R + w / 2} ${-h}V0Z`} fill={['#ff9f8a', '#ffc4a8', '#ff8672', '#ffd9b8', '#f2725f'][(i + n) % 5]} />{Array.from({length: Math.floor(h / 26)}, (_, k) => <rect key={k} x={q * R - w * 0.28} y={-h + 10 + k * 25} width={w * 0.56} height={11} rx={5} fill="#fff4cf" opacity={wave(t, 2 + (k % 3), k * 0.31 + i * 0.2 + n * 0.1) > -0.3 ? 1 : 0.4} />)}</g>; })}<path d={`M${-R * 0.74} ${-R * 0.3}Q${-R * 0.62} ${-R * 0.68} ${-R * 0.3} ${-R * 0.8}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.8} /><path d={`M${-R - 20} -8H${R + 20}V34H${-R - 20}Z`} fill="#ff8672" /></g>;
  const Pd = ({u, y, c, d, s}: any) => <g style={sh} transform={`translate(${d > 0 ? u * 2240 - 160 : 2080 - u * 2240} ${y + wave(t, 2, y) * 9}) scale(${d * s} ${s})`}><path d="M-80 0Q-70 -38 0 -38T80 0T0 38T-80 0Z" fill={c} /><path d="M22 -30Q66 -24 72 0H22Z" fill="#effcf4" /><path d="M-78 0L-112 -30V30Z" fill="#effcf4" />{[-40, -12].map((q) => <circle key={q} cx={q} cy={-6} r={10} fill="#fff4cf" />)}</g>;
  return (
    <AbsoluteFill style={{background: '#bdeee0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e2faee" /><stop offset="1" stopColor="#7fd0c6" /></linearGradient></defs><rect width={W} height={H} fill="url(#g)" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${260 + i * 440 + wave(t, 1, i * 0.25) * 40} -20h130L${140 + i * 440 + wave(t, 1, i * 0.25) * 90} 1100h-260Z`} fill="#fff" opacity={0.2} />)}
<g style={sh}><path d="M0 800Q300 700 640 780T1280 760T1920 790V1100H0Z" fill="#8cd8c8" /></g>{[120, 620, 1180, 1730].map((x, i) => <Kp key={x} x={x} h={620 + (i % 2) * 90} c="#6cc4b2" n={i} w={13} />)}
<Pd u={md(t + 0.3)} y={430} c="#ffb59e" d={-1} s={0.7} /><g style={sh}><path d="M0 900Q400 800 900 880T1920 860V1100H0Z" fill="#58b8a8" /><Dm x={960} y={880} R={270} n={0} /><Dm x={480} y={910} R={190} n={2} /><Dm x={1440} y={905} R={210} n={3} /><path d="M650 890H710M1215 890H1245" stroke="#effcf4" strokeWidth={34} /></g>
<Pd u={md(t * 1 + 0.72)} y={600} c="#ff8672" d={1} s={1} /><Pd u={md(t * 2 + 0.1)} y={745} c="#ffd9b8" d={-1} s={0.8} /><g style={sh}><path d="M0 1000Q500 920 1000 985T1920 960V1100H0Z" fill="#2f9488" /></g><g style={sh}>{[40, 250, 1660, 1870].map((x, i) => <Kp key={x} x={x} h={[780, 480, 520, 820][i]} c="#1f7a72" n={i + 5} w={20} />)}</g>
{Array.from({length: 34}, (_, i) => { const u = md(t * (1 + (i % 2)) + i * 0.173); return <circle key={i} cx={(i * 331) % 1920 + wave(u, 2, i * 0.2) * 14} cy={1080 - u * 900} r={6 + (i % 4) * 4} fill="none" stroke="#fff" strokeWidth={4} opacity={Math.sin(Math.PI * u) * 0.9} />; })}
      </svg>
    </AbsoluteFill>
  );
};
