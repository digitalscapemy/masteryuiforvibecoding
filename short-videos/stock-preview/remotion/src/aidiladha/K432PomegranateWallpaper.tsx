import React from 'react';
import {f1, H, Lg, mulberry32, pol, Svg, TAU, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Kertas dinding 60-an: belahan delima berputar pada tangkai berselang arah, biji berkelip mengikut giliran. */
const C = {mus: '#e0a526', red: '#b8322a', dk: '#6d1a1e', ol: '#5f6b2c', cr: '#f8ecd0'};
const Pom: React.FC<{t: number; i: number}> = ({t, i}) => {
  const rot = (i % 2 ? 1 : -1) * t * 60;
  return (
    <g>
      <path d="M0 -118L-26 -154L-8 -146L0 -166L8 -146L26 -154Z" fill={C.red} /><circle r={122} fill={C.red} /><circle r={104} fill={C.cr} />
      <g transform={`rotate(${f1(rot)})`}>{times(6, (k) => <g key={k} transform={`rotate(${k * 60})`}><path d="M0 -20C-44 -38 -50 -82 -26 -94Q0 -104 26 -94C50 -82 44 -38 0 -20Z" fill="#e7644f" />{[[0, -78], [-20, -70], [20, -70], [-10, -52], [10, -52], [0, -34]].map(([x, y], n) => <path key={n} transform={`translate(${x} ${y}) scale(${f1((0.82 + 0.3 * wave(t, 2, n * 0.13 + i * 0.21)) * 100) / 100})`} d="M0 -10C8 -4 8 8 0 11C-8 8 -8 -4 0 -10Z" fill={n % 2 ? C.dk : C.red} />)}</g>)}</g>
      <circle r={14} fill={C.mus} />
    </g>
  );
};
export const K432PomegranateWallpaper: React.FC = () => {
  const t = useT(), r = mulberry32(4), P: [number, number, number][] = [];
  for (let c = 0; c < 6; c++) for (let j = 0; j < 4; j++) P.push([60 + c * 360, (c % 2 ? -30 : 150) + j * 360 - 130, c * 3 + j]);
  return (
    <Svg bg={C.mus}>
      <defs><Lg id="lt" x2={1} s={[[0, '#fff3cf', 0.34], [0.5, '#fff3cf', 0], [1, '#4a2408', 0.26]]} /><Lg id="wd" s={[[0, '#7a4322'], [1, '#4a2411']]} /></defs>
      {/* tangkai menegak */}
      {times(6, (c) => { const x = 60 + c * 360; return <g key={c}><path d={`M${x} -20` + times(7, (k) => `q${(k % 2 ? 1 : -1) * 34} 90 0 180`).join('')} stroke={C.ol} strokeWidth={13} fill="none" /></g>; })}
      {P.map(([x, y, n]) => { const s = 6 * wave(t, 1, n * 0.13); return <g key={`l${n}`}>{[-1, 1].map((z) => <g key={z} transform={`translate(${x} ${y + 172}) rotate(${f1(z * 52 + s * z)})`}><path d="M0 0C-52 -40 -52 -118 0 -168C52 -118 52 -40 0 0Z" fill={C.ol} /><path d="M0 -16V-140M0 -50l-20 -22M0 -50l20 -22M0 -84l-18 -20M0 -84l18 -20" stroke={C.mus} strokeWidth={6} strokeLinecap="round" fill="none" /></g>)}</g>; })}
      {P.map(([x, y, n]) => <g key={n} transform={`translate(${x} ${y})`}><Pom t={t} i={n} /></g>)}
      {times(6, (c) => times(4, (j) => <g key={`${c}${j}`} transform={`translate(${240 + c * 360} ${60 + j * 360 - (c % 2 ? 0 : 180) + 60}) rotate(${f1((c + j) % 2 ? t * 90 : -t * 90)})`}>{times(8, (k) => { const [x, y] = pol(30, (k / 8) * TAU); return <circle key={k} cx={f1(x)} cy={f1(y)} r={k % 2 ? 6 : 9} fill={C.cr} />; })}<circle r={13} fill={C.red} /></g>))}
      {/* panel kayu bawah: ruang teks */}
      <rect y={806} width={W} height={274} fill="url(#wd)" /><rect y={794} width={W} height={18} fill="#8f5630" /><rect y={794} width={W} height={5} fill="#d99a5f" />
      {times(9, (i) => <g key={i}><rect x={i * 226 - 30} y={840} width={202} height={260} rx={10} fill="none" stroke="#2f1409" strokeOpacity={0.55} strokeWidth={5} /><rect x={i * 226 - 27} y={843} width={202} height={260} rx={10} fill="none" stroke="#a8683c" strokeOpacity={0.5} strokeWidth={2.4} /></g>)}
      <path d={times(500, () => `M${f1(r() * W)} ${f1(r() * 790)}h.1`).join('')} stroke="#6d3a0c" strokeOpacity={0.24} strokeWidth={3} strokeLinecap="round" />
      <rect width={W} height={H} fill="url(#lt)" /><Vig c="#3a1505" o={0.36} />
    </Svg>
  );
};
