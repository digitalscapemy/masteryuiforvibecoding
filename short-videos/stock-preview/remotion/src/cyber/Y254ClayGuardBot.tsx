import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Robot penjaga tanah liat meronda koridor pelayan sambil menyuluh; rak bergerak ke belakang. */
const R = mulberry32(254);
const DENT = Array.from({length: 24}, () => ({x: R() * 2 - 1, y: R() * 2 - 1, r: 4 + R() * 9, a: R() * 180}));
const Clay: React.FC<{d: string; c: string; s: string; l: string; k?: number}> = ({d, c, s, l, k = 1}) => <g><path d={d} fill={s} transform={`translate(${6 * k} ${9 * k})`} /><path d={d} fill={c} /><path d={d} fill="none" stroke={l} strokeWidth={9 * k} opacity={0.4} transform={`translate(${-3 * k} ${-4 * k})`} strokeLinejoin="round" /><path d={d} fill={c} transform={`translate(${2 * k} ${3 * k})`} /></g>;
const RW = 320;
const Rack: React.FC<{t: number; i: number}> = ({t, i}) => (
  <g><path d="M12 170C10 152 24 144 40 144H280C296 144 310 152 308 170L304 800H16Z" fill="#27457c" transform="translate(9 8)" /><path d="M12 170C10 152 24 144 40 144H280C296 144 310 152 308 170L304 800H16Z" fill="#3f68ad" /><path d="M22 176C22 160 32 154 46 154H250" stroke="#86abe6" strokeWidth={9} fill="none" strokeLinecap="round" />
    {Array.from({length: 6}, (_, k) => <g key={k} transform={`translate(36 ${186 + k * 98})`}><path d="M0 10C0 2 6 0 12 0H236C244 0 250 4 249 12L247 70C247 76 242 80 234 80H14C6 80 2 76 2 70Z" fill="#1f3966" /><path d="M8 14C8 10 12 8 16 8H232C238 8 241 10 241 15L239 66C239 70 236 72 230 72H18C12 72 9 70 9 65Z" fill="#2d5190" />{[0, 1, 2, 3].map((j) => <path key={j} d={`M${30 + j * 26} 26V54`} stroke="#1a2f57" strokeWidth={11} strokeLinecap="round" />)}{[0, 1, 2].map((j) => { const on = wave(t, 2 + ((i + k + j) % 4), (i * 3 + k * 5 + j * 7) / 11) > -0.1; return <circle key={j} cx={158 + j * 32} cy={40} r={10} fill={on ? ['#8ff0a8', '#ffd97a', '#8fd8ff'][(k + j) % 3] : '#1a2f57'} />; })}</g>)}</g>
);

