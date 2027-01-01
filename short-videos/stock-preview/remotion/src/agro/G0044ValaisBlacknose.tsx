import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Kain felt: biri-biri Valais Blacknose gebu, muka hitam, bulu bergulung, menggeleng kepala. */
const CUR = (s: number, n: number, rx: number, ry: number, cx: number, cy: number) => R(s, n, (r, i) => { const a = i * 2.39996, q = Math.sqrt((i + 0.5) / n); return [cx + Math.cos(a) * q * rx + (r() - 0.5) * 16, cy + Math.sin(a) * q * ry + (r() - 0.5) * 16, r() * 360, 0.8 + r() * 0.5, r(), q]; }).sort((a, b) => b[5] - a[5]);
const BODY = CUR(4, 230, 470, 330, 1180, 800), TOP = CUR(6, 64, 190, 120, 0, -250);
const FUZ = R(7, 500, (r) => [r() * W, r() * H, r() * 6.28, 8 + r() * 20, r()]);
const SP = 'M0 0C6 -10 20 -6 18 8C16 24 -8 28 -20 14C-34 -6 -16 -34 10 -32C36 -30 46 0 34 22';
export const G0044ValaisBlacknose: React.FC = () => {
  const t = useT(), sh = wave(t, 2) * 7, ear = wave(t, 2, -0.1) * 14, bl = Math.max(0, 1 - Math.abs(((t * 2) % 1) - 0.1) / 0.02), cl = (L: number[][], k: number) => L.map(([x, y, a, s, q], i) => <g key={i} transform={`translate(${(x + wave(t, 2, -0.05 + q * 0.12) * k).toFixed(1)} ${y.toFixed(1)}) rotate(${(a + wave(t, 2, q) * 9).toFixed(1)}) scale(${(s * 1.5).toFixed(2)})`}><path d={SP} stroke="#c9b9a0" strokeWidth={17} fill="none" strokeLinecap="round" transform="translate(2 4)" /><path d={SP} stroke={q > 0.5 ? '#fffaf0' : '#f2e9d8'} strokeWidth={15} fill="none" strokeLinecap="round" /><path d={SP} stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" transform="translate(-2 -3)" strokeDasharray="10 7" /></g>);
  return (
    <AbsoluteFill style={{background: '#f2b8b0'}}><Svg>
      <defs>{rg('b', [[0, '#f9d3cb'], [1, '#e59a94']], 0.3, 0.4, 0.85)}{rg('k', [[0, '#3a3538'], [1, '#151315']], 0.45, 0.35, 0.7)}</defs>
      <rect width={W} height={H} fill="url(#b)" /><path d={FUZ.map(([x, y, a, l]) => `M${x} ${y}q${Math.cos(a) * l * 0.5} ${Math.sin(a) * l * 0.5 - 5} ${Math.cos(a) * l} ${Math.sin(a) * l}`).join('')} stroke="#fff" strokeWidth={2} opacity={0.22} fill="none" /><path d={FUZ.map(([x, y, a, l]) => `M${x + 60} ${y}q${Math.cos(a + 1) * l * 0.5} ${Math.sin(a + 1) * l * 0.5 + 5} ${Math.cos(a + 1) * l} ${Math.sin(a + 1) * l}`).join('')} stroke="#a5524c" strokeWidth={2} opacity={0.16} fill="none" />
      {[[200, 210, 46], [520, 130, 30], [330, 430, 24], [1760, 180, 40]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y + wave(t, 1, i * 0.3) * 12}) rotate(${wave(t, 1, i * 0.2) * 12})`}><path d="M0 30C-60 -10 -40 -56 0 -26C40 -56 60 -10 0 30Z" transform={`scale(${r / 34}) translate(4 6)`} fill="#a5524c" opacity={0.3} /><path d="M0 30C-60 -10 -40 -56 0 -26C40 -56 60 -10 0 30Z" transform={`scale(${r / 34})`} fill={i % 2 ? '#fff4ea' : '#d9545e'} stroke="#fff" strokeWidth={2.4} strokeDasharray="6 5" /></g>)}
      <ellipse cx={1180} cy={820} rx={500} ry={356} fill="#a5524c" opacity={0.28} transform="translate(18 26)" /><ellipse cx={1180} cy={810} rx={470} ry={330} fill="#efe4d0" />{cl(BODY, 8)}
      {[[1010, 1030], [1350, 1030]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={70} ry={54} fill="url(#k)" /><path d={hairs([x - 60, y, x, y - 50, x + 60, y], 40, 14, i + 2, 0, false)} stroke="#3a3538" strokeWidth={4} /></g>)}
      <g transform={`translate(1180 620) rotate(${sh} 0 260)`}>
        {[-1, 1].map((s) => <g key={s}><path d={tube([s * 120, -210, s * 230, -220, s * 300, -130, s * 270, -40, s * 330, 0], [34, 36, 30, 20, 5])} fill="#a5524c" opacity={0.25} transform="translate(8 12)" /><path d={tube([s * 120, -210, s * 230, -220, s * 300, -130, s * 270, -40, s * 330, 0], [34, 36, 30, 20, 5])} fill="#dcc39a" stroke="#fff4de" strokeWidth={4} strokeDasharray="12 9" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${s * (176 + i * 30)} ${-238 + i * i * 9}q${s * 8} 30 ${-s * (i * 7)} 62`} stroke="#a5875a" strokeWidth={6} fill="none" strokeLinecap="round" />)}
          <path d={sm([s * 130, -90, s * 230, -70 + ear * s, s * 330, 30 + ear * 1.5, s * 290, 90 + ear * 1.5, s * 190, 50 + ear, s * 130, -10])} fill="url(#k)" /><path d={sm([s * 160, -60, s * 236, -36 + ear * s, s * 292, 36 + ear * 1.5, s * 240, 44 + ear, s * 166, -10])} fill="none" stroke="#7a7076" strokeWidth={4} strokeDasharray="10 8" /></g>)}
        <path d={sym([0, -240, 110, -226, 168, -120, 156, 20, 126, 130, 84, 196, 0, 212])} fill="url(#k)" /><path d={hairs([-150, -60, -152, 30, -120, 130, -70, 196, 0, 212, 70, 196, 120, 130, 152, 30, 150, -60], 130, 14, 5, 0, false)} stroke="#2b272a" strokeWidth={4} />
        {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 78} -34)`}><circle r={33} fill="#0a090a" /><circle r={30} fill="#1d1a1c" /><circle cx={-9} cy={-11} r={11} fill="#fff" /><circle cx={11} cy={11} r={5} fill="#fff" opacity={0.7} />{bl > 0.05 && <circle r={34} fill="#2b272a" opacity={bl} />}</g>)}
        <path d={sm([-38, 90, 0, 80, 38, 90, 22, 120, 0, 130, -22, 120])} fill="#e5868a" /><path d={`M0 130V150M-44 150Q-22 176 0 150Q22 176 44 150`} stroke="#8a8086" strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray="10 7" /><ellipse cx={-96} cy={56} rx={26} ry={18} fill="#e5868a" opacity={0.35} /><ellipse cx={96} cy={56} rx={26} ry={18} fill="#e5868a" opacity={0.35} />
        {cl(TOP, 6)}
        <path d="M-130 214Q0 290 130 214" stroke="#d9545e" strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M-124 214Q0 286 124 214" stroke="#fff" strokeWidth={3.4} fill="none" strokeDasharray="12 9" /><g transform={`rotate(${sh * 2} 0 256)`}><circle cy={290} r={36} fill="#f2c14e" stroke="#fff4de" strokeWidth={4} strokeDasharray="10 7" /><path d="M-24 296H24" stroke="#8a5f1a" strokeWidth={6} strokeLinecap="round" /><circle cy={310} r={6} fill="#8a5f1a" /></g>
      </g>
    </Svg></AbsoluteFill>
  );
};
