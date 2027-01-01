import React from 'react';
import {useT} from '../lib';
import {arr, Bike, C, G, lerp, mod, P2, rnd, S} from './kit1720';

/** Kronofotografi: jejak strob basikal BMX melayang melepasi tiga bonggol tanah. */
const CR = '#f2e6cf', OR = '#e2611c', IK = '#1b1815';
const gy = (x: number) => { let h = 0; for (const [b, w, a] of [[330, 150, 250], [820, 150, 190], [1160, 150, 190], [1590, 170, 240]]) h = Math.max(h, a * Math.exp(-(((x - b) / w) ** 2) * 1.6)); return 900 - h; };
const pos = (q: number): [number, number, number] => { const x = lerp(-300, 2220, q); if (x > 372 && x < 1560) { const k = (x - 372) / 1188, y0 = gy(372), y1 = gy(1560), y = lerp(y0, y1, k) - 4 * 400 * k * (1 - k); return [x, y, lerp(-34, 30, k) - 360 * (k > 0.18 && k < 0.82 ? ((k - 0.18) / 0.64) ** 2 * (3 - 2 * ((k - 0.18) / 0.64)) : k >= 0.82 ? 1 : 0)]; } return [x, gy(x), (Math.atan2(gy(x + 40) - gy(x - 40), 80) * 180) / Math.PI]; };
export const P0868TripleJump: React.FC = () => {
  const t = useT(), q = mod(t * 2 + 0.55), gp = arr(97, (i) => [i * 20.2 - 10, gy(i * 20.2 - 10)] as P2), b = (k: number, o: number, main: boolean, key: number) => { const [x, y, r] = pos(k); return <g key={key} opacity={o}><Bike x={x} y={y + 3} s={1.02} kind="bmx" rot={r} a={k * 360 * 6} k={k * 360 * 2} n={10} c={main ? {f: OR, tire: IK, rim: '#6b5d4c', sp: '#8c7b66', seat: IK, bar: IK} : {f: IK, tire: IK, rim: IK, sp: IK, seat: IK, bar: IK, metal: IK}} /></g>; };
  return <S bg={CR}>
    <defs><G id="g" s={[[0, '#b0764a'], [0.3, '#7f4d2b'], [1, '#3d2414']]} /><G id="v" r s={[[0.5, '#f2e6cf', 0], [1, '#c9a874', 0.6]]} /></defs>
    <rect width={1920} height={1080} fill={CR} /><circle cx={960} cy={430} r={330} fill={OR} opacity={0.16} /><circle cx={960} cy={430} r={250} fill={OR} opacity={0.18} />
    {arr(20, (i) => <path key={i} d={`M${i * 100} 0V1080`} stroke={IK} strokeWidth={1.5} opacity={0.12} />)}
    <path d={C(arr(41, (i) => { const [x, y] = pos(0.267 + (i / 40) * 0.471); return [x, y - 84] as P2; }))} stroke={OR} strokeWidth={4} strokeDasharray="4 18" strokeLinecap="round" fill="none" strokeDashoffset={-t * 22 * 20} />
    {arr(13, (i) => { const k = q - (i + 1) * 0.036; return k > 0 ? b(k, 0.34 * (1 - i / 13) ** 1.3, false, i) : null; })}{b(q, 1, true, 99)}
    <path d={C(gp.filter((_, i) => i % 2 === 0)) + 'L1940 1100L-20 1100Z'} fill="url(#g)" /><path d={C(gp.filter((_, i) => i % 2 === 0))} stroke="#d99a66" strokeWidth={9} fill="none" />
    {rnd(5, 240, (r, i) => { const x = r() * 1920, y = gy(x) + 22 + r() ** 1.5 * (1060 - gy(x)); return <path key={i} d={`M${x} ${y}l${6 + r() * 14} ${-3 + r() * 6}`} stroke={i % 3 ? '#2c190d' : '#c98d5c'} strokeWidth={2 + r() * 5} strokeLinecap="round" opacity={0.6} />; })}
    {arr(4, (j) => <path key={j} d={C(gp.filter((_, i) => i % 4 === 0).map(([x, y]) => [x, lerp(y, 1000, 0.18 + j * 0.2) + 4 * Math.sin(x / 90 + j)] as P2))} stroke="#2c190d" strokeWidth={3} fill="none" opacity={0.35} />)}
    {rnd(9, 30, (r, i) => { const k = q - 0.735, o = k > 0 && k < 0.2 ? 1 - k / 0.2 : 0, a = Math.PI * (0.1 + 0.8 * r()), v = 160 + r() * 260; return <circle key={i} cx={1560 + Math.cos(a) * v * k * 5} cy={gy(1560) - Math.sin(a) * v * k * 4 + 1700 * k * k} r={4 + r() * 12} fill={i % 2 ? '#b0764a' : '#7f4d2b'} opacity={o} />; })}
    <rect width={1920} height={1080} fill="url(#v)" />
  </S>;
};
