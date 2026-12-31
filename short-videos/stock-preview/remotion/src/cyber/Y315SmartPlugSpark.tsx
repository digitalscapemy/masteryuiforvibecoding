import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Line art satu garisan atas kuning: palam pintar masuk ke soket, arus berlari, wayar bergulung. */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };

export const Y315SmartPlugSpark: React.FC = () => {
  const t = useT(), inn = ss(0.1, 0.2, t) - ss(0.78, 0.9, t), px = 1250 - 382 * inn, live = ss(0.19, 0.23, t) * (1 - ss(0.77, 0.8, t)), jit = live * wave(t, 26) * 3;
  const L = {fill: 'none', stroke: '#161412', strokeWidth: 11, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const y = 640 + jit, loop = 26 * wave(t, 1);
  const cable = `M${px + 330} ${y}C${1660 - loop} ${y} ${1700 + loop} ${430 + loop} ${1560} ${400 + loop}S${1360} ${560} ${1500} ${590}S${1790} ${430} ${1700} ${300 - loop}S${1500} ${170} 1960 ${150}`;
  const wall = 'M-40 760C40 760 20 560 90 560S110 640 180 640';
  return (
    <AbsoluteFill style={{background: '#ffd21f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="b" cx="0.4" cy="0.6" r="0.9"><stop offset="0" stopColor="#ffe25a" /><stop offset="1" stopColor="#fbbd05" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#b)" />
        <circle cx={450} cy={640} r={400 + live * 26 * wave(t, 8)} fill="#fff" opacity={0.22 + live * 0.2} /><circle cx={450} cy={640} r={330} fill="#fff" opacity={0.25} />
        {/* rumah dan bandar satu garisan di latar */}
        <path d="M-20 1010H300L300 960H360V1010H900V950L960 905L1020 950V1010H1240V930H1330V1010H1960" {...L} strokeWidth={5} opacity={0.45} /><path d={`M986 905V884q14 -14 0 -28t0 -${20 + 5 * wave(t, 2)}`} {...L} strokeWidth={4} opacity={0.4} />
        {/* soket sambungan: keratan menunjukkan dua alur */}
        <path d={wall} {...L} /><path d="M660 500H380Q330 500 318 548L300 604H214Q180 604 180 640T214 676H300L318 732Q330 780 380 780H660Q690 780 690 750V530Q690 500 660 500Z" {...L} fill="#fffaf0" />
        <path d="M690 560H478V616H690M690 664H478V720H690" {...L} strokeWidth={7} fill="#ffd21f" /><path d="M226 604V676M254 604V676M282 604V676" {...L} strokeWidth={7} />
        <path d="M400 578L366 648H396L380 702L432 622H400L418 578Z" {...L} strokeWidth={8} fill={live > 0.5 ? '#ff3b2f' : '#fff'} /><circle cx={640} cy={640} r={11} fill={live > 0.5 ? '#ff3b2f' : '#161412'} />
        {/* wayar */}
        <path d={cable} {...L} /><path d={cable} fill="none" stroke="#fff" strokeWidth={11} strokeDasharray="60 140" strokeDashoffset={t * 200 * 10} strokeLinecap="round" opacity={live} /><path d={cable} fill="none" stroke="#ff3b2f" strokeWidth={11} strokeDasharray="24 376" strokeDashoffset={t * 400 * 5} strokeLinecap="round" opacity={live} />
        {/* palam pintar (sisi) dimasukkan ke tepi plat */}
        <g transform={`translate(${px} ${y})`}>
          <path d="M-324 -52H-150M-324 52H-150" stroke="#161412" strokeWidth={26} strokeLinecap="round" /><path d="M-316 -52H-160M-316 52H-160" stroke="#ffd21f" strokeWidth={7} strokeLinecap="round" />
        </g>
        <g transform={`translate(${px} ${y})`}>
          <path d="M-150 -120H100Q150 -120 158 -76L176 -40H290Q330 -40 330 0Q330 40 290 40H176L158 76Q150 120 100 120H-150Q-164 120 -164 104V-104Q-164 -120 -150 -120Z" {...L} fill="#fff" />
          <path d="M-164 -60C-110 -60 -110 60 -164 60" {...L} strokeWidth={7} /><path d="M206 -40V40M236 -40V40M266 -40V40" {...L} strokeWidth={7} />
          {[0, 1, 2].map((i) => <path key={i} d={`M${-28 - i * 24} ${14 - i * 21}A${36 + i * 33} ${36 + i * 33} 0 0 1 ${28 + i * 24} ${14 - i * 21}`} {...L} stroke={live > 0.5 ? '#ff3b2f' : '#161412'} opacity={0.3 + 0.7 * Math.max(0, wave(t, 5, -i / 5))} />)}<circle cy={44} r={12} fill={live > 0.5 ? '#ff3b2f' : '#161412'} />
        </g>
        {/* percikan */}
        {Array.from({length: 9}, (_, i) => { const a = -2.5 + i * 0.24 + (i > 4 ? 0.9 : 0), k = (t * 9 + i * 0.37) % 1, r = 90 + k * 130, x = 720 + Math.cos(a) * r * 0.8, yy = 640 + Math.sin(a) * r * (i > 4 ? -1 : 1), s = 1 - k * 0.5; return <path key={i} transform={`translate(${x} ${yy}) rotate(${(a * 180) / Math.PI + 90}) scale(${s})`} d="M6 -44L-16 4H4L-6 44L20 -8H0Z" fill="#ff3b2f" stroke="#161412" strokeWidth={6} strokeLinejoin="round" opacity={live * Math.sin(Math.PI * k)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
