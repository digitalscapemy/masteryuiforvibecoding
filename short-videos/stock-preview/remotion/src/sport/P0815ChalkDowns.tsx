import React from 'react';
import {useT, wave} from '../lib';
import {along, arr, Bike, C, G, mod, P2, rnd, S, spl} from './kit1720';

/** Bukit kapur putih bertekstur jalur; jalan kapur halus, bayang awan menyapu. */
const H1: P2[] = [[-20, 560], [240, 500], [520, 540], [820, 470], [1120, 430], [1420, 500], [1700, 450], [1940, 490]], H2: P2[] = [[-20, 690], [260, 640], [560, 700], [860, 620], [1200, 560], [1520, 620], [1940, 560]], H3: P2[] = [[-20, 850], [300, 800], [640, 860], [1000, 760], [1380, 720], [1700, 770], [1940, 740]];
const RD = spl([[-120, 1010], [200, 960], [560, 965], [900, 890], [1200, 850], [1440, 875], [1700, 900], [2060, 850]], 14);
export const P0815ChalkDowns: React.FC = () => {
  const t = useT(), hill = (p: P2[], f: string, k: string, n: number, d: number) => <g><path d={C(p) + 'L1940 1100L-20 1100Z'} fill={f} />{arr(n, (i) => <path key={i} d={C(p.map(([x, y], j) => [x, y + 16 + i * d + 8 * Math.sin(j * 1.7 + i * 0.8)]))} stroke={k} strokeWidth={5} fill="none" opacity={0.35} strokeDasharray={`${60 + i * 7} ${24 + i * 3}`} />)}</g>;
  return <S bg="#dcebf0">
    <defs><G id="s" s={[[0, '#6ea8c9'], [0.55, '#cfe3e6'], [1, '#f6ead2']]} /><G id="c" s={[[0, '#ffffff'], [1, '#d6d2c2']]} /><clipPath id="L"><path d={C(H1) + 'L1940 1100L-20 1100Z'} /></clipPath></defs>
    <rect width={1920} height={1080} fill="url(#s)" />
    {arr(5, (i) => { const x = mod(i / 5 + t) * 2700 - 400, y = 110 + (i * 97) % 190, s = 0.8 + (i % 3) * 0.35; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill="#fff"><path d="M-210 50H210C240 20 200 -10 160 0C150 -50 90 -60 60 -30C30 -90 -60 -80 -70 -30C-110 -60 -160 -30 -150 6C-200 0 -230 30 -210 50Z" /><path d="M-210 50H210C225 34 220 20 205 10C160 34 -160 30 -222 30Z" fill="#b7cfd9" opacity={0.6} /></g>; })}
    {hill(H1, '#a9c48c', '#7fa065', 4, 30)}
    {/* tebing kapur */}
    <path d="M1120 432C1160 440 1180 470 1210 480C1260 470 1290 500 1330 498C1370 480 1400 500 1420 502L1410 590C1360 600 1320 580 1280 606C1240 590 1200 600 1150 580Z" fill="url(#c)" />{arr(9, (i) => <path key={i} d={`M${1145 + i * 31} ${476 + (i % 3) * 8}l${-4 + (i % 2) * 8} ${84 - (i % 4) * 9}`} stroke="#b3ad98" strokeWidth={4} opacity={0.6} />)}
    {hill(H2, '#8fb26d', '#668b4b', 5, 30)}
    {/* pagar tumbuhan dan pokok */}
    {rnd(7, 42, (r, i) => { const q = i / 42, x = q * 1960 - 10, y = along(spl(H2, 8), q)[1] + 44 + 10 * Math.sin(i); return <ellipse key={i} cx={x} cy={y} rx={22 + r() * 16} ry={13 + r() * 12} fill={r() > 0.5 ? '#4c7340' : '#5d8549'} />; })}
    {hill(H3, '#76a056', '#4f7639', 6, 34)}
    {/* ukiran roda kapur pada bukit */}
    <g transform="translate(1340 792) scale(0.9 0.3)" fill="none" stroke="#fbf8ee" opacity={0.95}><circle r={120} strokeWidth={20} /><circle r={18} strokeWidth={14} />{arr(8, (i) => <path key={i} d="M0 -24V-112" strokeWidth={10} transform={`rotate(${i * 45})`} />)}</g>
    <g clipPath="url(#L)">{arr(3, (i) => { const x = mod(i / 3 + t) * 3000 - 560; return <path key={i} d={C([[x - 380, 620 + i * 60], [x - 120, 540 + i * 60], [x + 220, 560 + i * 60], [x + 400, 690 + i * 60], [x + 200, 850 + i * 60], [x - 200, 830 + i * 60]], true)} fill="#1f3d2c" opacity={0.2} />; })}</g>
    <path d={C(RD.filter((_, i) => i % 7 === 0))} fill="none" stroke="#4f7639" strokeWidth={86} transform="translate(0 16)" opacity={0.5} /><path d={C(RD.filter((_, i) => i % 7 === 0))} fill="none" stroke="#f7f2e2" strokeWidth={70} /><path d={C(RD.filter((_, i) => i % 7 === 0))} fill="none" stroke="#d9d1b8" strokeWidth={8} strokeDasharray="60 30 14 40" transform="translate(0 10)" /><path d={C(RD.filter((_, i) => i % 7 === 0))} fill="none" stroke="#e7dfc8" strokeWidth={6} strokeDasharray="90 20 34 30" transform="translate(0 -14)" />
    {arr(5, (i) => { const q = mod(t + i * 0.085 + 0.08), [x, y, a] = along(RD, q); return <g key={i}><ellipse cx={x} cy={y + 9} rx={110} ry={9} fill="#6b6244" opacity={0.35} /><Bike x={x} y={y + 8} s={0.66} rot={a * 57.3} a={q * 2200 / 66 * 57.3} k={q * 2200 / 66 * 22 + i * 70} n={12} kind="gravel" c={{f: ['#c8553d', '#2f6690', '#f2c14e', '#fff', '#3a7d44'][i], tire: '#3c352c', rim: '#6a6252', seat: '#7a4b2a', bar: '#7a4b2a'}} /></g>; })}
    {rnd(77, 120, (r, i) => { const x = r() * 1960 - 20, y = 985 + r() * 110, s = 0.6 + r() * 0.8, w = 6 * wave(t, 3, x / 600); return <g key={i}><path d={`M${x} ${y}q${w * 0.4} ${-30 * s} ${w + 4} ${-62 * s}`} stroke={i % 3 ? '#3f6a30' : '#5e8f43'} strokeWidth={5} fill="none" strokeLinecap="round" />{i % 7 === 0 && <circle cx={x + w + 4} cy={y - 62 * s} r={9} fill={i % 2 ? '#e4572e' : '#fff6d5'} />}</g>; })}
  </S>;
};
