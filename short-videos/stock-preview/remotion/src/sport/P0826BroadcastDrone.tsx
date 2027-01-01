import React from 'react';
import {TAU, useT, wave} from '../lib';
import {arr, Bike, C, G, mod, P2, rnd, S} from './kit1720';

/** HUD siaran: dron mengekori basikal tunggal di lebuh raya tepi tasik. */
export const P0826BroadcastDrone: React.FC = () => {
  const t = useT(), bx = 820 + 70 * wave(t, 1), by = 850, dx = 1330 + 60 * wave(t, 1, 0.2), dy = 300 + 26 * wave(t, 2), HU = '#e8fbff';
  return <S bg="#bfe0e2">
    <defs><G id="s" s={[[0, '#2d8a94'], [0.55, '#9ad1cf'], [1, '#f1eed6']]} /><G id="w" s={[[0, '#7cc4c6'], [1, '#2b7f8c']]} /><G id="b" s={[[0, '#e8fbff', 0.42], [1, '#e8fbff', 0]]} /><G id="m1" s={[[0, '#47868f'], [1, '#8fc4bf']]} /><G id="m2" s={[[0, '#2f7480'], [1, '#73b3ae']]} /></defs>
    <rect width={1920} height={1080} fill="url(#s)" />
    <g transform={`translate(${-mod(t) * 1920} 0)`}>{[0, 1].map((q) => <g key={q} transform={`translate(${q * 1920} 0)`}><path d="M0 560L210 330L330 420L520 210L700 410L880 300L1080 470L1290 250L1470 420L1640 320L1920 560V660H0Z" fill="url(#m1)" /><path d="M520 210L580 276L540 290L510 262L480 290L462 276ZM1290 250L1345 306L1300 322L1280 296L1240 312L1236 306Z" fill="#fff" /><path d="M0 590L170 480L400 560L640 450L900 570L1180 470L1500 570L1740 490L1920 590V680H0Z" fill="url(#m2)" /></g>)}</g>
    <rect y={620} width={1920} height={210} fill="url(#w)" />{rnd(3, 40, (r, i) => <path key={i} d={`M${mod(r() - t * 2) * 2100 - 140} ${636 + (i / 40) * 150}h${40 + r() * 130}`} stroke="#dff6f2" strokeWidth={3 + (i / 40) * 3} strokeLinecap="round" opacity={0.5} />)}
    <rect y={780} width={1920} height={130} fill="#4a5661" /><rect y={780} width={1920} height={8} fill="#eef3f2" /><rect y={898} width={1920} height={6} fill="#eef3f2" />{arr(10, (i) => <rect key={i} x={mod(i * 240 - t * 240 * 20, 2400) - 200} y={822} width={120} height={7} fill="#eef3f2" opacity={0.8} />)}
    <g transform={`translate(${-mod(t * 20) * 160} 0)`}>{arr(14, (i) => <g key={i}><rect x={i * 160} y={728} width={9} height={56} fill="#dfe6e6" /></g>)}</g><path d="M-10 738H1930" stroke="#dfe6e6" strokeWidth={12} /><path d="M-10 742H1930" stroke="#a9b8ba" strokeWidth={3} />
    <ellipse cx={bx} cy={by + 32} rx={210} ry={10} fill="#1f2a31" opacity={0.5} /><Bike x={bx} y={by + 32} s={1.06} a={t * 360 * 15} k={t * 360 * 6} n={14} c={{f: '#ff6b4a', tire: '#182026', rim: '#33414b', seat: '#182026'}} deep={9} />
    <path d={C([[-20, 940], [500, 915], [1100, 935], [1940, 912]]) + 'V1100H-20Z'} fill="#3d7f63" />
    <g transform={`translate(${-mod(t * 4) * 1920} 0)`}>{[0, 1].map((q) => rnd(6, 40, (r, i) => { const h = 34 + r() * 74; return <path key={q + '-' + i} d={`M${q * 1920 + i * 48 + r() * 30} 1090q-${4 + r() * 8} ${-h} ${10 + r() * 20} ${-h * 1.5}q4 ${h * 0.8} 0 ${h * 1.5}z`} fill={i % 2 ? '#2c6650' : '#57a07b'} />; }))}</g>
    {/* pancaran kamera */}
    <path d={`M${dx - 20} ${dy + 66}L${bx - 250} ${by + 40}H${bx + 250}Z`} fill="url(#b)" />
    {/* dron */}
    <g transform={`translate(${dx} ${dy}) rotate(${5 + 3 * wave(t, 1, 0.3)})`}>{[[-180, -14, 1], [180, -14, 1], [-120, -34, 0.72], [120, -34, 0.72]].map(([x, y, k], i) => <g key={i}><path d={`M0 0L${x} ${y}`} stroke="#22313a" strokeWidth={14 * k} strokeLinecap="round" /><rect x={x - 10} y={y - 34} width={20} height={36} rx={6} fill="#22313a" /><ellipse cx={x} cy={y - 36} rx={92 * k} ry={9} fill="#e8fbff" opacity={0.35} /><path d={`M${x - 90 * k * Math.cos(t * TAU * 30 + i)} ${y - 36}H${x + 90 * k * Math.cos(t * TAU * 30 + i)}`} stroke="#22313a" strokeWidth={6} strokeLinecap="round" /></g>)}<path d="M-78 -26Q0 -56 78 -26L64 30Q0 46 -64 30Z" fill="#f5f8f8" /><path d="M-64 30Q0 46 64 30L68 12Q0 30 -70 12Z" fill="#b9c8cb" /><path d="M-56 34L-70 84M56 34L70 84M-96 84H-44M44 84H96" stroke="#22313a" strokeWidth={7} strokeLinecap="round" /><circle cx={0} cy={56} r={24} fill="#22313a" /><circle cx={-6} cy={60} r={12} fill="#4fd1d9" /><circle cx={50} cy={-8} r={7} fill={wave(t, 5) > 0 ? '#ff4d4d' : '#7a2a2a'} /></g>
    {/* HUD */}
    {(() => { const w = 250 + 8 * wave(t, 3), h = 150 + 6 * wave(t, 3), cy = by - 90; return <g stroke={HU} fill="none" strokeWidth={6}>{[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b], i) => <path key={i} d={`M${bx + a * w} ${cy + b * (h - 44)}V${cy + b * h}H${bx + a * (w - 44)}`} />)}<circle cx={bx} cy={cy} r={12} strokeWidth={4} /><path d={`M${bx - 30} ${cy}h14M${bx + 16} ${cy}h14M${bx} ${cy - 30}v14M${bx} ${cy + 16}v14`} strokeWidth={4} /></g>; })()}
    <g stroke={HU} fill="none" strokeWidth={6} opacity={0.9}><path d="M60 130V60H130M1790 60H1860V130M1860 950V1020H1790M130 1020H60V950" /></g><circle cx={110} cy={110} r={13} fill={wave(t, 5) > 0 ? '#ff4d4d' : '#ff4d4d55'} />
    {arr(5, (i) => <rect key={i} x={1740 + i * 20} y={124 - i * 9} width={12} height={12 + i * 9} fill={HU} opacity={i < 3 + 1.5 * (1 + wave(t, 2)) ? 1 : 0.3} />)}
    <g transform="translate(1560 560)">{arr(3, (i) => <g key={i}><rect y={i * 50} width={270} height={14} rx={7} fill="#e8fbff" opacity={0.28} /><rect y={i * 50} width={150 + 90 * wave(t, 1 + i, i * 0.3)} height={14} rx={7} fill={['#ff6b4a', HU, '#ffd166'][i]} /></g>)}</g>
    <path d={'M1560 720' + arr(28, (i) => `L${1560 + i * 10} ${(740 - 26 * Math.sin(i * 0.4 + t * TAU * 2) - 12 * Math.sin(i * 0.9 - t * TAU * 3)).toFixed(1)}`).join('')} stroke={HU} strokeWidth={4} fill="none" />
  </S>;
};
