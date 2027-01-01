import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Siluet: anjing gembala di batu rabung, kawanan berarak menuruni bukit, matahari gergasi. */
const GR = R(5, 170, (r, i) => [i * 11.5 - 10 + r() * 8, 16 + r() * 40, r()]);
export const G0111SheepdogSilhouette: React.FC = () => {
  const t = useT(), K = '#1a0b22', hill = (x: number) => 800 - 170 * Math.exp(-(((x - 1350) / 420) ** 2)) + Math.sin(x / 210) * 14 + (x < 900 ? (900 - x) * 0.05 : 0), N = 13, ta = wave(t, 6) * 16, hd = wave(t, 1) * 7, ear = gate(t * 2, 0.6, 0.64, 0.68, 0.76) * 8;
  const sheep = (i: number) => { const u = (i / N + (t * 2) / N) % 1, x = -120 + u * 1180, y = hill(x), a = (Math.atan2(hill(x + 20) - hill(x - 20), 40) * 180) / Math.PI, q = (t * 14 + (i % 2) * 0.4) * TAU, b = Math.abs(Math.sin(q)) * 5, lm = i % 2; const s = (lm ? 0.62 : 0.94) * Math.min(1, u * 9, (1 - u) * 9); return <g key={i} transform={`translate(${x} ${y + 4}) rotate(${a}) scale(${s})`} fill={K} stroke={K}>{[[-34, 0], [-22, 2], [26, 2.4], [38, 0.5]].map(([X, p], j) => <path key={j} d={`M${X} -40L${X + Math.sin(q + p) * 15} 0`} strokeWidth={9} strokeLinecap="round" />)}<path d={sm([-58, -44 - b, -62, -74 - b, -40, -96 - b, -14, -94 - b, 6, -108 - b, 30, -98 - b, 54, -82 - b, 52, -48 - b, 20, -32 - b, -30, -32 - b])} /><path d={sm([44, -76 - b, 60, -102 - b, 84, -98 - b, 98, -76 - b, 90, -66 - b, 66, -64 - b])} /><path d={`M60 ${-98 - b}l-18 ${-4}l10 14z`} /></g>; };
  return (
    <AbsoluteFill style={{background: '#4a1440'}}><Svg>
      <defs>{lg('s', [[0, '#2a0f45'], [0.4, '#8a1f5a'], [0.75, '#e8503a'], [1, '#ffb04a']])}{rg('su', [[0, '#fff3b0'], [0.6, '#ffc24a'], [1, '#ff7a3a']])}</defs><rect width={W} height={H} fill="url(#s)" />
      {[520, 460, 405].map((r, i) => <circle key={r} cx={1180} cy={580} r={r + wave(t, 2, i * 0.2) * 9} fill="#ffcf6a" opacity={0.1 + i * 0.05} />)}<circle cx={1180} cy={580} r={350} fill="url(#su)" />
      {[0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${((t + i / 4) % 1) * 2900 - 480} ${180 + i * 110})`} d="M-320 0Q-160 -30 0 -12T340 0Q140 26 -60 16T-320 0Z" fill={i % 2 ? '#5a1650' : '#ff9a5a'} opacity={0.4} />)}
      {Array.from({length: 11}, (_, i) => { const v = Math.abs(i - 5), u = (t + 0.1) % 1, x = 2100 - u * 2500 + v * 52, y = 240 + v * 26 + (i < 5 ? -v * 6 : 0) + Math.sin(u * 6) * 20, f = wave(t, 9, v * 0.08); return <path key={i} d={`M${x} ${y}q-12 ${-16 * f - 6} -38 ${-12 * f}q24 4 38 ${12}q14 -8 38 ${-12}q-26 ${-4 - 10 * f} -38 0z`} fill={K} />; })}
      <path d="M0 760C260 700 520 760 760 720S1300 660 1560 720S1820 700 1920 720V1080H0Z" fill="#6b1a4f" /><path d="M0 820C300 770 620 830 900 800S1500 780 1920 800V1080H0Z" fill="#45113f" opacity={0.85} />
      <path d={'M0 1080L' + Array.from({length: 97}, (_, i) => `${i * 20} ${hill(i * 20).toFixed(1)}`).join('L') + 'L1920 1080Z'} fill={K} /><path d={GR.map(([x, h, q]) => { const s = wave(t, 2, -x / 1300) * 7; return `M${x - 3} ${hill(x) + 6}Q${x + s * 0.3} ${hill(x) - h * 0.5} ${x + s + q * 10 - 5} ${hill(x) - h}Q${x + 4} ${hill(x) - h * 0.4} ${x + 4} ${hill(x) + 6}Z`; }).join('')} fill={K} />
      {Array.from({length: N}, (_, i) => sheep(i))}
      <path d={sm([1210, 700, 1240, 640, 1310, 606, 1400, 604, 1470, 640, 1500, 700])} fill={K} />
      <g transform="translate(1350 612) scale(1.5)" fill={K} stroke={K} strokeLinejoin="round"><path d={`M-78 -84C-110 -84 ${-130} ${-60 - ta * 0.3} ${-150} ${-80 - ta}`} strokeWidth={15} fill="none" strokeLinecap="round" /><path d={sm([-84, -78, -60, -104, 0, -102, 44, -112, 66, -90, 54, -58, 20, -50, -30, -56, -76, -50])} /><path d={tube([-66, -66, -82, -36, -70, 0], [18, 8, 7]) + tube([-52, -66, -62, -34, -50, 0], [18, 8, 7]) + tube([38, -70, 42, -30, 42, 0], [13, 7, 7]) + tube([54, -76, 62, -34, 62, 0], [12, 7, 7])} /><g transform={`rotate(${hd} 56 -100)`}><path d={sm([38, -88, 50, -130, 74, -152, 102, -148, 122, -132, 142, -126, 140, -114, 116, -112, 92, -106, 74, -84])} /><path d={`M74 -148L${66} ${-178 - ear}L90 -154ZM90 -150L${92} ${-178 - ear}L104 -148Z`} strokeWidth={4} /></g></g>
      {R(9, 26, (r, i) => { const u = (t + r()) % 1, q = r(); return <circle key={i} cx={r() * W + wave(t, 1, q) * 50} cy={900 - u * 800} r={2 + r() * 4} fill="#ffe2a0" opacity={Math.sin(u * Math.PI) * 0.8} />; })}
    </Svg></AbsoluteFill>
  );
};
