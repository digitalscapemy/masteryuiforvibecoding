import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster geometri: botol garam menggoncang, butiran masuk ke salur yang mengetat, turus tekanan naik lalu reda. */
const R = mulberry32(130);
const GR = Array.from({length: 54}, (_, i) => ({o: i / 54, x: R() * 2 - 1, r: R() * 90, s: 8 + R() * 7}));
export const D130SaltPressure: React.FC = () => {
  const t = useT(), sh = 0.5 - 0.5 * Math.cos(TAU * t), lvl = 0.16 + 0.78 * (0.5 - 0.5 * Math.cos(TAU * (t - 0.12))), jig = wave(t, 12) * 9;
  const nar = 70 * lvl, pulse12 = 0.5 + 0.5 * wave(t, 12);
  const w = (y: number) => 128 - nar * Math.exp(-(((y - 830) / 120) ** 2));
  const ys = Array.from({length: 40}, (_, i) => 560 + i * 14), side = (s: number, a: number) => ys.map((y) => `${430 + s * (w(y) + a)} ${y}`);
  const vessel = (a: number) => `M${side(-1, a).join('L')}L${side(1, a).reverse().join('L')}Z`;
  return (
    <AbsoluteFill style={{background: '#f6c445'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="v"><path d={vessel(0)} /></clipPath><clipPath id="sk"><path d="M-104 -20H104L84 -250H-84Z" /></clipPath><pattern id="ht" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx={6} cy={6} r={3.4} fill="#e9ab24" /></pattern></defs>
        <rect width={W} height={H} fill="#f6c445" /><rect width={W} height={H} fill="url(#ht)" opacity={0.55} />
        <circle cx={430} cy={560} r={520} fill="#fbdc83" /><path d="M0 1080L0 900L1920 1010V1080Z" fill="#173154" /><path d="M1080 0H1920V330Z" fill="#e8503f" opacity={0.95} /><path d="M1240 0H1920V230Z" fill="#173154" />
        {/* botol garam terbalik */}
        <g transform={`translate(${430 + jig * 0.6} ${190 + Math.abs(jig) * 0.9}) rotate(${wave(t, 12) * 4 * (0.35 + 0.65 * sh)})`}>
          <g transform="translate(0 40)"><path d="M-104 -20H104L84 -250H-84Z" fill="#ffffff" opacity={0.85} /><g clipPath="url(#sk)"><path d={`M-120 ${-150 + 40 * sh}Q0 ${-168 + 40 * sh + jig} 120 ${-150 + 40 * sh}V0H-120Z`} fill="#dbe7f2" />{Array.from({length: 40}, (_, i) => <rect key={i} x={-88 + ((i * 41) % 176)} y={-130 + 40 * sh + ((i * 67) % 150)} width={9} height={9} transform={`rotate(${i * 33} ${-88 + ((i * 41) % 176)} ${-130 + ((i * 67) % 150)})`} fill="#fff" />)}</g>
            <path d="M-104 -20H104L84 -250H-84Z" fill="none" stroke="#173154" strokeWidth={9} strokeLinejoin="round" /><path d="M-66 -226L-78 -50" stroke="#fff" strokeWidth={12} strokeLinecap="round" />
            <path d="M-116 -22H116V10C116 62 60 78 0 78C-60 78 -116 62 -116 10Z" fill="#e8503f" stroke="#173154" strokeWidth={9} strokeLinejoin="round" />{[-60, -30, 0, 30, 60].map((x) => <circle key={x} cx={x} cy={52 - Math.abs(x) * 0.12} r={6.5} fill="#173154" />)}</g>
        </g>
        {/* salur */}
        <path d={vessel(44)} fill="#173154" /><path d={vessel(34)} fill="#e8503f" /><path d={vessel(0)} fill="#8e1f3a" />
        <g clipPath="url(#v)">{Array.from({length: 12}, (_, i) => { const u = (i / 12 + t * 3) % 1, y = 540 + u * 580; return <g key={i} transform={`translate(${430 + (((i * 5) % 7) / 3 - 1) * Math.max(8, w(y) - 40)} ${y}) rotate(${i * 50 + 360 * t})`}><ellipse rx={34} ry={24} fill="#ff7a62" /><ellipse rx={15} ry={9} fill="#8e1f3a" /></g>; })}</g>
        {[-1, 1].map((s) => [0, 1, 2].map((i) => <path key={`${s}${i}`} d={`M${430 + s * (262 - 26 * lvl)} ${770 + i * 60}l${s * 34} -20v40Z`} transform={`translate(${-s * 40 * lvl} 0)`} fill="#173154" opacity={0.2 + 0.8 * lvl} />))}
        {GR.map((g, i) => { const u = (g.o + t * 6) % 1, y = 312 + u * 500 * (0.4 + 0.6 * u), x = 430 + jig * 0.4 * (1 - u) + g.x * (62 + 24 * u) * Math.min(1, w(y) / 128 + 0.25), on = y < 540 ? 1 : 0.95; const k = Math.min(1, u * 9, (1 - u) * 4) * (0.45 + 0.55 * sh); return <rect key={i} x={-g.s / 2} y={-g.s / 2} width={g.s} height={g.s} transform={`translate(${x} ${y}) rotate(${g.r + u * 270}) scale(${k})`} fill="#fff" stroke="#173154" strokeWidth={1.6} opacity={on} />; })}
        {/* turus tekanan */}
        <g transform="translate(980 0)">
          <rect x={-74} y={170} width={148} height={740} rx={74} fill="#173154" /><rect x={-54} y={190} width={108} height={700} rx={54} fill="#fdf3d6" />
          <rect x={-34} y={860 - 610 * lvl - 14 * pulse12} width={68} height={610 * lvl + 14 * pulse12} rx={12} fill="#e8503f" /><circle cy={905} r={104} fill="#173154" /><circle cy={905} r={82} fill="#e8503f" /><path d="M-46 880A56 56 0 0 1 -6 850" stroke="#ffb09a" strokeWidth={13} strokeLinecap="round" fill="none" />
          <path transform={`translate(0 912) scale(${1 + 0.16 * pulse12})`} d="M0 34C-44 4 -40 -30 -18 -30C-6 -30 0 -20 0 -14C0 -20 6 -30 18 -30C40 -30 44 4 0 34Z" fill="#fff6df" />
          {Array.from({length: 13}, (_, i) => <path key={i} d={`M92 ${250 + i * 46}h${i % 3 === 0 ? 62 : 34}`} stroke={i < 4 ? '#e8503f' : i < 8 ? '#173154' : '#2f8f7b'} strokeWidth={i % 3 === 0 ? 13 : 8} strokeLinecap="round" />)}
          <path d={`M-100 ${860 - 610 * lvl - 14 * pulse12}l-52 -28v56Z`} fill="#173154" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
