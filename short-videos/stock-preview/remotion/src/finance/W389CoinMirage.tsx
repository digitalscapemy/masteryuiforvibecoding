import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Psikedelik berjalur: fatamorgana oasis timbunan syiling dan palma muncul di atas bukit pasir, beralun dan berpecah menjadi jalur, lalu lenyap. */
const r = mulberry32(389), PAL = ['#ff4f8b', '#ff7f5c', '#ffb347', '#ffe066', '#9be0a8', '#2fb8ac', '#1d7f9c'];
const PAT = Array.from({length: 45}, (_, i) => { const n = Math.floor((Math.sqrt(8 * i + 1) - 1) / 2), s = i - (n * (n + 1)) / 2; return {x: (s - n / 2) * 66, y: n * 40, a: (r() - 0.5) * 24}; });
export const W389CoinMirage: React.FC = () => {
  const t = useT(), v = 0.5 + 0.5 * Math.cos(TAU * t), vis = 0.12 + 0.88 * v ** 0.8, amp = 5 + (1 - v) * 60, NS = 26, Y0 = 300, SH = 17;
  const wv = (y: number, k: number, a: number, p: number) => `M-20 ${y}${Array.from({length: 17}, (_, i) => `Q${i * 120 + 40 - 20} ${(y + (i % 2 ? a : -a) + 9 * wave(t, 1, i * 0.12 + p)).toFixed(1)} ${i * 120 + 100} ${y + 7 * wave(t, 1, i * 0.12 + p + 0.2)}`).join('')}V1100H-20Z`;
  const oasis = <g><ellipse cx={0} cy={0} rx={430} ry={46} fill="#2fb8ac" /><ellipse cx={0} cy={-3} rx={360} ry={33} fill="#bff2de" />
    {[[-330, 1, -6], [-250, 0.76, 9], [330, 1.05, 7], [246, 0.8, -8]].map(([x, s, a], i) => <g key={i} transform={`translate(${x} -6) scale(${s}) rotate(${a + 2 * wave(t, 2, i * 0.2)})`}><path d="M-13 0C-8 -110 -4 -200 8 -300L22 -300C16 -200 14 -100 15 0Z" fill="#7a2a5c" />{[-160, -128, -96, -60, -28, 6].map((q, k) => <path key={q} transform={`translate(15 -300) rotate(${q + 30})`} d="M0 0C50 -40 120 -36 158 20C112 0 60 4 0 0Z" fill={k % 2 ? '#1d7f9c' : '#2fb8ac'} />)}</g>)}
    {[...PAT].sort((a, b) => a.y - b.y).map((c, i) => <g key={i} transform={`translate(${c.x} ${c.y - 338 + 0}) rotate(${c.a})`}><ellipse cy={9} rx={45} ry={20} fill="#b85a1e" /><ellipse rx={45} ry={20} fill="#ffd23f" /><ellipse rx={29} ry={12} fill="none" stroke="#e8871e" strokeWidth={4.5} /></g>)}</g>;
  return (
    <AbsoluteFill style={{background: PAL[0]}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>{Array.from({length: NS}, (_, i) => <clipPath key={i} id={`c389${i}`}><rect x={-1100} y={Y0 - 720 + i * SH} width={2200} height={SH + 0.6} /></clipPath>)}<g id="o389">{oasis}</g></defs>
      {/* langit cincin berpelangi */}
      <rect width={W} height={H} fill={PAL[0]} />{Array.from({length: 21}, (_, k) => { const i = k - 7, R = 1300 - (i + t * 7) * 86; return R > 150 ? <circle key={i} cx={960} cy={430} r={R} fill={PAL[(i + 7) % 7]} /> : null; })}
      <circle cx={960} cy={430} r={200} fill={PAL[0]} /><circle cx={960} cy={430} r={178 + 7 * wave(t, 2)} fill="#fff3c4" />
      {/* jauh: bukit pasir berjalur */}
      {[0, 1, 2].map((i) => <path key={i} d={wv(700 + i * 36, 0, 32 - i * 7, i * 0.3)} fill={['#d8407c', '#f0665a', '#ff9550'][i]} />)}
      {/* fatamorgana dipotong jalur mendatar */}
      {Array.from({length: NS}, (_, i) => { const y = Y0 - 720 + i * SH, dx = amp * wave(t, 3, i * 0.093) + amp * 0.5 * wave(t, 5, -i * 0.17); return <g key={i} transform={`translate(${960 + dx} 800)`} opacity={vis * (1 - (1 - v) * 0.5 * Math.abs(wave(t, 2, i * 0.31)))}><g clipPath={`url(#c389${i})`}><use href="#o389" /></g></g>; })}
      {/* pantulan terbalik lembut */}{Array.from({length: 9}, (_, i) => { const dx = amp * 1.3 * wave(t, 3, i * 0.13 + 0.4); return <rect key={i} x={960 - 330 + i * 16 + dx} y={832 + i * 11} width={660 - i * 32} height={5} rx={2.5} fill={i % 2 ? '#ffe066' : '#bff2de'} opacity={vis * 0.75} />; })}
      {/* bukit pasir hadapan */}
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={wv(886 + i * 44, 0, 26 + i * 5, 0.5 + i * 0.21)} fill={['#ffb347', '#ff7f5c', '#ff4f8b', '#b0347a', '#6d2266'][i]} />)}
      {/* jejak kecil dan kaktus */}{[[190, 916, 1.1], [1730, 926, 1.3]].map(([x, y, s], i) => <g key={x} transform={`translate(${x} ${y}) scale(${s}) rotate(${2 * wave(t, 1, i * 0.4)})`} fill="none" stroke="#1d7f9c" strokeLinecap="round" strokeLinejoin="round"><path d="M0 30V-150" strokeWidth={34} /><path d="M0 -40H-54V-100M0 -70H52V-126" strokeWidth={24} /><path d="M-6 20V-146M7 20V-146" stroke="#9be0a8" strokeWidth={4} /></g>)}
      {/* garis bahang */}{Array.from({length: 12}, (_, i) => { const q = (t * 2 + i / 12) % 1; return <path key={i} d={`M${120 + i * 156} ${880 - q * 260}q18 -20 0 -42t0 -42`} stroke="#fff3c4" strokeWidth={7} strokeLinecap="round" fill="none" opacity={Math.sin(q * Math.PI) * 0.5} />; })}
    </svg></AbsoluteFill>
  );
};
