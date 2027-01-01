import React from 'react';
import {TAU, useT, wave} from '../lib';
import {al, arr, C, G, mod, P2, rnd, S, sh, Wheel} from './kit1720';

/** Makro roda melantun atas batu bulat; gouache mendung. */
const R = 430, D = TAU * R * 2, NS = 44, SW = D / NS;
const ROWS = [0, 1, 2, 3, 4].map((j) => rnd(30 + j, NS, (r) => ({w: 0.84 + r() * 0.12, h: 0.75 + r() * 0.5, c: r(), b: rnd(Math.floor(r() * 1e6), 9, (q) => 0.9 + q() * 0.16)})));
const KOL = ['#77776c', '#8a877a', '#686b66', '#989284', '#5f645c'];
const hgt = (u: number) => { const k = mod(u / SW, NS), i = Math.floor(k), f = k - i; return ROWS[1][i].h * 24 * Math.sin(Math.PI * f) ** 0.6; };
const blob = (b: number[], w: number, h: number): string => C(b.map((k, i) => { const a = (i / b.length) * TAU, c = Math.cos(a), s = Math.sin(a), q = 1 / (Math.abs(c) ** 3.2 + Math.abs(s) ** 3.2) ** (1 / 3.2); return [c * q * w * k, s * q * h * k] as P2; }), true);
export const P0805CobbleSector: React.FC = () => {
  const t = useT(), sc = t * D, WX = 1290, y = arr(5, (i) => hgt(sc + WX + (i - 2) * 26)).reduce((a, b) => Math.max(a, b), 0), cy = 800 - R - y;
  return <S bg="#c9ccc4">
    <defs><G id="s" s={[[0, '#8f9a9c'], [0.6, '#c6cbc4'], [1, '#e6dfc8']]} /><G id="g" s={[[0, '#3a3a32'], [1, '#1d1d19']]} /><G id="v" r s={[[0.5, '#14140f', 0], [1, '#14140f', 0.55]]} v={[0.55, 0.45, 0.75]} /></defs>
    <rect width={1920} height={1080} fill="url(#s)" />
    {rnd(8, 22, (r, i) => <path key={i} d={`M${r() * 1700 - 100} ${60 + i * 20}q${200 + r() * 200} ${-30 + r() * 60} ${420 + r() * 400} 0`} stroke={i % 2 ? '#fff' : '#76838a'} strokeWidth={26 + r() * 30} strokeLinecap="round" opacity={0.11} fill="none" transform={`translate(${40 * wave(t, 1, r())} 0)`} />)}
    {/* ladang dan pokok jauh */}
    <g transform={`translate(${-mod(t * 1) * 960} 0)`}>{arr(4, (i) => <g key={i} transform={`translate(${i * 960} 0)`}><path d="M0 560C200 520 420 560 620 535S860 530 960 560V800H0Z" fill="#8c9368" />{[90, 190, 540, 590, 830].map((x, j) => <g key={j}><path d={`M${x} 560V${470 - j * 9}`} stroke="#4a4a3a" strokeWidth={6} /><ellipse cx={x} cy={455 - j * 8} rx={26 + j * 3} ry={62} fill={j % 2 ? '#5d6848' : '#6c7653'} /></g>)}</g>)}</g>
    <g transform={`translate(${-mod(t * 3) * 960} 0)`}>{arr(4, (i) => <g key={i} transform={`translate(${i * 960} 0)`}><path d="M0 640C240 610 500 660 960 640V820H0Z" fill="#727a4c" />{arr(24, (j) => <path key={j} d={`M${j * 40} 690q${6 + 4 * Math.sin(j)} -30 ${14 + 6 * Math.cos(j * 2)} -${46 + 20 * Math.sin(j * 3)}`} stroke={j % 3 ? '#a3a468' : '#565f38'} strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>)}</g>
    <rect y={716} width={1920} height={370} fill="url(#g)" />
    {[0].map((j) => arr(NS, (i) => { const x = mod(i * SW - sc + SW / 2, D); return x < 2050 || x > D - 130 ? <g key={i} transform={`translate(${x > 2050 ? x - D : x} 742) scale(0.9)`}><path d={blob(ROWS[j][i].b, SW * 0.5, 26)} fill={sh(KOL[Math.floor(ROWS[j][i].c * 5)], -0.18)} /></g> : null; }))}
    <ellipse cx={WX} cy={800} rx={250} ry={20} fill="#0c0c09" opacity={0.6} />
    {/* roda */}
    <g transform={`translate(${WX} ${cy})`}><path d={`M-20 -10C-30 -130 -70 -340 -140 -560`} stroke="#8a2f28" strokeWidth={54} strokeLinecap="round" /><path d={`M-30 -10C-40 -130 -80 -340 -150 -560`} stroke="#c9574a" strokeWidth={12} strokeLinecap="round" /><Wheel r={R} a={(sc / R) * (360 / TAU)} tw={54} n={28} deep={26} c={{tire: '#2a2a28', rim: '#b9b6a8', sp: '#e8e6da', metal: '#77756b'}}>{arr(40, (i) => <path key={i} d={`M-9 ${-R + 3}L9 ${-R + 14}`} stroke="#55544d" strokeWidth={5} transform={`rotate(${i * 9})`} />)}<path d={`M0 ${-R + 54}V${-R + 104}`} stroke="#55544d" strokeWidth={8} /></Wheel><circle r={44} fill="#55544d" /><circle r={30} fill="#cfcabb" /><circle r={12} fill="#55544d" /><path d={`M-250 -310A${R - 26} ${R - 26} 0 0 1 60 -396`} stroke="#8f8e84" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.6} /></g>
    {/* batu depan */}
    {[1, 2, 3, 4].map((j) => arr(NS, (i) => { const k = 1 + (j - 1) * 0.0, x0 = mod(i * SW - sc + SW / 2 + (j % 2 ? 0 : SW / 2), D) * k, x = x0 > 2100 ? x0 - D : x0, s = ROWS[j][i], h = 24 * s.h + j * 9, yy = [0, 824, 884, 956, 1040][j]; if (x < -140) return null; const col = KOL[Math.floor(s.c * 5)]; return <g key={j + '-' + i} transform={`translate(${x} ${yy})`}><path d={blob(s.b, SW * 0.5 * s.w, h)} fill={col} /><path d={blob(s.b, SW * 0.4 * s.w, h * 0.55)} fill={sh(col, 0.22)} opacity={0.6} transform="translate(-6 -10)" /><path d={`M${-SW * 0.22} ${-h * 0.45}q20 -8 44 -3`} stroke="#f3efe0" strokeWidth={5} strokeLinecap="round" opacity={0.5} fill="none" /></g>; }))}
    {/* percikan tanah */}
    {rnd(51, 26, (r, i) => { const q = mod(t * (8 + (i % 3)) + r()), a = 2.6 + r() * 0.5, v = 300 + r() * 320, s = 4 + r() * 11; return <circle key={i} cx={WX - 40 + Math.cos(a) * v * q * 1.3} cy={812 - Math.sin(a) * v * q * 1.5 + 420 * q * q} r={s * (1 - q)} fill={i % 2 ? '#4b4538' : al('#7a705a', 0.9)} />; })}
    <rect width={1920} height={1080} fill="url(#v)" />
  </S>;
};