export const Y254ClayGuardBot: React.FC = () => {
  const t = useT(), st = 8, bob = -Math.abs(wave(t, st)) * 15, look = wave(t, 1) * 7, lw = wave(t, 2) * 5, X = 1300;
  const leg = (ph: number) => { const a = wave(t, st, ph) * 26, l = Math.max(0, wave(t, st, ph + 0.25)) * 26; return {a, l}; };
  const off = (t * RW * 6) % RW;
  const L1 = leg(0), L2 = leg(0.5);
  const Leg = (g: {a: number; l: number}, c: string, s: string) => <g transform={`rotate(${g.a}) translate(0 ${-g.l})`}><path d="M-24 0L-20 108H22L24 0Z" fill={s} transform="translate(5 6)" /><path d="M-24 0L-20 108H22L24 0Z" fill="#8a94a8" /><path d="M-20 40H22M-20 74H22" stroke="#5f687c" strokeWidth={9} /><g transform={`translate(0 106) rotate(${-g.a * 0.75})`}><Clay d="M-46 34C-50 6 -30 -8 0 -8C32 -8 46 8 46 34C46 42 -46 42 -46 34Z" c={c} s={s} l="#ffd9b0" k={0.8} /></g></g>;
  return (
    <AbsoluteFill style={{background: '#1b2f57'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bm" x1="1" x2="0"><stop offset="0" stopColor="#fff3b8" stopOpacity="0.85" /><stop offset="0.5" stopColor="#ffe08a" stopOpacity="0.36" /><stop offset="1" stopColor="#ffe08a" stopOpacity="0" /></linearGradient>
          <linearGradient id="fl" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#5d86c4" /><stop offset="1" stopColor="#24427a" /></linearGradient>
          <radialGradient id="vg" cx="0.55" cy="0.5" r="0.75"><stop offset="0.35" stopColor="#0c1730" stopOpacity="0" /><stop offset="1" stopColor="#0c1730" stopOpacity="0.8" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#0a1530" stopOpacity="0.7" /><stop offset="1" stopColor="#0a1530" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="#223c6e" /><path d="M0 0H1920V96H0Z" fill="#16294d" />
        <g transform={`translate(${off - RW} 0)`}>{Array.from({length: 8}, (_, i) => <g key={i} transform={`translate(${i * RW} 0)`}><rect x={90} y={52} width={150} height={28} rx={14} fill="#dff0ff" /><path d="M70 84H260L330 800H0Z" fill="#bfe0ff" opacity={0.06} /><Rack t={t} i={0} /></g>)}</g>
        <path d="M0 796C500 786 1400 806 1920 796V1080H0Z" fill="url(#fl)" /><path d="M0 800C500 790 1400 810 1920 800" stroke="#a9c8f2" strokeWidth={9} fill="none" />
        <g transform={`translate(${off * 1 - RW} 0)`}>{Array.from({length: 8}, (_, i) => <path key={i} d={`M${i * RW} 806L${i * RW - 90} 1080`} stroke="#1d3767" strokeWidth={9} opacity={0.55} />)}</g>
        {/* pancaran lampu suluh */}
        <g transform={`translate(${X - 196} ${598 + bob}) rotate(${lw})`}><path d="M0 -26L-1180 -330V300L0 26Z" fill="url(#bm)" /><path d="M0 -14L-1100 -150V140L0 14Z" fill="url(#bm)" opacity={0.6} /></g>
        <ellipse cx={X} cy={992} rx={210} ry={30} fill="url(#sh)" />
        <g transform={`translate(${X} ${842 + bob})`}>
          <g transform="translate(46 0)">{Leg(L2, '#c96a2f', '#7a3a18')}</g>
          <g transform="translate(-34 4)">{Leg(L1, '#ff9a4d', '#a8521f')}</g>
          {/* lengan belakang */}
          <g transform={`translate(96 -196) rotate(${-wave(t, st) * 22})`}><path d="M0 0C24 40 26 80 14 120" stroke="#8a94a8" strokeWidth={34} fill="none" strokeLinecap="round" /><circle cx={12} cy={130} r={28} fill="#c96a2f" /></g>
          <Clay d="M-140 -250C-142 -282 -118 -296 -90 -296H92C122 -296 142 -282 140 -250L128 -30C126 -2 106 10 80 10H-80C-106 10 -126 -2 -128 -30Z" c="#ff9a4d" s="#b85a22" l="#ffe0bd" k={1.5} />
          {DENT.map((d, i) => <ellipse key={i} cx={d.x * 110} cy={-145 + d.y * 130} rx={d.r * 1.5} ry={d.r * 0.6} transform={`rotate(${d.a} ${d.x * 110} ${-145 + d.y * 130})`} fill={i % 2 ? '#fff' : '#a8521f'} opacity={0.15} />)}
          {/* lencana perisai */}
          <path d="M-4 -222C24 -206 44 -204 62 -206C64 -150 48 -108 -4 -84C-56 -108 -72 -150 -70 -206C-52 -204 -32 -206 -4 -222Z" fill="#27457c" transform="translate(4 6)" /><path d="M-4 -222C24 -206 44 -204 62 -206C64 -150 48 -108 -4 -84C-56 -108 -72 -150 -70 -206C-52 -204 -32 -206 -4 -222Z" fill="#4f82d1" /><path d="M-34 -158L-10 -134L32 -178" stroke="#fff3df" strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-92 -34H80" stroke="#b85a22" strokeWidth={15} strokeLinecap="round" />
          {/* kepala */}
          <path d="M-26 -290H26V-330H-26Z" fill="#8a94a8" />
          <g transform={`translate(-8 -410) rotate(${look * 0.5}) translate(${look} 0)`}>
            <path d={`M10 -96Q${14 + 5 * wave(t, st)} -124 ${10 + 9 * wave(t, st)} -146`} stroke="#8a94a8" strokeWidth={13} fill="none" strokeLinecap="round" /><circle cx={10 + 9 * wave(t, st)} cy={-152} r={19} fill={wave(t, 6) > 0 ? '#ff6a5a' : '#c23c34'} />
            <Clay d="M-128 -58C-130 -88 -110 -102 -84 -102H86C112 -102 132 -88 130 -58L126 58C124 84 106 96 82 96H-80C-106 96 -124 84 -126 58Z" c="#ffae66" s="#b85a22" l="#ffe9d0" k={1.3} />
            <path d="M-112 -42C-112 -62 -98 -68 -84 -68H46C62 -68 72 -58 72 -42L70 34C70 50 58 58 44 58H-82C-98 58 -110 50 -110 34Z" fill="#1c2f57" />
            {[-64, 14].map((x) => <g key={x} transform={`translate(${x} -6) scale(1 ${1 - 0.92 * Math.exp(-(((t - 0.42) / 0.009) ** 2)) - 0.92 * Math.exp(-(((t - 0.9) / 0.009) ** 2))})`}><rect x={-20} y={-26} width={40} height={50} rx={18} fill="#8ff0ff" /><circle cx={-6} cy={-10} r={8} fill="#fff" /></g>)}
            <path d="M-46 38Q-24 48 -4 38" stroke="#8ff0ff" strokeWidth={8} fill="none" strokeLinecap="round" /><circle cx={126} cy={0} r={27} fill="#4f82d1" /><circle cx={122} cy={-4} r={13} fill="#a9c8f2" />
          </g>
          {/* lengan depan + lampu suluh */}
          <path d="M-108 -214C-140 -196 -150 -204 -156 -240" stroke="#6d768a" strokeWidth={38} fill="none" strokeLinecap="round" transform="translate(4 6)" /><path d="M-108 -214C-140 -196 -150 -204 -156 -240" stroke="#8a94a8" strokeWidth={36} fill="none" strokeLinecap="round" />
          <g transform={`translate(-150 -244) rotate(${lw})`}><path d="M46 -16H-22L-50 -32V32L-22 16H46C54 16 54 -16 46 -16Z" fill="#2b3f66" transform="translate(4 6)" /><path d="M46 -16H-22L-50 -32V32L-22 16H46C54 16 54 -16 46 -16Z" fill="#f4c94f" /><ellipse cx={-50} rx={10} ry={31} fill="#fffbe0" /><circle cx={12} cy={4} r={27} fill="#ff9a4d" /><ellipse cx={4} cy={-6} rx={10} ry={6} fill="#ffe0bd" /></g>
        </g>
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
