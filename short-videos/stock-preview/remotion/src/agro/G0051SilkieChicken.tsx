import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Bulu prosedural lembut: ayam Silkie mengembang seperti pom-pom, sisir biru, muka gelap. */
type F = [number, number, number, number, number, number];
const puff = (s: number, n: number, cx: number, cy: number, rx: number, ry: number): F[] => R(s, n, (r, i) => { const a = i * 2.39996, q = Math.sqrt((i + 0.5) / n); return [cx + Math.cos(a) * q * rx, cy + Math.sin(a) * q * ry, Math.atan2(Math.sin(a) * ry * q, Math.cos(a) * rx * q), 0.6 + r() * 0.7, r(), q] as F; }).sort((a, b) => b[5] - a[5]);
const BOD = puff(3, 520, 760, 700, 300, 230), TL = puff(5, 220, 500, 540, 150, 160), HD = puff(7, 150, 960, 400, 105, 84), NK = puff(8, 200, 930, 540, 130, 130), FT = [puff(9, 46, 690, 960, 60, 32), puff(10, 46, 850, 965, 60, 32)];
const FL = R(12, 18, (r) => [r() * W, r(), r(), r()]);
export const G0051SilkieChicken: React.FC = () => {
  const t = useT(), br = 0.5 - 0.5 * Math.cos(t * TAU * 2), nd = wave(t, 2, 0.1) * 4, bl = Math.max(0, 1 - Math.abs(((t * 3) % 1) - 0.5) / 0.03);
  const P = (L: F[], k: number, cx: number, cy: number) => L.map(([x, y, a, s, z, q], i) => { const e = 1 + br * 0.09 * q, l = (30 + 34 * q) * s * (1 + br * 0.45), w1 = wave(t, 2, x / 900 + z * 0.3) * 0.22, A = a + w1, X = cx + (x - cx) * e, Y = cy + (y - cy) * e, c = mix('#e9d9d2', '#ffffff', 0.35 + 0.65 * (0.5 - Math.sin(a) * 0.5 * q)); return <g key={i} stroke={c} fill="none" strokeLinecap="round">{[-0.5, -0.22, 0.05, 0.3, 0.55].map((d, j) => <path key={j} d={`M${X.toFixed(1)} ${Y.toFixed(1)}q${(Math.cos(A + d * 0.4) * l * 0.5).toFixed(1)} ${(Math.sin(A + d * 0.4) * l * 0.5).toFixed(1)} ${(Math.cos(A + d) * l).toFixed(1)} ${(Math.sin(A + d) * l + 5).toFixed(1)}`} strokeWidth={4.6 - Math.abs(d) * 2} />)}</g>; });
  return (
    <AbsoluteFill style={{background: '#c9b8dd'}}><Svg>
      <defs>{rg('b', [[0, '#eadff2'], [0.6, '#cbb9df'], [1, '#a994c9']], 0.42, 0.5, 0.75)}{rg('s', [[0, '#5b437f', 0.5], [1, '#5b437f', 0]])}{rg('w', [[0, '#fff'], [0.7, '#f3e8e6'], [1, '#d8c5cf']], 0.45, 0.35, 0.7)}{rg('fc', [[0, '#5a5f8f'], [1, '#2f2f52']])}</defs>
      <rect width={W} height={H} fill="url(#b)" /><ellipse cx={770} cy={1000} rx={430} ry={46} fill="url(#s)" />
      <ellipse cx={500} cy={545} rx={140} ry={150} fill="url(#w)" />{P(TL, 1, 560, 640)}
      <ellipse cx={760} cy={705} rx={292} ry={222} fill="url(#w)" />{P(BOD, 1, 760, 720)}
      {[690, 850].map((x, i) => <g key={i}><path d={`M${x - 46} 985q20 -16 36 -4M${x - 6} 990q14 -18 30 -6M${x + 30} 985q16 -12 30 2`} stroke="#4a4a78" strokeWidth={13} strokeLinecap="round" fill="none" />{P(FT[i], 1, x, 960)}</g>)}
      <g transform={`rotate(${nd} 900 620)`}><ellipse cx={935} cy={540} rx={120} ry={126} fill="url(#w)" />{P(NK, 1, 930, 560)}<ellipse cx={940} cy={392} rx={96} ry={72} fill="url(#w)" />{P(HD, 1, 940, 400)}
        <path d={tube([1036, 440, 1090, 452, 1130, 476], [22, 17, 3])} fill="#5b6a93" /><path d={tube([1034, 462, 1080, 472, 1104, 484], [11, 9, 3])} fill="#3f4a70" />
        <ellipse cx={1010} cy={450} rx={52} ry={50} fill="url(#fc)" /><path d={sm([980, 470, 1020, 480, 1022, 520, 1000, 540, 978, 510])} fill="#7c6fb5" /><ellipse cx={962} cy={470} rx={22} ry={17} fill="#58c6d8" />
        <path d={sm([1006, 398, 1018, 372, 1040, 380, 1052, 372, 1062, 394, 1054, 420, 1024, 424])} fill="#8a4f86" />
        <circle cx={1012} cy={438} r={16} fill="#0d0c18" /><circle cx={1007} cy={432} r={5.5} fill="#fff" />{bl > 0.05 && <ellipse cx={1012} cy={438} rx={18} ry={18 * bl} fill="#4a4f80" />}</g>
      {FL.map(([x, p, q, z], i) => { const u = (t + p) % 1; return <g key={i} transform={`translate(${x + wave(t, 1, q) * 70} ${u * 1180 - 50}) rotate(${q * 360 + wave(t, 1, z) * 60}) scale(${0.6 + z * 0.7})`} stroke="#fff" strokeLinecap="round" fill="none" opacity={0.85 * Math.sin(u * Math.PI)}>{[-60, -36, -14, 8, 30, 54].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 20Q-4 0 2 -24" strokeWidth={3} />)}</g>; })}
    </Svg></AbsoluteFill>
  );
};
