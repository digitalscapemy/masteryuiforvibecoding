import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Cat air: lembu Hereford muka putih dalam hujan, riak lopak, telinga mengibas titisan. */
const wash = (d: string, c: string, o = 0.5) => <g><path d={d} fill={c} opacity={o} /><path d={d} fill="none" stroke={c} strokeWidth={5} opacity={o * 0.7} strokeLinejoin="round" /></g>;
const DROPS = R(4, 190, (r) => [r() * 2200 - 100, r(), 1 + Math.floor(r() * 3), 26 + r() * 60, r()]);
const RIP = R(6, 26, (r) => [r() * W, 900 + r() * 160, r(), 30 + r() * 70]);
const BL = R(12, 30, (r) => sm(Array.from({length: 9}, (_, i) => { const a = (i / 9) * TAU, q = 60 + r() * 180; return [Math.cos(a) * q * 1.7, Math.sin(a) * q]; }).flat()));
const BP = R(13, 30, (r) => [r() * W, r() * 700, r()]);
const CURL = R(20, 90, (r) => [(r() - 0.5) * 230, r() * 150, 12 + r() * 16, r()]);
export const G0003HerefordRain: React.FC = () => {
  const t = useT(), sw = wave(t, 1) * 8, fl = (ph: number) => gate(t * 2 + ph, 0.1, 0.16, 0.2, 0.34) * Math.sin(t * TAU * 12) * 26, bl = Math.max(0, 1 - Math.abs(((t * 2) % 1) - 0.7) / 0.02), chew = wave(t, 6) * 6;
  const ear = (s: number) => { const f = fl(s * 0.13) + 22; return sm([s * 150, 430, s * 250, 410 + f, s * 372, 462 + f * 1.6, s * 380, 500 + f * 1.6, s * 262, 516 + f, s * 152, 500]); };
  const face = sym([0, 330, 120, 345, 168, 430, 172, 540, 140, 680, 128, 800, 130, 880, 84, 940, 0, 956]);
  return (
    <AbsoluteFill style={{background: '#eef0ea'}}><Svg>
      <defs>{lg('b', [[0, '#8fa8b5'], [0.5, '#c5d2d2'], [0.8, '#a9bf9f'], [1, '#6f8f78']])}{rg('p', [[0, '#fff', 0.9], [1, '#fff', 0]])}{lg('bd', [[0, '#a5502e'], [1, '#6e2f1f']])}</defs>
      <rect width={W} height={H} fill="url(#b)" opacity={0.75} />
      {BP.map(([x, y, q], i) => <path key={i} transform={`translate(${x + wave(t, 1, q) * 18} ${y})`} d={BL[i]} fill={i % 3 ? '#7d98a8' : '#f7f8f2'} opacity={0.1 + q * 0.08} />)}
      <path d="M0 690C200 640 380 672 560 650S980 600 1240 650S1700 610 1920 660V800H0Z" fill="#6e8f7c" opacity={0.5} /><path d="M0 760C300 720 700 760 1100 730S1700 740 1920 720V1080H0Z" fill="#7fa06f" opacity={0.6} />
      {R(40, 9, (r, i) => <g key={i} opacity={0.35}><path d={`M${1040 + i * 108} ${690 - r() * 20}v-${40 + r() * 20}`} stroke="#3f5f54" strokeWidth={6} /><ellipse cx={1040 + i * 108} cy={620 - r() * 20} rx={40 + r() * 24} ry={46 + r() * 20} fill="#4f7565" /></g>)}
      <rect x={1100} y={80} width={760} height={560} fill="url(#p)" opacity={0.5} />
      <ellipse cx={960} cy={1010} rx={1100} ry={120} fill="#a9c0c6" opacity={0.75} />
      {RIP.map(([x, y, p, q], i) => { const u = (t * 5 + p) % 1; return <g key={i} opacity={(1 - u) * 0.8} fill="none" stroke="#f6faf8" strokeWidth={4}><ellipse cx={x} cy={y} rx={q * u * 1.5 + 4} ry={q * u * 0.42 + 1} /><ellipse cx={x} cy={y} rx={q * u * 0.8} ry={q * u * 0.22} stroke="#6f8e99" strokeWidth={2.5} /></g>; })}
      <g transform={`translate(${600 + sw} 10)`}>
        {wash(sm([-170, 500, -330, 560, -430, 700, -470, 1100, 480, 1100, 440, 700, 330, 560, 170, 500]), 'url(#bd)', 0.92)}
        {wash(sym([0, 700, 150, 760, 190, 900, 150, 1100, 0, 1100]), '#f7f1e6', 0.95)}
        <path d={sm([-420, 760, -360, 640, -330, 800, -380, 1060, -450, 1060])} fill="#4f1f18" opacity={0.35} />
        {[-1, 1].map((s) => <g key={s}>{wash(tube([s * 120, 372, s * 200, 350, s * 262, 300, s * 276, 236], [26, 22, 15, 3]), '#e9d9b4', 0.95)}<path d={tube([s * 250, 312, s * 272, 270, s * 276, 236], [14, 9, 2])} fill="#6b5a4a" opacity={0.6} />
          {wash(ear(s), '#9a4627', 0.95)}<path d={ear(s)} transform={`translate(${s * 62} 112) scale(.76)`} fill="#eab9a0" opacity={0.85} />
          {[0, 1, 2, 3, 4].map((i) => { const u = (t * 2 + s * 0.13 + 0.86 + i * 0.03) % 1, v = Math.max(0, 1 - u * 3.4); return <circle key={i} cx={s * (380 + u * (500 + i * 130))} cy={480 - u * (420 - i * 90) + u * u * 1600} r={8 * v} fill="#e9f3f5" stroke="#6f8e99" strokeWidth={2 * v} />; })}</g>)}
        {wash(face, '#a24c2a', 0.95)}
        {wash(sym([0, 330, 84, 350, 110, 440, 92, 560, 104, 700, 124, 800, 128, 880, 84, 938, 0, 954]), '#fbf6ec', 0.97)}
        <path d="M-90 360C-120 480 -96 640 -120 840C-70 760 -60 560 -52 420Z" fill="#9fb0b5" opacity={0.32} />
        {CURL.map(([x, y, q, p], i) => <path key={i} d={`M${x * (1 - y / 320)} ${330 + y}q${q} ${4 + wave(t, 1, p) * 3} ${q * 0.6} ${q}q${-q * 0.9} ${q * 0.3} ${-q * 0.8} ${-q * 0.5}`} stroke={p > 0.6 ? '#cbb9a2' : '#e8dcc8'} strokeWidth={4} fill="none" strokeLinecap="round" />)}
        {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 128} 524)`}><ellipse rx={44} ry={38} fill="#8e4327" opacity={0.75} /><ellipse rx={27} ry={23} fill="#2a1713" /><circle cx={-8} cy={-8} r={7} fill="#fff" /><path d={`M-36 ${-16 + bl * 26}Q0 ${-44 + bl * 44} 36 ${-14 + bl * 26}`} stroke="#5a2415" strokeWidth={9 + bl * 16} fill="none" strokeLinecap="round" /></g>)}
        {wash(sym([0, 800, 96, 806, 132, 868, 100, 932, 0, 956]), '#e3a08c', 0.95)}{[-1, 1].map((s) => <path key={s} d={sm([s * 42, 852, s * 84, 842, s * 96, 872, s * 62, 890])} fill="#6a2f28" opacity={0.9} />)}<path d={`M-70 ${922 + chew}Q0 ${948 + chew} 70 ${922 + chew}`} stroke="#8d4338" strokeWidth={6} fill="none" strokeLinecap="round" />
        {[[-60, 0.1], [20, 0.45], [90, 0.75]].map(([x, p], i) => { const u = (t * 2 + p) % 1; return <path key={i} transform={`translate(${x} ${940 + u * u * 190}) scale(${u < 0.1 ? u * 10 : 1})`} d="M0 -14C10 0 10 12 0 14C-10 12 -10 0 0 -14Z" fill="#dff0f4" stroke="#7c9aa5" strokeWidth={2} />; })}
      </g>
      {DROPS.map(([x, p, k, l, q], i) => { const u = (t * (k + 4) + p) % 1, y = u * 1240 - 100; return <path key={i} d={`M${x - y * 0.14} ${y}l${-l * 0.14} ${l}`} stroke={q > 0.5 ? '#ffffff' : '#7f9dab'} strokeWidth={2 + q * 2} opacity={0.3 + q * 0.35} strokeLinecap="round" />; })}
    </Svg></AbsoluteFill>
  );
};
