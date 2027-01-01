import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, C, G, mod, P2, S, win} from './kit1720';

/** Panggung teater kertas: tiga basikal atas podium yang naik, lampu sorot bersilang. */
export const P0909BikePodium: React.FC = () => {
  const t = mod(useT() + 0.4), up = (d: number) => win(t, 0.06 + d, 0.24 + d, 0.8, 0.96), SH = 'translate(12 16)', CX = 960;
  const PD: [number, number, number, string, string][] = [[CX - 430, 190, 0.04, '#8f63c9', '#dfe3ef'], [CX, 300, 0.1, '#a777e3', '#ffc93c'], [CX + 430, 130, 0, '#7a50b3', '#e08a4a']];
  return <S bg="#2a1550">
    <defs><G id="b" r s={[[0, '#6a3fb0'], [1, '#2a1550']]} v={[0.5, 0.6, 0.7]} /><G id="l" s={[[0, '#ffe9a8', 0.6], [1, '#ffe9a8', 0]]} /></defs>
    <rect width={1920} height={1080} fill="url(#b)" />
    {arr(24, (i) => <path key={i} d="M0 0L-60 -1200H60Z" fill="#8458cc" opacity={0.35} transform={`translate(960 760) rotate(${i * 15 + t * 30})`} />)}
    {arr(36, (i) => { const x = 120 + ((i * 431) % 1680), y = 120 + ((i * 197) % 520), s = 0.5 + ((i * 7) % 5) * 0.14; return <path key={i} d="M0 -24L7 -7L24 0L7 7L0 24L-7 7L-24 0L-7 -7Z" fill="#ffd866" transform={`translate(${x} ${y}) scale(${s * (0.75 + 0.35 * wave(t, 2, i * 0.13))}) rotate(${i * 20})`} />; })}
    {[[300, 0], [1620, 0.5], [960, 0.25]].map(([x, p], i) => { const a = (i === 2 ? 9 : 20) * wave(t, 1, p) + (i === 0 ? -26 : i === 1 ? 26 : 0); return <g key={i} transform={`translate(${x} 60) rotate(${a})`}><path d="M-26 20H26L210 1000H-210Z" fill="url(#l)" /><path d="M-40 -40H40L54 34H-54Z" fill="#1a0c36" /></g>; })}
    {/* pentas */}
    <path d="M-20 900C500 870 1420 870 1940 900V1100H-20Z" fill="#12082a" opacity={0.5} transform="translate(0 -14)" /><path d="M-20 900C500 870 1420 870 1940 900V1100H-20Z" fill="#3d2373" /><path d="M-20 980C500 954 1420 954 1940 980V1100H-20Z" fill="#ffc93c" /><path d="M-20 1006C500 980 1420 980 1940 1006V1100H-20Z" fill="#2a1550" />{arr(20, (i) => <circle key={i} cx={40 + i * 98} cy={1040 - 20 * Math.sin((i / 19) * 3.14)} r={13} fill={mod(i / 4 + t * 4) < 0.5 ? '#fff3c4' : '#c9921a'} />)}
    {PD.map(([x, h, d, c, m], i) => { const k = up(d), H1 = 40 + h * k, y = 912 - H1, w = 196; return <g key={i}><path d={`M${x - w} ${y}H${x + w}V925H${x - w}Z`} fill="#12082a" opacity={0.4} transform={SH} /><path d={`M${x - w} ${y}H${x + w}V925H${x - w}Z`} fill={c} /><path d={`M${x + w - 50} ${y}H${x + w}V925H${x + w - 50}Z`} fill="#12082a" opacity={0.18} /><path d={`M${x - w - 16} ${y - 22}H${x + w + 16}V${y + 10}H${x - w - 16}Z`} fill={m} /><path d={`M${x - w - 16} ${y - 22}H${x + w + 16}V${y - 14}H${x - w - 16}Z`} fill="#fff" opacity={0.5} />
      {k > 0.2 && <g transform={`translate(${x} ${y + 30 + H1 * 0.42}) scale(${0.45 + 0.55 * k})`} opacity={k}>{i === 1 ? <path d="M0 -58L17 -19L58 -16L26 11L37 52L0 29L-37 52L-26 11L-58 -16L-17 -19Z" fill={m} /> : <><circle r={38} fill="none" stroke={m} strokeWidth={13} />{arr(6, (j) => <path key={j} d="M0 0V-34" stroke={m} strokeWidth={6} transform={`rotate(${j * 60})`} />)}</>}</g>}
      <g transform="translate(9 11)" opacity={0.35}><Bike x={x} y={y - 24} s={1.02} a={360 * t} k={30} n={12} c={{f: '#12082a', tire: '#12082a', rim: '#12082a', sp: '#12082a', seat: '#12082a', bar: '#12082a', metal: '#12082a'}} /></g><Bike x={x} y={y - 24} s={1.02} a={360 * t} k={30} n={12} deep={8} c={{f: m, tire: '#12082a', rim: '#fff', sp: '#fff', seat: '#12082a', bar: '#fff', metal: '#fff'}} /></g>; })}
    {/* tirai kertas */}
    {[-1, 1].map((s) => <g key={s} transform={`translate(960 0) scale(${s} 1)`}>{arr(4, (i) => { const x = 700 + i * 74 + 8 * wave(t, 1, i * 0.15); return <g key={i}><path d={C([[x + 60, -20], [x + 20, 300], [x - 10 + i * 10, 620], [x + 40, 940], [x + 10, 1100]] as P2[]) + 'L1000 1100V-20Z'} fill="#12082a" opacity={0.35} transform="translate(-14 8)" /><path d={C([[x + 60, -20], [x + 20, 300], [x - 10 + i * 10, 620], [x + 40, 940], [x + 10, 1100]] as P2[]) + 'L1000 1100V-20Z'} fill={['#e0457b', '#c93468', '#ad2557', '#8f1a47'][i]} /></g>; })}</g>)}
    {arr(9, (i) => <g key={i}><path d={`M${i * 240 - 120} -20H${i * 240 + 124}Q${i * 240 + 110} 116 ${i * 240} 128Q${i * 240 - 110} 116 ${i * 240 - 120} -20Z`} fill="#12082a" opacity={0.35} transform="translate(0 12)" /><path d={`M${i * 240 - 120} -20H${i * 240 + 124}Q${i * 240 + 110} 116 ${i * 240} 128Q${i * 240 - 110} 116 ${i * 240 - 120} -20Z`} fill={i % 2 ? '#c93468' : '#e0457b'} /><path d={`M${i * 240 - 108} 52Q${i * 240} 132 ${i * 240 + 108} 52`} stroke="#ffc93c" strokeWidth={9} fill="none" /></g>)}
  </S>;
};
