import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Kartun fesyen: ayam Poland berjambul di hadapan kipas angin dan cermin salun. */
const CR = R(4, 90, (r, i) => { const u = i / 90; return [(-160 + u * 190) + r() * 14, 0.75 + r() * 0.5, r(), r()]; });
export const G0052PolishCrest: React.FC = () => {
  const t = useT(), g = 0.55 + 0.45 * wave(t, 2), K = '#16131f', GD = '#e9b44c', nd = wave(t, 2, 0.15) * 3, bl = Math.max(0, 1 - Math.abs(((t * 2) % 1) - 0.3) / 0.025);
  return (
    <AbsoluteFill style={{background: '#f58fb0'}}><Svg>
      <defs>{rg('b', [[0, '#ffc2d2'], [1, '#ee6f9a']], 0.6, 0.45, 0.75)}{lg('bd', [[0, '#2f2a44'], [1, '#0f0c18']])}</defs><rect width={W} height={H} fill="url(#b)" />{Array.from({length: 17}, (_, i) => <path key={i} d={`M${i * 120} 0V860`} stroke="#fff" strokeWidth={34} opacity={0.12} />)}
      <circle cx={1290} cy={440} r={400} fill="#fff6ee" stroke={GD} strokeWidth={26} /><path d="M1010 250L1180 90M980 380L1340 60" stroke="#ffd9e3" strokeWidth={22} strokeLinecap="round" />{Array.from({length: 22}, (_, i) => { const a = (i / 22) * TAU; return <circle key={i} cx={1290 + Math.cos(a) * 400} cy={440 + Math.sin(a) * 400} r={15} fill={(i + Math.floor(t * 22)) % 2 ? '#fff7cf' : '#f7c95c'} />; })}
      <rect y={860} width={W} height={220} fill="#7a2f5f" /><rect y={860} width={W} height={20} fill="#b0568c" />
      <g transform="translate(330 560)"><path d="M-16 90H16V300H-16Z" fill="#3a5f8a" /><path d="M-110 300Q0 250 110 300Z" fill="#274a72" /><circle r={170} fill="#dff0fa" opacity={0.5} /><g transform={`rotate(${t * 360 * 8})`}>{[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0C-70 -30 -76 -130 -10 -150C50 -140 50 -50 0 0Z" fill="#5fa8d8" opacity={0.85} />)}</g><circle r={28} fill="#274a72" />{[60, 110, 168].map((r) => <circle key={r} r={r} fill="none" stroke="#274a72" strokeWidth={r > 150 ? 13 : 4} />)}{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -28V-168" stroke="#274a72" strokeWidth={4} />)}</g>
      {R(6, 9, (r, i) => { const u = (t * 2 + r()) % 1, y = 330 + r() * 420; return <path key={i} d={`M${520 + u * 620} ${y}q40 -18 80 0t80 0`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8 * Math.sin(u * Math.PI)} />; })}
      <g transform="translate(1260 900)">
        {[[-40, 0], [50, 1]].map(([x], i) => <g key={i}><path d={`M${x} -140V-20`} stroke="#8fa0b8" strokeWidth={18} /><path d={`M${x} -24L${x + 54} -4M${x} -24L${x + 22} 4M${x} -24L${x - 34} -2`} stroke="#8fa0b8" strokeWidth={14} strokeLinecap="round" /></g>)}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = -150 + i * 17 + wave(t, 2, -i * 0.05) * 5; return <path key={i} transform={`translate(-150 -300) rotate(${a + 90})`} d={`M0 0C-60 -90 -50 -220 ${30} -290C50 -200 50 -90 20 0Z`} fill={i % 2 ? '#211c33' : K} stroke="#4b4470" strokeWidth={4} />; })}
        <path d={sm([-210, -300, -120, -380, 20, -390, 120, -450, 190, -420, 200, -300, 150, -180, 30, -120, -110, -140, -200, -210])} fill="url(#bd)" />
        {Array.from({length: 24}, (_, i) => { const x = -130 + (i % 6) * 46 + (Math.floor(i / 6) % 2) * 20, y = -330 + Math.floor(i / 6) * 44; return <path key={i} d={`M${x} ${y}q18 24 38 0`} stroke="#4f4a78" strokeWidth={5} fill="none" strokeLinecap="round" />; })}<path d={sm([-150, -310, -30, -330, 60, -280, 30, -210, -90, -190, -160, -240])} fill="#2b2542" stroke="#5f588c" strokeWidth={5} />
        <g transform={`rotate(${nd} 150 -420)`}>
          <path d={sm([110, -430, 120, -540, 170, -600, 240, -590, 270, -530, 250, -460, 200, -400])} fill={K} /><path d={sm([200, -500, 250, -510, 262, -450, 236, -400, 208, -430])} fill="#e3324b" /><path d={tube([250, -540, 300, -536, 336, -516], [20, 15, 3])} fill={GD} /><path d={tube([250, -522, 290, -518, 312, -506], [11, 9, 3])} fill="#c98f2f" /><ellipse cx={176} cy={-500} rx={18} ry={15} fill="#fff" />
          {CR.map(([a, s, q, z], i) => { const sw = g * (26 + z * 22) + wave(t, 6, q) * 4, L = 190 * s, A = ((a - 90 + sw) * Math.PI) / 180, A2 = ((a - 90 + sw * 2.1 + 20) * Math.PI) / 180, x = 200 + Math.cos(A) * L * 0.55, y = -585 + Math.sin(A) * L * 0.55; return <path key={i} d={tube([200, -580, x, y, x + Math.cos(A2) * L * 0.6, y + Math.sin(A2) * L * 0.6 + L * 0.16], [7, 13, 2])} fill={q > 0.45 ? '#fffdf6' : q > 0.2 ? '#f1e6dc' : '#ded0d4'} stroke="#b9a5b4" strokeWidth={1.6} />; })}
          <circle cx={226} cy={-540} r={21} fill="#fff" stroke={K} strokeWidth={4} /><circle cx={231} cy={-539} r={10} fill={K} />{bl > 0.05 && <ellipse cx={226} cy={-540} rx={22} ry={22 * bl} fill="#e3324b" />}<path d="M206 -562l-16 -12M216 -566l-8 -18" stroke={K} strokeWidth={5} strokeLinecap="round" />
          <path d="M134 -440Q200 -370 262 -420" stroke="#fff" strokeWidth={9} fill="none" strokeDasharray="1 18" strokeLinecap="round" transform="translate(0 8)" style={{strokeWidth: 17}} /></g>
      </g>
      {R(9, 14, (r, i) => { const x = 760 + r() * 1100, y = 80 + r() * 700, o = Math.max(0, wave(t, 2, r())); return <path key={i} transform={`translate(${x} ${y}) scale(${o * (0.6 + r() * 0.6)})`} d="M0 -30L7 -7L30 0L7 7L0 30L-7 7L-30 0L-7 -7Z" fill="#fff" />; })}
    </Svg></AbsoluteFill>
  );
};
