import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, G, L, mod, rnd, S, sh} from './kit1720';

/** Pop-up kertas: lorong kota batu berlapis, basikal melintas di bawah gerbang. */
const LAY = [0, 1, 2, 3].map((j) => ({x: 300 - j * 92, top: 210 - j * 66, c: ['#e9b384', '#d98e63', '#c1694a', '#8f4636'][j], c2: ['#f2cfa4', '#e6ab80', '#d98460', '#a9573f'][j]}));
export const P0831MedievalAlley: React.FC = () => {
  const t = useT();
  const side = (j: number, s: number) => { const l = LAY[j], m = (x: number) => 960 + s * x, w0 = 250 + j * 125, sx = s * 5 * wave(t, 1, j * 0.15); return <g key={j + '-' + s} transform={`translate(${sx} 0)`}>
    <path d={L([[m(w0), 1100], [m(w0), l.top + 90], [m(w0 + 60), l.top + 90], [m(w0 + 130), l.top + 10], [m(w0 + 210), l.top + 90], [m(1000), l.top + 90], [m(1000), 1100]], true)} fill="#4a2018" opacity={0.28} transform={`translate(${-s * 14} 14)`} />
    <path d={L([[m(w0), 1100], [m(w0), l.top + 90], [m(1000), l.top + 90], [m(1000), 1100]], true)} fill={l.c} /><path d={L([[m(w0 - 22), l.top + 96], [m(w0 + 120), l.top - 30], [m(w0 + 262), l.top + 96]], true)} fill={sh(l.c, -0.28)} /><path d={L([[m(w0 - 22), l.top + 96], [m(w0 + 120), l.top - 30], [m(w0 + 120), l.top + 96]], true)} fill={sh(l.c, -0.16)} />
    {arr(3, (r) => { const y = l.top + 150 + r * (150 + j * 14), x = w0 + 30; return <g key={r}><path d={`M${m(x)} ${y + 86}V${y + 26}Q${m(x + 30 + j * 4)} ${y - 16} ${m(x + 60 + j * 8)} ${y + 26}V${y + 86}Z`} fill={mod(r + j, 2) ? '#5b2c25' : '#ffe2a0'} /><path d={`M${m(x - 14)} ${y + 88}H${m(x + 74 + j * 8)}V${y + 104}H${m(x - 14)}Z`} fill="#6b9a5b" />{arr(6, (k) => <circle key={k} cx={m(x - 6 + k * (15 + j))} cy={y + 88 + 3 * wave(t, 2, k * 0.2 + r * 0.1)} r={9} fill={k % 2 ? '#e8505b' : '#7fb069'} />)}</g>; })}
    {arr(9, (k) => <path key={k} d={`M${m(w0 + 20 + (k % 3) * 46)} ${l.top + 128 + k * 74}h${s * 26}`} stroke={l.c2} strokeWidth={9} strokeLinecap="round" opacity={0.6} />)}
  </g>; };
  const arch = (j: number, y: number, w: number, c: string) => <g><path d={`M${960 - w} ${y - 60}H${960 + w}V${y + 170}H${960 + w * 0.72}C${960 + w * 0.66} ${y + 20} ${960 - w * 0.66} ${y + 20} ${960 - w * 0.72} ${y + 170}H${960 - w}Z`} fill="#4a2018" opacity={0.28} transform="translate(0 18)" /><path d={`M${960 - w} ${y - 60}H${960 + w}V${y + 170}H${960 + w * 0.72}C${960 + w * 0.66} ${y + 20} ${960 - w * 0.66} ${y + 20} ${960 - w * 0.72} ${y + 170}H${960 - w}Z`} fill={c} />{arr(9, (i) => <rect key={i} x={960 - w + 6 + i * ((2 * w - 30) / 8.6)} y={y - 90} width={w / 8} height={34} fill={c} />)}</g>;
  const bunt = (y: number, w: number, sag: number, ph: number) => <g>{arr(11, (i) => { const k = i / 10, x = 960 - w + 2 * w * k, yy = y + sag * 4 * k * (1 - k), q = 8 * wave(t, 3, ph + i * 0.09); return <path key={i} d={`M${x - 20} ${yy}H${x + 20}L${x + q} ${yy + 52}Z`} fill={['#2f7f79', '#f4c95d', '#fff3df', '#e8505b'][i % 4]} />; })}<path d={`M${960 - w} ${y}Q960 ${y + sag * 2} ${960 + w} ${y}`} stroke="#5b2c25" strokeWidth={4} fill="none" /></g>;
  return <S bg="#bfe3dc">
    <defs><G id="s" s={[[0, '#8ecdd0'], [1, '#fbeecb']]} /><G id="g" s={[[0, '#efd3a2'], [1, '#c99a68']]} /></defs>
    <rect width={1920} height={1080} fill="url(#s)" /><circle cx={960} cy={330} r={120} fill="#fff6d9" />
    <path d="M890 700V330L960 210L1030 330V700Z" fill="#d9a273" /><path d="M960 210L1030 330V700H960Z" fill="#c08357" /><circle cx={960} cy={390} r={30} fill="#fff3df" /><path d={`M960 390L${960 + 20 * Math.cos(t * 6.2832)} ${390 + 20 * Math.sin(t * 6.2832)}M960 390V372`} stroke="#5b2c25" strokeWidth={5} strokeLinecap="round" />
    <path d="M700 620H1220L1700 1100H220Z" fill="url(#g)" />
    {side(0, 1)}{side(0, -1)}{arch(0, 480, 270, '#dca06f')}{bunt(330, 250, 50, 0)}{side(1, 1)}{side(1, -1)}
    {rnd(4, 90, (r, i) => { const k = (i / 90) ** 1.4, y = 650 + k * 440, w = 260 + k * 620; return <ellipse key={i} cx={960 + (r() - 0.5) * 2 * w} cy={y} rx={14 + k * 34} ry={4 + k * 9} fill={i % 2 ? '#d9b27d' : '#b98957'} opacity={0.6} />; })}
    {arr(3, (i) => { const x = 420 + mod(i / 3 + t * 2) * 1080; return <g key={i}><ellipse cx={x} cy={742} rx={90} ry={7} fill="#4a2018" opacity={0.35} /><Bike x={x} y={740} s={0.5} a={t * 360 * 14} k={t * 360 * 5 + i * 60} n={10} c={{f: ['#2f7f79', '#fff3df', '#e8505b'][i], tire: '#3b1d18', rim: '#fff3df'}} /></g>; })}
    {side(2, 1)}{side(2, -1)}{bunt(210, 510, 90, 0.4)}
    {arr(3, (i) => { const q = mod(i / 3 + t), x = 2120 - q * 2320; return <g key={i}><ellipse cx={x} cy={992} rx={200} ry={12} fill="#4a2018" opacity={0.4} /><Bike x={x} y={988} s={1.04} flip a={q * 360 * 4} k={q * 360 * 2 + i * 60} n={14} kind={i === 1 ? 'city' : 'road'} c={{f: ['#e8505b', '#2f7f79', '#f4c95d'][i], tire: '#3b1d18', rim: '#fff3df', seat: '#6b3a2b', bar: '#6b3a2b'}} deep={8} /></g>; })}
    {side(3, 1)}{side(3, -1)}
  </S>;
};
