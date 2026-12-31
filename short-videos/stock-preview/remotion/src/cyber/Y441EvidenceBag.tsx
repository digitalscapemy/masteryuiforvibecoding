import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Makro: pemacu USB dalam beg bukti plastik; lampu imbasan menyapu, kilau lipatan bergerak, LED berkelip. */
const r0 = mulberry32(83);
const BR = Array.from({length: 170}, () => ({y: r0() * H, x: r0() * W - 200, l: 200 + r0() * 900, o: 0.03 + r0() * 0.09, w: 1 + r0() * 2.4, d: r0() > 0.5}));
const FOLD = ['M-300 -250C-210 -160 -250 -60 -150 20', 'M300 -230C230 -130 262 -30 170 60', 'M-310 210C-230 170 -190 250 -90 262', 'M310 260C220 240 230 160 120 190', 'M-90 -262C-60 -200 -10 -220 30 -180', 'M-316 60C-270 84 -266 130 -230 150', 'M190 -262C170 -214 220 -190 214 -150'];
export const Y441EvidenceBag: React.FC = () => {
  const t = useT(), sx = -300 + 2600 * ((t + 0.42) % 1), led = Math.max(0, wave(t, 5)), sway = 0.7 * wave(t, 1);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#7f8a92'}}>
      <defs>
        <linearGradient id="st" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c3ccd2" /><stop offset="0.5" stopColor="#8b979f" /><stop offset="1" stopColor="#515c64" /></linearGradient>
        <linearGradient id="sw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#eafcff" stopOpacity="0" /><stop offset="0.5" stopColor="#eafcff" stopOpacity="0.6" /><stop offset="1" stopColor="#eafcff" stopOpacity="0" /></linearGradient>
        <linearGradient id="pl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.46" /><stop offset="0.4" stopColor="#e4f2f8" stopOpacity="0.2" /><stop offset="1" stopColor="#c9dfe9" stopOpacity="0.34" /></linearGradient>
        <linearGradient id="us" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a0f16" /><stop offset="0.25" stopColor="#ff6a5e" /><stop offset="0.5" stopColor="#d8262a" /><stop offset="1" stopColor="#66090f" /></linearGradient>
        <linearGradient id="mt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#69747c" /><stop offset="0.3" stopColor="#fbfdfe" /><stop offset="0.6" stopColor="#aab5bc" /><stop offset="1" stopColor="#5a646c" /></linearGradient>
        <linearGradient id="tp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffdb4a" /><stop offset="1" stopColor="#e5a90f" /></linearGradient>
        <radialGradient id="sh"><stop offset="0" stopColor="#1a2228" stopOpacity="0.6" /><stop offset="1" stopColor="#1a2228" stopOpacity="0" /></radialGradient>
        <radialGradient id="ld"><stop offset="0" stopColor="#fff" /><stop offset="0.2" stopColor="#7dffb0" stopOpacity="0.9" /><stop offset="1" stopColor="#39e07e" stopOpacity="0" /></radialGradient>
        <radialGradient id="vg" cx="0.4" cy="0.42" r="0.8"><stop offset="0.45" stopColor="#101519" stopOpacity="0" /><stop offset="1" stopColor="#101519" stopOpacity="0.6" /></radialGradient>
        <clipPath id="bg"><path d="M-330 -290Q0 -304 330 -290Q344 0 330 300Q0 314 -330 300Q-344 0 -330 -290Z" /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#st)" />{BR.map((b, i) => <path key={i} d={`M${b.x} ${b.y}h${b.l}`} stroke={b.d ? '#fff' : '#2a343b'} strokeWidth={b.w} opacity={b.o * 2} />)}
      <path d={`M${sx - 210} -20H${sx + 210}L${sx - 110} 1100H${sx - 530}Z`} fill="url(#sw)" opacity={0.75} />
      {/* pembaris skala tanpa angka */}
      <g transform="translate(150 70) rotate(-2)"><rect width={880} height={86} fill="#1a2228" opacity={0.4} transform="translate(10 14)" /><rect width={880} height={86} fill="#f7f5ec" />{Array.from({length: 11}, (_, i) => <rect key={i} x={i * 80} y={46} width={40} height={40} fill="#1c2328" />)}{Array.from({length: 11}, (_, i) => <rect key={i} x={i * 80 + 40} y={6} width={40} height={40} fill="#1c2328" />)}{[880].map((x) => <rect key={x} x={x} width={86} height={400} fill="#f7f5ec" />)}{Array.from({length: 5}, (_, i) => <rect key={i} x={880 + (i % 2) * 43} y={40 + i * 40 * 1.6} width={43} height={62} fill="#1c2328" />)}</g>
      <ellipse cx={650} cy={650} rx={600} ry={440} fill="url(#sh)" />
      {/* beg */}
      <g transform={`translate(620 600) rotate(${-7 + sway}) scale(1.28)`}>
        <path d="M-330 -290Q0 -304 330 -290Q344 0 330 300Q0 314 -330 300Q-344 0 -330 -290Z" fill="#dfe9ee" opacity={0.6} />
        {/* pemacu */}
        <g transform={`translate(20 40) rotate(${26 - sway * 0.6})`}><rect x={-66} y={-84} width={136} height={262} rx={26} fill="#1a2228" opacity={0.42} transform="translate(16 20)" /><rect x={-46} y={-196} width={92} height={120} rx={6} fill="url(#mt)" stroke="#58636b" strokeWidth={3} /><rect x={-28} y={-170} width={20} height={26} rx={3} fill="#2c353b" /><rect x={10} y={-170} width={20} height={26} rx={3} fill="#2c353b" /><rect x={-68} y={-88} width={136} height={264} rx={26} fill="url(#us)" /><rect x={-40} y={-50} width={80} height={120} rx={12} fill="#5f0b10" opacity={0.5} /><path d="M12 -34L-20 14H2L-10 54L26 0H4Z" fill="#ffd9cf" /><path d="M-48 -60V140" stroke="#ffc6be" strokeWidth={8} strokeLinecap="round" opacity={0.7} /><circle cy={112} r={9} fill="#123a22" /><circle cy={112} r={60} fill="url(#ld)" opacity={led} /><circle cx={0} cy={152} r={11} fill="#3a060a" stroke="#ff9a90" strokeWidth={3} /></g>
        {/* plastik */}
        <path d="M-330 -290Q0 -304 330 -290Q344 0 330 300Q0 314 -330 300Q-344 0 -330 -290Z" fill="url(#pl)" stroke="#fff" strokeOpacity={0.75} strokeWidth={5} />
        <g clipPath="url(#bg)" fill="none" strokeLinecap="round">{FOLD.map((d, i) => <g key={i} transform={`translate(${3 * wave(t, 1, i * 0.17)} ${2 * wave(t, 2, i * 0.2)})`}><path d={d} stroke="#5f717c" strokeWidth={10} opacity={0.24} transform="translate(5 8)" /><path d={d} stroke="#fff" strokeWidth={9} opacity={0.5 + 0.4 * wave(t, 1, i * 0.23)} /></g>)}
          <path d={`M${-640 + 1300 * ((t * 2) % 1)} -320l-190 640h110l190 -640Z`} fill="#fff" opacity={0.24} /><path d={`M${-500 + 1300 * ((t * 2) % 1)} -320l-190 640h34l190 -640Z`} fill="#fff" opacity={0.3} /></g>
        <path d="M-318 -276V288M318 -276V288" stroke="#fff" strokeWidth={11} strokeDasharray="4 7" opacity={0.6} />
        {/* pita bukti */}
        <path d="M-338 -330Q0 -344 338 -330V-214Q0 -228 -338 -214Z" fill="url(#tp)" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${-326 + i * 54} -330h26l-30 116h-26Z`} fill="#1c2328" opacity={0.88} />)}<path d="M-338 -326Q0 -340 338 -326" stroke="#fff6c8" strokeWidth={5} fill="none" />
        {/* label */}
        <g transform="translate(-196 176) rotate(-1)"><rect x={-104} y={-66} width={226} height={164} rx={5} fill="#fffdf4" /><rect x={-104} y={-66} width={226} height={30} fill="#c8262a" />{[0, 1, 2].map((i) => <g key={i}><rect x={-88} y={-20 + i * 26} width={40} height={9} fill="#7f8a92" /><path d={`M-38 ${-10 + i * 26}q30 -9 ${[120, 80, 104][i]} 0`} stroke="#23405f" strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}{Array.from({length: 24}, (_, i) => <rect key={i} x={-88 + i * 8} y={60} width={2 + ((i * 7) % 4)} height={28} fill="#1c2328" />)}</g>
      </g>
      {/* pinset */}
      <g transform={`translate(1560 760) rotate(${52 + sway})`}><path d="M-30 -520C-46 -200 -16 120 0 330C16 120 46 -200 30 -520Z" fill="#1a2228" opacity={0.35} transform="translate(30 26)" /><path d="M-34 -520C-54 -200 -20 120 -3 330L3 300C-6 80 -20 -200 -4 -520Z" fill="url(#mt)" /><path d="M34 -520C54 -200 20 120 3 330L-1 300C8 80 20 -200 4 -520Z" fill="url(#mt)" /><rect x={-36} y={-540} width={72} height={46} rx={12} fill="#8b979f" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-36 ${-230 + i * 18}h24M12 ${-230 + i * 18}h24`} stroke="#58636b" strokeWidth={5} />)}</g>
      <rect width={W} height={H} fill="url(#vg)" />
    </svg>
  );
};
