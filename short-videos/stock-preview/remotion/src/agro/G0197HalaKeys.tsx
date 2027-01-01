import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Kaleidoskop: kunci buah hala tertanggal meletup radial dan bercantum; warna jingga, hijau, biru laut. */
export const G0197HalaKeys: React.FC = () => {
  const t = useT(), RG = [[6, 84, 0.52], [12, 176, 0.66], [18, 276, 0.8], [24, 386, 0.94], [30, 506, 1.06]];
  const key = (s: number, k: number) => <g transform={`scale(${s})`}><path d="M-17 50C-22 10 -44 -20 -46 -56L-28 -74L0 -80L28 -74L46 -56C44 -20 22 10 17 50C8 58 -8 58 -17 50Z" fill="#7a2f14" opacity={0.3} transform="translate(5 8)" /><path d="M-17 50C-22 10 -44 -20 -46 -56L-28 -74L0 -80L28 -74L46 -56C44 -20 22 10 17 50C8 58 -8 58 -17 50Z" fill={['#f9a02a', '#f2762a', '#fbc03a'][k % 3]} /><path d="M-46 -56L-28 -74L0 -80L28 -74L46 -56L30 -38L0 -32L-30 -38Z" fill="#6fa53f" /><path d="M-28 -74L-12 -52L0 -80M28 -74L12 -52M-46 -56L-12 -52L-30 -38M46 -56L12 -52L30 -38M-12 -52L0 -32L12 -52" stroke="#3f6a24" strokeWidth={4} fill="none" strokeLinejoin="round" /><path d="M-12 40C-14 10 -24 -6 -26 -26" stroke="#ffe0a0" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M-15 46Q0 56 15 46L12 30Q0 36 -12 30Z" fill="#ffe7a5" /></g>;
  return (
    <AbsoluteFill style={{background: '#1f9ab0'}}><Svg>
      <defs>{rg('b', [[0, '#aeeae6'], [0.5, '#3fb5c5'], [1, '#0f6a8f']], 0.5, 0.5, 0.7)}</defs><rect width={W} height={H} fill="url(#b)" />
      <g transform="translate(960 540)">{[1240, 1040, 840, 660].map((r, i) => <g key={r} transform={`rotate(${(i % 2 ? 1 : -1) * t * 30})`}><path d={sm(Array.from({length: 48}, (_, k) => { const a = (k / 48) * TAU, m = r * (1 + (k % 2 ? 0.045 : -0.045) + 0.02 * wave(t, 2, i * 0.25)); return [Math.cos(a) * m, Math.sin(a) * m]; }).flat())} fill={['#14789a', '#239ab3', '#58c5cb', '#f2e3b5'][i]} opacity={0.9} />{Array.from({length: 24}, (_, k) => <circle key={k} cx={Math.cos((k / 24) * TAU + 0.13) * r * 0.93} cy={Math.sin((k / 24) * TAU + 0.13) * r * 0.93} r={9} fill={i === 3 ? '#e9a54a' : '#d9f6f2'} />)}</g>)}
        {Array.from({length: 12}, (_, i) => <g key={i} transform={`rotate(${i * 30 + 15 + wave(t, 1) * 4})`}><path d="M0 -330C-70 -520 -50 -740 0 -930C50 -740 70 -520 0 -330Z" fill={i % 2 ? '#2f8a5a' : '#5fb56a'} opacity={0.92} /><path d="M0 -360V-880" stroke="#d5f0b5" strokeWidth={6} />{Array.from({length: 9}, (_, k) => <path key={k} d={`M${-44 + Math.abs(k - 3) * 4} ${-440 - k * 46}l-15 -11M${44 - Math.abs(k - 3) * 4} ${-440 - k * 46}l15 -11`} stroke="#d5f0b5" strokeWidth={4} strokeLinecap="round" />)}</g>)}
        {RG.slice().reverse().map(([n, r, s], jj) => { const j = 4 - jj, e = gate((t * 2 + 1 - (4 - j) * 0.05) % 1, 0.1, 0.36, 0.56, 0.92), tw = (j % 2 ? 1 : -1) * (e * 360 / n * 2 + t * 360 / n * 3); return <g key={j} transform={`rotate(${tw})`}>{Array.from({length: n}, (_, i) => <g key={i} transform={`rotate(${(i / n) * 360}) translate(0 ${-(r * 0.72 + e * (r * 0.62 + 30))}) rotate(${e * 180 * 0}) scale(${1 + e * 0.12})`}>{key(s, i + j)}</g>)}</g>; })}
        <circle r={44} fill="#ffe7a5" /><g transform={`rotate(${t * 60})`}>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -6C-16 -20 -12 -36 0 -42C12 -36 16 -20 0 -6Z" fill="#f2762a" />)}</g></g>
    </Svg></AbsoluteFill>
  );
};
