import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, G, mod, rnd, S} from './kit1720';

/** Pecut akhir: tiga basikal melepasi garisan petak, pagar meluncur laju. */
const LN = rnd(7, 34, (r) => ({y: 560 + r() * 480, x: r(), w: 140 + r() * 420, k: 5 + Math.floor(r() * 5), o: 0.15 + r() * 0.4}));
export const P0804SprintFinish: React.FC = () => {
  const t = useT(), gx = 2400 - mod(t * 2 + 0.35) * 5200, PAN = ['#e63946', '#f1faee', '#1d3557', '#f4a261'];
  return <S bg="#f7ead2">
    <defs><G id="s" s={[[0, '#fbd9a5'], [1, '#fdf3e0']]} /><G id="r" s={[[0, '#4b5563'], [1, '#2b323d']]} /><G id="v" s={[[0, '#1d3557', 0], [1, '#1d3557', 0.55]]} /></defs>
    <rect width={1920} height={620} fill="url(#s)" />
    {/* deretan pokok dan khemah parallax */}
    <g transform={`translate(${-mod(t * 2) * 640} 0)`}>{arr(5, (i) => <g key={i} transform={`translate(${i * 640} 0)`}><path d="M0 470C60 380 160 380 210 440C260 370 380 380 410 460C470 410 590 420 640 470V620H0Z" fill="#e9c79a" /></g>)}</g>
    <g transform={`translate(${-mod(t * 4) * 800} 0)`}>{arr(4, (i) => <g key={i} transform={`translate(${i * 800} 0)`}><path d="M60 520L190 420L320 520V620H60Z" fill="#457b9d" /><path d="M190 420L320 520V620H190Z" fill="#2f5d7c" /><path d="M420 540L520 462L620 540V620H420Z" fill="#e76f51" /><path d="M520 462L620 540V620H520Z" fill="#c4543a" /><path d="M190 420V372" stroke="#1d3557" strokeWidth={6} /><path d={`M190 372q32 ${10 + 6 * wave(t, 8)} 62 8v26q-30 12 -62 0z`} fill="#e63946" /></g>)}</g>
    {/* penghadang */}
    <g transform={`translate(${-mod(t * 9) * 960} 0)`}>{arr(13, (i) => <g key={i} transform={`translate(${i * 240} 600)`}><rect x={6} width={228} height={120} rx={8} fill={PAN[i % 4]} /><rect x={6} y={84} width={228} height={36} fill="#000" opacity={0.14} /><path d={i % 2 ? 'M40 90L90 30H130L80 90ZM120 90L170 30H200L150 90Z' : 'M30 60H210'} stroke={i % 2 ? 'none' : '#f4a261'} strokeWidth={12} fill="#fff" opacity={0.55} /><path d="M20 120L8 142M220 120L232 142" stroke="#8d99ae" strokeWidth={8} /></g>)}</g>
    <rect y={726} width={1920} height={354} fill="url(#r)" /><rect y={726} width={1920} height={8} fill="#f1faee" />
    {/* garisan petak */}
    {[gx].map((x, k) => <g key={k} transform={`translate(${x} 734) skewX(-24)`}>{arr(7, (j) => arr(4, (i) => <rect key={i + '-' + j} x={i * 62} y={j * 50} width={62} height={50} fill={(i + j) % 2 ? '#111722' : '#fff'} />))}</g>)}
    {/* tiang penamat */}
    <g transform={`translate(${gx + 150} 0)`}><rect x={-14} y={150} width={28} height={590} fill="#1d3557" /><path d={`M14 160C90 ${150 + 14 * wave(t, 6)} 160 ${190 + 14 * wave(t, 6, 0.3)} 250 168V318C170 ${340 + 14 * wave(t, 6, 0.3)} 90 ${300 + 14 * wave(t, 6)} 14 312Z`} fill="#e63946" /><path d="M14 212H250" stroke="#fff" strokeWidth={14} opacity={0.7} /><circle cy={142} r={20} fill="#f4a261" /></g>
    {LN.map((l, i) => <rect key={i} x={2300 - mod(l.x + t * l.k) * 2900} y={l.y} width={l.w} height={3.5} rx={2} fill={l.y > 726 ? '#fff' : '#1d3557'} opacity={l.o} />)}
    {[[1130, 878, 1.08, '#2a9d8f', 0.1], [860, 940, 1.22, '#f4a261', 0.45], [1180, 1030, 1.42, '#e63946', 0.75]].map(([x, y, s, f, p], i) => { const bx = (x as number) + 110 * wave(t, 1, p as number) + 30 * wave(t, 3, p as number); return <g key={i}><ellipse cx={bx} cy={(y as number) + 4} rx={260 * (s as number)} ry={11} fill="#0b1019" opacity={0.55} /><Bike x={bx} y={y as number} s={s as number} a={t * 360 * 24} k={t * 360 * 9 + i * 90} rot={-1.4 * Math.abs(wave(t, 9, p as number))} n={10} c={{f: f as string, tire: '#0d1016', rim: '#333b48', seat: '#0d1016'}} deep={12} /><path d={`M${bx - 250 * (s as number)} ${(y as number) - 60}h-190M${bx - 230 * (s as number)} ${(y as number) - 130}h-260M${bx - 250 * (s as number)} ${(y as number) - 200}h-130`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.5} /></g>; })}
  </S>;
};
