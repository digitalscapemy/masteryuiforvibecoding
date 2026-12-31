import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tanda neon lidi kebab berputar atas api, dinding bata malam. */
const BRK = (() => { const r = mulberry32(3); const o: React.ReactElement[] = []; for (let j = 0; j < 19; j++) for (let i = -1; i < 16; i++) o.push(<rect key={`${i}-${j}`} x={i * 128 + (j % 2) * 64 + 4} y={j * 58 + 4} width={120} height={50} rx={4} fill={['#2a1a2c', '#241628', '#311e30', '#1f1324'][Math.floor(r() * 4)]} />); return o; })();
const Neon: React.FC<{d: string; c: string; w?: number; on?: number; core?: string}> = ({d, c, w = 11, on = 1, core = '#fff'}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} transform="translate(9 13)" stroke="#08040c" strokeWidth={w} opacity={0.6} /><path d={d} stroke="#3a2c46" strokeWidth={w} />
    <g opacity={0.12 + 0.88 * on}><path d={d} stroke={c} strokeWidth={w * 6.5} opacity={0.06} /><path d={d} stroke={c} strokeWidth={w * 4} opacity={0.09} /><path d={d} stroke={c} strokeWidth={w * 2.3} opacity={0.2} /><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke={core} strokeWidth={w * 0.42} opacity={0.9} /></g>
  </g>
);
const box = (x: number, w: number, h: number) => `M${x - w + 26} ${-h}H${x + w - 26}Q${x + w} ${-h} ${x + w} ${-h + 26}V${h - 26}Q${x + w} ${h} ${x + w - 26} ${h}H${x - w + 26}Q${x - w} ${h} ${x - w} ${h - 26}V${-h + 26}Q${x - w} ${-h} ${x - w + 26} ${-h}Z`;
const IT = [[-330, 0], [-205, 1], [-90, 0], [28, 2], [140, 0], [262, 1], [378, 0]];

export const M067KebabNeon: React.FC = () => {
  const t = useT();
  const pow = (i: number) => { const p = (((2 * t - i / 9) % 1) + 1) % 1; return 0.72 + 0.28 * Math.cos(p * TAU); };
  return (
    <AbsoluteFill style={{background: '#120b17'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <radialGradient id="r"><stop offset="0" stopColor="#ff3a4a" stopOpacity="0.42" /><stop offset="1" stopColor="#ff3a4a" stopOpacity="0" /></radialGradient>
          <radialGradient id="o"><stop offset="0" stopColor="#ff9a2a" stopOpacity="0.5" /><stop offset="1" stopColor="#ff9a2a" stopOpacity="0" /></radialGradient>
          <radialGradient id="c"><stop offset="0" stopColor="#20e0ff" stopOpacity="0.28" /><stop offset="1" stopColor="#20e0ff" stopOpacity="0" /></radialGradient>
          <linearGradient id="dk" x1="0" x2="1"><stop offset="0" stopColor="#0b0610" stopOpacity="0.72" /><stop offset="0.45" stopColor="#0b0610" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#0d0812" />{BRK}
        <ellipse cx={1240} cy={440} rx={820} ry={520} fill="url(#r)" opacity={0.85 + 0.15 * wave(t, 2)} /><ellipse cx={1240} cy={860} rx={640} ry={330} fill="url(#o)" opacity={0.8 + 0.2 * wave(t, 5)} /><ellipse cx={1780} cy={230} rx={420} ry={340} fill="url(#c)" />
        <rect width={W} height={H} fill="url(#dk)" />
        {/* kabel */}
        <path d="M1680 0C1660 120 1760 150 1740 236M880 0C900 200 800 300 812 560" stroke="#06030a" strokeWidth={9} fill="none" />
        <g transform="translate(1235 455) rotate(-17)">
          <Neon c="#20e0ff" w={9} on={pow(8)} d="M-560 0H-405M452 0H520M520 0C520 -46 604 -46 604 0C604 46 520 46 520 0M-560 0L-600 -13M-560 0L-600 13" />
          {IT.map(([x, k], i) => { const a = TAU * 2 * t + i * 0.4, on = pow(i), sl = (q: number) => Math.sin(a / 2 * 0 + q);
            const lines = [0, 1, 2, 3].map((n) => { const q = (((n / 4 + 2 * t + i * 0.1) % 1) * Math.PI) - Math.PI / 2; return {y: sl(q), o: Math.cos(q)}; });
            return k === 0 ? <g key={i}><Neon c="#ff3a4a" on={on} d={box(x, 52, 108)} />{lines.map((l, n) => <path key={n} d={`M${x - 28} ${l.y * 96 - 8}Q${x} ${l.y * 96 + 12} ${x + 28} ${l.y * 96 - 8}`} stroke="#ff8a7a" strokeWidth={7 * l.o + 0.5} opacity={l.o * on} fill="none" strokeLinecap="round" />)}</g>
              : k === 1 ? <g key={i}><Neon c="#5dff6a" on={on} d={`M${x} -122C${x + 44} -132 ${x + 50} -70 ${x + 36} 0C${x + 50} 70 ${x + 44} 132 ${x} 122C${x - 44} 132 ${x - 50} 70 ${x - 36} 0C${x - 50} -70 ${x - 44} -132 ${x} -122Z`} />{lines.map((l, n) => <path key={n} d={`M${x - 18} ${l.y * 100}H${x + 18}`} stroke="#c0ffb8" strokeWidth={6 * l.o + 0.5} opacity={l.o * on} strokeLinecap="round" />)}</g>
                : <g key={i}><Neon c="#ff5ad0" on={on} d={`M${x} -104C${x + 60} -100 ${x + 60} 100 ${x} 104C${x - 60} 100 ${x - 60} -100 ${x} -104Z`} /><Neon c="#ff5ad0" on={on} w={7} d={`M${x} -62C${x + 28} -56 ${x + 28} 56 ${x} 62C${x - 28} 56 ${x - 28} -56 ${x} -62Z`} /></g>; })}
        </g>
        {/* api neon: dua set bergilir */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => { const x = 850 + i * 130, h = 118 + (i % 3) * 36, b = 0.5 + 0.5 * Math.cos(TAU * (6 * t + i * 0.37)); const f = (s: number, q: number) => `M${x} 960C${x - 74 * s} 950 ${x - 66 * s} ${960 - h * 0.5 * s} ${x - 18 * q} ${960 - h * 0.72 * s}C${x - 12 * q} ${960 - h * 0.86 * s} ${x + 4 * q} ${960 - h * s} ${x + 14 * q} ${960 - h * 1.24 * s}C${x + 34 * s} ${960 - h * 0.8 * s} ${x + 78 * s} ${960 - h * 0.3 * s} ${x} 960Z`;
          return <g key={i}><Neon c="#ff7a1a" on={0.35 + 0.65 * b} d={f(1, 1)} w={9} /><Neon c="#ffd43a" on={1 - 0.65 * b} d={f(0.52, -1)} w={7} /></g>; })}
        <Neon c="#20e0ff" w={9} on={0.85 + 0.15 * wave(t, 3)} d="M770 1000H1710" />
        {/* wap */}
        {[0, 1, 2].map((i) => { const x = 1060 + i * 190, y = 190 - i * 58; const s = Math.sin(TAU * (t + i / 3)) * 16; return <Neon key={i} c="#b98aff" w={7} on={0.55 + 0.45 * wave(t, 2, i / 3)} d={`M${x} ${y}C${x - 34 + s} ${y - 28} ${x + 34 - s} ${y - 56} ${x} ${y - 86}`} />; })}
      </svg>
    </AbsoluteFill>
  );
};
