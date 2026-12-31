import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const r = mulberry32(163), N = 34;
const P = Array.from({length: N}, (_, i) => ({x: 460 + r() * 1150, y: 90 + r() * 660, w: 300 + r() * 180, h: 200 + r() * 90, p: i / N, k: Math.floor(r() * 5), c: Math.floor(r() * 4)}));
const TB = [['#1f3fa8', '#3f7fe0'], ['#a81f6a', '#ec5aa8'], ['#1c7f78', '#3fc9bb'], ['#7a3fc4', '#b07af0']], IN = '#22242e', G = '#c9ccd6';
const bev = (x: number, y: number, w: number, h: number, f: string, inn?: boolean) => <g><rect x={x} y={y} width={w} height={h} fill={f} /><path d={`M${x} ${y + h}V${y}H${x + w}`} stroke={inn ? '#7d818f' : '#fff'} strokeWidth={5} fill="none" /><path d={`M${x + w} ${y}V${y + h}H${x}`} stroke={inn ? '#fff' : '#5d6170'} strokeWidth={5} fill="none" /></g>;
const icon = (k: number) => [<g key={0}><path d="M0 -44L48 40H-48Z" fill="#ffd21f" stroke={IN} strokeWidth={6} strokeLinejoin="round" /><path d="M6 -16L-14 14H-1L-6 30L15 4H2Z" fill={IN} /></g>, <g key={1}><circle r={42} fill="#e8303a" stroke={IN} strokeWidth={6} /><path d="M-17 -17L17 17M17 -17L-17 17" stroke="#fff" strokeWidth={11} strokeLinecap="round" /></g>, <g key={2}><rect x={-40} y={-20} width={80} height={58} fill="#ec5aa8" stroke={IN} strokeWidth={6} /><rect x={-46} y={-34} width={92} height={22} fill="#ff9fd0" stroke={IN} strokeWidth={6} /><path d="M0 -34V38M0 -34C-34 -64 -34 -30 0 -34C34 -64 34 -30 0 -34" stroke="#ffd21f" strokeWidth={8} fill="none" /></g>, <g key={3} stroke={IN} strokeWidth={6}><ellipse cy={6} rx={26} ry={34} fill="#3fc95a" /><circle cy={-30} r={16} fill="#3fc95a" /><path d="M-26 -6L-48 -18M26 -6L48 -18M-26 10H-50M26 10H50M-22 26L-44 40M22 26L44 40M0 -20V38" fill="none" strokeLinecap="round" /></g>, <g key={4}><path d="M0 -46L12 -14L46 -14L18 7L29 42L0 21L-29 42L-18 7L-46 -14L-12 -14Z" fill="#ffd21f" stroke={IN} strokeWidth={6} strokeLinejoin="round" /></g>][k];
/** Tetingkap pop-up adware gaya komputer lama membiak bertindan, setiap satu muncul melantun dan hilang; kursor lari. */
export const Y063PopupSwarm: React.FC = () => {
  const t = useT(), LIFE = 0.72;
  const L = P.map((p) => ({...p, u: (((t - p.p) % 1) + 1) % 1})).filter((p) => p.u < LIFE).sort((a, b) => b.u - a.u);
  const cx = 820 + 420 * wave(t, 1) + 130 * wave(t, 3, 0.2), cy = 520 + 260 * wave(t, 2, 0.1);
  return (
    <AbsoluteFill style={{background: '#128a86'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} shapeRendering="geometricPrecision">
        <defs>{TB.map((c, i) => <linearGradient key={i} id={`t${i}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient>)}<pattern id="px" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#0f7f7b" /><rect x="8" y="8" width="8" height="8" fill="#0f7f7b" /></pattern><pattern id="sc" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="2" fill="#000" opacity="0.07" /></pattern></defs>
        <rect width={W} height={H} fill="#168f8a" /><rect width={W} height={H} fill="url(#px)" />
        {/* ikon desktop */}
        {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(110 ${110 + i * 170})`}>{i % 2 ? <><path d="M-46 -34H-12L0 -20H46V38H-46Z" fill="#ffd21f" stroke={IN} strokeWidth={5} strokeLinejoin="round" /><rect x={-46} y={-8} width={92} height={46} fill="#ffe57a" stroke={IN} strokeWidth={5} /></> : <><rect x={-42} y={-40} width={84} height={60} fill={G} stroke={IN} strokeWidth={5} /><rect x={-31} y={-30} width={62} height={40} fill="#1f3fa8" /><rect x={-50} y={22} width={100} height={20} fill={G} stroke={IN} strokeWidth={5} /></>}<rect x={-38} y={56} width={76} height={13} fill="#fff" opacity={0.75} /></g>)}
        {L.map((p, n) => {
          const o = p.u / 0.035, k = o < 1 ? 1 + 2.7 * (o - 1) ** 3 + 1.7 * (o - 1) ** 2 : p.u > LIFE - 0.03 ? Math.max(0.01, (LIFE - p.u) / 0.03) : 1, sh = p.u < 0.12 ? wave(t, 60) * 3 * (1 - p.u / 0.12) : 0;
          return (
            <g key={p.p} transform={`translate(${p.x + p.w / 2 + sh} ${p.y + p.h / 2}) scale(${Math.max(0.01, k)}) translate(${-p.w / 2} ${-p.h / 2})`}>
              <rect x={12} y={14} width={p.w} height={p.h} fill="#06302e" opacity={0.38} />{bev(0, 0, p.w, p.h, G)}
              <rect x={9} y={9} width={p.w - 18} height={38} fill={n > L.length - 4 ? `url(#t${p.c})` : `url(#t${p.c})`} /><rect x={20} y={22} width={p.w * 0.36} height={11} fill="#fff" opacity={0.85} />{bev(p.w - 46, 13, 30, 30, G)}<path d={`M${p.w - 38} 21l14 14M${p.w - 24} 21l-14 14`} stroke={IN} strokeWidth={5} />
              <g transform={`translate(74 ${p.h / 2 + 8}) rotate(${wave(t, 6, p.p) * 7})`}>{icon(p.k)}</g>
              {[0, 1, 2].map((i) => <rect key={i} x={142} y={p.h / 2 - 34 + i * 26} width={(p.w - 170) * [1, 0.8, 0.55][i]} height={12} fill="#565a6b" opacity={0.75} />)}
              {bev(p.w - 126, p.h - 56, 104, 38, wave(t, 8, p.p) > 0 ? '#ffd21f' : G)}<rect x={p.w - 104} y={p.h - 42} width={60} height={10} fill={IN} opacity={0.75} />
            </g>
          );
        })}
        {bev(0, 1012, W, 72, G)}{bev(14, 1024, 170, 46, G)}<g transform="translate(46 1047)"><path d="M0 -17L15 -8V8L0 17L-15 8V-8Z" fill="#ec5aa8" stroke={IN} strokeWidth={4} strokeLinejoin="round" /></g><rect x={78} y={1042} width={80} height={12} fill={IN} opacity={0.8} />
        {Array.from({length: 9}, (_, i) => <g key={i}>{bev(210 + i * 160, 1024, 148, 46, i % 3 ? G : '#e4e6ee', i % 3 === 0)}<rect x={232 + i * 160} y={1041} width={90} height={12} fill="#565a6b" opacity={0.7} /></g>)}
        <g transform={`translate(${cx} ${cy})`}><path d="M0 0V74L18 58L31 88L46 81L33 52H58Z" fill="#06302e" opacity={0.4} transform="translate(8 10)" /><path d="M0 0V74L18 58L31 88L46 81L33 52H58Z" fill="#fff" stroke={IN} strokeWidth={6} strokeLinejoin="round" /></g>
        <rect width={W} height={H} fill="url(#sc)" />
      </svg>
    </AbsoluteFill>
  );
};
