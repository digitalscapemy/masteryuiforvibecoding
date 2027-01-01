import React from 'react';
import {TAU, useT, wave} from '../lib';
import {cl, dig, ez, fr, LG, lerp, RG, row, Svg} from './N0401Kit';

/** Poster 2028 dengan 9 tab koyak (3, 2, 1 berulang tiga warna): tab tercabut bergilir dan diterbangkan angin; kemudian poster bertukar helaian baru dari atas. */
export const N0488TearTabs: React.FC = () => {
  const t = fr(useT() + 0.52), X = 520, Y = 110, W0 = 880, H0 = 640, N = 9, ord = [4, 1, 7, 0, 5, 3, 8, 2, 6], nw = ez(t, 0.86, 0.98);
  const tab = (i: number, k: string, tr = '') => <g key={k} transform={tr}><rect x={2} width={W0 / N - 4} height={210} fill="#ffd93a" /><path d={dig('G', '321'[i % 3], 30, 58, 36, 72)} fill="none" stroke="#1b1a1c" strokeWidth={15} /><path d="M34 176h30" stroke="#1b1a1c" strokeWidth={8} /></g>;
  const poster = (k: string, tabs: boolean) => <g key={k}><path d={`M${X} ${Y}H${X + W0}V${Y + H0}H${X}Z`} fill="#ffd93a" /><path d={`M${X + 26} ${Y + 26}H${X + W0 - 26}V${Y + H0 - 26}H${X + 26}Z`} fill="none" stroke="#1b1a1c" strokeWidth={12} />{row('O', '2028', X + W0 / 2, Y + 150, 128, 300, 60).map((g) => <path key={g.i} d={g.d} fill="none" stroke="#1b1a1c" strokeWidth={54} />)}<path d={`M${X + 70} ${Y + 84}H${X + W0 - 70}M${X + 70} ${Y + 530}H${X + W0 - 70}M${X + 200} ${Y + 568}H${X + W0 - 200}`} stroke="#1b1a1c" strokeWidth={16} />{tabs && Array.from({length: N}, (_, i) => tab(i, `s${i}`, `translate(${X + (i * W0) / N} ${Y + H0})`))}<path d={`M${X} ${Y + H0}H${X + W0}`} stroke="#b38f10" strokeWidth={3} strokeDasharray="10 8" /></g>;
  return (
    <Svg bg="#9aa0a3">
      <defs><LG i="wl" s={['#c4c9cb', '#8f9598']} v={[0, 0, 1, 1]} /><RG i="lt" s={['#ffffff/0.35', '#ffffff/0@0.7', '#22282b/0.35']} c={[0.4, 0.3, 0.85]} /><clipPath id="nw"><rect x={X - 20} y={Y - 10} width={W0 + 40} height={(H0 + 240) * nw} /></clipPath></defs>
      <rect width={1920} height={1080} fill="url(#wl)" />{Array.from({length: 150}, (_, i) => <circle key={i} cx={(i * 577) % 1920} cy={(i * 331) % 1080} r={2 + (i % 5) * 1.8} fill={i % 2 ? '#6f7578' : '#d9dddf'} opacity={0.35} />)}<path d="M0 420Q600 410 960 424T1920 416M1540 0Q1530 500 1546 1080M260 0Q272 500 258 1080" stroke="#6f7578" strokeWidth={4} fill="none" opacity={0.5} /><rect width={1920} height={1080} fill="url(#lt)" />
      <g opacity={0.7}><path d="M90 200L330 180L350 470L110 490Z" fill="#d8d3c6" /><path d="M120 240L300 226M124 290L306 276M128 340L240 332" stroke="#8a8577" strokeWidth={12} /><path d="M1560 560L1800 590L1770 880L1540 850Z" fill="#c8dce2" /><circle cx={1664} cy={710} r={64} fill="#8fb4c0" /></g>
      <g transform={`rotate(${-1.5 + 0.25 * wave(t, 2)} ${X + W0 / 2} ${Y})`}><rect x={X + 12} y={Y + 16} width={W0} height={H0} fill="#22282b" opacity={0.35} />{poster('a', false)}
        {Array.from({length: N}, (_, i) => { const d = ord.indexOf(i), a = 0.03 + d * 0.072, u = cl((t - a) / 0.4), x0 = X + (i * W0) / N, lift = ez(t, a - 0.03, a), fl = 5 * wave(t, 4, i * 0.17) * (1 - u); if (u >= 1) return null; if (u === 0) return <g key={i} transform={`translate(${x0} ${Y + H0}) rotate(${fl * 0.4}) skewX(${fl + lift * 12}) scale(1 ${1 - 0.06 * lift})`}>{tab(i, 't')}</g>; const px = x0 + 1300 * u * u + 800 * u, py = Y + H0 - 260 * Math.sin(u * 3.4) + 90 * Math.sin(u * 12 + i) - 180 * u, r = 620 * u + 40 * Math.sin(u * 9); return <g key={i} transform={`translate(${px + 48} ${py + 105}) rotate(${r}) scale(${(0.25 + 0.75 * Math.abs(Math.cos(u * 11 + i))).toFixed(3)} 1) translate(-48 -105)`}><rect x={2} y={8} width={W0 / N - 4} height={210} fill="#22282b" opacity={0.15} />{tab(i, 't')}</g>; })}
        {nw > 0 && <g clipPath="url(#nw)">{poster('b', true)}<rect x={X - 10} y={Y + (H0 + 240) * nw - 44} width={W0 + 20} height={34} fill="#fff6c4" opacity={nw < 1 ? 0.9 : 0} /></g>}
        {[[X + 20, Y + 14, -24], [X + W0 - 20, Y + 14, 24]].map(([x, y, r], i) => <rect key={i} x={x - 70} y={y - 22} width={140} height={44} fill="#e9e4d4" opacity={0.85} transform={`rotate(${r} ${x} ${y})`} />)}</g>
      {Array.from({length: 7}, (_, i) => { const u = fr(t * 2 + i / 7); return <path key={i} d={`M${lerp(-200, 2100, u)} ${180 + i * 130}q60 ${-20 + 8 * i} 130 0t120 -4`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.4 * Math.sin(Math.PI * u)} />; })}{0 * TAU}
    </Svg>
  );
};
