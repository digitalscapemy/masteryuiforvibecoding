import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];

/** Rangka model kit plastik dengan digit 2028 tertanggal, diangkat dan kembali ke tempatnya. */
export const N0697ModelSprue: React.FC = () => {
  const t = useT();
  const SP = ({d, w = 20}: any) => <g fill="none" strokeLinecap="round"><path d={d} stroke="#3b454f" strokeWidth={w + 4} opacity={0.5} transform="translate(5 9)" /><path d={d} stroke="#8d9aa6" strokeWidth={w} /><path d={d} stroke="#dbe3ea" strokeWidth={w * 0.34} transform="translate(-3 -4)" /></g>;
  return (
    <AbsoluteFill style={{background: '#2f7d5f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3b9170" /><stop offset="1" stopColor="#1c5a43" /></linearGradient><pattern id="p" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M60 0H0V60" fill="none" stroke="#8fd1b4" strokeWidth="2" opacity="0.4" /></pattern><linearGradient id="d" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eef3f7" /><stop offset="0.5" stopColor="#b6c2cd" /><stop offset="1" stopColor="#7f8d9a" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><rect width={W} height={H} fill="url(#p)" /><path d="M0 1080L1080 0M300 1080L1380 0" stroke="#8fd1b4" strokeWidth={2} opacity={0.35} /><rect x={30} y={30} width={1860} height={1020} fill="none" stroke="#8fd1b4" strokeWidth={5} opacity={0.5} />
<SP d="M170 170H1750V850H170Z" w={26} /><SP d="M560 170V850M960 170V850M1360 170V850" />{YR.map((_, n) => <SP key={n} d={`M${265 + n * 400} 170V240M${470 + n * 400 - 10} 850V770M${n ? 160 + n * 400 : 170} 500H${222 + n * 400}`} w={15} />)}{[[170, 170], [1750, 170], [170, 850], [1750, 850], [560, 170], [960, 850], [1360, 170]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={24} fill="#8d9aa6" /><circle cx={x - 4} cy={y - 5} r={14} fill="#dbe3ea" /></g>)}
{YR.map((d, n) => { const v = md(t * 1 - n * 0.2 + 0.9), k = ss(0.06, 0.16, v) * (1 - ss(0.3, 0.42, v)), tw = Math.sin(cl(v / 0.06) * Math.PI * 3) * (v < 0.06 ? 4 : 0), x = 365 + n * 400; return <g key={n}><g transform={`translate(${x + 10 + k * 40} ${510 + 14 + k * 60}) rotate(${tw + k * 12}) scale(${1 + k * 0.1}) translate(-140 -250) scale(2.8 3.12)`} opacity={0.42 - k * 0.14}><path d={BF[d]} fillRule="evenodd" fill="#0c2f22" /></g><g transform={`translate(${x} ${510 - k * 70}) rotate(${tw + k * 12}) scale(${1 + k * 0.16}) translate(-140 -250) scale(2.8 3.12)`}><path d={BF[d]} fillRule="evenodd" fill="#66737f" transform="translate(2.4 3.6)" /><path d={BF[d]} fillRule="evenodd" fill="url(#d)" /><path d={BF[d]} fillRule="evenodd" fill="none" stroke="#fff" strokeWidth={1.6} opacity={0.7} transform="translate(1 1) scale(0.98)" />{d === 2 ? <path d="M16 20L40 12H70M14 126L60 90" stroke="#8d9aa6" strokeWidth={1.4} fill="none" /> : <path d="M14 40V120M86 40V120" stroke="#8d9aa6" strokeWidth={1.4} />}{[[16, 14], [84, 14], [16, 146], [84, 146]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={3} fill="#8d9aa6" />)}</g>{k > 0.1 && [0, 1, 2].map((i) => <path key={i} d={`M${x - 150 - i * 4} ${300 + i * 60}l-22 -10`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={k * 0.8} />)}</g>; })}
<g transform={`translate(${1660 + wave(t, 1) * 14} ${960}) rotate(-152)`}><path d="M0 -14L240 -34L250 -12L10 6ZM0 14L240 34L250 12L10 -6Z" fill="#c9503c" stroke="#8a2f20" strokeWidth={4} transform={`rotate(0)`} /><path d="M-70 -8L0 -18L20 0L0 18L-70 8Z" fill="#c9d3dc" stroke="#66737f" strokeWidth={4} /><circle r={11} fill="#66737f" /></g><g transform="translate(330 960) rotate(4)"><rect x={-180} y={-26} width={360} height={52} rx={10} fill="#e8c35a" />{Array.from({length: 24}, (_, i) => <path key={i} d={`M${-168 + i * 14.6} -26v${i % 5 ? 14 : 26}`} stroke="#6b4a14" strokeWidth={3} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
