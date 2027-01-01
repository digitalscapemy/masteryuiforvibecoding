import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];
const N = 24, SW = W / N;
/** Bilah segi tiga berpusing bertukar dari corak sunburst ke 2028, papan iklan halftone. */
export const N0772TrivisionSlats: React.FC = () => {
  const t = useT();
  const P = [0, 1, 2].map((f) => <g key={f}>{f === 0 && <><rect width={W} height={H} fill="#ffc91f" />{Array.from({length: 46}, (_, i) => Array.from({length: 14}, (_, j) => <circle key={i + '_' + j} cx={i * 42 + (j % 2) * 21} cy={j * 36 + 560} r={j * 1.35} fill="#f08a10" />))}{YR.map((d, n) => <g key={n} transform={`translate(${196 + n * 394} 270) scale(3.45 3.4)`}><path d={BF[d]} fill="#fff" transform="translate(5 5)" fillRule="evenodd" /><path d={BF[d]} fill="#15130f" fillRule="evenodd" /></g>)}</>}{f === 1 && <><rect width={W} height={H} fill="#15130f" />{Array.from({length: 18}, (_, i) => { const a = (i * TAU) / 18, b = a + TAU / 36; return <path key={i} d={`M960 1080L${960 + Math.cos(a) * 2400} ${1080 + Math.sin(a) * 2400}L${960 + Math.cos(b) * 2400} ${1080 + Math.sin(b) * 2400}Z`} fill="#ffc91f" />; })}<circle cx={960} cy={1080} r={430} fill="#15130f" /><circle cx={960} cy={1080} r={380} fill="#ff5a2c" /><circle cx={960} cy={1080} r={300} fill="#fff" /></>}{f === 2 && <><rect width={W} height={H} fill="#fff" />{Array.from({length: 49}, (_, i) => Array.from({length: 28}, (_, j) => { const d = Math.hypot(i * 40 - 960, j * 40 - 540); return <circle key={i + '_' + j} cx={i * 40} cy={j * 40} r={Math.max(3, 23 - d / 50)} fill={(i + j) % 2 ? '#15130f' : '#ff5a2c'} />; }))}</>}</g>);
  const ph = md(t + 0.13) * 3;
  return (
    <AbsoluteFill style={{background: '#111'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs>{P.map((p, i) => <g key={i} id={'f' + i}>{p}</g>)}{Array.from({length: N}, (_, i) => <clipPath key={i} id={'c' + i}><rect x={i * SW} y={0} width={SW + 0.5} height={H} /></clipPath>)}</defs><rect width={W} height={H} fill="#0a0a0a" />
{Array.from({length: N}, (_, i) => { const q = md(ph - (i / N) * 0.35, 3), f = Math.floor(q), a = ss(0.6, 0.97, q - f) * 120, h = SW / 2, ap = h / Math.sqrt(3), cx = i * SW + h; return [0, 1, 2].map((s) => { const th = ((s * 120 - a) * Math.PI) / 180, c = Math.cos(th); if (c <= 0.01) return null; const x = Math.sin(th) * ap, sh = 1 - c; return <g key={i + '' + s} transform={`translate(${cx + x} 0) scale(${c} 1) translate(${-cx} 0)`}><g clipPath={`url(#c${i})`}><use href={`#f${(f + s) % 3}`} /><rect x={i * SW} width={SW + 1} height={H} fill="#000" opacity={sh * 0.9} /><rect x={i * SW} width={3} height={H} fill="#000" opacity={0.35} /></g></g>; }); })}<path d={`M0 12H${W}M0 1068H${W}`} stroke="#26231c" strokeWidth={24} />
      </svg>
    </AbsoluteFill>
  );
};
