import React from 'react';
import {useT, wave} from '../lib';
import {arr, G, mod, pulseSafe, rnd, S, win} from './kit1720';

/** Papan neon basikal pada dinding bata: tiub menyala bergilir, tiga kedudukan jejari beralih jadi roda berputar. */
const PK = '#ff3f9f', CY = '#35e6ff', YL = '#ffe45c';
export const P0975NeonBikeSign: React.FC = () => {
  const t = useT(), u = mod(t + 0.45), lit = (i: number) => { const a = 0.06 + i * 0.045, b = 0.8 + i * 0.012, v = win(u, a, a + 0.012, b, b + 0.02), fl = u > a && u < a + 0.05 ? (mod((u - a) * 90) < 0.5 ? 0.35 : 1) : 1; return v * fl; };
  const tube = (d: string, c: string, on: number, k: React.Key, w = 15) => <g key={k} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#0c0710" strokeWidth={w + 4} opacity={0.5} transform="translate(13 17)" /><path d={d} stroke={c} strokeWidth={w * 5.4} opacity={0.05 * on} /><path d={d} stroke={c} strokeWidth={w * 3.4} opacity={0.11 * on} /><path d={d} stroke={c} strokeWidth={w * 2} opacity={0.24 * on} /><path d={d} stroke="#4a3d4f" strokeWidth={w} /><path d={d} stroke={c} strokeWidth={w} opacity={on} /><path d={d} stroke="#fff" strokeWidth={w * 0.42} opacity={0.15 + 0.8 * on} /></g>;
  const ci = (x: number, y: number, r: number) => `M${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}`, sp = (x: number, y: number, k: number, r: number) => arr(3, (i) => { const a = ((i * 60 + k * 20) * Math.PI) / 180; return `M${x + 34 * Math.cos(a)} ${y + 34 * Math.sin(a)}L${x + r * Math.cos(a)} ${y + r * Math.sin(a)}M${x - 34 * Math.cos(a)} ${y - 34 * Math.sin(a)}L${x - r * Math.cos(a)} ${y - r * Math.sin(a)}`; }).join(''), ph = (k: number) => (Math.floor(mod(t * 20 + 0.17) * 3) === k ? 1 : 0), all = lit(7), gl = (lit(0) + lit(1) + lit(3) + lit(5)) / 4;
  const A = [480, 640], F = [1060, 640];
  return <S bg="#24131c">
    <defs><G id="p" r s={[[0, PK, 0.5], [1, PK, 0]]} /><G id="q" r s={[[0, CY, 0.42], [1, CY, 0]]} /><G id="v" r v={[0.42, 0.5, 0.75]} s={[[0, '#000', 0], [0.6, '#000', 0.15], [1, '#000', 0.75]]} /></defs>
    {arr(19, (j) => arr(18, (i) => { const k = (i * 31 + j * 17) % 7; return <rect key={i + '-' + j} x={i * 116 - (j % 2) * 58 - 40} y={j * 58 - 4} width={109} height={51} rx={4} fill={['#4a2630', '#532b33', '#42212b', '#5a2f36', '#48242d', '#50292f', '#3d1f29'][k]} />; }))}{rnd(4, 120, (r, i) => <path key={i} d={`M${r() * 1920} ${r() * 1080}h${8 + r() * 26}`} stroke="#2b141d" strokeWidth={4} opacity={0.6} />)}
    <circle cx={A[0]} cy={A[1]} r={520} fill="url(#q)" opacity={lit(0)} /><circle cx={F[0]} cy={F[1]} r={520} fill="url(#q)" opacity={lit(1)} /><circle cx={790} cy={480} r={560} fill="url(#p)" opacity={gl} />
    {/* pendakap dan wayar */}{[[480, 420], [1060, 420], [760, 360], [480, 860], [1060, 860]].map(([x, y], i) => <g key={i}><rect x={x - 9} y={y - 9} width={18} height={18} rx={4} fill="#1a1016" /></g>)}<path d="M1268 420Q1420 470 1440 700T1560 1090" stroke="#120a10" strokeWidth={9} fill="none" />
    {tube(ci(A[0], A[1], 212), CY, lit(0), 'a')}{tube(ci(F[0], F[1], 212), CY, lit(1), 'b')}{arr(3, (k) => <g key={k}>{tube(sp(A[0], A[1], k, 184), '#9adfff', all * ph(k), 'sa' + k, 7)}{tube(sp(F[0], F[1], k, 184), '#9adfff', all * ph(k), 'sb' + k, 7)}</g>)}
    {tube(`M${A}L660 360L930 360L745 652Z`, PK, lit(2), 'c')}{tube('M660 360L745 652L948 400', PK, lit(3), 'd')}{tube(`M915 290L${F}`, PK, lit(4), 'e')}{tube('M648 320L660 360M592 306Q650 290 716 308', YL, lit(5), 'f')}{tube('M915 290L1010 282Q1080 284 1076 340Q1068 388 1010 380', YL, lit(6), 'g')}{tube(ci(745, 652, 48), YL, lit(6), 'h', 11)}{arr(3, (k) => <g key={'k' + k}>{tube((() => { const a = ((k * 60 + 20) * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return `M${745 - 92 * c} ${652 - 92 * s}L${745 + 92 * c} ${652 + 92 * s}`; })(), YL, all * (Math.floor(mod(t * 6 + 0.1) * 3) === k ? 1 : 0), 'kk' + k, 9)}</g>)}
    {arr(3, (i) => tube(`M${228 - i * 26} ${540 + i * 84}H${120 - i * 22}`, PK, all * (0.25 + 0.75 * pulseSafe(t, 6, i * 0.2)), 'l' + i, 11))}{tube('M180 905H1360', CY, lit(1) * (0.92 + 0.08 * wave(t, 9)), 'z', 11)}
    <rect width={1920} height={1080} fill="url(#v)" />
  </S>;
};
