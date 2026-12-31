import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cuci kereta sebelum balik kampung: berus besar berpusing, pancutan air, buih warna; kereta bermuatan beg di atas konveyor. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const r = mulberry32(3821);
const FO = N(64, () => ({u: r(), v: r(), s: 16 + r() * 34, p: r()})), BB = N(34, () => ({x: 260 + r() * 1400, y: r(), s: 8 + r() * 26, p: r(), k: 1 + Math.floor(r() * 2)}));
const Brush: React.FC<{x: number; t: number; c: string[]; h: number; dir: number}> = ({x, t, c, h, dir}) => <g transform={`translate(${x} 0)`}><rect x={-13} y={150} width={26} height={h + 50} fill="#8fa8c4" />{N(15, (j) => { const y = 196 + j * (h / 15); return <g key={j}>{N(12, (i) => { const a = (i / 12) * TAU + dir * t * TAU * 5 + j * 0.3, q = Math.cos(a), z = Math.sin(a), L = 118 + 10 * Math.sin(a * 3 + j); return {z, el: <path key={i} d={`M0 ${y}Q${q * L * 0.6} ${y + 8} ${q * L} ${y + 26 + z * 7}`} stroke={c[(i + j) % 3]} strokeWidth={17} strokeLinecap="round" fill="none" opacity={0.7 + 0.3 * z} />}; }).sort((a, b) => a.z - b.z).map((e) => e.el)}</g>; })}<rect x={-52} y={140} width={104} height={40} rx={14} fill="#ffcf4a" /><rect x={-52} y={140} width={104} height={12} rx={6} fill="#ffe89a" /></g>;
export const M382CarWash: React.FC = () => {
  const t = useT(), b = wave(t, 6) * 2.4, wr = t * 360 * 4, CX = 960;
  const roof = (u: number): [number, number] => { const x = -430 + u * 860; const y = u < 0.2 ? -150 - u * 40 : u < 0.36 ? -158 - ((u - 0.2) / 0.16) * 140 : u < 0.72 ? -300 - Math.sin(((u - 0.36) / 0.36) * Math.PI) * 14 : u < 0.86 ? -300 + ((u - 0.72) / 0.14) * 134 : -166 + ((u - 0.86) / 0.14) * 26; return [x, y]; };
  return (
    <AbsoluteFill style={{background: '#2f8fd8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f6fc0" /><stop offset="1" stopColor="#7fd4f2" /></linearGradient><linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe066" /><stop offset="0.6" stopColor="#ffb92e" /><stop offset="1" stopColor="#e08a14" /></linearGradient><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e6fbff" /><stop offset="1" stopColor="#6fc0e6" /></linearGradient><clipPath id="car"><path d={'M' + N(41, (i) => roof(i / 40).join(' ')).join('L') + 'L440 40H-440Z'} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* terowong berjalur */}
        {N(8, (i) => { const s = 1 - i * 0.09; return <path key={i} d={`M${960 - 1000 * s} 1090V${560 - 380 * s}Q960 ${360 - 440 * s} ${960 + 1000 * s} ${560 - 380 * s}V1090Z`} fill={i % 2 ? '#3f9fe0' : '#2a80cc'} opacity={0.9} />; })}
        <g transform="translate(960 330)"><circle r={150} fill="#1b3f86" /><circle r={150} fill="none" stroke="#fff" strokeWidth={9} opacity={0.5} />{N(24, (i) => <circle key={i} cx={Math.cos(i / 24 * TAU) * 150} cy={Math.sin(i / 24 * TAU) * 150} r={9} fill={i % 2 ? '#fff6c8' : '#ff7fb0'} opacity={0.5 + 0.5 * wave(t, 5, i / 8)} />)}<g transform={`rotate(${-20 + wave(t, 1) * 5}) scale(0.82)`}><path d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#ffe066" /></g></g>
        {/* rel atas */}
        <rect x={-20} y={96} width={W + 40} height={50} fill="#1b3f86" /><rect x={-20} y={96} width={W + 40} height={11} fill="#6fb6ee" />{N(16, (i) => <circle key={i} cx={60 + i * 120} cy={126} r={8} fill="#ffcf4a" />)}
        <Brush x={360} t={t} c={['#ff5f9e', '#ff8fbd', '#e03a80']} h={720} dir={1} /><Brush x={1580} t={t} c={['#4fd6b0', '#8cebcf', '#22a884']} h={720} dir={-1} />
        {/* lantai + konveyor */}
        <rect y={940} width={W} height={150} fill="#1b3f86" /><rect y={940} width={W} height={12} fill="#6fb6ee" />{N(26, (i) => { const x = ((i * 80 + t * 480) % 2080) - 80; return <path key={i} d={`M${x} 966h50l-18 34h-50z`} fill="#ffcf4a" />; })}<path d="M0 1010H1920V1090H0Z" fill="#152f68" />{N(9, (i) => <ellipse key={i} cx={140 + i * 210} cy={1046} rx={70 + 8 * wave(t, 2, i * 0.2)} ry={13} fill="#7fd4f2" opacity={0.5} />)}
        {/* kereta */}
        <ellipse cx={CX} cy={944} rx={500} ry={24} fill="#0d2350" opacity={0.6} />
        <g transform={`translate(${CX} ${860 + b})`}>
          {/* muatan atas bumbung */}
          <g transform={`rotate(${wave(t, 6, 0.1) * 0.8})`}><path d="M-160 -316H200" stroke="#6b4a2a" strokeWidth={13} strokeLinecap="round" /><rect x={-144} y={-392} width={150} height={74} rx={12} fill="#e8503c" /><path d="M-114 -392V-318M-26 -392V-318" stroke="#ffd98a" strokeWidth={10} /><rect x={-96} y={-410} width={52} height={20} rx={9} fill="none" stroke="#6b4a2a" strokeWidth={8} /><rect x={16} y={-376} width={96} height={58} rx={10} fill="#4fb3a8" /><path d="M58 -376h13v58h-13z" fill="#ffd98a" /><path d="M118 -318C112 -360 186 -360 182 -318Z" fill="#c98a4a" /><path d="M126 -334H176" stroke="#8a5a2a" strokeWidth={6} /><rect x={-120} y={-440} width={92} height={44} rx={10} fill="#8f6fd0" /></g>
          <path d={'M' + N(41, (i) => roof(i / 40).join(' ')).join('L') + 'C452 -120 460 -60 456 0C454 34 440 44 420 44H-420C-446 44 -456 20 -454 -20C-452 -80 -450 -130 -430 -150Z'} fill="url(#bd)" />
          <path d="M-262 -168L-156 -276H-40V-168ZM-14 -168V-276H146L240 -168Z" fill="url(#gl)" stroke="#a8650c" strokeWidth={9} strokeLinejoin="round" /><path d="M-190 -180L-120 -262H-88L-150 -180ZM40 -180L100 -262H132L84 -180Z" fill="#fff" opacity={0.75} /><path d="M-27 -160V20M-262 -150C-280 -60 -270 0 -262 20M240 -150C262 -60 250 0 240 20" stroke="#c9790c" strokeWidth={7} fill="none" /><path d="M-90 -120H-52M66 -120H104" stroke="#a8650c" strokeWidth={13} strokeLinecap="round" /><path d="M-420 -110C-300 -134 300 -134 430 -110" stroke="#fff6c8" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.8} />
          <rect x={-468} y={-14} width={74} height={40} rx={16} fill="#d9e4ee" /><rect x={396} y={-14} width={74} height={40} rx={16} fill="#d9e4ee" /><ellipse cx={432} cy={-74} rx={26} ry={32} fill="#fffbe0" stroke="#d9e4ee" strokeWidth={8} /><rect x={-452} y={-96} width={26} height={50} rx={10} fill="#e8503c" />
          {[-262, 262].map((x) => <g key={x} transform={`translate(${x} 32)`}><path d="M-96 6A96 96 0 0 1 96 6Z" fill="#a8650c" /><circle r={72} fill="#1c2540" /><circle r={44} fill="#e6eef5" /><g transform={`rotate(${wr})`}>{N(5, (i) => <path key={i} transform={`rotate(${i * 72})`} d="M-7 -8H7L10 -40H-10Z" fill="#7f94ad" />)}</g><circle r={11} fill="#ffcf4a" /></g>)}
          {/* buih atas badan */}
          {FO.map((f, i) => { const side = i < 34, [rx, ry] = roof(f.u), y = side ? ry : -140 + f.v * 150, sl = ((t * 2 + f.p) % 1), yy = side ? y - 4 : y + sl * 34, s = f.s * (side ? 1 : 0.8) * (0.85 + 0.15 * wave(t, 3, f.p)) * (side ? 1 : Math.sin(sl * Math.PI)); return <g key={i}><circle cx={rx} cy={yy} r={Math.max(0, s)} fill={['#fff', '#ffe3f0', '#e0fbf4'][i % 3]} /><path d={`M${rx - s * 0.5} ${yy}A${s * 0.5} ${s * 0.5} 0 0 1 ${rx} ${yy - s * 0.5}`} stroke={['#cfeaf7', '#ffb6d6', '#a8ecd8'][i % 3]} strokeWidth={Math.max(0.5, s * 0.15)} fill="none" strokeLinecap="round" /></g>; })}
        </g>
        {/* berus atas mendatar */}
        <g transform={`translate(960 ${372 + wave(t, 1) * 20})`}><path d={`M-300 ${-240}V0M300 ${-240}V0`} stroke="#8fa8c4" strokeWidth={20} />{N(27, (j) => { const x = -286 + j * 22; return N(7, (i) => { const a = (i / 7) * TAU + t * TAU * 5 + j * 0.34, q = Math.sin(a); return <path key={j + '-' + i} d={`M${x} 0Q${x + 5} ${q * 40} ${x + 9} ${q * 74}`} stroke={['#ffd24a', '#ff9f3c', '#ffe88a'][(i + j) % 3]} strokeWidth={15} strokeLinecap="round" fill="none" />; }); })}<rect x={-324} y={-15} width={648} height={30} rx={15} fill="#5f7fa8" /><rect x={-310} y={-11} width={620} height={8} rx={4} fill="#c3d9ee" /></g>
        {/* semburan */}
        {[[560, 1], [1360, -1]].map(([x, s]) => <g key={x}><rect x={x - 24} y={146} width={48} height={62} rx={12} fill="#1b3f86" /><path d={`M${x - 24} 196h48l-10 26h-28z`} fill="#ffcf4a" />{N(18, (i) => { const u = (t * 7 + i / 18) % 1, a = (0.14 + ((i * 0.37) % 1) * 0.5) * s, d = u * 480; return <path key={i} d={`M${x + Math.sin(a) * d} ${222 + Math.cos(a) * d}l${Math.sin(a) * 34} ${Math.cos(a) * 34}`} stroke={i % 2 ? '#fff' : '#b6ecfb'} strokeWidth={8 - u * 3} strokeLinecap="round" opacity={(1 - u) * 0.9} />; })}</g>)}
        {BB.map((q, i) => { const u = (t * q.k + q.p) % 1, y = 960 - u * (420 + q.y * 380), x = q.x + Math.sin(u * 9 + i) * 30; return <g key={i} opacity={Math.min(1, (1 - u) * 5) * Math.min(1, u * 6)}><circle cx={x} cy={y} r={q.s} fill="#fff" opacity={0.2} /><circle cx={x} cy={y} r={q.s} fill="none" stroke={['#fff', '#ffc3e0', '#c3fff0'][i % 3]} strokeWidth={3.4} /><circle cx={x - q.s * 0.35} cy={y - q.s * 0.35} r={q.s * 0.2} fill="#fff" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
