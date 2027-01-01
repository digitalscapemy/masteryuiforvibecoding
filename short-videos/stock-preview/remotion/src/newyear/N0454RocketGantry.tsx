import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {cl, ez, fr, LG, lerp, row, Svg} from './N0401Kit';

/** Poster 50-an: lengan menara membuka, pencucuhan, roket 2028 naik keluar bingkai; roket baru naik dari bawah platform di akhir kitar. */
const SM = (() => { const r = mulberry32(61); return Array.from({length: 46}, () => [r(), r(), 40 + r() * 90, r()]); })();
export const N0454RocketGantry: React.FC = () => {
  const t = fr(useT() + 0.97), arm = ez(t, 0.06, 0.18) * (1 - ez(t, 0.9, 0.98)), ig = ez(t, 0.2, 0.25) * (1 - ez(t, 0.5, 0.6)), up = cl((t - 0.26) / 0.3), ry = -1500 * up * up, ret = ez(t, 0.7, 0.9), vis = t < 0.57 ? 1 : 0, shake = ig * 3 * wave(t, 50), X = 1250;
  const rocket = (fl: boolean) => <g>{fl && ig > 0 && <g transform={`scale(1 ${0.85 + 0.15 * wave(t, 40)})`}><path d="M-58 0Q-90 190 0 430Q90 190 58 0Z" fill="#f0562a" /><path d="M-40 0Q-56 140 0 310Q56 140 40 0Z" fill="#ffb02e" /><path d="M-20 0Q-26 80 0 180Q26 80 20 0Z" fill="#fff6d6" /></g>}
    <path d="M-60 -20L-150 20V-60L-82 -190ZM60 -20L150 20V-60L82 -190Z" fill="#1f7f86" stroke="#14384a" strokeWidth={7} strokeLinejoin="round" /><path d="M0 -700C70 -620 92 -500 92 -360V-60L62 0H-62L-92 -60V-360C-92 -500 -70 -620 0 -700Z" fill="#f7ecd2" stroke="#14384a" strokeWidth={8} /><path d="M0 -700C70 -620 92 -500 92 -360V-60L62 0H30V-360C30 -500 30 -620 0 -700Z" fill="#dcc79c" /><path d="M0 -700C40 -654 64 -596 78 -530H-78C-64 -596 -40 -654 0 -700Z" fill="#f0562a" stroke="#14384a" strokeWidth={8} /><circle cy={-450} r={38} fill="#8fd3d6" stroke="#14384a" strokeWidth={9} /><path d="M-92 -96H92V-72H-92Z" fill="#f0562a" />
    {[...'2028'].map((c, i) => row('G', c, 0, -372 + i * 66, 44, 46, 0).map((g) => <path key={i} d={g.d} fill="none" stroke="#14384a" strokeWidth={15} />))}<path d="M-50 0L-64 34H64L50 0Z" fill="#14384a" /></g>;
  return (
    <Svg bg="#1f8f95">
      <defs><LG i="sk" s={['#12526a', '#2a9a9c@0.55', '#f4d58a@0.9', '#f7b45a']} /><LG i="gd" s={['#d9743a', '#a34a24']} /></defs>
      <rect width={1920} height={1080} fill="url(#sk)" />{Array.from({length: 40}, (_, i) => { const x = (i * 331) % 1920, y = (i * 151) % 480, s = 4 + (i % 4) * 2.4; return <path key={i} d={`M${x} ${y - s * 2}L${x + s * 0.5} ${y - s * 0.5}L${x + s * 2} ${y}L${x + s * 0.5} ${y + s * 0.5}L${x} ${y + s * 2}L${x - s * 0.5} ${y + s * 0.5}L${x - s * 2} ${y}L${x - s * 0.5} ${y - s * 0.5}Z`} fill="#f7ecd2" opacity={0.5 + 0.45 * wave(t, 3, i * 0.17)} />; })}
      <circle cx={380} cy={260} r={130} fill="#f7ecd2" /><circle cx={340} cy={230} r={26} fill="#dcc79c" /><circle cx={420} cy={310} r={18} fill="#dcc79c" /><path d="M150 330Q380 200 620 190Q420 290 180 350Z" fill="#f0562a" opacity={0.9} />
      <path d="M0 850L220 760L460 830L700 770L960 850L1400 790L1920 850V1080H0Z" fill="#c9683a" /><rect y={880} width={1920} height={200} fill="url(#gd)" />
      <g transform={`translate(${shake} 0)`}>
        {/* menara */}
        <g stroke="#14384a" fill="none"><path d="M1480 900V130M1620 900V130" strokeWidth={18} />{Array.from({length: 11}, (_, i) => <path key={i} d={`M1480 ${200 + i * 70}H1620M1480 ${200 + i * 70}L1620 ${270 + i * 70 > 900 ? 900 : 270 + i * 70}M1620 ${200 + i * 70}L1480 ${270 + i * 70 > 900 ? 900 : 270 + i * 70}`} strokeWidth={7} />)}<path d="M1550 130V60" strokeWidth={9} /></g><circle cx={1550} cy={54} r={14} fill={wave(t, 5) > 0 ? '#ff5a3a' : '#7a2314'} />
        {[300, 470, 640].map((y, i) => <g key={y} transform={`translate(1480 ${y}) rotate(${arm * (68 - i * 4)})`}><path d="M0 -12H-136V12H0Z" fill="#f0562a" stroke="#14384a" strokeWidth={6} /><path d="M-136 -30V30" stroke="#14384a" strokeWidth={12} /></g>)}
        <path d="M1030 900H1470V852H1030Z" fill="#14384a" /><path d="M1050 852H1450V838H1050Z" fill="#f7ecd2" />{[1080, 1160, 1340, 1420].map((x) => <path key={x} d={`M${x} 900V852`} stroke="#f0562a" strokeWidth={10} />)}
        {vis > 0 && <g transform={`translate(${X} ${800 + ry})`}>{rocket(true)}</g>}{ret > 0 && <><clipPath id="up"><rect x={900} y={-100} width={700} height={940} /></clipPath><g clipPath="url(#up)"><g transform={`translate(${X} ${800 + 800 * (1 - ret)})`}>{rocket(false)}</g></g></>}
        {[1100, 1390].map((x) => <path key={x} d={`M${x - 30} 838L${x - 16} 780H${x + 16}L${x + 30} 838Z`} fill="#1f7f86" stroke="#14384a" strokeWidth={5} />)}</g>
      {SM.map(([a, b, s, p], i) => { const st = 0.21 + b * 0.25, u = cl((t - st) / 0.34), d = a > 0.5 ? 1 : -1; if (u <= 0 || u >= 1) return null; return <circle key={i} cx={X + d * (60 + 900 * Math.sqrt(u) * Math.abs(a - 0.5) * 2)} cy={890 - 120 * p * u - 50 * Math.sin(u * 3)} r={s * (0.5 + 1.3 * u)} fill={['#fff6e2', '#f2dcb4', '#e3bf8a'][i % 3]} opacity={Math.min(1, (1 - u) * 2)} />; })}
      {up > 0 && Array.from({length: 24}, (_, i) => { const v = cl((t - 0.29 - i * 0.008) / 0.3), y = 860 - i * 42; return v > 0 && v < 1 && <circle key={i} cx={X + 26 * Math.sin(i * 1.7) * (1 + v)} cy={y} r={(34 + 34 * v)} fill={i % 2 ? '#fff6e2' : '#f2dcb4'} opacity={(1 - v) * 0.95} />; })}{0 * lerp(0, 1, 0) * TAU}
    </Svg>
  );
};
