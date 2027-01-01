import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, G, L, mod, P2, rnd, S} from './kit1720';

/** Minimal: basikal aero di atas dataran garam cermin. */
const HEX = rnd(3, 150, (r) => r());
export const P0832SaltFlatTrial: React.FC = () => {
  const t = useT(), x = 1180 + 60 * wave(t, 1), bike = <Bike x={x} y={742} s={1.12} kind="aero" disc="#16263a" a={t * 360 * 22} k={t * 360 * 8} n={12} c={{f: '#ffffff', f2: '#ff7f6b', tire: '#16263a', rim: '#16263a', bar: '#16263a', seat: '#ff7f6b'}} />;
  const clouds = <g>{arr(7, (i) => { const cx = mod(i / 7 - t) * 2500 - 300, y = 430 + ((i * 67) % 150), s = 0.5 + (i % 3) * 0.35; return <g key={i} transform={`translate(${cx} ${y}) scale(${s})`} fill="#fff" opacity={0.75}><path d="M-230 30Q-210 -14 -140 -8Q-110 -66 -40 -44Q10 -96 70 -44Q130 -64 150 -6Q220 -10 236 30Z" /></g>; })}<path d={L([[0, 700], [180, 660], [320, 690], [540, 640], [760, 694], [1100, 690], [1380, 655], [1560, 690], [1760, 650], [1920, 690], [1920, 720], [0, 720]], true)} fill="#a9a4cf" opacity={0.55} /></g>;
  const row = (j: number): P2[] => arr(40, (i) => { const y = 735 + j * j * 7.5 + 20 * j, k = (y - 700) / 380; return [960 + (i - 20 + (j % 2) * 0.5 + (HEX[(i * 7 + j * 13) % 150] - 0.5) * 0.5) * 300 * k, y + (HEX[(i * 3 + j) % 150] - 0.5) * 30 * k] as P2; });
  return <S bg="#dff0fa">
    <defs><G id="s" s={[[0, '#7fc0ea'], [0.6, '#cfe7f6'], [1, '#ffe3d3']]} v={[0, 0, 0, 720]} u /><G id="v" s={[[0, '#ffe3d3', 0.25], [0.4, '#e6f3fb', 0.35], [1, '#eef7fc', 0.9]]} /></defs>
    <rect width={1920} height={720} fill="url(#s)" />{clouds}<circle cx={470} cy={330} r={76} fill="#fffaf0" />
    <g transform="translate(0 1440) scale(1 -1)"><rect width={1920} height={720} fill="url(#s)" />{clouds}<circle cx={470 + 3 * wave(t, 4)} cy={330} r={76} fill="#fffaf0" /></g>
    <g transform={`translate(${3 * wave(t, 5)} 1484) scale(1 -1)`} opacity={0.42}>{bike}</g><rect y={720} width={1920} height={360} fill="url(#v)" />
    {/* rekahan garam */}
    <g stroke="#ffffff" strokeWidth={4} fill="none" opacity={0.75}>{arr(6, (j) => { const a = row(j), b = row(j + 1); return <path key={j} d={a.slice(0, 39).map((p, i) => `M${p.join(' ')}L${a[i + 1].join(' ')}M${p.join(' ')}L${b[i + (j % 2)].join(' ')}`).join('')} strokeWidth={2 + j} />; })}</g>
    {arr(26, (i) => { const k = HEX[i], y = 752 + k * 300, s = (y - 700) / 200; return <path key={i} d={`M${2200 - mod(HEX[i + 30] + t * (6 + (i % 3) * 2)) * 2600} ${y}h${120 * s + 60}`} stroke={i % 3 ? '#ffffff' : '#ffb9a8'} strokeWidth={2 + 3 * s} strokeLinecap="round" opacity={0.8} />; })}
    <ellipse cx={x} cy={744} rx={210} ry={7} fill="#7d93ad" opacity={0.5} />{bike}
    {arr(4, (i) => <path key={i} d={`M${x - 250 - i * 26} ${520 + i * 52}h-${150 + 70 * ((i * 2) % 3) + 40 * wave(t, 4, i * 0.3)}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.85} />)}
  </S>;
};
