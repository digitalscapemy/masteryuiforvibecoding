import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Makro cecair: sirap ceri pekat mengalir dari mulut botol ke sudu perak dan melimpah menitis perlahan. */
export const D252SyrupSpoon: React.FC = () => {
  const t = useT(), CX = 690;
  const strm = (k: number) => {const L: string[] = [], R: string[] = []; for (let i = 0; i <= 40; i++) {const u = i / 40, y = 236 + u * 398, w = (30 - 15 * Math.min(1, u * 1.6) + 7 * u ** 8 * 3 + 2.6 * wave(t, 6, -u * 2)) * k, x = CX + wave(t, 1, u * 0.4) * 5 * u; L.push(`${(x - w).toFixed(1)} ${y}`); R.unshift(`${(x + w).toFixed(1)} ${y}`);} return `M${L.join('L')}L${R.join('L')}Z`;};
  const drip = (x: number, p: number) => {const u = (t * 2 + p) % 1, st = Math.min(1, u / 0.6), f = Math.max(0, (u - 0.6) / 0.4), y0 = 812, len = 22 + st * 88 * (1 - f), yb = y0 + 22 + st * 88 + f * f * 420; return <g key={x}><path d={`M${x - 11} 700C${x - 12} 750 ${x - 13} 790 ${x - 9} 826Q${x - 5} ${830 + (f > 0 ? 14 * (1 - f) : (yb - 846) * 0.5)} ${x} ${f > 0 ? 846 + 20 * (1 - f) : yb - 20}Q${x + 5} ${830 + (f > 0 ? 14 * (1 - f) : (yb - 846) * 0.5)} ${x + 9} 826C${x + 13} 790 ${x + 12} 750 ${x + 11} 700Z`} fill="url(#sy)" /><path d={`M${x - 4} 712V812`} stroke="#ff9a97" strokeWidth={4} strokeLinecap="round" opacity={0.7} /><path d="M0 -40C10 -16 21 -4 21 12A21 21 0 0 1 -21 12C-21 -4 -10 -16 0 -40Z" transform={`translate(${x} ${yb - 12}) scale(${0.35 + st * 0.65} ${(0.35 + st * 0.65) * (1 + f * 0.2)})`} fill="url(#dr)" /><ellipse cx={x - 7} cy={yb - 6} rx={4 * st} ry={9 * st} fill="#ffd3d3" opacity={0.85} /></g>;};
  return (
    <AbsoluteFill style={{background: '#f7c89b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.36" cy="0.4" r="0.9"><stop offset="0" stopColor="#fff0d6" /><stop offset="0.5" stopColor="#fbd3a6" /><stop offset="1" stopColor="#e79a6b" /></radialGradient>
          <linearGradient id="st" gradientUnits="userSpaceOnUse" x1={CX - 32} x2={CX + 32} y1="0" y2="0"><stop offset="0" stopColor="#6d0418" /><stop offset="0.22" stopColor="#ff6a6a" /><stop offset="0.4" stopColor="#d3122f" /><stop offset="0.7" stopColor="#8f0820" /><stop offset="0.86" stopColor="#ff8f86" /><stop offset="1" stopColor="#7d061c" /></linearGradient>
          <linearGradient id="sy" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7d061c" /><stop offset="0.35" stopColor="#ef3446" /><stop offset="1" stopColor="#86071f" /></linearGradient>
          <radialGradient id="dr" cx="0.36" cy="0.5" r="0.8"><stop offset="0" stopColor="#ff6f6f" /><stop offset="0.5" stopColor="#c9122e" /><stop offset="1" stopColor="#6b0317" /></radialGradient>
          <radialGradient id="po" cx="0.42" cy="0.4" r="0.7"><stop offset="0" stopColor="#ff4d57" /><stop offset="0.55" stopColor="#c40f2b" /><stop offset="1" stopColor="#7a051b" /></radialGradient>
          <linearGradient id="si" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.3" stopColor="#c6d0d8" /><stop offset="0.55" stopColor="#7b8995" /><stop offset="0.8" stopColor="#e8eef2" /><stop offset="1" stopColor="#8a98a4" /></linearGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a2410" /><stop offset="0.25" stopColor="#d9823b" /><stop offset="0.5" stopColor="#8a3d16" /><stop offset="0.8" stopColor="#4a1c0b" /><stop offset="1" stopColor="#b5642b" /></linearGradient>
          <radialGradient id="bk"><stop offset="0" stopColor="#fff" stopOpacity="0.6" /><stop offset="0.8" stopColor="#fff" stopOpacity="0.25" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 15}, (_, i) => <circle key={i} cx={((i * 277) % 1900) + wave(t, 1, i * 0.21) * 20} cy={(i * 149) % 1000} r={40 + ((i * 61) % 90)} fill="url(#bk)" opacity={0.5} />)}
        {/* botol condong */}
        <g transform={`translate(${CX} 200) rotate(-58)`}>
          <path d="M-46 -20C-48 -130 -60 -170 -130 -200C-170 -220 -180 -260 -180 -320V-900H180V-320C180 -260 170 -220 130 -200C60 -170 48 -130 46 -20Z" fill="url(#gl)" /><path d="M-150 -330V-880" stroke="#ffd9a8" strokeWidth={24} opacity={0.55} strokeLinecap="round" />
          <rect x={-180} y={-840} width={360} height={420} fill="#fff6e6" /><path d="M0 -720C-46 -760 -90 -700 0 -620C90 -700 46 -760 0 -720Z" fill="#e2344a" /><path d="M-90 -550H90M-60 -510H60" stroke="#c9b48f" strokeWidth={15} strokeLinecap="round" />
          <rect x={-62} y={-60} width={124} height={62} rx={14} fill="url(#gl)" /><path d="M-56 -40H56M-56 -20H56" stroke="#3a1407" strokeWidth={5} opacity={0.6} /><ellipse cy={0} rx={56} ry={17} fill="#5e0316" />
        </g>
        <path d={`M${CX - 46} 200C${CX - 40} 226 ${CX - 32} 236 ${CX - 30} 262H${CX + 31}C${CX + 36} 230 ${CX + 46} 214 ${CX + 38} 178Z`} fill="url(#st)" />
        <path d={strm(1)} fill="url(#st)" />
        <path d={`M${CX - 9} 262C${CX - 6 + wave(t, 3) * 3} 380 ${CX - 6} 480 ${CX - 6} 610`} stroke="#ffc2bd" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.85} />
        {/* sudu */}
        <ellipse cx={CX + 20} cy={1010} rx={420} ry={22} fill="#a8552e" opacity={0.25} />
        <path d="M1010 640C1130 610 1330 560 1960 500V566C1360 620 1160 690 1030 720Z" fill="url(#si)" /><path d="M1050 652C1200 620 1420 580 1960 524" stroke="#fff" strokeWidth={9} fill="none" opacity={0.9} />
        <path d="M352 650C352 780 480 836 690 836S1050 780 1060 660Z" fill="url(#si)" /><path d="M420 728C480 796 580 812 690 812" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.75} />
        <ellipse cx={706} cy={652} rx={356} ry={62} fill="#dfe6eb" /><ellipse cx={706} cy={655} rx={336} ry={52} fill="url(#po)" />
        {[0, 1, 2, 3].map((i) => {const u = (t * 3 + i / 4) % 1; return <ellipse key={i} cx={CX} cy={653} rx={26 + u * 260} ry={5 + u * 41} fill="none" stroke="#ff8c8c" strokeWidth={6 * (1 - u)} opacity={(1 - u) * Math.min(1, u * 6)} />;})}
        <ellipse cx={CX} cy={640} rx={52 + 4 * wave(t, 6)} ry={18} fill="#e02a40" /><path d={strm(1)} fill="url(#st)" clipPath="inset(0 0 0 0)" opacity={0} />
        <path d="M410 640C470 618 540 612 600 612" stroke="#ffd0cc" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.85} /><path d="M860 690C920 684 970 672 1000 660" stroke="#ff9a97" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
        {drip(610, 0.15)}{drip(790, 0.65)}
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
