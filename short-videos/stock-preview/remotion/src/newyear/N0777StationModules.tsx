import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Garis tengah digit bulat, kotak 100×160. */
const DP: Record<number, string> = {2: 'M7 46C7 -16 93 -16 93 44C93 82 48 112 6 160H97', 0: 'M50 0C80 0 94 34 94 80S80 160 50 160S6 126 6 80S20 0 50 0Z', 8: 'M50 74C26 74 13 58 13 37S27 0 50 0S87 16 87 37S74 74 50 74C22 74 6 93 6 117S24 160 50 160S94 141 94 117S78 74 50 74Z'};
const YR = [2, 0, 2, 8];

/** Pelan stesen orbit: modul tersusun jadi 2028, panel berpusing, kapsul berlabuh. */
export const N0777StationModules: React.FC = () => {
  const t = useT();
  const ds = t * 120 * 8, N = [0, 1, 2, 3], X = (n: number) => 270 + n * 372;
  const pn = (x: number, y: number, a: number) => { const c = Math.cos(a), w = 74 * Math.abs(c) + 5; return <g transform={`translate(${x} ${y})`}><path d="M0 -14V14" strokeWidth={6} /><path d={`M${-w} -20H${w}V-96H${-w}ZM${-w} 20H${w}V96H${-w}ZM${-w} -58H${w}M${-w} 58H${w}M${-w / 3} -20V-96M${w / 3} -20V-96M${-w / 3} 20V96M${w / 3} 20V96`} fill="#8fd0ff" fillOpacity={0.12 + 0.2 * Math.abs(c)} /></g>; };
  return (
    <AbsoluteFill style={{background: '#123a74'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="a" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#5a9be0" strokeWidth={1.5} opacity={0.35} /></pattern><pattern id="b" width="200" height="200" patternUnits="userSpaceOnUse"><path d="M200 0H0V200" fill="none" stroke="#8fc4ff" strokeWidth={2.5} opacity={0.4} /></pattern></defs><rect width={W} height={H} fill="#123a74" /><rect width={W} height={H} fill="url(#a)" /><rect width={W} height={H} fill="url(#b)" />
<g fill="none" stroke="#eaf5ff" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round"><path d="M40 40H1880V1040H40Z" strokeWidth={5} /><path d="M58 58H1862V1022H58Z" strokeWidth={2} opacity={0.6} /><path d="M150 540H1770" strokeWidth={22} stroke="#eaf5ff" /><path d="M150 540H1770" strokeWidth={14} stroke="#123a74" /><path d="M150 540H1770" strokeWidth={10} strokeDasharray="4 18" opacity={0.7} />
{N.slice(0, 3).map((n) => <g key={n}>{pn(X(n) + 311, 540, TAU * t + n)}</g>)}{pn(150, 540, TAU * t + 3)}{pn(1772, 540, TAU * t + 4)}
{N.map((n) => <g key={n} transform={`translate(${X(n)} 300) scale(2.5 3)`}><path d={DP[YR[n]]} stroke="#eaf5ff" strokeWidth={31} /><path d={DP[YR[n]]} stroke="#1c569c" strokeWidth={27} /><path d={DP[YR[n]]} stroke="#eaf5ff" strokeWidth={27} strokeDasharray="1.4 22" strokeLinecap="butt" opacity={0.8} /><path d={DP[YR[n]]} stroke="#9fdcff" strokeWidth={9} strokeDasharray="7 15.4" opacity={0.95} strokeDashoffset={-t * 22.4 * 6} /></g>)}
{N.map((n) => { const u = wave(t, 1, n * 0.25) * 0.5 + 0.5, y = n % 2 ? 905 - u * 52 : 180 + u * 52, s = n % 2 ? 1 : -1, x = X(n) + 125; return <g key={'c' + n} transform={`translate(${x} ${y}) scale(1 ${s})`}><path d="M-22 -34L-34 26H34L22 -34Z" fill="#1c569c" /><path d="M-12 -34V-48H12V-34M-34 26V38H34V26" /><circle cy={-4} r={9} />{u < 0.6 && <path d={`M-16 50v${20 + 10 * wave(t, 30)}M0 50v${32 + 10 * wave(t, 30, 0.3)}M16 50v${20 + 10 * wave(t, 30, 0.6)}`} stroke="#ffd27a" />}</g>; })}
<path d="M270 950H1640M270 936v28M1640 936v28" strokeWidth={3} strokeDasharray="0" /><path d="M120 300V800M106 300h28M106 800h28" strokeWidth={3} /><g transform="translate(1745 905)"><circle r={74} /><circle r={56} strokeDasharray="10 12" /><g transform={`rotate(${t * 360})`}><path d="M0 -66L14 0L0 66L-14 0Z" fill="#9fdcff" fillOpacity={0.5} /></g><path d="M-88 0H88M0 -88V88" strokeWidth={2} /></g><ellipse cx={960} cy={540} rx={900} ry={440} strokeWidth={3} strokeDasharray="60 60" strokeDashoffset={-ds} opacity={0.4} /></g>
      </svg>
    </AbsoluteFill>
  );
};
