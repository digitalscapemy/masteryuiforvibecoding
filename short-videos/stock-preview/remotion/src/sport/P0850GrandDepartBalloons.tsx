import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, C, G, mod, P2, rnd, S} from './kit1720';

/** Kertas pastel vintaj: belon udara panas naik di atas litar mula basikal pada waktu pagi. */
const PAL = [['#e9a6a1', '#f7e6cf'], ['#9cc3c0', '#f7e6cf'], ['#f0c987', '#c98b8b'], ['#b7a8cc', '#f4dcc2'], ['#8fb7d6', '#f0c987']];
const Bal: React.FC<{i: number; x: number; y: number; s: number; r: number; b: number}> = ({i, x, y, s, r, b}) => { const [a, c] = PAL[i % 5]; return <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}><path d="M0 -150C92 -150 142 -84 130 -8C120 50 62 96 34 130H-34C-62 96 -120 50 -130 -8C-142 -84 -92 -150 0 -150Z" fill={a} /><path d="M0 -150C40 -150 66 -84 60 -8C56 50 30 96 16 130H-16C-30 96 -56 50 -60 -8C-66 -84 -40 -150 0 -150Z" fill={c} /><path d="M0 -150C14 -150 22 -84 20 -8C18 50 10 96 6 130H-6C-10 96 -18 50 -20 -8C-22 -84 -14 -150 0 -150Z" fill={a} /><path d="M-132 -30C-90 -4 90 -4 132 -30L128 4C90 30 -90 30 -128 4Z" fill="#fff8ea" opacity={0.75} />{arr(9, (k) => <path key={k} d={`M${-112 + k * 28} ${2 + 8 * Math.sin((k / 8) * Math.PI)}l11 22l11 -22z`} fill="#c98b8b" opacity={0.8} />)}<path d="M44 -138C110 -110 146 -60 130 -8C120 50 62 96 34 130H16C60 60 90 -40 44 -138Z" fill="#7a5a6a" opacity={0.16} /><path d="M-34 130L-20 176M34 130L20 176M-12 130L-8 176M12 130L8 176" stroke="#8a6a55" strokeWidth={3} /><path d={`M-9 146Q0 ${112 - 16 * b} 9 146Z`} fill="#ffb347" opacity={0.5 + 0.5 * b} /><path d="M-26 174H26L21 212H-21Z" fill="#b98a5e" /><path d="M-26 184H26M-24 196H24" stroke="#8a6a55" strokeWidth={3} /></g>; };
export const P0850GrandDepartBalloons: React.FC = () => {
  const t = useT(), up = rnd(11, 9, (r, i) => ({i, x: 130 + ((i * 419) % 1700), s: 0.42 + ((i * 7) % 5) * 0.14, a: i / 9 + r() * 0.03, p: r()})).sort((a, b) => a.s - b.s);
  return <S bg="#f6e9d2">
    <defs><G id="s" s={[[0, '#bcd6da'], [0.5, '#f3dfc6'], [1, '#f8eed9']]} /><G id="m" s={[[0, '#fff8ea', 0.9], [1, '#fff8ea', 0]]} /></defs>
    <rect width={1920} height={1080} fill="url(#s)" /><circle cx={1330} cy={560} r={150} fill="#fff4da" /><circle cx={1330} cy={560} r={220} fill="#fff4da" opacity={0.4} />
    <path d={C([[-20, 640], [260, 560], [560, 620], [900, 540], [1240, 620], [1580, 550], [1940, 620]]) + 'V900H-20Z'} fill="#c8d3c0" />
    {up.map((b) => { const q = mod(b.a + t), y = 1000 - q * 1400; return b.s < 0.72 ? <Bal key={b.i} i={b.i} x={b.x + 46 * wave(t, 1, b.p)} y={y} s={b.s} r={4 * wave(t, 2, b.p)} b={0.5 + 0.5 * wave(t, 5, b.p)} /> : null; })}
    <path d={C([[-20, 760], [360, 690], [760, 750], [1160, 680], [1560, 740], [1940, 690]]) + 'V1000H-20Z'} fill="#a8bd9a" />{rnd(5, 24, (r, i) => <g key={i} transform={`translate(${i * 82 + r() * 30} ${740 + 20 * Math.sin(i * 1.4)})`}><ellipse cy={-22} rx={20 + r() * 14} ry={30 + r() * 12} fill={i % 2 ? '#86a383' : '#9ab48c'} /></g>)}
    {up.map((b) => { const q = mod(b.a + t), y = 1060 - q * 1500; return b.s >= 0.72 ? <Bal key={b.i} i={b.i} x={b.x + 60 * wave(t, 1, b.p)} y={y} s={b.s} r={4 * wave(t, 2, b.p)} b={0.5 + 0.5 * wave(t, 5, b.p)} /> : null; })}
    <path d={C([[-20, 870], [480, 830], [960, 860], [1440, 826], [1940, 860]]) + 'V1100H-20Z'} fill="#8fab80" /><path d={C([[-20, 940], [480, 906], [960, 934], [1440, 904], [1940, 934]] as P2[]) + 'V1020L1440 990L960 1020L480 992L-20 1026Z'} fill="#f0dcb8" />
    {/* gerbang mula kecil */}
    <g><path d="M300 960V640H330V960ZM760 960V640H790V960Z" fill="#c98b8b" /><path d="M280 590H810V690H280Z" fill="#fff8ea" /><path d="M280 590H810V606H280ZM280 674H810V690H280Z" fill="#e9a6a1" />{arr(9, (i) => <path key={i} d={`M${300 + i * 56} 690l${17 + 4 * wave(t, 3, i * 0.1)} 40l${17 - 4 * wave(t, 3, i * 0.1)} -40z`} fill={['#9cc3c0', '#f0c987', '#b7a8cc'][i % 3]} />)}</g>
    {arr(8, (i) => { const x = mod(i / 8 + t) * 2280 - 180, y = 972 + 12 * Math.sin(x / 300); return <g key={i}><ellipse cx={x} cy={y + 2} rx={110} ry={7} fill="#7a5a6a" opacity={0.25} /><Bike x={x} y={y} s={0.58} kind={i % 3 === 1 ? 'city' : 'road'} a={mod(i / 8 + t) * 2280 / 58 * 57.3} k={mod(i / 8 + t) * 360 * 3 + i * 50} n={10} c={{f: PAL[i % 5][0] === '#9cc3c0' ? '#5f9b98' : ['#c9706c', '#5f9b98', '#d79f45', '#8a77a8', '#5d8fb5'][i % 5], tire: '#5b4650', rim: '#fff8ea', sp: '#fff8ea', seat: '#8a6a55', bar: '#8a6a55'}} /></g>; })}
    <path d={`M-20 ${800 + 8 * wave(t, 1)}H1940V900H-20Z`} fill="url(#m)" opacity={0.55} />
    {rnd(6, 60, (r, i) => <path key={i} d={`M${i * 33} 1090q${6 * wave(t, 2, i * 0.05)} -24 ${8 + 8 * wave(t, 2, i * 0.05)} ${-40 - r() * 34}`} stroke={i % 2 ? '#6f8f68' : '#b9c99a'} strokeWidth={6} fill="none" strokeLinecap="round" />)}
  </S>;
};
