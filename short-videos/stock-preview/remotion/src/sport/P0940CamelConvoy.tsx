import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, C, G, mod, P2, rnd, S} from './kit1720';

/** Siluet panjang: unta dan basikal bergilir melintas rabung gurun, bayang panjang menuruni bukit pasir. */
const ridge = (x: number) => 560 + 46 * Math.sin((x / 1920) * 6.2832 + 0.6) + 20 * Math.sin((x / 960) * 6.2832 + 2);
const Camel: React.FC<{t: number; p: number; c: string}> = ({t, p, c}) => { const leg = (x: number, q: number) => { const a = 0.32 * wave(t, 8, p + q), kx = x + 46 * Math.sin(a), lift = 13 * Math.max(0, wave(t, 8, p + q + 0.25)), fx = kx + 44 * Math.sin(a - 0.12), fy = -lift; return <path key={x + q} d={`M${x} -96L${kx} -52L${fx} ${fy}M${fx - 5} ${fy}h15`} stroke={c} strokeWidth={10} fill="none" strokeLinejoin="round" strokeLinecap="round" />; }, n = 4 * wave(t, 8, p); return <g>{leg(-52, 0)}{leg(-40, 0.5)}{leg(40, 0.25)}{leg(52, 0.75)}<path d={`M-76 -104Q-84 -146 -56 -152Q-40 -206 -18 -158Q-6 -150 6 -158Q26 -208 44 -154Q62 -144 84 -128Q104 -124 110 -158Q112 -190 ${116 + n} -206Q${126 + n} -220 ${148 + n} -214L${170 + n} -200Q${172 + n} -188 ${150 + n} -188Q${132 + n} -186 ${132 + n} -164Q134 -96 92 -88Q0 -72 -60 -88Q-74 -92 -76 -104Z`} fill={c} /><path d={`M${118 + n} -210l-3 -13l11 8z`} fill={c} /><path d={`M-76 -124Q-92 -110 ${-88 + 5 * wave(t, 8, p + 0.3)} -82`} stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" /></g>; };
export const P0940CamelConvoy: React.FC = () => {
  const t = useT(), P = 1920, K = '#3b1740';
  const un = (x: number, i: number, shd: boolean) => { const y = ridge(x), a = (Math.atan2(ridge(x + 30) - ridge(x - 30), 60) * 180) / Math.PI, c = shd ? '#8a3f5a' : K; return <g key={i} transform={shd ? `translate(${x} ${y}) matrix(1 0 -0.85 -1.55 0 0) rotate(${-a})` : `translate(${x} ${y}) rotate(${a})`} opacity={shd ? 0.5 : 1}>{i % 2 ? <g transform="scale(0.62)"><Bike x={0} y={0} s={1} kind="gravel" a={t * 360 * 5} k={t * 360 * 3 + i * 50} n={shd ? 8 : 14} c={{f: c, tire: c, rim: c, sp: c, seat: c, bar: c, metal: c}} kids={<path d="M-96 -150H-18L-30 -126H-96ZM40 -150H112V-112H52Z" fill={c} />} /></g> : <g transform="scale(0.95)"><Camel t={t} p={i * 0.13} c={c} /></g>}</g>; };
  const U = arr(8, (i) => ({i, x: mod(i / 8 + t) * 2400 - 240}));
  const dune = (pts: P2[], f: string, k: string) => <path key={k} d={C(pts) + 'V1100H-40Z'} fill={f} />;
  return <S bg="#f6a85c">
    <defs><G id="s" s={[[0, '#4a2a6b'], [0.35, '#b0527e'], [0.7, '#f39a5f'], [1, '#ffd48a']]} /><G id="d" s={[[0, '#f0a050'], [0.5, '#c9693f'], [1, '#7a3350']]} /><G id="d2" s={[[0, '#e88f50'], [1, '#b25a55']]} /></defs>
    <rect width={1920} height={760} fill="url(#s)" />{rnd(3, 60, (r, i) => <circle key={i} cx={r() * 1920} cy={r() * 240} r={1 + r() * 1.8} fill="#fff" opacity={0.35 + 0.3 * wave(t, 2, r())} />)}
    <circle cx={1330} cy={420} r={186 + 5 * wave(t, 1)} fill="#ffdf9a" opacity={0.35} /><circle cx={1330} cy={420} r={134} fill="#fff0bd" />
    {arr(5, (i) => <path key={i} d={`M${mod(i / 5 + t) * 2700 - 420} ${150 + (i * 67) % 190}q120 -24 250 0t230 6q-180 26 -480 -6z`} fill="#ffc98a" opacity={0.45} />)}
    {dune([[-40, 540], [300, 470], [620, 540], [980, 486], [1400, 548], [1960, 470]], '#d98a68', 'a')}{dune([[-40, 590], [420, 530], [800, 590], [1300, 540], [1960, 600]], 'url(#d2)', 'b')}
    {U.map((u) => un(u.x, u.i, false))}
    {dune(arr(33, (i) => [i * 62 - 40, ridge(i * 62 - 40)] as P2), 'url(#d)', 'c')}
    {U.map((u) => un(u.x, u.i, true))}
    <path d={C(arr(33, (i) => [i * 62 - 40, ridge(i * 62 - 40)] as P2))} stroke="#ffd48a" strokeWidth={5} fill="none" opacity={0.85} />
    {/* riak pasir */}{arr(13, (j) => { const y0 = 690 + j * 30 + j * j * 0.7; return <path key={j} d={C(arr(26, (i) => [i * 80 - 40, y0 + 13 * Math.sin(i * 0.42 + j * 0.9) + 5 * Math.sin(i * 1.3 + j + 6.2832 * t)] as P2))} stroke="#f7b46c" strokeWidth={2 + j * 0.35} fill="none" opacity={0.3} />; })}
    {rnd(9, 46, (r, i) => { const q = mod(r() + t * 2), x = q * 2100 - 90, y = ridge(Math.max(0, Math.min(1920, x))) - 4 - r() * 26; return <path key={i} d={`M${x} ${y}h${30 + r() * 70}`} stroke="#ffe3ae" strokeWidth={2.5} opacity={0.5 * Math.min(1, q * 8, (1 - q) * 8)} strokeLinecap="round" />; })}
    <path d="M-40 1100V1000Q300 900 720 1010T1500 1040Q1760 1040 1960 960V1100Z" fill="#4a1f48" />{[[180, 968], [1790, 1020], [1660, 1046]].map(([x, y], i) => <g key={i} stroke="#4a1f48" strokeWidth={7} fill="none" strokeLinecap="round">{arr(6, (j) => <path key={j} d={`M${x} ${y}q${(j - 2.5) * 11} -46 ${(j - 2.5) * 25 + 6 * wave(t, 3, j * 0.1 + i * 0.3)} -${70 - Math.abs(j - 2.5) * 12}`} />)}</g>)}
  </S>;
};
