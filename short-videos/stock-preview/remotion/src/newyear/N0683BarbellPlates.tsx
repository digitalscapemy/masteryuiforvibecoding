import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};

/** Barbell dengan plat besar bertanda 20 dan 28 diangkat naik dan diletak semula. */
export const N0683BarbellPlates: React.FC = () => {
  const t = useT();
  const l = ss(0.1, 0.34, t) * (1 - ss(0.66, 0.84, t)), y = 690 - l * 260, bend = (ss(0.1, 0.2, t) * (1 - ss(0.3, 0.4, t)) * 1 - pulse(t, 0.86, 0.025) * 0.8) * 16 + wave(t, 12) * 2 * l, dust = md(t - 0.83), lt = l;
  const Pl = ({x, c, d, n, s}: any) => <g transform={`translate(${x} ${y + bend * (s < 0 ? 1 : 1)})`}><ellipse cx={s * 56} rx={60} ry={258} fill="#111318" /><rect x={Math.min(0, s * 56)} y={-258} width={56} height={516} fill="#111318" /><circle r={262} fill={d} /><circle r={250} fill={c} /><circle r={222} fill="none" stroke="#fff" strokeWidth={6} opacity={0.5} /><circle r={206} fill={d} opacity={0.35} /><path d="M-170 -150A226 226 0 0 1 60 -218" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.35} />{n.map((q: number, i: number) => <g key={i} transform={`translate(${-136 + i * 146} -98) scale(1.26 1.22)`}><path d={BF[q]} fillRule="evenodd" fill="#15171c" opacity={0.35} transform="translate(5 7)" /><path d={BF[q]} fillRule="evenodd" fill="#fff" /></g>)}</g>;
  return (
    <AbsoluteFill style={{background: '#23262e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a3f4c" /><stop offset="1" stopColor="#1c1f26" /></linearGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.5" stopColor="#a3acb8" /><stop offset="1" stopColor="#525b68" /></linearGradient><linearGradient id="sp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe7a8" stopOpacity="0.55" /><stop offset="1" stopColor="#ffe7a8" stopOpacity="0" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={i * 340 - 60} y={0} width={320} height={860} fill="#fff" opacity={i % 2 ? 0.015 : 0.035} />)}<path d="M760 -20H1160L1560 940H360Z" fill="url(#sp)" opacity={0.6 + 0.4 * lt} /><rect x={760} y={-10} width={400} height={30} rx={10} fill="#ffe7a8" />
<path d="M0 850H1920V1080H0Z" fill="#15171c" /><path d="M0 850H1920" stroke="#ffc531" strokeWidth={9} />{Array.from({length: 15}, (_, i) => <path key={i} d={`M${i * 160 - 120} 850L${i * 230 - 620} 1080`} stroke="#262a33" strokeWidth={6} />)}
{[510, 1410].map((x) => <ellipse key={x} cx={x} cy={956} rx={260 - l * 60} ry={30 - l * 8} fill="#000" opacity={0.6 - l * 0.3} />)}
<path d={`M60 ${y + bend * 2}Q960 ${y - bend * 1.6} 1860 ${y + bend * 2}`} stroke="url(#b)" strokeWidth={1} fill="none" /><path d={`M70 ${y + bend * 1.6}Q960 ${y - bend * 1.8} 1850 ${y + bend * 1.6}`} stroke="#525b68" strokeWidth={34} fill="none" strokeLinecap="round" /><path d={`M70 ${y - 6 + bend * 1.6}Q960 ${y - 6 - bend * 1.8} 1850 ${y - 6 + bend * 1.6}`} stroke="#e8edf3" strokeWidth={11} fill="none" strokeLinecap="round" /><path d={`M840 ${y - bend * 0.8}H1080`} stroke="#2b303a" strokeWidth={34} strokeDasharray="3 5" opacity={0.6} />
{[[230, -1], [1690, 1]].map(([x, s]) => <g key={x}><rect x={x - 32} y={y - 170 + bend} width={64} height={340} rx={18} fill="#c9a018" /><rect x={x - 32} y={y - 170 + bend} width={22} height={340} rx={11} fill="#ffe27a" /></g>)}<Pl x={510} c="#e5383b" d="#9c1f26" n={[2, 0]} s={-1} /><Pl x={1410} c="#2f7de0" d="#1b4f9c" n={[2, 8]} s={1} />{[780, 1140].map((x) => <rect key={x} x={x - 24} y={y - 42 + bend * 0.2} width={48} height={84} rx={12} fill="url(#b)" />)}
{dust < 0.16 && [510, 1410].flatMap((x) => Array.from({length: 9}, (_, i) => { const v = dust / 0.16; return <circle key={x + '-' + i} cx={x + (i - 4) * (40 + v * 60)} cy={940 - v * 60 * (i % 3)} r={20 + v * 44} fill="#c9ced8" opacity={0.3 * (1 - v)} />; }))}{Array.from({length: 34}, (_, i) => { const u = md(i * 0.137 + t); return <circle key={i} cx={430 + (i * 83) % 1060} cy={860 - u * 840} r={2.5 + (i % 3)} fill="#ffe7a8" opacity={Math.sin(Math.PI * u) * 0.7} />; })}
      </svg>
    </AbsoluteFill>
  );
};
