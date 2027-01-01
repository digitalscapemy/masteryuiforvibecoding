import React from 'react';
import {mulberry32, useT, wave} from '../lib';
import {bounce, cl, ez, fr, LG, lerp, row, Svg} from './N0401Kit';

/** Papercut: 11 papan jatuh bersambung dari tebing 2027 ke 2028, kereta kertas menyeberang, papan ditarik balik. */
const PN = 11, X1 = 700, X2 = 1220, DY = 640;
const edge = (x0: number, x1: number, y: number, a: number, s: number) => { const r = mulberry32(s), n = 9; return Array.from({length: n + 1}, (_, i) => `L${lerp(x0, x1, i / n).toFixed(0)} ${(y + (r() - 0.5) * a).toFixed(0)}`).join(''); };
const mist = (y: number, a: number, k: number) => { let d = `M-960 1080V${y}`; for (let i = 0; i < 12; i++) { const x = -960 + i * 320; d += `Q${x + 80} ${y - a * (i % 2 ? 1 : 0.6) - k} ${x + 160} ${y}T${x + 320} ${y}`; } return d + 'V1080Z'; };
export const N0404CliffBridge: React.FC = () => {
  const t = fr(useT() + 0.4), car = lerp(-160, 1180, ez(t, 0.3, 0.52)) + ez(t, 0.66, 0.84) * 950, on = ez(t, 0.2, 0.28);
  const sag = (x: number) => { const u = cl((x - X1) / (X2 - X1)); return DY + 4 * 46 * u * (1 - u); };
  const P = (o: {c: string; d: string; s?: string}) => <><path d={o.d} fill="#06262c" opacity={0.28} transform="translate(10 14)" /><path d={o.d} fill={o.c} stroke={o.s ?? '#ffffff'} strokeOpacity={0.35} strokeWidth={2.5} /></>;
  return (
    <Svg bg="#f6c98b">
      <defs><LG i="s" s={['#f4a259', '#f9cf92@0.5', '#fdebc8']} /><LG i="l" s={['#1f6f78', '#0d3b45']} /><LG i="r" s={['#f07f3c', '#b8431f']} /></defs>
      <rect width={1920} height={1080} fill="url(#s)" />
      <circle cx={1330} cy={330} r={250} fill="#fff3d6" opacity={0.5} /><P c="#fff6e0" d="M1330 160A170 170 0 1 0 1330.1 160Z" />
      <P c="#f2b27a" d={`M0 560${edge(0, 1920, 500, 160, 3)}V1080H0Z`} /><P c="#d98d63" d={`M0 690${edge(0, 1920, 640, 150, 7)}V1080H0Z`} />
      <g transform={`translate(${-960 * 0 + 640 * fr(t)} 0)`} opacity={0.9}><path d={mist(800, 60, 0)} fill="#fbe4c4" /></g>
      <P c="url(#l)" d={`M-20 1100V${DY}L520 ${DY - 4}L${X1} ${DY}L672 720L690 800L640 900L660 1100Z`} /><P c="#2b8c8f" d={`M-20 ${DY + 26}V${DY}L${X1} ${DY}L684 ${DY + 30}L560 ${DY + 18}L400 ${DY + 36}L210 ${DY + 20}Z`} />
      <P c="url(#r)" d={`M1940 1100V${DY}H${X2}L1246 730L1228 820L1290 930L1262 1100Z`} /><P c="#ffb25e" d={`M1940 ${DY + 24}V${DY}H${X2}L1240 ${DY + 32}L1390 ${DY + 18}L1560 ${DY + 38}L1760 ${DY + 20}Z`} />
      {row('G', '2027', 345, 740, 84, 150, 50).map((g) => <g key={g.i} fill="none"><path d={g.d} stroke="#06262c" strokeWidth={34} /><path d={g.d} stroke="#8cc7c2" strokeWidth={26} transform="translate(4 6)" /></g>)}
      {row('G', '2028', 1590, 740, 84, 150, 50).map((g) => <g key={g.i} fill="none"><path d={g.d} stroke="#5f1a0c" strokeWidth={34} /><path d={g.d} stroke="#fff1cf" strokeWidth={28} transform="translate(4 6)" /></g>)}
      {/* tali + papan */}
      {[-70, 0].map((dy) => <path key={dy} d={`M${X1 - 12} ${DY + dy}Q960 ${DY + 92 + dy} ${X2 + 12} ${DY + dy}`} fill="none" stroke="#5a2d17" strokeWidth={7} />)}
      {[X1 - 14, X2 + 2].map((x) => <rect key={x} x={x} y={DY - 104} width={14} height={110} fill="#5a2d17" />)}
      {Array.from({length: PN}, (_, i) => { const u = cl((t - 0.02 - i * 0.017) / 0.07), z = ez(t, 0.86 + i * 0.006, 0.92 + i * 0.006), x = lerp(X1, X2, (i + 0.5) / PN), y = sag(x) - (1 - bounce(u)) * 760 + z * 560, w = (X2 - X1) / PN - 5, a = (Math.atan2(46 * 4 * (1 - 2 * ((i + 0.5) / PN)), X2 - X1) * 180) / Math.PI; return <g key={i} transform={`translate(${x} ${y}) rotate(${a + (1 - u) * 50 + z * 70})`}><rect x={-w / 2 + 4} y={6} width={w} height={22} fill="#06262c" opacity={0.3} /><rect x={-w / 2} y={-2} width={w} height={22} rx={3} fill={i % 2 ? '#a45a2a' : '#c57a3d'} />{u > 0.99 && z < 0.01 && <path d={`M0 0V-66`} stroke="#5a2d17" strokeWidth={4} />}</g>; })}
      {/* pokok kertas */}
      {[[90, 1.1, '#3fa79d'], [215, 0.8, '#57bdb0'], [1740, 1.2, '#e0562a'], [1860, 0.85, '#f5a13d']].map(([x, s, c], i) => <g key={i} transform={`translate(${x} ${DY}) scale(${s}) rotate(${2 * wave(t, 1, i * 0.3)})`}><rect x={-7} y={-60} width={14} height={62} fill="#4a2716" /><P c={c as string} d="M0 -250L70 -130H38L86 -46H-86L-38 -130H-70Z" /></g>)}
      <g transform={`translate(${car} ${sag(car) - 4}) rotate(${car > X1 && car < X2 ? (Math.atan((4 * 46 * (1 - 2 * ((car - X1) / (X2 - X1)))) / (X2 - X1)) * 180) / Math.PI : 0})`} opacity={on > 0 || car < -100 || car > 2000 ? 1 : 1}>
        <P c="#d7263d" d="M-82 -22V-58Q-82 -70 -66 -70H-48L-26 -106H30L54 -70H72Q84 -66 84 -50V-22Z" /><path d="M-32 -72L-20 -96H2V-72ZM12 -72V-96H25L40 -72Z" fill="#c8f0ee" />
        {[-46, 48].map((x) => <g key={x} transform={`translate(${x} -20) rotate(${car * 2.6})`}><circle r={21} fill="#22191b" /><circle r={10} fill="#f6e7cd" /><path d="M-10 0H10M0 -10V10" stroke="#22191b" strokeWidth={4} /></g>)}
        <g transform="translate(-4 -108)"><rect x={-26} y={-26} width={54} height={28} fill="#2a9d8f" /><path d="M0 -26V2M-26 -12H28" stroke="#fff1cf" strokeWidth={5} /></g>
      </g>
      <g transform={`translate(${-640 * fr(t)} 0)`}><path d={mist(960, 70, 10)} fill="#fff3de" /></g><g transform={`translate(${-900 + 640 * fr(t + 0.3)} 60)`} opacity={0.9}><path d={mist(960, 50, 0)} fill="#ffe2b8" /></g>
    </Svg>
  );
};
